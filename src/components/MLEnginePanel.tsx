import { useEffect, useState } from 'react';
import { TreePine, MapPin, TrendingUp } from 'lucide-react';

const models = [
  { icon: TreePine, name: 'Random Forest Classifier', desc: 'Ensemble learning for accident risk classification', metric: '83%', label: 'Accuracy', color: 'var(--accent-cyan)', bg: 'var(--accent-cyan-dim)' },
  { icon: MapPin, name: 'DBSCAN Clustering', desc: 'Spatial clustering for hotspot detection', metric: '91%', label: 'Silhouette', color: 'var(--accent-magenta)', bg: 'var(--accent-magenta-dim)' },
  { icon: TrendingUp, name: 'Gradient Boosting', desc: 'Time-series forecasting for 7-day predictions', metric: '79%', label: 'MAPE', color: 'var(--accent-amber)', bg: 'var(--accent-amber-dim)' },
];

export default function MLEnginePanel() {
  const [ringOffset, setRingOffset] = useState(440);

  useEffect(() => {
    const timer = setTimeout(() => {
      const circumference = 2 * Math.PI * 70;
      setRingOffset(circumference - 0.83 * circumference);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {models.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.name}
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: 14, background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)', borderRadius: 12,
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--border-hover)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; }}
            >
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, flexShrink: 0, background: m.bg, color: m.color,
              }}>
                <Icon size={20} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{m.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{m.desc}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 20, fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--accent-green)' }}>{m.metric}</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{m.label}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', padding: 20 }}>
        <div style={{ position: 'relative', width: 160, height: 160 }}>
          <svg width="160" height="160" style={{ transform: 'rotate(-90deg)' }}>
            <defs>
              <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#00d4ff' }} />
                <stop offset="100%" style={{ stopColor: '#ff6b9d' }} />
              </linearGradient>
            </defs>
            <circle cx="80" cy="80" r="70" fill="none" stroke="var(--bg-tertiary)" strokeWidth="10" />
            <circle
              cx="80" cy="80" r="70" fill="none" stroke="url(#ringGradient)" strokeWidth="10"
              strokeLinecap="round" strokeDasharray="440" strokeDashoffset={ringOffset}
              style={{ transition: 'stroke-dashoffset 2s ease-out' }}
            />
          </svg>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
            <div style={{
              fontSize: 36, fontWeight: 700, fontFamily: 'var(--font-mono)',
              background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-magenta))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>83%</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Overall Accuracy</div>
          </div>
        </div>
      </div>
    </div>
  );
}
