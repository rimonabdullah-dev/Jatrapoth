import { SAMPLE_ANNOUNCEMENTS } from '../data/announcements.js';
import { today } from '../utils/format.js';

// In-memory announcements (mock). Lost on page refresh.
const announcements = [...SAMPLE_ANNOUNCEMENTS];

export const AUDIENCES = ['Everyone', 'Passengers', 'Owners'];

// Newest first. Pass 'Passengers' or 'Owners' to get only what that group may see.
export const getAnnouncements = async (audience) =>
  announcements
    .filter((a) => !audience || a.audience === 'Everyone' || a.audience === audience)
    .sort((a, b) => b.date.localeCompare(a.date));

export const addAnnouncement = async ({ audience, title, message }) => {
  if (!title.trim() || !message.trim()) throw new Error('Title and message are required.');
  announcements.unshift({ id: `ann-${Date.now()}`, date: today(), audience, title: title.trim(), message: message.trim() });
};
