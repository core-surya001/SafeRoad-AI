import { MapContainer, TileLayer, CircleMarker, Popup, ZoomControl } from 'react-leaflet';
import { cities, severityColors, severityLabels } from '../data/cities';
import { useFilterContext } from '../context/FilterContext';

export default function AccidentMap() {
  const { dataMultiplier } = useFilterContext();
  
  return (
    <div style={{ height: 480, width: '100%', position: 'relative' }}>
      <MapContainer
        center={[20.5937, 78.9629]}
        zoom={5}
        zoomControl={false}
        attributionControl={false}
        style={{ height: '100%', width: '100%', background: 'var(--bg-secondary)', borderRadius: '0 0 16px 16px' }}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          maxZoom={19}
        />
        <ZoomControl position="bottomleft" />
        {cities.map((city) => {
          const count = Math.round(city.count * dataMultiplier);
          const radius = count * 1.5 + 4;
          const color = severityColors[city.severity];
          return (
            <CircleMarker
              key={city.name}
              center={[city.lat, city.lng]}
              radius={radius}
              pathOptions={{
                fillColor: color,
                color: color,
                weight: 2,
                opacity: 0.8,
                fillOpacity: 0.6,
              }}
            >
              <Popup>
                <div style={{ fontFamily: 'var(--font-display)', minWidth: 180 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8, color: '#e8ecf1' }}>{city.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: color }} />
                    <span style={{ fontSize: 13, color: '#8b9bb4' }}>{severityLabels[city.severity]} Risk</span>
                  </div>
                  <div style={{ fontSize: 13, color: '#8b9bb4', marginBottom: 4 }}>
                    Accidents: <strong style={{ color: '#e8ecf1' }}>{count}</strong>
                  </div>
                  <div style={{ fontSize: 11, color: '#4a5a78', fontFamily: 'var(--font-mono)' }}>
                    Lat: {city.lat.toFixed(2)}, Lng: {city.lng.toFixed(2)}
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
      <div style={{
        position: 'absolute', bottom: 20, right: 20,
        background: 'var(--glass-bg)', backdropFilter: 'blur(10px)',
        border: '1px solid var(--glass-border)', borderRadius: 12,
        padding: '14px 18px', zIndex: 400,
      }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 10, fontWeight: 600 }}>Risk Levels</div>
        {[
          { color: '#f87171', label: 'Critical (>15 accidents)' },
          { color: '#ffb347', label: 'High (8-15 accidents)' },
          { color: '#00d4ff', label: 'Medium (3-7 accidents)' },
          { color: '#4ade80', label: 'Low (1-2 accidents)' },
        ].map((item) => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, fontSize: 12, color: 'var(--text-secondary)' }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: item.color }} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
