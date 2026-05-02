import { useState, useRef, useEffect } from 'react';
import { useClock } from '../hooks/useClock';
import { Shield, Radio, User, Settings, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TopNav() {
  const time = useClock();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, height: 64,
      background: 'var(--glass-bg)', backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--glass-border)', zIndex: 1000,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 32px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 36, height: 36,
          background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-magenta))',
          borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative', overflow: 'hidden',
        }}>
          <Shield size={20} color="white" />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.2) 100%)',
          }} />
        </div>
        <div>
          <h1 style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.5px', lineHeight: 1.2 }}>SafeRoad AI</h1>
          <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.5px' }}>
            SMART ACCIDENT PREDICTION & HOTSPOT ANALYTICS
          </span>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '6px 14px', background: 'var(--accent-green-dim)',
          border: '1px solid rgba(74, 222, 128, 0.2)', borderRadius: 20,
          fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--accent-green)',
        }}>
          <Radio size={14} style={{ animation: 'pulse 2s ease-in-out infinite' }} />
          <span>LIVE DATA FEED</span>
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-secondary)' }}>{time}</div>
        <div style={{ position: 'relative' }} ref={dropdownRef}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-magenta))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontWeight: 600, cursor: 'pointer',
            border: '2px solid var(--border-color)', transition: 'border-color 0.3s',
          }} onClick={() => setDropdownOpen(!dropdownOpen)}>NH</div>

          {dropdownOpen && (
            <div style={{
              position: 'absolute', top: 48, right: 0, width: 200,
              background: 'var(--bg-card)', border: '1px solid var(--border-color)',
              borderRadius: 12, padding: 8, boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
              display: 'flex', flexDirection: 'column', gap: 4, zIndex: 1000,
              animation: 'fadeInUp 0.2s ease-out',
            }}>
              <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-color)', marginBottom: 4 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>Admin User</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>admin@saferoad.ai</div>
              </div>
              <button
                onClick={() => { setDropdownOpen(false); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
                  background: 'transparent', border: 'none', color: 'var(--text-primary)',
                  borderRadius: 8, cursor: 'pointer', textAlign: 'left', transition: 'background 0.2s',
                  fontSize: 14, fontWeight: 500
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-tertiary)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <User size={16} /> Profile
              </button>
              <button
                onClick={() => { setDropdownOpen(false); navigate('/dashboard/settings'); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
                  background: 'transparent', border: 'none', color: 'var(--text-primary)',
                  borderRadius: 8, cursor: 'pointer', textAlign: 'left', transition: 'background 0.2s',
                  fontSize: 14, fontWeight: 500
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-tertiary)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <Settings size={16} /> Settings
              </button>
              <button
                onClick={() => { setDropdownOpen(false); navigate('/login'); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
                  background: 'transparent', border: 'none', color: 'var(--accent-magenta)',
                  borderRadius: 8, cursor: 'pointer', textAlign: 'left', transition: 'background 0.2s',
                  fontSize: 14, fontWeight: 500
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--accent-magenta-dim)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
