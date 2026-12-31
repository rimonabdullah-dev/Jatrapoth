import { SAMPLE_ROUTES } from '../data/routes.js';
import { ROUTE_STOPS } from '../data/fares.js';

const ROUTE_STOP_NAMES = ROUTE_STOPS.map((s) => s.name);

const favourites = new Set();

export const getRoutes = async () =>
  SAMPLE_ROUTES.map((route) => ({ ...route, stops: [...ROUTE_STOP_NAMES] }));

export const getRouteById = async (id) => {
  const route = SAMPLE_ROUTES.find((r) => r.id === id);
  return route ? { ...route, stops: [...ROUTE_STOP_NAMES] } : null;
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
