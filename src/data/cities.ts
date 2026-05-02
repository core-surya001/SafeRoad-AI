export interface CityData {
  name: string;
  lat: number;
  lng: number;
  count: number;
  severity: 'critical' | 'high' | 'medium' | 'low';
}

export const cities: CityData[] = [
  { name: 'Delhi', lat: 28.6139, lng: 77.2090, count: 18, severity: 'critical' },
  { name: 'Mumbai', lat: 19.0760, lng: 72.8777, count: 15, severity: 'critical' },
  { name: 'Bangalore', lat: 12.9716, lng: 77.5946, count: 12, severity: 'high' },
  { name: 'Chennai', lat: 13.0827, lng: 80.2707, count: 14, severity: 'high' },
  { name: 'Hyderabad', lat: 17.3850, lng: 78.4867, count: 11, severity: 'high' },
  { name: 'Kolkata', lat: 22.5726, lng: 88.3639, count: 13, severity: 'high' },
  { name: 'Pune', lat: 18.5204, lng: 73.8567, count: 9, severity: 'medium' },
  { name: 'Ahmedabad', lat: 23.0225, lng: 72.5714, count: 10, severity: 'medium' },
  { name: 'Jaipur', lat: 26.9124, lng: 75.7873, count: 7, severity: 'medium' },
  { name: 'Lucknow', lat: 26.8467, lng: 80.9462, count: 8, severity: 'medium' },
  { name: 'Kanpur', lat: 26.4499, lng: 80.3319, count: 6, severity: 'medium' },
  { name: 'Nagpur', lat: 21.1458, lng: 79.0882, count: 5, severity: 'low' },
  { name: 'Indore', lat: 22.7196, lng: 75.8577, count: 4, severity: 'low' },
  { name: 'Thane', lat: 19.2183, lng: 72.9781, count: 7, severity: 'medium' },
  { name: 'Bhopal', lat: 23.2599, lng: 77.4126, count: 5, severity: 'low' },
  { name: 'Visakhapatnam', lat: 17.6868, lng: 83.2185, count: 6, severity: 'medium' },
  { name: 'Patna', lat: 25.5941, lng: 85.1376, count: 8, severity: 'medium' },
  { name: 'Vadodara', lat: 22.3072, lng: 73.1812, count: 4, severity: 'low' },
  { name: 'Ghaziabad', lat: 28.6692, lng: 77.4538, count: 9, severity: 'medium' },
  { name: 'Ludhiana', lat: 30.9010, lng: 75.8573, count: 5, severity: 'low' },
  { name: 'Agra', lat: 27.1767, lng: 78.0081, count: 7, severity: 'medium' },
  { name: 'Nashik', lat: 19.9975, lng: 73.7898, count: 4, severity: 'low' },
  { name: 'Ranchi', lat: 23.3441, lng: 85.3096, count: 3, severity: 'low' },
  { name: 'Faridabad', lat: 28.4089, lng: 77.3178, count: 6, severity: 'medium' },
  { name: 'Meerut', lat: 28.9845, lng: 77.7064, count: 5, severity: 'low' },
  { name: 'Rajkot', lat: 22.3039, lng: 70.8022, count: 3, severity: 'low' },
  { name: 'Varanasi', lat: 25.3176, lng: 82.9739, count: 4, severity: 'low' },
  { name: 'Srinagar', lat: 34.0837, lng: 74.7973, count: 2, severity: 'low' },
  { name: 'Aurangabad', lat: 19.8762, lng: 75.3433, count: 3, severity: 'low' },
  { name: 'Dhanbad', lat: 23.7957, lng: 86.4304, count: 2, severity: 'low' },
  { name: 'Amritsar', lat: 31.6340, lng: 74.8723, count: 4, severity: 'low' },
  { name: 'Allahabad', lat: 25.4358, lng: 81.8463, count: 5, severity: 'low' },
  { name: 'Coimbatore', lat: 11.0168, lng: 76.9558, count: 6, severity: 'medium' },
  { name: 'Jabalpur', lat: 23.1815, lng: 79.9864, count: 3, severity: 'low' },
  { name: 'Gwalior', lat: 26.2183, lng: 78.1828, count: 4, severity: 'low' },
  { name: 'Vijayawada', lat: 16.5062, lng: 80.6480, count: 5, severity: 'low' },
  { name: 'Madurai', lat: 9.9252, lng: 78.1198, count: 4, severity: 'low' },
  { name: 'Guwahati', lat: 26.1445, lng: 91.7362, count: 3, severity: 'low' },
  { name: 'Chandigarh', lat: 30.7333, lng: 76.7794, count: 5, severity: 'low' },
  { name: 'Hubli', lat: 15.3647, lng: 75.1240, count: 2, severity: 'low' },
  { name: 'Mysore', lat: 12.2958, lng: 76.6394, count: 3, severity: 'low' },
  { name: 'Tiruchirappalli', lat: 10.7905, lng: 78.7047, count: 2, severity: 'low' },
  { name: 'Salem', lat: 11.6643, lng: 78.1460, count: 3, severity: 'low' },
  { name: 'Thiruvananthapuram', lat: 8.5241, lng: 76.9366, count: 2, severity: 'low' },
  { name: 'Bhubaneswar', lat: 20.2961, lng: 85.8245, count: 4, severity: 'low' },
  { name: 'Mangalore', lat: 12.9141, lng: 74.8560, count: 2, severity: 'low' },
  { name: 'Dehradun', lat: 30.3165, lng: 78.0322, count: 3, severity: 'low' },
  { name: 'Jammu', lat: 32.7266, lng: 74.8570, count: 2, severity: 'low' },
];

export const severityColors = {
  critical: '#f87171',
  high: '#ffb347',
  medium: '#00d4ff',
  low: '#4ade80',
};

export const severityLabels = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};
