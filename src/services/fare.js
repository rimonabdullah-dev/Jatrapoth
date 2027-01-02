import { SAMPLE_FARE_RATES } from '../data/fares.js';
import { getAdminRoutes } from './route.js';
import { today } from '../utils/format.js';

// In-memory rate history (mock). Lost on page refresh.
const rates = [...SAMPLE_FARE_RATES];

const newestFirst = () => [...rates].sort((a, b) => b.effectiveFrom.localeCompare(a.effectiveFrom));
const current = () => newestFirst().find((r) => r.effectiveFrom <= today());

export const getFareRates = async () => ({ current: current(), history: newestFirst() });

export const addFareRate = async ({ perKm, minimum, effectiveFrom }) => {
  if (perKm === '' || minimum === '' || !effectiveFrom) throw new Error('All fields are required.');
  const rate = { effectiveFrom, perKm: Number(perKm), minimum: Number(minimum) };
  if (!(rate.perKm > 0) || !(rate.minimum > 0)) throw new Error('Per km and minimum fare must be more than 0.');
  const same = rates.findIndex((r) => r.effectiveFrom === effectiveFrom);
  if (same >= 0) rates[same] = rate;
  else rates.push(rate);
};

// Fare by distance on a route that has both stops (the shortest, if several do). Returns null if none.
export const calculateFare = async (from, to) => {
  if (!from || !to || from === to) return null;
  const distances = (await getAdminRoutes()).flatMap((route) => {
    const a = route.stops.find((s) => s.name === from);
    const b = route.stops.find((s) => s.name === to);
    return a && b ? [Math.abs(b.km - a.km)] : [];
  });
  if (!distances.length) return null;
  const distance = Math.round(Math.min(...distances) * 100) / 100;
  const { perKm, minimum } = current();
  const fare = Math.round(Math.max(distance * perKm, minimum));
  return { distance, perKm, minimum, fare };
};

export const getFareStops = async () => {
  const usable = (await getAdminRoutes()).filter((r) => r.stops.length >= 2);
  return [...new Set(usable.flatMap((r) => r.stops.map((s) => s.name)))];
};
