import { Globe, Building2, CalendarDays, CloudRain, AlertTriangle } from 'lucide-react';
import { useFilterContext } from '../context/FilterContext';

const filters = [
  { key: 'region', icon: Globe, options: ['All Regions', 'North Zone', 'South Zone', 'East Zone', 'West Zone'] },
  { key: 'city', icon: Building2, options: ['All Cities', 'Delhi NCR', 'Mumbai', 'Bangalore', 'Chennai', 'Hyderabad'] },
  { key: 'timeRange', icon: CalendarDays, options: ['Last 30 Days', 'Last 7 Days', 'Last 90 Days', '2024-2026'] },
  { key: 'weather', icon: CloudRain, options: ['All Weather', 'Clear', 'Rainy', 'Foggy'] },
  { key: 'severity', icon: AlertTriangle, options: ['All Severity', 'Critical', 'High', 'Medium', 'Low'] },
];

export default function FilterBar() {
  const { filters: contextFilters, setFilter } = useFilterContext();

  return (
    <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', animation: 'fadeInUp 0.6s ease-out 0.1s forwards', opacity: 0 }}>
      {filters.map((f, i) => {
        const Icon = f.icon;
        const currentVal = contextFilters[f.key as keyof typeof contextFilters];
        const isActive = currentVal !== f.options[0];
        
        return (
          <div
            key={i}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '8px 16px', background: isActive ? 'var(--accent-cyan-dim)' : 'var(--bg-card)',
              border: `1px solid ${isActive ? 'rgba(0, 212, 255, 0.3)' : 'var(--border-color)'}`,
              borderRadius: 10, fontSize: 13, color: isActive ? 'var(--accent-cyan)' : 'var(--text-secondary)',
              transition: 'all 0.3s', fontFamily: 'var(--font-display)',
            }}
          >
            <Icon size={16} />
            <select
              value={currentVal}
              onChange={(e) => setFilter(f.key as any, e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'inherit', fontFamily: 'inherit', fontSize: 'inherit', cursor: 'pointer', outline: 'none' }}
              onClick={(e) => e.stopPropagation()}
            >
              {f.options.map((opt) => (
                <option key={opt} value={opt} style={{ background: 'var(--bg-card)', color: 'var(--text-primary)' }}>{opt}</option>
              ))}
            </select>
          </div>
        );
      })}
    </div>
  );
}
