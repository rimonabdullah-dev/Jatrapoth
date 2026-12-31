// In-memory rating store (mock). Lost on page refresh.
const ratings = [];

export const addRating = async ({ passengerId, busId, stars, review }) => {
  const rating = { id: `rat-${Date.now()}`, passengerId, busId, stars, review, date: new Date().toISOString() };
  ratings.unshift(rating);
  return rating;
};
