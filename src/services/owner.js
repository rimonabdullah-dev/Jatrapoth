import { SAMPLE_WARNINGS, SAMPLE_OWNER_NOTICES } from '../data/owners.js';
import { getAllOwnerBuses } from './bus.js';
import { getOwnerComplaints } from './complaint.js';
import { getRatingsForBuses } from './rating.js';
import { getAnnouncements } from './announcement.js';

const average = (numbers) => numbers.reduce((sum, n) => sum + n, 0) / numbers.length;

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

  const notices = SAMPLE_OWNER_NOTICES.filter((n) => n.ownerId === ownerId);
  const newest = [...open].sort((a, b) => b.when.localeCompare(a.when))[0];
  if (newest) {
    notices.push({ id: newest.id, date: newest.when.slice(0, 10), message: `New complaint on ${newest.bus.registration}` });
  }
  const news = (await getAnnouncements()).find((a) => ['Everyone', 'Owners'].includes(a.audience));
  if (news) notices.push({ id: news.id, date: news.date, message: `Announcement: ${news.title}` });

  return {
    activeBuses: active.length,
    openComplaints: open.length,
    averageRating: busAverages.length ? average(busAverages).toFixed(1) : null,
    warnings: SAMPLE_WARNINGS.filter((w) => w.ownerId === ownerId),
    notices: notices.sort((a, b) => b.date.localeCompare(a.date)),
  };
};
