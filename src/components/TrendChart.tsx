import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement,
  Title, Tooltip, Legend, Filler,
} from 'chart.js';
import { trendLabels, trendActual, trendPredicted } from '../data/charts';

import { useFilterContext } from '../context/FilterContext';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function TrendChart() {
  const { dataMultiplier } = useFilterContext();
  
  const data = {
    labels: trendLabels,
    datasets: [
      {
        label: 'Accidents',
        data: trendActual.map(v => v !== null ? Math.round(v * dataMultiplier) : null),
        borderColor: '#00d4ff',
        backgroundColor: 'rgba(0, 212, 255, 0.08)',
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: '#00d4ff',
        pointBorderColor: '#0a0e17',
        pointBorderWidth: 2,
        borderWidth: 2,
      },
      {
        label: 'Predicted',
        data: trendPredicted.map(v => v !== null ? Math.round(v * dataMultiplier) : null),
        borderColor: '#ff6b9d',
        backgroundColor: 'rgba(255, 107, 157, 0.08)',
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: '#ff6b9d',
        pointBorderColor: '#0a0e17',
        pointBorderWidth: 2,
        borderWidth: 2,
        borderDash: [5, 5],
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top' as const,
        align: 'end' as const,
        labels: { usePointStyle: true, pointStyle: 'circle' as const, padding: 20, font: { size: 12 } },
      },
      tooltip: {
        backgroundColor: '#161f33',
        titleColor: '#e8ecf1',
        bodyColor: '#8b9bb4',
        borderColor: '#1e2a42',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: true,
      },
    },
    scales: {
      x: { grid: { display: false }, ticks: { maxTicksLimit: 8, font: { size: 11 } } },
      y: { grid: { color: '#1e2a42', drawBorder: false }, ticks: { font: { size: 11 } }, beginAtZero: true },
    },
    interaction: { intersect: false, mode: 'index' as const },
  };

  return <Line data={data} options={options} />;
}
