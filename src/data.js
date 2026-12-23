export const bins = [
  { id: 'BIN-001', location: 'Main Gate', area: 'North Campus', level: 92, status: 'Critical', updated: '2 min ago', type: 'General waste' },
  { id: 'BIN-002', location: 'Food Court', area: 'Central Campus', level: 76, status: 'Warning', updated: '4 min ago', type: 'Wet waste' },
  { id: 'BIN-003', location: 'Library Block', area: 'East Campus', level: 38, status: 'Normal', updated: '5 min ago', type: 'Dry waste' },
  { id: 'BIN-004', location: 'Sports Complex', area: 'South Campus', level: 84, status: 'Critical', updated: '1 min ago', type: 'General waste' },
  { id: 'BIN-005', location: 'Admin Building', area: 'West Campus', level: 21, status: 'Normal', updated: '8 min ago', type: 'Dry waste' },
  { id: 'BIN-006', location: 'Hostel Entrance', area: 'North Campus', level: 58, status: 'Normal', updated: '3 min ago', type: 'Wet waste' },
]

export const weeklyData = [
  { day: 'Mon', collected: 34, target: 40 },
  { day: 'Tue', collected: 42, target: 40 },
  { day: 'Wed', collected: 31, target: 40 },
  { day: 'Thu', collected: 48, target: 40 },
  { day: 'Fri', collected: 39, target: 40 },
  { day: 'Sat', collected: 55, target: 45 },
  { day: 'Sun', collected: 28, target: 35 },
]

export const alerts = [
  { id: 1, title: 'Bin almost full', detail: 'BIN-001 · Main Gate has reached 92% capacity.', time: '2 min ago', severity: 'critical' },
  { id: 2, title: 'Collection required', detail: 'BIN-004 · Sports Complex is above the 80% threshold.', time: '12 min ago', severity: 'critical' },
  { id: 3, title: 'Bin nearing capacity', detail: 'BIN-002 · Food Court has reached 76% capacity.', time: '28 min ago', severity: 'warning' },
]