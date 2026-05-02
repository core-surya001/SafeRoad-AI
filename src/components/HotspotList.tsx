import { useState, useEffect } from 'react';
import { cities, severityColors, severityLabels } from '../data/cities';
import { useFilterContext } from '../context/FilterContext';

export default function HotspotList() {
  const { dataMultiplier } = useFilterContext();
  const [animatedBars, setAnimatedBars] = useState<number[]>([]);
  const sortedCities = [...cities]
    .map(city => ({ ...city, count: Math.round(city.count * dataMultiplier) }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  useEffect(() => {
    const timers = sortedCities.map((_, i) =>
      setTimeout(() => {
        setAnimatedBars((prev) => {
          const next = [...prev];
          next[i] = 1;
          return next;
        });
      }, 300 + i * 100)
    );
    return () => timers.forEach(clearTimeout);
  }, [dataMultiplier]);

  return (
    <div style={{ maxHeight: 420, overflowY: 'auto' }}>
      {sortedCities.map((city, index) => {
        const riskPct = Math.min((city.count / (20 * dataMultiplier)) * 100, 100);
        const riskColor = severityColors[city.severity];
        const isAnimated = animatedBars[index] === 1;

        return (
          <div
            key={city.name}
            style={{
              display: 'flex', alignItems: 'flex-start', gap: 14,
              padding: 14, borderRadius: 12, marginBottom: 8,
              transition: 'all 0.3s', cursor: 'pointer',
              border: '1px solid transparent',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--bg-tertiary)';
              e.currentTarget.style.borderColor = 'var(--border-color)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = 'transparent';
            }}
          >
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-mono)', flexShrink: 0,
              background: `var(--accent-${city.severity}-dim)`,
              color: riskColor,
            }}>
              {index + 1}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {city.name}
              </div>
              <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--text-muted)' }}>
                <span>{city.count} accidents</span>
                <span>•</span>
                <span>{severityLabels[city.severity]}</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
              <div style={{ width: 60, height: 4, background: 'var(--bg-tertiary)', borderRadius: 2, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', borderRadius: 2, background: riskColor,
                  width: isAnimated ? `${riskPct}%` : '0%',
                  transition: 'width 1s ease-out',
                }} />
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, fontFamily: 'var(--font-mono)', color: riskColor }}>
                {riskPct.toFixed(0)}%
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
