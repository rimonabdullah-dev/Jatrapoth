// Sample route data (mock). Replace with API calls later.
export const SAMPLE_ROUTES = [
  {
    id: 'A-12',
    name: 'A-12',
    busCount: 3,
    from: 'Uttara',
    to: 'Motijheel',
    stops: ['Uttara', 'Airport', 'Banani', 'Mohakhali', 'Farmgate', 'Shahbag', 'Motijheel'],
  },
];

export const getRoutes = async () => SAMPLE_ROUTES;
export const getRouteById = async (id) => SAMPLE_ROUTES.find((r) => r.id === id) || null;
export const getFavouriteRoutes = async () => [];
export const saveFavouriteRoute = async (routeId) => ({ success: true, routeId });
export const removeFavouriteRoute = async (routeId) => ({ success: true, routeId });
