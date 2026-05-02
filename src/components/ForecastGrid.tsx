import { forecastData } from '../data/forecast';
import { severityColors } from '../data/cities';

export default function ForecastGrid() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 10 }}>
      {forecastData.map((f) => {
        const color = severityColors[f.risk];
        return (
          <div
            key={f.day}
            style={{
              background: 'var(--bg-tertiary)',
              border: `1px solid ${f.risk === 'low' ? 'var(--border-color)' : `${color}40`}`,
              borderRadius: 12, padding: '14px 8px', textAlign: 'center',
              transition: 'all 0.3s', cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-hover)';
              e.currentTarget.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = f.risk === 'low' ? 'var(--border-color)' : `${color}40`;
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>{f.day}</div>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{f.icon}</div>
            <div style={{
              fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 6,
              display: 'inline-block', marginBottom: 6,
              background: `${color}20`, color: color,
            }}>
              {f.risk.toUpperCase()}
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, fontFamily: 'var(--font-mono)', color }}>{f.count}</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{f.label}</div>
          </div>
        );
      })}
    </div>
  );
}
