import { SAMPLE_WARNINGS, SAMPLE_OWNER_NOTICES } from '../data/owners.js';
import { getAllOwnerBuses } from './bus.js';
import { getOwnerComplaints } from './complaint.js';
import { getRatingsForBuses } from './rating.js';
import { getAnnouncements } from './announcement.js';
import { today } from '../utils/format.js';

const average = (numbers) => numbers.reduce((sum, n) => sum + n, 0) / numbers.length;

const warnings = [...SAMPLE_WARNINGS];
const notices = [...SAMPLE_OWNER_NOTICES];

export const getOwnerDashboard = async (ownerId) => {
  const buses = await getAllOwnerBuses(ownerId);
  const active = buses.filter((b) => b.status === 'Approved');
  const open = (await getOwnerComplaints(ownerId)).filter((c) => c.status !== 'Resolved');
  const ratings = await getRatingsForBuses(active.map((b) => b.id));

  // Fleet rating = average of each rated bus's average.
  const busAverages = active
    .map((bus) => ratings.filter((r) => r.busId === bus.id).map((r) => r.stars))
    .filter((stars) => stars.length)
    .map(average);

  const ownerNotices = notices.filter((n) => n.ownerId === ownerId);
  const newest = [...open].sort((a, b) => b.when.localeCompare(a.when))[0];
  if (newest) {
    ownerNotices.push({ id: newest.id, date: newest.when.slice(0, 10), message: `New complaint on ${newest.bus.registration}` });
  }
  const news = (await getAnnouncements('Owners'))[0];
  if (news) ownerNotices.push({ id: news.id, date: news.date, message: `Announcement: ${news.title}` });

  return {
    activeBuses: active.length,
    openComplaints: open.length,
    averageRating: busAverages.length ? average(busAverages).toFixed(1) : null,
    warnings: warnings.filter((w) => w.ownerId === ownerId),
    notices: ownerNotices.sort((a, b) => b.date.localeCompare(a.date)),
  };
};

export const getWarnings = async () => [...warnings];

export const addWarning = async ({ ownerId, busId, message }) => {
  warnings.push({
    id: `warn-${Date.now()}`,
    ownerId,
    busId,
    date: today(),
    message,
  });
};

// Complaints against this owner's buses, newest first. Passenger identity is not passed on.
export const getFleetComplaints = async (ownerId) =>
  (await getOwnerComplaints(ownerId))
    .map(({ id, type, when, details, evidence, status, bus }) => ({ id, type, when, details, evidence, status, bus }))
    .sort((a, b) => b.when.localeCompare(a.when));

export const getFleetPerformance = async (ownerId) => {
  const buses = (await getAllOwnerBuses(ownerId)).filter((b) => b.status !== 'Decommissioned');
  const ratings = await getRatingsForBuses(buses.map((b) => b.id));
  const complaints = await getOwnerComplaints(ownerId);

  const rows = buses
    .map((bus) => {
      const stars = ratings.filter((r) => r.busId === bus.id).map((r) => r.stars);
      return {
        id: bus.id,
        registration: bus.registration,
        approved: bus.status === 'Approved',
        average: stars.length ? average(stars) : null,
        complaints: complaints.filter((c) => c.busId === bus.id).length,
      };
    })
    // A bus still waiting for approval is listed only if it already has history.
    .filter((row) => row.approved || row.average !== null || row.complaints > 0)
    .sort((a, b) => (b.average ?? -1) - (a.average ?? -1));

  // Highest and lowest rated buses are labelled, only when they actually differ.
  const rated = rows.filter((r) => r.average !== null);
  const best = rated[0]?.average;
  const worst = rated[rated.length - 1]?.average;
  const result = (avg) => {
    if (avg === null || best === worst) return null;
    if (avg === best) return 'best';
    return avg === worst ? 'attention' : null;
  };

  const reviews = ratings
    .filter((r) => r.review)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)
    .map(({ id, stars, review, busId }) => ({
      id, stars, review, registration: buses.find((b) => b.id === busId).registration,
    }));

  return { rows: rows.map((r) => ({ ...r, result: result(r.average) })), reviews };
};
