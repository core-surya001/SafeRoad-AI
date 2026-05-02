import { accidentRecords } from '../data/accidents';
import { severityColors } from '../data/cities';
import { useFilterContext } from '../context/FilterContext';

export default function AccidentTable() {
  const { dataMultiplier } = useFilterContext();
  const displayRecords = [...accidentRecords]
    .sort(() => Math.random() - 0.5) // Shuffle randomly to simulate filter changes
    .slice(0, Math.max(5, Math.floor(accidentRecords.length * dataMultiplier)));

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {['ID', 'Location', 'Date & Time', 'Severity', 'Weather', 'Road Condition', 'Vehicles', 'Casualties', 'Zone'].map((h) => (
              <th key={h} style={{
                textAlign: 'left', padding: '12px 16px', fontSize: 11, color: 'var(--text-muted)',
                textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600,
                borderBottom: '1px solid var(--border-color)', cursor: 'pointer', whiteSpace: 'nowrap',
                transition: 'color 0.2s',
              }} onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }} onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {displayRecords.map((rec) => (
            <tr key={rec.id} style={{ transition: 'background 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-tertiary)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}>
              <td style={{ padding: '14px 16px', fontSize: 13, borderBottom: '1px solid var(--border-color)', fontWeight: 600, color: 'var(--text-primary)' }}>{rec.id}</td>
              <td style={{ padding: '14px 16px', fontSize: 13, borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                {rec.location}
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Highway Corridor</div>
              </td>
              <td style={{ padding: '14px 16px', fontSize: 13, borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>{rec.datetime}</td>
              <td style={{ padding: '14px 16px', fontSize: 13, borderBottom: '1px solid var(--border-color)' }}>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                  padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600,
                  textTransform: 'uppercase', letterSpacing: '0.5px',
                  background: `${severityColors[rec.severity]}20`,
                  color: severityColors[rec.severity],
                  border: `1px solid ${severityColors[rec.severity]}30`,
                }}>
                  {rec.severity}
                </span>
              </td>
              <td style={{ padding: '14px 16px', fontSize: 13, borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>{rec.weather}</td>
              <td style={{ padding: '14px 16px', fontSize: 13, borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>{rec.road}</td>
              <td style={{ padding: '14px 16px', fontSize: 13, borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>{rec.vehicles}</td>
              <td style={{ padding: '14px 16px', fontSize: 13, borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>{rec.casualties}</td>
              <td style={{ padding: '14px 16px', fontSize: 13, borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>{rec.zone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
