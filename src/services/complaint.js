import { SAMPLE_COMPLAINTS } from '../data/complaints.js';

// In-memory complaint store (mock). Shared across panels.
const complaints = [...SAMPLE_COMPLAINTS];

export const getComplaints = async () => {
  return [...complaints];
};

export const addComplaint = async ({ bus, type, when, details }) => {
  const newComplaint = {
    id: `cmp-${Date.now()}`,
    bus,
    type,
    when,
    details,
    status: 'Pending',
  };
  complaints.unshift(newComplaint);
  return newComplaint;
};
