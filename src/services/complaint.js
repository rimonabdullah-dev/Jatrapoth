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

export const getAllComplaints = async () => complaints.map(withBus);

export const markEvidenceVerified = async (id) => {
  const complaint = complaints.find((c) => c.id === id);
  if (complaint) complaint.evidenceVerified = true;
};

export const updateResolutionNote = async (id, note) => {
  const complaint = complaints.find((c) => c.id === id);
  if (complaint) complaint.resolutionNote = note;
};

export const updateComplaintStatus = async (id, status) => {
  const complaint = complaints.find((c) => c.id === id);
  if (complaint) complaint.status = status;
};
