import { SAMPLE_BUSES } from '../data/buses.js';
import { isActiveOwner } from './auth.js';

// In-memory bus store (mock). Changes are lost on page refresh.
const buses = SAMPLE_BUSES.map((b) => ({ ...b }));

const isRunning = (b) => b.status === 'Approved' && isActiveOwner(b.ownerId);

// Passengers only see approved buses that have a route and an active owner.
export const getBuses = async () => buses.filter((b) => isRunning(b) && b.route);

export const findBus = (id) => buses.find((b) => b.id === id);

// Every bus the owner ever had, including decommissioned ones (for history).
export const getAllOwnerBuses = async (ownerId) => buses.filter((b) => b.ownerId === ownerId);

export const getOwnerBuses = async (ownerId) =>
  (await getAllOwnerBuses(ownerId)).filter((b) => b.status !== 'Decommissioned');

export const addBus = async (ownerId, { name, registration, route }) => {
  const wanted = registration.toUpperCase();
  const existing = buses.find((b) => b.registration.toUpperCase() === wanted);
  if (existing) {
    // The owner may send their own rejected or decommissioned bus for approval again.
    if (existing.ownerId !== ownerId || !['Rejected', 'Decommissioned'].includes(existing.status)) {
      throw new Error('A bus with this registration number already exists.');
    }
    Object.assign(existing, { name, route, status: 'Pending' });
    return existing;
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

// Approved buses of active owners (the admin dashboard count).
export const getActiveBuses = async () => buses.filter(isRunning);

export const resubmitBus = async (ownerId, busId) => {
  const bus = findBus(busId);
  if (!bus || bus.ownerId !== ownerId || bus.status !== 'Rejected') throw new Error('Bus not found.');
  bus.status = 'Pending';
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

export const countBusesOnRoute = (code) => buses.filter((b) => b.route === code && isRunning(b)).length;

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
