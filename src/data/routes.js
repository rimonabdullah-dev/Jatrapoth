// Sample route data (mock, not official). km = distance from the start of the route.
// A route is shown to passengers once it has at least two stoppages.
export const SAMPLE_ROUTES = [
  {
    id: 'route-a12',
    code: 'A-12',
    name: 'Uttara to Motijheel',
    stops: [
      { name: 'Uttara', km: 0 },
      { name: 'Airport', km: 3 },
      { name: 'Banani', km: 7 },
      { name: 'Mohakhali', km: 8.5 },
      { name: 'Farmgate', km: 14 },
      { name: 'Shahbag', km: 16.5 },
      { name: 'Motijheel', km: 20 },
    ],
  },
  // Sample buses run on B-04, but no stoppages have been entered for it yet.
  { id: 'route-b04', code: 'B-04', name: '', stops: [] },
];
