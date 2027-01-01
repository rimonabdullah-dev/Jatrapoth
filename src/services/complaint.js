import { SAMPLE_COMPLAINTS } from '../data/complaints.js';
import { findBus, getAllOwnerBuses } from './bus.js';

// In-memory complaint store (mock). Lost on page refresh.
const complaints = [...SAMPLE_COMPLAINTS];

const withBus = (complaint) => ({
  ...complaint,
  bus: findBus(complaint.busId),
});

export const getComplaints = async (passengerId) =>
  complaints.filter((c) => c.passengerId === passengerId).map(withBus);

export const getOwnerComplaints = async (ownerId) => {
  const busIds = (await getAllOwnerBuses(ownerId)).map((b) => b.id);
  return complaints.filter((c) => busIds.includes(c.busId)).map(withBus);
};

export const addComplaint = async ({ passengerId, busId, type, when, details, evidence }) => {
  const complaint = {
    id: `cmp-${Date.now()}`,
    passengerId,
    busId,
    type,
    when,
    details,
    evidence,
    status: 'Pending',
  };
  complaints.unshift(complaint);
  return withBus(complaint);
};
