export interface ForecastData {
  day: string;
  icon: string;
  risk: 'critical' | 'high' | 'medium' | 'low';
  count: number;
  label: string;
}

export const forecastData: ForecastData[] = [
  { day: 'Mon', icon: '☀️', risk: 'medium', count: 12, label: 'Predicted' },
  { day: 'Tue', icon: '🌤️', risk: 'high', count: 18, label: 'Predicted' },
  { day: 'Wed', icon: '🌧️', risk: 'critical', count: 24, label: 'Predicted' },
  { day: 'Thu', icon: '⛈️', risk: 'critical', count: 22, label: 'Predicted' },
  { day: 'Fri', icon: '🌦️', risk: 'high', count: 16, label: 'Predicted' },
  { day: 'Sat', icon: '☁️', risk: 'medium', count: 14, label: 'Predicted' },
  { day: 'Sun', icon: '☀️', risk: 'low', count: 8, label: 'Predicted' },
];
