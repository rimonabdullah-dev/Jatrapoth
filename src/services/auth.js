import { SAMPLE_USERS } from '../data/users.js';
import { today } from '../utils/format.js';

// Mock auth. Newly registered accounts live in memory and are lost on refresh.
const users = [...SAMPLE_USERS];

const delay = () => new Promise((resolve) => setTimeout(resolve, 300));

// Never hand the password back to the UI.
const toSession = ({ id, role, fullName, phone, email, companyName }) => ({ id, role, fullName, phone, email, companyName });

const isTaken = (phone, email) =>
  users.some((u) => u.phone === phone || u.email.toLowerCase() === email.toLowerCase());

// Buses are shown to passengers only while their owner is an active, approved owner.
export const isActiveOwner = (id) => {
  const u = users.find((x) => x.id === id);
  return u?.role === 'Owner' && u.status === 'Approved' && (u.access ?? 'Active') === 'Active';
};

// A saved session is kept only if that account still exists and may still log in.
export const getSession = (id) => {
  const u = users.find((x) => x.id === id);
  if (!u || (u.access && u.access !== 'Active') || u.status === 'Pending' || u.status === 'Rejected') return null;
  return toSession(u);
};

export const login = async ({ identifier, password }) => {
  await delay();
  const id = identifier.trim().toLowerCase();
  const found = users.find(
    (u) => (u.email.toLowerCase() === id || u.phone === id) && u.password === password,
  );
  if (!found) throw new Error('Wrong phone/email or password.');
  if (found.access === 'Suspended') {
    throw new Error('Your account is suspended. Please contact the admin.');
  }
  if (found.access === 'Blocked') {
    throw new Error('Your account is blocked.');
  }
  if (found.status === 'Pending') {
    throw new Error('Your owner account is waiting for admin approval.');
  }
  if (found.status === 'Rejected') {
    throw new Error('Your owner account registration was rejected.');
  }
  return toSession(found);
};

export const getPendingOwners = async () =>
  users
    .filter((u) => u.role === 'Owner' && u.status === 'Pending')
    .sort((a, b) => (b.registeredAt || '').localeCompare(a.registeredAt || ''));

export const getUserName = (id) => users.find((u) => u.id === id)?.fullName ?? 'Unknown passenger';

export const approveOwner = async (id) => {
  await delay();
  const found = users.find((u) => u.id === id);
  if (found) found.status = 'Approved';
};

export const rejectOwner = async (id) => {
  await delay();
  const found = users.find((u) => u.id === id);
  if (found) found.status = 'Rejected';
};

export const getAllPassengers = async () => users.filter((u) => u.role === 'Passenger');

// Accounts the admin manages. Waiting or rejected owners are handled on the Approvals screen.
export const getManagedUsers = async () =>
  users
    .filter((u) => u.role === 'Passenger' || (u.role === 'Owner' && u.status === 'Approved'))
    .map(({ id, role, fullName, phone, access = 'Active' }) => ({ id, role, fullName, phone, access }));

export const setUserAccess = async (id, access) => {
  const found = users.find((u) => u.id === id && u.role !== 'Admin');
  if (found) found.access = access;
};

export const setUserRole = async (id, role) => {
  const found = users.find((u) => u.id === id && u.role !== 'Admin');
  if (!found || !['Passenger', 'Owner'].includes(role)) return;
  found.role = role;
  // The admin made this change, so a new owner needs no further approval.
  if (role === 'Owner') found.status = 'Approved';
};

export const updateProfile = async (id, { fullName, phone }) => {
  await delay();
  const found = users.find((u) => u.id === id);
  if (!found) throw new Error('Account not found. Please log in again.');
  if (users.some((u) => u.id !== id && u.phone === phone)) {
    throw new Error('Another account already uses this phone number.');
  }
  found.fullName = fullName;
  found.phone = phone;
  return toSession(found);
};

export const register = async ({ fullName, phone, email, password }) => {
  await delay();
  if (isTaken(phone, email)) throw new Error('An account with this phone or email already exists.');
  const user = { id: `u-${Date.now()}`, role: 'Passenger', fullName, phone, email, password };
  users.push(user);
  return toSession(user);
};

// New owners cannot log in until an admin approves them.
export const registerOwner = async ({ fullName, companyName, phone, email, password }) => {
  await delay();
  if (isTaken(phone, email)) throw new Error('An account with this phone or email already exists.');
  users.push({ id: `u-${Date.now()}`, role: 'Owner', status: 'Pending', registeredAt: today(), fullName, companyName, phone, email, password });
};
