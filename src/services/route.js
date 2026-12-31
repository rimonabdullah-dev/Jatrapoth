// Route management service stub.
import { SAMPLE_ROUTES } from '../data/routes.js';

export const getRoutes = async () => SAMPLE_ROUTES;
export const getRouteById = async (id) => SAMPLE_ROUTES.find((r) => r.id === id) || null;
export const getFavouriteRoutes = async () => [];
export const saveFavouriteRoute = async (routeId) => ({ success: true, routeId });
export const removeFavouriteRoute = async (routeId) => ({ success: true, routeId });
