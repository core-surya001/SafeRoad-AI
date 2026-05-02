import { useState } from 'react';
import { Loader2, Check } from 'lucide-react';

interface ActionButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export default function ActionButton({ children, onClick }: ActionButtonProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleClick = () => {
    if (onClick) {
      onClick();
      return;
    }
    
    if (status !== 'idle') return;
    
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
      }, 2000);
    }, 1000);
  };

  return (
    <button
      onClick={handleClick}
      disabled={status !== 'idle'}
      style={{
        padding: '6px 12px', background: status === 'success' ? 'var(--accent-green-dim)' : 'var(--bg-tertiary)',
        border: `1px solid ${status === 'success' ? 'var(--accent-green)' : 'var(--border-color)'}`, 
        borderRadius: 8,
        fontSize: 12, color: status === 'success' ? 'var(--accent-green)' : 'var(--text-secondary)', cursor: status === 'idle' ? 'pointer' : 'default',
        transition: 'all 0.2s', fontFamily: 'var(--font-display)',
        display: 'inline-flex', alignItems: 'center', gap: 6
      }}
      onMouseEnter={(e) => {
        if (status === 'idle') {
          e.currentTarget.style.borderColor = 'var(--accent-cyan)';
          e.currentTarget.style.color = 'var(--accent-cyan)';
        }
      }}
      onMouseLeave={(e) => {
        if (status === 'idle') {
          e.currentTarget.style.borderColor = 'var(--border-color)';
          e.currentTarget.style.color = 'var(--text-secondary)';
        }
      }}
    >
      {status === 'loading' && <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} />}
      {status === 'success' && <Check size={14} />}
      {status === 'idle' ? children : status === 'loading' ? 'Processing...' : 'Done'}
    </button>
  );
}
