export interface AccidentRecord {
  id: string;
  location: string;
  datetime: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  weather: string;
  road: string;
  vehicles: number;
  casualties: number;
  zone: string;
}

export const accidentRecords: AccidentRecord[] = [
  { id: 'ACC-3332', location: 'NH-44, Delhi-Jaipur Highway', datetime: '2026-04-30 18:45', severity: 'critical', weather: 'Rainy', road: 'Wet', vehicles: 4, casualties: 2, zone: 'North' },
  { id: 'ACC-3331', location: 'Outer Ring Road, Bangalore', datetime: '2026-04-30 16:20', severity: 'high', weather: 'Clear', road: 'Good', vehicles: 3, casualties: 1, zone: 'South' },
  { id: 'ACC-3330', location: 'Eastern Express Highway, Mumbai', datetime: '2026-04-30 14:10', severity: 'medium', weather: 'Clear', road: 'Fair', vehicles: 2, casualties: 0, zone: 'West' },
  { id: 'ACC-3329', location: 'VIP Road, Kolkata', datetime: '2026-04-30 12:35', severity: 'high', weather: 'Foggy', road: 'Poor', vehicles: 3, casualties: 1, zone: 'East' },
  { id: 'ACC-3328', location: 'NH-65, Hyderabad-Vijayawada', datetime: '2026-04-30 10:55', severity: 'critical', weather: 'Rainy', road: 'Under Repair', vehicles: 5, casualties: 3, zone: 'South' },
  { id: 'ACC-3327', location: 'Sardar Patel Road, Chennai', datetime: '2026-04-30 09:15', severity: 'medium', weather: 'Clear', road: 'Good', vehicles: 2, casualties: 0, zone: 'South' },
  { id: 'ACC-3326', location: 'MG Road, Pune', datetime: '2026-04-30 07:40', severity: 'low', weather: 'Clear', road: 'Good', vehicles: 1, casualties: 0, zone: 'West' },
  { id: 'ACC-3325', location: 'NH-8, Ahmedabad-Vadodara', datetime: '2026-04-29 22:30', severity: 'high', weather: 'Foggy', road: 'Poor', vehicles: 3, casualties: 1, zone: 'West' },
];
