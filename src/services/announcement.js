import { SAMPLE_ANNOUNCEMENTS } from '../data/announcements.js';

// Announcement service (mock). Newest first.
export const getAnnouncements = async () =>
  [...SAMPLE_ANNOUNCEMENTS].sort((a, b) => b.date.localeCompare(a.date));
