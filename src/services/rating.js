import { SAMPLE_RATINGS } from '../data/ratings.js';

// In-memory rating store (mock). Lost on page refresh.
const ratings = [...SAMPLE_RATINGS];

export const addRating = async ({ passengerId, busId, stars, review }) => {
  const rating = { id: `rat-${Date.now()}`, passengerId, busId, stars, review, date: new Date().toISOString() };
  ratings.unshift(rating);
  return rating;
};

export const getRatingsForBuses = async (busIds) => ratings.filter((r) => busIds.includes(r.busId));
