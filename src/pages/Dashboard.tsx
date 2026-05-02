import BackgroundEffects from '../components/BackgroundEffects';
import AIPredictions from './AIPredictions';
import TopNav from '../components/TopNav';
import Sidebar from '../components/Sidebar';
import FilterBar from '../components/FilterBar';
import KPICards from '../components/KPICards';
import AccidentMap from '../components/AccidentMap';
import HotspotList from '../components/HotspotList';
import TrendChart from '../components/TrendChart';
import SeverityChart from '../components/SeverityChart';
import WeatherChart from '../components/WeatherChart';
import TimeChart from '../components/TimeChart';
import RoadChart from '../components/RoadChart';
import AccidentTable from '../components/AccidentTable';
import Card from '../components/Card';
import ActionButton from '../components/ActionButton';
import {
  Map, Flame, TrendingUp, PieChart, CloudRain, Clock, Milestone,
  FileText, Search, Download, Settings, HelpCircle, Brain, Sparkles, Database
} from 'lucide-react';
import { FilterProvider } from '../context/FilterContext';
import { Routes, Route, Navigate } from 'react-router-dom';

function Overview() {
  return (
    <>
      <div style={{ marginBottom: 28, animation: 'fadeInUp 0.6s ease-out forwards', opacity: 0 }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px', marginBottom: 6 }}>Dashboard Overview</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Real-time accident prediction and hotspot analytics for NHAI & Municipal Authorities</p>
      </div>
      <FilterBar />
      <KPICards />
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 20, marginBottom: 20 }}>
        <Card title="Accident Hotspot Map" icon={<Map size={16} />} iconBg="var(--accent-cyan-dim)" iconColor="var(--accent-cyan)" actions={<><ActionButton>Refresh</ActionButton><ActionButton>Export</ActionButton></>} noPadding delay={0.3}>
          <AccidentMap />
        </Card>
        <Card title="Top Risk Hotspots" icon={<Flame size={16} />} iconBg="var(--accent-magenta-dim)" iconColor="var(--accent-magenta)" actions={<ActionButton>View All</ActionButton>} delay={0.3}>
          <HotspotList />
        </Card>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        <Card title="Accident Trends (2024-2026)" icon={<TrendingUp size={16} />} iconBg="var(--accent-cyan-dim)" iconColor="var(--accent-cyan)" actions={<><ActionButton>Monthly</ActionButton><ActionButton>Weekly</ActionButton></>} delay={0.4}>
          <div style={{ position: 'relative', height: 260 }}><TrendChart /></div>
        </Card>
        <Card title="Severity Distribution" icon={<PieChart size={16} />} iconBg="var(--accent-amber-dim)" iconColor="var(--accent-amber)" delay={0.4}>
          <div style={{ position: 'relative', height: 260 }}><SeverityChart /></div>
        </Card>
      </div>
    </>
  );
}

function LiveMap() {
  return (
    <>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px', marginBottom: 6 }}>Live Accident Map</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Real-time geospatial visualization of accident hotspots</p>
      </div>
      <FilterBar />
      <Card title="Interactive Map" icon={<Map size={16} />} iconBg="var(--accent-cyan-dim)" iconColor="var(--accent-cyan)" actions={<><ActionButton>Refresh</ActionButton><ActionButton>Export</ActionButton></>} noPadding>
        <div style={{ height: 'calc(100vh - 280px)' }}><AccidentMap /></div>
      </Card>
    </>
  );
}

function Hotspots() {
  return (
    <>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px', marginBottom: 6 }}>Risk Hotspots</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Ranked list of the most critical road sections</p>
      </div>
      <FilterBar />
      <Card title="Top Risk Hotspots" icon={<Flame size={16} />} iconBg="var(--accent-magenta-dim)" iconColor="var(--accent-magenta)" actions={<ActionButton>Export Report</ActionButton>}>
        <div style={{ paddingBottom: 20 }}><HotspotList /></div>
      </Card>
    </>
  );
}

function Analytics() {
  return (
    <>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px', marginBottom: 6 }}>Detailed Analytics</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>In-depth breakdown by weather, time, and road conditions</p>
      </div>
      <FilterBar />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        <Card title="Accident Trends (2024-2026)" icon={<TrendingUp size={16} />} iconBg="var(--accent-cyan-dim)" iconColor="var(--accent-cyan)" actions={<><ActionButton>Monthly</ActionButton><ActionButton>Weekly</ActionButton></>}>
          <div style={{ position: 'relative', height: 300 }}><TrendChart /></div>
        </Card>
        <Card title="Severity Distribution" icon={<PieChart size={16} />} iconBg="var(--accent-amber-dim)" iconColor="var(--accent-amber)">
          <div style={{ position: 'relative', height: 300 }}><SeverityChart /></div>
        </Card>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 20 }}>
        <Card title="Weather Impact" icon={<CloudRain size={16} />} iconBg="var(--accent-cyan-dim)" iconColor="var(--accent-cyan)">
          <div style={{ position: 'relative', height: 260 }}><WeatherChart /></div>
        </Card>
        <Card title="Accidents by Time" icon={<Clock size={16} />} iconBg="var(--accent-magenta-dim)" iconColor="var(--accent-magenta)">
          <div style={{ position: 'relative', height: 260 }}><TimeChart /></div>
        </Card>
        <Card title="Road Condition" icon={<Milestone size={16} />} iconBg="var(--accent-green-dim)" iconColor="var(--accent-green)">
          <div style={{ position: 'relative', height: 260 }}><RoadChart /></div>
        </Card>
      </div>
    </>
  );
}

