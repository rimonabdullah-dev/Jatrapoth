// Sample bus data (mock). Replace with API calls later.
// status: 'Approved' | 'Pending' | 'Rejected' | 'Decommissioned'
export const BUS_ROUTES = ['A-12', 'B-04'];

export const SAMPLE_BUSES = [
  { id: 'bus-1', ownerId: 'u-2', name: 'Sample Paribahan', route: 'A-12', registration: 'REG-SAMPLE-001', status: 'Approved' },
  { id: 'bus-2', ownerId: 'u-2', name: 'Sample Paribahan', route: 'B-04', registration: 'REG-SAMPLE-002', status: 'Approved' },
  { id: 'bus-3', ownerId: 'u-2', name: 'Sample Paribahan', route: 'A-12', registration: 'REG-SAMPLE-003', status: 'Pending' },
  { id: 'bus-5', ownerId: 'u-5', name: 'City Sample Lines', route: 'B-04', registration: 'REG-SAMPLE-005', status: 'Pending' },
  { id: 'bus-6', ownerId: 'u-5', name: 'City Sample Lines', route: '', registration: 'REG-SAMPLE-006', status: 'Pending' },
];
