import { SAMPLE_BUSES } from '../data/buses.js';

// In-memory bus store (mock). Changes are lost on page refresh.
const buses = SAMPLE_BUSES.map((b) => ({ ...b }));

// Passengers only see approved buses that have a route.
export const getBuses = async () => buses.filter((b) => b.status === 'Approved' && b.route);

export const findBus = (id) => buses.find((b) => b.id === id);

// Every bus the owner ever had, including decommissioned ones (for history).
export const getAllOwnerBuses = async (ownerId) => buses.filter((b) => b.ownerId === ownerId);

export const getOwnerBuses = async (ownerId) =>
  (await getAllOwnerBuses(ownerId)).filter((b) => b.status !== 'Decommissioned');

export const addBus = async (ownerId, { name, registration, route }) => {
  const wanted = registration.toUpperCase();
  if (buses.some((b) => b.registration.toUpperCase() === wanted)) {
    throw new Error('A bus with this registration number already exists.');
  }
  const bus = { id: `bus-${Date.now()}`, ownerId, name, registration: wanted, route, status: 'Pending' };
  buses.push(bus);
  return bus;
};

export const decommissionBus = async (ownerId, busId) => {
  const bus = findBus(busId);
  if (!bus || bus.ownerId !== ownerId) throw new Error('Bus not found.');
  bus.status = 'Decommissioned';
};

export const getPendingBuses = async () => buses.filter((b) => b.status === 'Pending');

export const approveBus = async (id) => {
  const bus = findBus(id);
  if (bus) bus.status = 'Approved';
};

export const rejectBus = async (id) => {
  const bus = findBus(id);
  if (bus) bus.status = 'Rejected';
};

export const getAllBuses = async () => [...buses];

export const countBusesOnRoute = (code) => buses.filter((b) => b.route === code && b.status === 'Approved').length;

export const renameBusRoute = (from, to) => {
  buses.filter((b) => b.route === from).forEach((b) => {
    b.route = to;
  });
};

// Only the owner's own approved buses can be edited.
export const getEditableBus = async (ownerId, busId) => {
  const bus = findBus(busId);
  return bus && bus.ownerId === ownerId && bus.status === 'Approved' ? { ...bus } : null;
};

// Changing the registration number or route sends the bus back for approval.
export const updateBus = async (ownerId, busId, { name, registration, route }) => {
  if (!(await getEditableBus(ownerId, busId))) throw new Error('Bus not found.');
  const wanted = registration.toUpperCase();
  if (buses.some((b) => b.id !== busId && b.registration.toUpperCase() === wanted)) {
    throw new Error('A bus with this registration number already exists.');
  }
  const bus = findBus(busId);
  const needsApproval = bus.registration.toUpperCase() !== wanted || bus.route !== route;
  Object.assign(bus, { name, registration: wanted, route });
  if (needsApproval) bus.status = 'Pending';
  return { needsApproval };
};
