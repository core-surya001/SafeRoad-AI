import { Shield, BarChart3, Zap, ArrowRight, UserPlus, LogIn, ChevronRight, Map as MapIcon, Brain, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import BackgroundEffects from '../components/BackgroundEffects';

export default function Landing() {
  return (
    <div style={{ minHeight: '100vh', overflowX: 'hidden' }}>
      <BackgroundEffects />
      
      {/* Navbar */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: 80,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 8%', zIndex: 100, backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--glass-border)', background: 'rgba(10, 14, 23, 0.7)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: 'linear-gradient(135deg, var(--accent-cyan), #00a0ff)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(0, 212, 255, 0.3)',
          }}>
            <Shield size={24} color="#0a0e17" />
          </div>
          <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.5px' }}>
            SafeRoad <span style={{ color: 'var(--accent-cyan)' }}>AI</span>
          </span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <Link to="/login" style={{
            textDecoration: 'none', color: 'var(--text-primary)', fontSize: 15, fontWeight: 500,
            display: 'flex', alignItems: 'center', gap: 6, transition: 'color 0.3s'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-cyan)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
          >
            <LogIn size={18} /> Admin Login
          </Link>
          <Link to="/signup" style={{
            textDecoration: 'none', background: 'var(--accent-cyan)', color: '#0a0e17',
            padding: '10px 24px', borderRadius: 10, fontSize: 15, fontWeight: 600,
            display: 'flex', alignItems: 'center', gap: 8, transition: 'transform 0.3s, box-shadow 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 212, 255, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
          >
            <UserPlus size={18} /> Join Platform
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        padding: '180px 8% 100px', display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 60,
        alignItems: 'center', position: 'relative'
      }}>
        <div style={{ animation: 'fadeInUp 0.8s ease-out' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px',
            background: 'var(--accent-cyan-dim)', border: '1px solid var(--accent-cyan)',
            borderRadius: 100, color: 'var(--accent-cyan)', fontSize: 13, fontWeight: 600,
            marginBottom: 24, textTransform: 'uppercase', letterSpacing: '1px'
          }}>
            <Zap size={14} fill="var(--accent-cyan)" /> Next-Gen Road Safety Infrastructure
          </div>
          <h1 style={{
            fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 800, lineHeight: 1.1,
            letterSpacing: '-2px', marginBottom: 24, background: 'linear-gradient(to right, #fff, #8b9bb4)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>
            Predicting Accidents <br />
            Before They <span style={{ color: 'var(--accent-magenta)', WebkitTextFillColor: 'var(--accent-magenta)' }}>Happen.</span>
          </h1>
          <p style={{
            fontSize: 20, color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 600,
            marginBottom: 40
          }}>
            Leveraging advanced Machine Learning to identify high-risk hotspots, analyze weather impact, and provide real-time safety insights for NHAI and municipal authorities.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <Link to="/signup" style={{
              textDecoration: 'none', background: 'var(--accent-cyan)', color: '#0a0e17',
              padding: '16px 36px', borderRadius: 12, fontSize: 18, fontWeight: 700,
              display: 'flex', alignItems: 'center', gap: 10, transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 212, 255, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              Get Started <ArrowRight size={20} />
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ display: 'flex', marginLeft: 10 }}>
                {[1, 2, 3, 4].map(i => (
                  <div key={i} style={{
                    width: 40, height: 40, borderRadius: '50%', border: '2px solid var(--bg-primary)',
                    marginLeft: -10, background: `hsl(${200 + i * 20}, 70%, 50%)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700
                  }}>U{i}</div>
                ))}
              </div>
              <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                Trusted by <strong style={{ color: '#fff' }}>50+</strong> Municipalities
              </div>
            </div>
          </div>
        </div>

        <div style={{
          position: 'relative', animation: 'fadeInUp 1s ease-out',
          display: 'flex', justifyContent: 'center'
        }}>
          <div style={{
            width: '100%', maxWidth: 450, height: 500, borderRadius: 24,
            background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--bg-primary) 100%)',
            border: '1px solid var(--border-color)', position: 'relative', overflow: 'hidden',
            boxShadow: '0 40px 100px rgba(0,0,0,0.5)'
          }}>
            <div style={{ padding: 24, borderBottom: '1px solid var(--border-color)', display: 'flex', gap: 8 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f56' }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#27c93f' }} />
            </div>
            <div style={{ padding: 30 }}>
              <div style={{ fontSize: 12, color: 'var(--accent-cyan)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>$ ml-engine --status</div>
              <div style={{ fontSize: 14, color: 'var(--text-primary)', marginBottom: 20, fontFamily: 'var(--font-mono)' }}>Training complete. Hotspots identified: 42</div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { label: 'Risk Accuracy', value: '98.4%', color: 'var(--accent-cyan)' },
                  { label: 'Data Points', value: '3,332', color: 'var(--accent-magenta)' },
                  { label: 'Response Time', value: '12ms', color: 'var(--accent-green)' }
                ].map(stat => (
                  <div key={stat.label} style={{ background: 'var(--bg-tertiary)', padding: 16, borderRadius: 12, border: '1px solid var(--border-color)' }}>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>{stat.label}</div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: stat.color }}>{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Floating elements */}
          <div style={{
            position: 'absolute', top: -20, right: -20, width: 100, height: 100,
            background: 'var(--accent-magenta-dim)', borderRadius: 20, backdropFilter: 'blur(10px)',
            border: '1px solid var(--accent-magenta)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            animation: 'floatGlow 4s infinite ease-in-out'
          }}>
            <Activity size={40} color="var(--accent-magenta)" />
          </div>
          <div style={{
            position: 'absolute', bottom: 40, left: -40, width: 80, height: 80,
            background: 'var(--accent-cyan-dim)', borderRadius: 20, backdropFilter: 'blur(10px)',
            border: '1px solid var(--accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            animation: 'floatGlow 5s infinite reverse ease-in-out'
          }}>
            <Brain size={32} color="var(--accent-cyan)" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '100px 8%', position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <h2 style={{ fontSize: 48, fontWeight: 800, marginBottom: 20 }}>Core Features</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 18, maxWidth: 700, margin: '0 auto' }}>
            Built with state-of-the-art technology to ensure road safety and data-driven decision making.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30 }}>
          {[
            {
              icon: <MapIcon size={32} />,
              title: "Geospatial Analysis",
              desc: "Identify high-risk accident hotspots with precision mapping and spatial clustering algorithms.",
              color: 'var(--accent-cyan)'
            },
            {
              icon: <Brain size={32} />,
              title: "Predictive Modeling",
              desc: "ML models like Random Forest and DBSCAN predict potential accident trends based on historical data.",
              color: 'var(--accent-magenta)'
            },
            {
              icon: <Activity size={32} />,
              title: "Real-time Metrics",
              desc: "Monitor safety KPIs, weather impacts, and road conditions through an interactive live dashboard.",
              color: 'var(--accent-green)'
            }
          ].map((feature, idx) => (
            <div key={idx} style={{
              padding: 40, background: 'var(--bg-card)', borderRadius: 24, border: '1px solid var(--border-color)',
              transition: 'all 0.3s', cursor: 'default'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.borderColor = feature.color;
              e.currentTarget.style.boxShadow = `0 20px 40px ${feature.color}15`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'var(--border-color)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              <div style={{
                width: 64, height: 64, borderRadius: 16, background: `${feature.color}15`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: feature.color,
                marginBottom: 24
              }}>
                {feature.icon}
              </div>
              <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why SafeRoad Section */}
      <section style={{ padding: '100px 8%', background: 'var(--bg-secondary)', position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 42, fontWeight: 800, marginBottom: 30 }}>Why SafeRoad <span style={{ color: 'var(--accent-cyan)' }}>AI?</span></h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {[
                { title: 'Data-Driven Decisions', desc: 'Replace guesswork with actual data insights for infrastructure planning.' },
                { title: 'Resource Optimization', desc: 'Deploy patrol units and emergency services where they are needed most.' },
                { title: 'Citizen Safety', desc: 'Directly contribute to reducing road fatalities through preventative measures.' }
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: 20 }}>
                  <div style={{ marginTop: 4 }}>
                    <div style={{
                      width: 24, height: 24, borderRadius: '50%', background: 'var(--accent-cyan)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <ChevronRight size={16} color="#0a0e17" />
                    </div>
                  </div>
                  <div>
                    <h4 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{item.title}</h4>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative' }}>
             <div style={{
               padding: 40, background: 'var(--bg-card)', borderRadius: 32, border: '1px solid var(--border-color)',
               boxShadow: '0 30px 60px rgba(0,0,0,0.3)'
             }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 30 }}>
                  <h4 style={{ fontSize: 20, fontWeight: 700 }}>Impact Analysis</h4>
                  <div style={{ padding: '4px 12px', background: 'var(--accent-green-dim)', borderRadius: 20, color: 'var(--accent-green)', fontSize: 12, fontWeight: 700 }}>LIVE STATS</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                  {[
                    { label: 'Hotspot Reduction', value: '34%', progress: 65, color: 'var(--accent-cyan)' },
                    { label: 'Response Accuracy', value: '92%', progress: 85, color: 'var(--accent-magenta)' },
                    { label: 'Saved Lives (Est.)', value: '124', progress: 45, color: 'var(--accent-amber)' }
                  ].map((stat, idx) => (
                    <div key={idx}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14 }}>
                        <span style={{ color: 'var(--text-secondary)' }}>{stat.label}</span>
                        <span style={{ fontWeight: 700 }}>{stat.value}</span>
                      </div>
                      <div style={{ height: 8, background: 'var(--bg-tertiary)', borderRadius: 10, overflow: 'hidden' }}>
                        <div style={{ width: `${stat.progress}%`, height: '100%', background: stat.color, borderRadius: 10 }} />
                      </div>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '120px 8%', textAlign: 'center' }}>
        <div style={{
          padding: '80px 40px', background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--bg-secondary) 100%)',
          borderRadius: 40, border: '1px solid var(--border-color)', position: 'relative', overflow: 'hidden'
        }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 style={{ fontSize: 48, fontWeight: 800, marginBottom: 24 }}>Ready to make roads safer?</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 20, maxWidth: 600, margin: '0 auto 40px' }}>
              Join the growing network of traffic authorities using AI to protect their citizens.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 20 }}>
              <Link to="/signup" style={{
                textDecoration: 'none', background: 'var(--accent-cyan)', color: '#0a0e17',
                padding: '16px 40px', borderRadius: 12, fontSize: 18, fontWeight: 700, transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              >
                Sign Up Now
              </Link>
              <Link to="/login" style={{
                textDecoration: 'none', border: '1px solid var(--border-color)', color: 'var(--text-primary)',
                padding: '16px 40px', borderRadius: 12, fontSize: 18, fontWeight: 700, transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-tertiary)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                Learn More
              </Link>
            </div>
          </div>
          {/* Decorative glow */}
          <div style={{
            position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%',
            background: 'radial-gradient(circle, rgba(0,212,255,0.05) 0%, transparent 70%)',
            pointerEvents: 'none'
          }} />
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '60px 8% 40px', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Shield size={20} color="#0a0e17" />
              </div>
              <span style={{ fontSize: 18, fontWeight: 700 }}>SafeRoad AI</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>© 2026 SafeRoad AI. All rights reserved.</p>
          </div>
          <div style={{ display: 'flex', gap: 40 }}>
            {['Privacy Policy', 'Terms of Service', 'Contact Us', 'Documentation'].map(link => (
              <a key={link} href="#" style={{ textDecoration: 'none', color: 'var(--text-secondary)', fontSize: 14 }}>{link}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
