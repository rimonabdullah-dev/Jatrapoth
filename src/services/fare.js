import { ROUTE_STOPS, FARE_RATE_PER_KM, FARE_MINIMUM } from '../data/fares.js';

const STOP_KM = Object.fromEntries(ROUTE_STOPS.map((s) => [s.name, s.km]));

// Calculate fare by distance along route A-12. Returns the fare object or null.
export const calculateFare = async (from, to) => {
  if (!from || !to || from === to) return null;
  if (!(from in STOP_KM) || !(to in STOP_KM)) return null;
  const distance = Math.abs(STOP_KM[to] - STOP_KM[from]);
  const raw = distance * FARE_RATE_PER_KM;
  const fare = Math.round(Math.max(raw, FARE_MINIMUM));
  return { distance, perKm: FARE_RATE_PER_KM, minimum: FARE_MINIMUM, fare };
};

export const getFareStops = async () => ROUTE_STOPS.map((s) => s.name);