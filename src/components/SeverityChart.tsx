import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { severityData, severityLabels } from '../data/charts';

import { useFilterContext } from '../context/FilterContext';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function SeverityChart() {
  const { dataMultiplier } = useFilterContext();
  
  const data = {
    labels: severityLabels,
    datasets: [{
      data: severityData.map(v => Math.round(v * dataMultiplier)),
      backgroundColor: ['#f87171', '#ffb347', '#00d4ff', '#4ade80'],
      borderColor: '#161f33',
      borderWidth: 3,
      hoverOffset: 8,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: {
        position: 'right' as const,
        labels: { padding: 20, usePointStyle: true, pointStyle: 'circle' as const, font: { size: 12 } },
      },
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
  };

  return <Doughnut data={data} options={options} />;
}
