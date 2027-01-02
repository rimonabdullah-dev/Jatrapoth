// Mock accounts for frontend testing only. A real backend will replace these.
export const SAMPLE_USERS = [
  { id: 'u-1', role: 'Passenger', fullName: 'Sample Passenger', phone: '01700000001', email: 'passenger@example.com', password: 'passenger123' },
  { id: 'u-2', role: 'Owner', status: 'Approved', companyName: 'Sample Paribahan', fullName: 'Sample Owner One', phone: '01700000002', email: 'owner@example.com', password: 'owner123' },
  { id: 'u-4', role: 'Owner', status: 'Pending', companyName: 'Demo Transport', registeredAt: '2026-12-24', fullName: 'Sample Owner Two', phone: '01700000004', email: 'owner2@example.com', password: 'owner123' },
  { id: 'u-5', role: 'Owner', status: 'Approved', companyName: 'City Sample Lines', fullName: 'Sample Owner Four', phone: '01700000005', email: 'owner4@example.com', password: 'owner123' },
  { id: 'u-6', role: 'Owner', status: 'Pending', companyName: 'Sample Transport', registeredAt: '2026-12-25', fullName: 'Sample Owner Three', phone: '01700000006', email: 'owner3@example.com', password: 'owner123' },
  // Author of the sample harassment complaint. Suspended, so this account cannot log in.
  { id: 'u-x', role: 'Passenger', fullName: 'Demo User A', access: 'Suspended', phone: '01700000007', email: 'demo.a@example.com', password: 'passenger123' },
  { id: 'u-7', role: 'Passenger', fullName: 'Demo User B', access: 'Blocked', phone: '01700000008', email: 'demo.b@example.com', password: 'passenger123' },
  { id: 'u-3', role: 'Admin', fullName: 'Sample Admin', phone: '01700000003', email: 'admin@example.com', password: 'admin123' },
];
