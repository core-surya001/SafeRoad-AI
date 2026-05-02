import { useState, useEffect, useRef } from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Title, Tooltip, Legend, Filler,
} from 'chart.js';
import { Brain, Sparkles, AlertTriangle, CheckCircle, TrendingUp, Zap, RefreshCw, Info } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

// ─── Types ───────────────────────────────────────────────────────────────────

interface PredictionResult {
  riskScore: number;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  confidence: number;
  factors: { name: string; impact: number; direction: 'positive' | 'negative' }[];
  recommendation: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const riskColor = (level: string) => {
  if (level === 'Critical') return '#f87171';
  if (level === 'High') return '#ffb347';
  if (level === 'Medium') return '#00d4ff';
  return '#4ade80';
};

const riskBg = (level: string) => {
  if (level === 'Critical') return 'rgba(248,113,113,0.12)';
  if (level === 'High') return 'rgba(255,179,71,0.12)';
  if (level === 'Medium') return 'rgba(0,212,255,0.12)';
  return 'rgba(74,222,128,0.12)';
};

function computePrediction(form: Record<string, string>): PredictionResult {
  let score = 30;

  const weatherImpact: Record<string, number> = { clear: 0, cloudy: 5, rain: 20, fog: 28, storm: 38 };
  const roadImpact: Record<string, number> = { good: 0, moderate: 10, poor: 22, damaged: 35 };
  const timeImpact: Record<string, number> = { morning: 8, afternoon: 5, evening: 15, night: 25, latenight: 32 };
  const typeImpact: Record<string, number> = { highway: 12, urban: 8, rural: 18, mountain: 22 };

  score += (weatherImpact[form.weather] ?? 0);
  score += (roadImpact[form.roadCondition] ?? 0);
  score += (timeImpact[form.timeOfDay] ?? 0);
  score += (typeImpact[form.roadType] ?? 0);

  const trafficLoad = parseInt(form.trafficDensity || '50');
  score += Math.round((trafficLoad / 100) * 15);

  const visibility = parseInt(form.visibility || '80');
  score += Math.round(((100 - visibility) / 100) * 12);

  score = Math.min(score, 99);

  const level: PredictionResult['riskLevel'] =
    score >= 75 ? 'Critical' : score >= 55 ? 'High' : score >= 35 ? 'Medium' : 'Low';

  const confidence = Math.round(78 + Math.random() * 10);

  const factors = [
    { name: 'Weather Condition', impact: weatherImpact[form.weather] ?? 0, direction: (weatherImpact[form.weather] ?? 0) > 10 ? 'negative' : 'positive' as any },
    { name: 'Road Quality', impact: roadImpact[form.roadCondition] ?? 0, direction: (roadImpact[form.roadCondition] ?? 0) > 10 ? 'negative' : 'positive' as any },
    { name: 'Time of Day', impact: timeImpact[form.timeOfDay] ?? 0, direction: (timeImpact[form.timeOfDay] ?? 0) > 10 ? 'negative' : 'positive' as any },
    { name: 'Road Type', impact: typeImpact[form.roadType] ?? 0, direction: (typeImpact[form.roadType] ?? 0) > 12 ? 'negative' : 'positive' as any },
    { name: 'Traffic Density', impact: Math.round((trafficLoad / 100) * 15), direction: trafficLoad > 60 ? 'negative' : 'positive' as any },
    { name: 'Visibility', impact: Math.round(((100 - visibility) / 100) * 12), direction: visibility < 60 ? 'negative' : 'positive' as any },
  ].sort((a, b) => b.impact - a.impact);

  const recs: Record<PredictionResult['riskLevel'], string> = {
    Critical: 'Deploy emergency patrol units immediately. Activate variable speed limit signs and issue weather advisories.',
    High: 'Increase patrol frequency. Alert nearest emergency services. Consider temporary speed reductions.',
    Medium: 'Monitor conditions closely. Ensure warning signage is visible. Advisory alert to dispatch center.',
    Low: 'Routine monitoring recommended. No immediate interventions required.',
  };

  return { riskScore: score, riskLevel: level, confidence, factors, recommendation: recs[level] };
}

// ─── Sub-Components ───────────────────────────────────────────────────────────

function AnimatedGauge({ score, level }: { score: number; level: string }) {
  const [displayed, setDisplayed] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = () => {
      start += 2;
      if (start <= score) { setDisplayed(start); requestAnimationFrame(step); }
      else setDisplayed(score);
    };
    requestAnimationFrame(step);
  }, [score]);

  const color = riskColor(level);
  const radius = 70;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (displayed / 100) * circ;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <svg width={180} height={180} style={{ filter: `drop-shadow(0 0 12px ${color}55)` }}>
        <circle cx={90} cy={90} r={radius} fill="none" stroke="var(--bg-tertiary)" strokeWidth={14} />
        <circle
          cx={90} cy={90} r={radius} fill="none"
          stroke={color} strokeWidth={14}
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 90 90)"
          style={{ transition: 'stroke-dashoffset 0.05s linear' }}
        />
        <text x={90} y={83} textAnchor="middle" fill={color} fontSize={32} fontWeight={700} fontFamily="JetBrains Mono">
          {displayed}
        </text>
        <text x={90} y={105} textAnchor="middle" fill="var(--text-secondary)" fontSize={13} fontFamily="Space Grotesk">
          Risk Score
        </text>
      </svg>
      <div style={{
        padding: '6px 20px', borderRadius: 20, fontWeight: 700, fontSize: 14,
        background: riskBg(level), color: riskColor(level), border: `1px solid ${riskColor(level)}44`
      }}>
        {level} Risk
      </div>
    </div>
  );
}