function DataSources() {
  return (
    <>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px', marginBottom: 6 }}>Data Sources & Records</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Browse raw incident reports and external data streams</p>
      </div>
      <FilterBar />
      <Card title="Recent Accident Records" icon={<FileText size={16} />} iconBg="var(--accent-cyan-dim)" iconColor="var(--accent-cyan)" actions={<><ActionButton><span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Search size={14} />Search</span></ActionButton><ActionButton><span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Download size={14} />Download CSV</span></ActionButton></>} noPadding>
        <div style={{ minHeight: 'calc(100vh - 300px)' }}><AccidentTable /></div>
      </Card>
    </>
  );
}

function PlaceholderPage({ title, desc, icon: Icon, color }: any) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 200px)', textAlign: 'center' }}>
      <div style={{ width: 80, height: 80, borderRadius: 20, background: `var(--${color}-dim)`, color: `var(--${color})`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
        <Icon size={40} />
      </div>
      <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 12 }}>{title}</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: 16, maxWidth: 500 }}>{desc}</p>
      <div style={{ marginTop: 32, padding: '12px 24px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 12, color: 'var(--text-muted)' }}>
        Module under active development.
      </div>
    </div>
  );
}

function SettingsPage() {
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', animation: 'fadeInUp 0.6s ease-out' }}>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px', marginBottom: 6 }}>Settings</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Manage your account preferences and application settings.</p>
      </div>
      
      <Card title="Profile Settings" icon={<Settings size={16} />} iconBg="var(--bg-tertiary)" iconColor="var(--text-primary)" delay={0.1}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)' }}>Display Name</label>
            <input type="text" defaultValue="Admin User" style={{ width: '100%', padding: '12px 16px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 8, color: 'var(--text-primary)', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)' }}>Email Address</label>
            <input type="email" defaultValue="admin@saferoad.ai" style={{ width: '100%', padding: '12px 16px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 8, color: 'var(--text-primary)', outline: 'none' }} />
          </div>
          <button style={{ alignSelf: 'flex-start', padding: '10px 20px', background: 'var(--accent-cyan)', color: '#0a0e17', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}>Save Changes</button>
        </div>
      </Card>
      
      <div style={{ marginTop: 24 }}>
        <Card title="Notifications" icon={<Settings size={16} />} iconBg="var(--bg-tertiary)" iconColor="var(--text-primary)" delay={0.2}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>Email Alerts</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Receive daily reports and urgent hotspot alerts.</div>
            </div>
            <input type="checkbox" defaultChecked style={{ cursor: 'pointer', width: 18, height: 18 }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>Push Notifications</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Get instant browser notifications for severe accidents.</div>
            </div>
            <input type="checkbox" defaultChecked style={{ cursor: 'pointer', width: 18, height: 18 }} />
          </div>
        </Card>
      </div>
    </div>
  );
}

function HelpPage() {
  const faqs = [
    { q: "How is the Risk Score calculated?", a: "The Risk Score is computed using a proprietary ML model that analyzes historical accident frequency, real-time traffic volume, current weather conditions, and road geometry." },
    { q: "Can I export the hotspot data?", a: "Yes, you can export the data from the 'Data Sources' page as a CSV file or use the 'Export' buttons on individual maps and lists." },
    { q: "How often does the live map update?", a: "The live map fetches new incident reports every 5 minutes from connected municipal dispatch systems." },
    { q: "Who has access to this dashboard?", a: "Access is restricted to verified personnel from NHAI, local RTOs, and authorized traffic police departments." }
  ];

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', animation: 'fadeInUp 0.6s ease-out' }}>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px', marginBottom: 6 }}>Help & FAQ</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Find answers to common questions and learn how to use the dashboard.</p>
      </div>

      <Card title="Frequently Asked Questions" icon={<HelpCircle size={16} />} iconBg="var(--bg-tertiary)" iconColor="var(--accent-green)" delay={0.1}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ padding: 16, background: 'var(--bg-tertiary)', borderRadius: 12, border: '1px solid var(--border-color)' }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-cyan)' }} />
                {faq.q}
              </h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.5, paddingLeft: 14 }}>{faq.a}</p>
            </div>
          ))}
        </div>
      </Card>

      <div style={{ marginTop: 24 }}>
        <Card title="Contact Support" icon={<HelpCircle size={16} />} iconBg="var(--bg-tertiary)" iconColor="var(--text-primary)" delay={0.2}>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16 }}>Need further assistance? Our technical support team is available 24/7.</p>
          <button style={{ padding: '10px 20px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}>Email Support Team</button>
        </Card>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <FilterProvider>
      <BackgroundEffects />
      <TopNav />
      <Sidebar />

      <main style={{ marginLeft: 240, marginTop: 64, padding: 28, position: 'relative', zIndex: 1, minHeight: 'calc(100vh - 64px)' }}>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/map" element={<LiveMap />} />
          <Route path="/hotspots" element={<Hotspots />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/data" element={<DataSources />} />
          <Route path="/predictions" element={<AIPredictions />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="*" element={<Navigate to="" replace />} />
        </Routes>

        {/* Footer */}
        <div style={{ marginTop: 32, padding: 20, textAlign: 'center', borderTop: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: 12, fontFamily: 'var(--font-mono)' }}>
          SafeRoad AI Dashboard — Built for NHAI & Municipal Traffic Authorities | Data: 3,332 synthetic records (2024-2026) | ML Models: Random Forest · DBSCAN · Gradient Boosting
        </div>
      </main>
    </FilterProvider>
  );
}
