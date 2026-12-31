// Fare rules (mock). Keep configurable; NOT official BRTA rates.
// Keys are canonical "from-to" route pairs.
export const SAMPLE_FARES = {
  'Uttara-Farmgate': { distance: 14, perKm: 2.50, minimum: 10, fare: 35 },
  'Uttara-Motijheel': { distance: 18, perKm: 2.50, minimum: 10, fare: 45 },
  'Farmgate-Motijheel': { distance: 6, perKm: 2.00, minimum: 10, fare: 12 },
  'Mirpur-Farmgate': { distance: 10, perKm: 2.50, minimum: 10, fare: 25 },
  'Banani-Motijheel': { distance: 8, perKm: 2.50, minimum: 10, fare: 20 },
  'Mohakhali-Farmgate': { distance: 5, perKm: 2.00, minimum: 10, fare: 10 },
  'Airport-Uttara': { distance: 12, perKm: 2.50, minimum: 10, fare: 30 },
};
