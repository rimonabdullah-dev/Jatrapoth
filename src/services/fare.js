import { SAMPLE_FARES } from '../data/fares.js';

// Calculate fare by route pair. Returns the fare object or null.
export const calculateFare = async (from, to) => {
  if (!from || !to) return null;
  const key = `${from}-${to}`;
  return SAMPLE_FARES[key] ?? null;
};

export const getFareStops = async () => {
  const stops = new Set();
  Object.keys(SAMPLE_FARES).forEach((k) => {
    const [a, b] = k.split('-');
    stops.add(a);
    stops.add(b);
  });
  return Array.from(stops).sort();
};
