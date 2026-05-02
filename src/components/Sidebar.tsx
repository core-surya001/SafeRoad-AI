import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Map, Flame, Sparkles, BarChart3,
  Database, Brain, Settings, HelpCircle,
} from 'lucide-react';

const items = [
  { icon: LayoutDashboard, label: 'Overview', id: '' },
  { icon: Map, label: 'Live Map', id: 'map' },
  { icon: Flame, label: 'Hotspots', id: 'hotspots' },
  { icon: Sparkles, label: 'Predictions', id: 'predictions' },
  { icon: BarChart3, label: 'Analytics', id: 'analytics' },
  { divider: true },
  { icon: Database, label: 'Data Sources', id: 'data' },
  { icon: Settings, label: 'Settings', id: 'settings' },
  { divider: true },
  { icon: HelpCircle, label: 'Help', id: 'help' },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const getActiveId = () => {
    const path = location.pathname.replace('/dashboard', '').replace('/', '');
    return path;
  };
  
  const active = getActiveId();

  return (
    <aside style={{
      position: 'fixed', top: 64, left: 0, width: 240, bottom: 0,
      background: 'var(--bg-secondary)', borderRight: '1px solid var(--border-color)',
      zIndex: 999, display: 'flex', flexDirection: 'column',
      padding: '20px 16px', gap: 8, overflowY: 'auto'
    }}>
      {items.map((item, i) => {
        if ('divider' in item) {
          return <div key={`div-${i}`} style={{ height: 1, background: 'var(--border-color)', margin: '8px 0' }} />;
        }
        const Icon = item.icon;
        const isActive = active === item.id;
        return (
          <div
            key={item.id}
            onClick={() => navigate(`/dashboard${item.id ? '/' + item.id : ''}`)}
            title={item.label}
            style={{
              width: '100%', height: 48, borderRadius: 12, padding: '0 16px',
              display: 'flex', alignItems: 'center', gap: 16,
              cursor: 'pointer', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              color: isActive ? 'var(--accent-cyan)' : 'var(--text-muted)',
              background: isActive ? 'var(--accent-cyan-dim)' : 'transparent',
              position: 'relative',
              fontWeight: 500, fontSize: 15
            }}
          >
            <Icon size={22} />
            <span>{item.label}</span>
            {isActive && (
              <div style={{
                position: 'absolute', left: -16, top: '50%', transform: 'translateY(-50%)',
                width: 3, height: 24, background: 'var(--accent-cyan)', borderRadius: '0 3px 3px 0',
              }} />
            )}
          </div>
        );
      })}
    </aside>
  );
}
