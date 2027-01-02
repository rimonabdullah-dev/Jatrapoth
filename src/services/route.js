import { SAMPLE_ROUTES } from '../data/routes.js';
import { countBusesOnRoute, renameBusRoute } from './bus.js';

// In-memory route store (mock). Changes are lost on page refresh.
const routes = SAMPLE_ROUTES.map((r) => ({ ...r, stops: r.stops.map((s) => ({ ...s })) }));
const favourites = new Set();

const copy = (r) => ({ ...r, stops: r.stops.map((s) => ({ ...s })) });
const find = (id) => routes.find((r) => r.id === id);

export const getRouteCodes = () => routes.map((r) => r.code);

// Passenger view.
export const getRoutes = async () =>
  routes
    .filter((r) => r.stops.length >= 2)
    .map((r) => ({
      id: r.id,
      name: r.code,
      title: r.name,
      from: r.stops[0].name,
      to: r.stops[r.stops.length - 1].name,
      stops: r.stops.map((s) => s.name),
      busCount: countBusesOnRoute(r.code),
    }));

// Admin view.
export const getAdminRoutes = async () => routes.map(copy);

export const saveRoute = async (id, { code, name }) => {
  const newCode = code.trim().toUpperCase();
  const newName = name.trim();
  if (!newCode || !newName) throw new Error('Route code and route name are required.');
  if (routes.some((r) => r.id !== id && r.code === newCode)) {
    throw new Error('A route with this code already exists.');
  }
  if (!id) {
    const route = { id: `route-${Date.now()}`, code: newCode, name: newName, stops: [] };
    routes.push(route);
    return route.id;
  }
  const route = find(id);
  if (!route) throw new Error('Route not found.');
  if (route.code !== newCode) renameBusRoute(route.code, newCode);
  Object.assign(route, { code: newCode, name: newName });
  return id;
};

// index is the stoppage being edited, or null for a new one. order starts at 1.
export const saveStop = async (routeId, index, { name, order, km }) => {
  const route = find(routeId);
  if (!route) throw new Error('Route not found.');
  const stopName = name.trim();
  if (!stopName || order === '' || km === '') throw new Error('Name, order and distance are required.');
  const others = route.stops.filter((_, i) => i !== index);
  const position = Number(order);
  if (!Number.isInteger(position) || position < 1 || position > others.length + 1) {
    throw new Error(`Order must be a whole number from 1 to ${others.length + 1}.`);
  }
  const distance = Number(km);
  if (!Number.isFinite(distance) || distance < 0) throw new Error('Distance must be 0 or more.');
  if (others.some((s) => s.name.toLowerCase() === stopName.toLowerCase())) {
    throw new Error('This route already has a stoppage with that name.');
  }
  const before = others[position - 2];
  const after = others[position - 1];
  if ((before && distance <= before.km) || (after && distance >= after.km)) {
    const range = [before && `more than ${before.km} km`, after && `less than ${after.km} km`].filter(Boolean).join(' and ');
    throw new Error(`At order ${position} the distance must be ${range}.`);
  }
  others.splice(position - 1, 0, { name: stopName, km: distance });
  route.stops = others;
  return position - 1;
};

export const getFavouriteRoutes = async () => Array.from(favourites);

export const saveFavouriteRoute = async (routeId) => {
  favourites.add(routeId);
  return { success: true, routeId };
};

export const removeFavouriteRoute = async (routeId) => {
  favourites.delete(routeId);
  return { success: true, routeId };
};
