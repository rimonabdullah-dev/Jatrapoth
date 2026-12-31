import { SAMPLE_USERS } from '../data/users.js';

// Mock auth. Newly registered accounts live in memory and are lost on refresh.
const users = [...SAMPLE_USERS];

const delay = () => new Promise((resolve) => setTimeout(resolve, 300));

// Never hand the password back to the UI.
const toSession = ({ id, role, fullName, phone, email }) => ({ id, role, fullName, phone, email });

export const login = async ({ identifier, password }) => {
  await delay();
  const id = identifier.trim().toLowerCase();
  const found = users.find(
    (u) => (u.email.toLowerCase() === id || u.phone === id) && u.password === password,
  );
  if (!found) throw new Error('Wrong phone/email or password.');
  return toSession(found);
};

export const register = async ({ fullName, phone, email, password }) => {
  await delay();
  const exists = users.some(
    (u) => u.phone === phone || u.email.toLowerCase() === email.toLowerCase(),
  );
  if (exists) throw new Error('An account with this phone or email already exists.');
  const user = { id: `u-${Date.now()}`, role: 'Passenger', fullName, phone, email, password };
  users.push(user);
  return toSession(user);
};