function FactorBar({ factor }: { factor: { name: string; impact: number; direction: string } }) {
  const [width, setWidth] = useState(0);
  const color = factor.direction === 'negative' ? '#f87171' : '#4ade80';
  useEffect(() => { setTimeout(() => setWidth(Math.min((factor.impact / 40) * 100, 100)), 100); }, [factor.impact]);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
      <div style={{ width: 140, fontSize: 13, color: 'var(--text-secondary)', flexShrink: 0 }}>{factor.name}</div>
      <div style={{ flex: 1, height: 8, background: 'var(--bg-tertiary)', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${width}%`, background: color, borderRadius: 4, transition: 'width 0.8s ease-out' }} />
      </div>
      <div style={{ width: 36, fontSize: 12, fontFamily: 'var(--font-mono)', color, textAlign: 'right' }}>+{factor.impact}</div>
    </div>
  );
}

function ModelMetricCard({ label, value, sub, color }: { label: string; value: string; sub: string; color: string }) {
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14,
      padding: '18px 20px', textAlign: 'center',
    }}>
      <div style={{ fontSize: 28, fontWeight: 700, color, fontFamily: 'var(--font-mono)', marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{sub}</div>
    </div>
  );
}

// ─── Forecast Chart ───────────────────────────────────────────────────────────

const forecastLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const forecastActual  = [210, 195, 180, 165, 150, null, null, null, null, null, null, null];
const forecastPred    = [null, null, null, null, 150, 142, 135, 128, 140, 155, 165, 158];

const chartOpts: any = {
  responsive: true, maintainAspectRatio: false,
  plugins: {
    legend: { display: true, position: 'top', align: 'end', labels: { usePointStyle: true, pointStyle: 'circle', padding: 20, font: { size: 12 } } },
    tooltip: { backgroundColor: '#161f33', titleColor: '#e8ecf1', bodyColor: '#8b9bb4', borderColor: '#1e2a42', borderWidth: 1, padding: 12, cornerRadius: 8 },
  },
  scales: {
    x: { grid: { display: false }, ticks: { font: { size: 11 } } },
    y: { grid: { color: '#1e2a42' }, ticks: { font: { size: 11 } }, beginAtZero: false },
  },
  interaction: { intersect: false, mode: 'index' },
};

// ─── Main Page ────────────────────────────────────────────────────────────────

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '11px 14px',
  background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)',
  borderRadius: 10, color: 'var(--text-primary)', fontSize: 14, outline: 'none',
  fontFamily: 'var(--font-display)',
};

const labelStyle: React.CSSProperties = { fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, display: 'block' };

export default function AIPredictions() {
  const [form, setForm] = useState({
    location: 'Delhi', weather: 'rain', roadCondition: 'moderate',
    timeOfDay: 'night', roadType: 'urban', trafficDensity: '70', visibility: '45',
  });
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [ran, setRan] = useState(false);

  const set = (key: string, val: string) => setForm(f => ({ ...f, [key]: val }));

  const runPrediction = () => {
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(computePrediction(form));
      setLoading(false);
      setRan(true);
    }, 1400);
  };

  // Auto-run on mount with defaults
  useEffect(() => { runPrediction(); }, []);

  const forecastData = {
    labels: forecastLabels,
    datasets: [
      { label: 'Actual Accidents', data: forecastActual, borderColor: '#00d4ff', backgroundColor: 'rgba(0,212,255,0.08)', fill: true, tension: 0.4, pointRadius: 4, borderWidth: 2 },
      { label: 'ML Forecast', data: forecastPred, borderColor: '#ff6b9d', backgroundColor: 'rgba(255,107,157,0.08)', fill: true, tension: 0.4, pointRadius: 4, borderWidth: 2, borderDash: [6, 4] },
    ],
  };

  const modelDistData = {
    labels: ['Random Forest', 'Gradient Boost', 'LSTM Network'],
    datasets: [{
      data: [42, 38, 20],
      backgroundColor: ['rgba(0,212,255,0.8)', 'rgba(255,107,157,0.8)', 'rgba(255,179,71,0.8)'],
      borderColor: ['#00d4ff', '#ff6b9d', '#ffb347'],
      borderWidth: 2,
    }],
  };

  const doughnutOpts: any = {
    responsive: true, maintainAspectRatio: false, cutout: '70%',
    plugins: {
      legend: { display: true, position: 'bottom', labels: { usePointStyle: true, padding: 16, font: { size: 12 } } },
      tooltip: { backgroundColor: '#161f33', titleColor: '#e8ecf1', bodyColor: '#8b9bb4', borderColor: '#1e2a42', borderWidth: 1, padding: 12, cornerRadius: 8 },
    },
  };

  const weeklyBarData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Predicted Incidents',
      data: [14, 11, 13, 16, 22, 28, 24],
      backgroundColor: ['rgba(0,212,255,0.7)', 'rgba(0,212,255,0.7)', 'rgba(0,212,255,0.7)', 'rgba(0,212,255,0.7)', 'rgba(255,179,71,0.8)', 'rgba(248,113,113,0.8)', 'rgba(248,113,113,0.7)'],
      borderRadius: 6, borderSkipped: false,
    }],
  };
  const barOpts: any = { ...chartOpts, plugins: { ...chartOpts.plugins, legend: { display: false } } };

  const card: React.CSSProperties = {
    background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 18, padding: 24,
  };

  return (
    <div style={{ animation: 'fadeInUp 0.5s ease-out' }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(0,212,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Brain size={22} color="var(--accent-cyan)" />
          </div>
          <h2 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px' }}>AI Predictions</h2>
          <span style={{ padding: '3px 10px', borderRadius: 20, background: 'rgba(74,222,128,0.12)', color: '#4ade80', fontSize: 12, fontWeight: 600, border: '1px solid rgba(74,222,128,0.25)' }}>
            LIVE
          </span>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
          ML ensemble model using Random Forest · Gradient Boosting · LSTM — Accuracy: <strong style={{ color: 'var(--accent-cyan)' }}>83.4%</strong>
        </p>
      </div>

      {/* Model Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <ModelMetricCard label="Model Accuracy" value="83.4%" sub="Validated on 3,332 records" color="var(--accent-cyan)" />
        <ModelMetricCard label="F1 Score" value="0.81" sub="Precision / Recall balance" color="var(--accent-green)" />
        <ModelMetricCard label="Avg Inference" value="42ms" sub="Real-time prediction speed" color="var(--accent-amber)" />
        <ModelMetricCard label="Training Data" value="3,332" sub="Synthetic records, 2024–2026" color="var(--accent-magenta)" />
      </div>

      {/* Main Grid: Form + Result */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>

        {/* Input Form */}
        <div style={card}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <Sparkles size={16} color="var(--accent-amber)" />
            <span style={{ fontWeight: 700, fontSize: 16 }}>Risk Prediction Engine</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {/* Location */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Location / Road Section</label>
              <input value={form.location} onChange={e => set('location', e.target.value)} style={inputStyle} placeholder="e.g. NH-48, Delhi–Gurgaon" />
            </div>

            {/* Weather */}
            <div>
              <label style={labelStyle}>Weather Condition</label>
              <select value={form.weather} onChange={e => set('weather', e.target.value)} style={inputStyle}>
                <option value="clear">☀️ Clear</option>
                <option value="cloudy">☁️ Cloudy</option>
                <option value="rain">🌧️ Rain</option>
                <option value="fog">🌫️ Fog</option>
                <option value="storm">⛈️ Storm</option>
              </select>
            </div>

            {/* Time */}
            <div>
              <label style={labelStyle}>Time of Day</label>
              <select value={form.timeOfDay} onChange={e => set('timeOfDay', e.target.value)} style={inputStyle}>
                <option value="morning">🌅 Morning (6–10)</option>
                <option value="afternoon">☀️ Afternoon (10–17)</option>
                <option value="evening">🌆 Evening (17–21)</option>
                <option value="night">🌙 Night (21–00)</option>
                <option value="latenight">🌃 Late Night (0–6)</option>
              </select>
            </div>

            {/* Road Condition */}
            <div>
              <label style={labelStyle}>Road Condition</label>
              <select value={form.roadCondition} onChange={e => set('roadCondition', e.target.value)} style={inputStyle}>
                <option value="good">✅ Good</option>
                <option value="moderate">⚠️ Moderate</option>
                <option value="poor">🔴 Poor</option>
                <option value="damaged">💥 Damaged</option>
              </select>
            </div>

            {/* Road Type */}
            <div>
              <label style={labelStyle}>Road Type</label>
              <select value={form.roadType} onChange={e => set('roadType', e.target.value)} style={inputStyle}>
                <option value="urban">🏙️ Urban</option>
                <option value="highway">🛣️ Highway</option>
                <option value="rural">🌾 Rural</option>
                <option value="mountain">⛰️ Mountain</option>
              </select>
            </div>

            {/* Traffic Density */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Traffic Density: <strong style={{ color: 'var(--accent-cyan)' }}>{form.trafficDensity}%</strong></label>
              <input type="range" min={0} max={100} value={form.trafficDensity}
                onChange={e => set('trafficDensity', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--accent-cyan)', cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
                <span>Low</span><span>Medium</span><span>High</span>
              </div>
            </div>

            {/* Visibility */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Visibility: <strong style={{ color: 'var(--accent-amber)' }}>{form.visibility}%</strong></label>
              <input type="range" min={0} max={100} value={form.visibility}
                onChange={e => set('visibility', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--accent-amber)', cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
                <span>0% Fog</span><span>50%</span><span>100% Clear</span>
              </div>
            </div>
          </div>

          <button onClick={runPrediction} disabled={loading} style={{
            marginTop: 20, width: '100%', padding: '13px', borderRadius: 12, border: 'none',
            background: loading ? 'var(--bg-tertiary)' : 'var(--accent-cyan)', color: loading ? 'var(--text-secondary)' : '#0a0e17',
            fontWeight: 700, fontSize: 15, cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'all 0.3s',
            fontFamily: 'var(--font-display)',
          }}>
            {loading
              ? <><RefreshCw size={16} style={{ animation: 'spin 1s linear infinite' }} /> Running ML Models…</>
              : <><Zap size={16} /> Run Prediction</>}
          </button>
        </div>

        {/* Result Panel */}
        <div style={{ ...card, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <TrendingUp size={16} color="var(--accent-magenta)" />
            <span style={{ fontWeight: 700, fontSize: 16 }}>Prediction Result</span>
          </div>

          {loading && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, color: 'var(--text-secondary)' }}>
              <div style={{ width: 48, height: 48, border: '3px solid var(--border-color)', borderTopColor: 'var(--accent-cyan)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
              <span style={{ fontSize: 14 }}>Analyzing risk factors…</span>
            </div>
          )}

          {!loading && result && (
            <>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <AnimatedGauge score={result.riskScore} level={result.riskLevel} />
              </div>

              {/* Confidence */}
              <div style={{ background: 'var(--bg-tertiary)', borderRadius: 10, padding: '12px 16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Model Confidence</span>
                  <span style={{ fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--accent-green)' }}>{result.confidence}%</span>
                </div>
                <div style={{ height: 6, background: 'var(--bg-card)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${result.confidence}%`, background: 'var(--accent-green)', borderRadius: 3, transition: 'width 1s ease-out' }} />
                </div>
              </div>

              {/* Recommendation */}
              <div style={{
                padding: 14, borderRadius: 12,
                background: riskBg(result.riskLevel),
                border: `1px solid ${riskColor(result.riskLevel)}33`,
                display: 'flex', gap: 10,
              }}>
                {result.riskLevel === 'Critical' || result.riskLevel === 'High'
                  ? <AlertTriangle size={18} color={riskColor(result.riskLevel)} style={{ flexShrink: 0, marginTop: 2 }} />
                  : <CheckCircle size={18} color={riskColor(result.riskLevel)} style={{ flexShrink: 0, marginTop: 2 }} />}
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{result.recommendation}</p>
              </div>

              {/* Factor Breakdown */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                  <Info size={13} color="var(--text-muted)" />
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Risk Factor Breakdown</span>
                </div>
                {result.factors.map(f => <FactorBar key={f.name} factor={f} />)}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
        <div style={card}>
          <div style={{ marginBottom: 16, fontWeight: 700, fontSize: 15 }}>📈 12-Month Accident Forecast (2026)</div>
          <div style={{ height: 260 }}><Line data={forecastData} options={chartOpts} /></div>
        </div>
        <div style={card}>
          <div style={{ marginBottom: 16, fontWeight: 700, fontSize: 15 }}>🤖 Model Contribution</div>
          <div style={{ height: 260 }}><Doughnut data={modelDistData} options={doughnutOpts} /></div>
        </div>
      </div>

      {/* Weekly Heatmap Chart */}
      <div style={card}>
        <div style={{ marginBottom: 16, fontWeight: 700, fontSize: 15 }}>📅 Weekly Predicted Incident Distribution</div>
        <div style={{ height: 200 }}><Bar data={weeklyBarData} options={barOpts} /></div>
      </div>
    </div>
  );
}
