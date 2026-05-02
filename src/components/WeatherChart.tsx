import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip } from 'chart.js';
import { weatherLabels, weatherData } from '../data/charts';

import { useFilterContext } from '../context/FilterContext';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

export default function WeatherChart() {
  const { dataMultiplier } = useFilterContext();
  
  const data = {
    labels: weatherLabels,
    datasets: [{
      label: 'Accidents',
      data: weatherData.map(v => Math.round(v * dataMultiplier)),
      backgroundColor: ['rgba(74, 222, 128, 0.7)', 'rgba(0, 212, 255, 0.7)', 'rgba(255, 179, 71, 0.7)', 'rgba(255, 107, 157, 0.7)', 'rgba(167, 139, 250, 0.7)'],
      borderColor: ['#4ade80', '#00d4ff', '#ffb347', '#ff6b9d', '#a78bfa'],
      borderWidth: 1,
      borderRadius: 6,
      borderSkipped: false,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#161f33',
        titleColor: '#e8ecf1',
        bodyColor: '#8b9bb4',
        borderColor: '#1e2a42',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
      },
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 11 } } },
      y: { grid: { color: '#1e2a42', drawBorder: false }, ticks: { font: { size: 11 } }, beginAtZero: true },
    },
  };

  return <Bar data={data} options={options} />;
}
