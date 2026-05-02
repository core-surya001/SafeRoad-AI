import type { ReactNode, CSSProperties } from 'react';

interface CardProps {
  title: string;
  icon: ReactNode;
  iconBg: string;
  iconColor: string;
  actions?: ReactNode;
  children: ReactNode;
  noPadding?: boolean;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}

export default function Card({ title, icon, iconBg, iconColor, actions, children, noPadding, className, delay = 0, style }: CardProps) {
  return (
    <div
      className={className}
      style={{
        background: 'var(--bg-card)', border: '1px solid var(--border-color)',
        borderRadius: 16, overflow: 'hidden', transition: 'all 0.3s',
        animation: `fadeInUp 0.6s ease-out ${delay}s forwards`, opacity: 0,
        ...style,
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--border-hover)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; }}
    >
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '18px 20px', borderBottom: '1px solid var(--border-color)',
      }}>
        <div style={{ fontSize: 15, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, background: iconBg, color: iconColor,
          }}>
            {icon}
          </div>
          {title}
        </div>
        {actions && <div style={{ display: 'flex', gap: 8 }}>{actions}</div>}
      </div>
      <div style={noPadding ? undefined : { padding: 20 }}>
        {children}
      </div>
    </div>
  );
}
