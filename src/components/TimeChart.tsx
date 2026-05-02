import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler } from 'chart.js';
import { timeLabels, timeData } from '../data/charts';

import { useFilterContext } from '../context/FilterContext';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

export default function TimeChart() {
  const { dataMultiplier } = useFilterContext();
  
  const data = {
    labels: timeLabels,
    datasets: [{
      label: 'Accidents',
      data: timeData.map(v => Math.round(v * dataMultiplier)),
      borderColor: '#ff6b9d',
      backgroundColor: 'rgba(255, 107, 157, 0.08)',
      fill: true,
      tension: 0.4,
      pointRadius: 4,
      pointBackgroundColor: '#ff6b9d',
      pointBorderColor: '#0a0e17',
      pointBorderWidth: 2,
      borderWidth: 2,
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
      y: { grid: { color: '#1e2a42', drawBorder: false }, ticks: { font: { size: 11 } } },
    },
  };

  return <Line data={data} options={options} />;
}
