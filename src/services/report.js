import { getAllBuses } from './bus.js';
import { getAllComplaints } from './complaint.js';
import { getRatingsForBuses } from './rating.js';
import { getWarnings } from './owner.js';

export const getReports = async () => {
  const buses = await getAllBuses();
  const complaints = await getAllComplaints();
  const ratings = await getRatingsForBuses(buses.map((b) => b.id));
  const warnings = await getWarnings();

  const perRoute = {};
  complaints.forEach((c) => {
    const route = c.bus.route || 'No route';
    perRoute[route] = (perRoute[route] || 0) + 1;
  });
  const routes = Object.entries(perRoute)
    .map(([route, count]) => ({ route, count }))
    .sort((a, b) => b.count - a.count);

  const rows = buses
    .map((bus) => {
      const stars = ratings.filter((r) => r.busId === bus.id).map((r) => r.stars);
      return {
        id: bus.id,
        registration: bus.registration,
        route: bus.route || 'No route',
        approved: bus.status === 'Approved',
        average: stars.length ? (stars.reduce((s, n) => s + n, 0) / stars.length).toFixed(1) : null,
        complaints: complaints.filter((c) => c.busId === bus.id).length,
        warnings: warnings.filter((w) => w.busId === bus.id).length,
      };
    })
    // Buses that never ran and have no history have nothing to report.
    .filter((r) => r.approved || r.complaints || r.warnings)
    .sort((a, b) => b.complaints - a.complaints || b.warnings - a.warnings);

  return { routes, buses: rows };
};
