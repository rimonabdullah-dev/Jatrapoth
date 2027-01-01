// Sample complaint data (mock). Shared across panels.
export const COMPLAINT_TYPES = ['Overcharging', 'Harassment', 'Rash driving', 'Other'];

export const COMPLAINT_STATUSES = ['Pending', 'Reviewed', 'Resolved'];

export const SAMPLE_COMPLAINTS = [
  {
    id: 'cmp-3',
    passengerId: 'u-x', // another passenger
    busId: 'bus-2',
    type: 'Harassment',
    when: '2026-12-23T18:00',
    details: 'Sample complaint: a passenger was spoken to rudely.',
    evidence: null,
    status: 'Reviewed',
  },
  {
    id: 'cmp-1',
    passengerId: 'u-1',
    busId: 'bus-1',
    type: 'Overcharging',
    when: '2026-12-24T10:30',
    details: 'Sample complaint: the conductor asked for more than the listed fare.',
    evidence: null,
    status: 'Reviewed',
  },
  {
    id: 'cmp-2',
    passengerId: 'u-1',
    busId: 'bus-1',
    type: 'Rash driving',
    when: '2026-12-10T14:15',
    details: 'Sample complaint: the bus was driven dangerously.',
    evidence: null,
    status: 'Resolved',
  },
];
