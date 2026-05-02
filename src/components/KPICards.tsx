import { useAnimatedValue } from '../hooks/useAnimatedValue';
import { FileText, Flame, Target, Heart } from 'lucide-react';

interface KPIData {
  label: string;
  value: number;
  suffix?: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  trend: string;
  trendUp: boolean;
  sparkData: number[];
  sparkColor: string;
}

const kpiData: KPIData[] = [
  { label: 'Total Accidents', value: 3332, icon: FileText, iconColor: 'var(--accent-cyan)', iconBg: 'var(--accent-cyan-dim)', trend: '12.4% vs last month', trendUp: false, sparkData: [45, 52, 48, 55, 42, 38, 35, 32, 28, 25], sparkColor: 'rgb(0, 212, 255)' },
  { label: 'Active Hotspots', value: 47, icon: Flame, iconColor: 'var(--accent-magenta)', iconBg: 'var(--accent-magenta-dim)', trend: '8 new this week', trendUp: true, sparkData: [30, 35, 38, 42, 40, 44, 47, 45, 47, 47], sparkColor: 'rgb(255, 107, 157)' },
  { label: 'ML Prediction Accuracy', value: 83, suffix: '%', icon: Target, iconColor: 'var(--accent-amber)', iconBg: 'var(--accent-amber-dim)', trend: '+2.1% model improvement', trendUp: true, sparkData: [75, 76, 77, 78, 79, 80, 81, 82, 83, 83], sparkColor: 'rgb(255, 179, 71)' },
  { label: 'Lives Potentially Saved', value: 156, icon: Heart, iconColor: 'var(--accent-green)', iconBg: 'var(--accent-green-dim)', trend: 'Via early intervention', trendUp: true, sparkData: [80, 95, 110, 125, 135, 142, 148, 152, 155, 156], sparkColor: 'rgb(74, 222, 128)' },
];

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    const w = rect.width, h = rect.height;
    const max = Math.max(...data), min = Math.min(...data);
    const range = max - min || 1;
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    data.forEach((val, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((val - min) / range) * (h - 4) - 2;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = color.replace('rgb', 'rgba').replace(')', ', 0.1)');
    ctx.fill();
  }, [data, color]);

  return <canvas ref={canvasRef} style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 40, opacity: 0.15 }} />;
}

import React from 'react';

function KPICard({ data, index }: { data: KPIData; index: number }) {
  const animatedValue = useAnimatedValue(data.value, 1500 + index * 200);
  const Icon = data.icon;

  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border-color)',
      borderRadius: 16, padding: 20, position: 'relative', overflow: 'hidden',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      animation: `fadeInUp 0.6s ease-out ${0.2 + index * 0.1}s forwards`,
      opacity: 0,
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.borderColor = 'var(--border-hover)';
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = 'var(--shadow-glow)';
      (e.currentTarget.querySelector('.kpi-top-line') as HTMLElement).style.opacity = '1';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.borderColor = 'var(--border-color)';
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'none';
      (e.currentTarget.querySelector('.kpi-top-line') as HTMLElement).style.opacity = '0';
    }}
    >
      <div className="kpi-top-line" style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-magenta))',
        opacity: 0, transition: 'opacity 0.3s',
      }} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <span style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 500 }}>{data.label}</span>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16, background: data.iconBg, color: data.iconColor,
        }}>
          <Icon size={18} />
        </div>
      </div>
      <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-1px', marginBottom: 8 }}>
        {animatedValue.toLocaleString()}{data.suffix || ''}
      </div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 6,
        fontSize: 12, fontFamily: 'var(--font-mono)',
        color: data.trendUp ? 'var(--accent-red)' : 'var(--accent-green)',
      }}>
        <span>{data.trendUp ? '↑' : '↓'}</span>
        <span>{data.trend}</span>
      </div>
      <Sparkline data={data.sparkData} color={data.sparkColor} />
    </div>
  );
}

import { useFilterContext } from '../context/FilterContext';

export default function KPICards() {
  const { dataMultiplier } = useFilterContext();
  return (
    <div className="kpi-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
      {kpiData.map((data, i) => {
        const adjustedData = { ...data, value: Math.round(data.value * dataMultiplier) };
        return <KPICard key={data.label} data={adjustedData} index={i} />;
      })}
    </div>
  );
}
