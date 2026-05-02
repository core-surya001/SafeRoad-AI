import { useState } from 'react';
import { Shield, Mail, Lock, ArrowRight, Github, Chrome, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import BackgroundEffects from '../components/BackgroundEffects';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const regEmail = localStorage.getItem('registeredEmail');
    const regPass = localStorage.getItem('registeredPassword');
    
    const isDefaultAdmin = email === 'admin@saferoad.ai' && password === 'admin123';
    const isRegisteredUser = regEmail && email === regEmail && password === regPass;

    if (isDefaultAdmin || isRegisteredUser) {
      setError('');
      navigate('/dashboard');
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
      <BackgroundEffects />
      
      <div style={{ position: 'absolute', top: 40, left: 40 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: 'inherit' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: 'linear-gradient(135deg, var(--accent-cyan), #00a0ff)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Shield size={20} color="#0a0e17" />
          </div>
          <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.5px' }}>SafeRoad AI</span>
        </Link>
      </div>

      <div style={{
        width: '100%', maxWidth: 440, padding: 40, background: 'var(--bg-card)',
        borderRadius: 32, border: '1px solid var(--border-color)',
        boxShadow: '0 40px 100px rgba(0,0,0,0.5)', animation: 'fadeInUp 0.6s ease-out',
        position: 'relative', zIndex: 10
      }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>Admin Login</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Welcome back, please enter your details</p>
          {error && <p style={{ color: 'var(--accent-magenta)', marginTop: 12, fontSize: 14, fontWeight: 600 }}>{error}</p>}
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                <Mail size={18} />
              </div>
              <input 
                type="email" 
                placeholder="admin@saferoad.ai" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%', padding: '14px 16px 14px 48px', background: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-color)', borderRadius: 12, color: 'var(--text-primary)',
                  fontSize: 15, transition: 'all 0.3s', outline: 'none'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--accent-cyan)';
                  e.target.style.boxShadow = '0 0 10px rgba(0, 212, 255, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'var(--border-color)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)' }}>Password</label>
              <a href="#" style={{ fontSize: 13, color: 'var(--accent-cyan)', textDecoration: 'none' }}>Forgot password?</a>
            </div>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                <Lock size={18} />
              </div>
              <input 
                type={showPassword ? 'text' : 'password'} 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%', padding: '14px 48px 14px 48px', background: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-color)', borderRadius: 12, color: 'var(--text-primary)',
                  fontSize: 15, transition: 'all 0.3s', outline: 'none'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--accent-cyan)';
                  e.target.style.boxShadow = '0 0 10px rgba(0, 212, 255, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'var(--border-color)';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer'
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '4px 0' }}>
            <input type="checkbox" id="remember" style={{ cursor: 'pointer' }} />
            <label htmlFor="remember" style={{ fontSize: 14, color: 'var(--text-secondary)', cursor: 'pointer' }}>Remember for 30 days</label>
          </div>

          <button 
            type="submit"
            style={{
              width: '100%', padding: '14px', background: 'var(--accent-cyan)', color: '#0a0e17',
              border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'all 0.3s'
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
            Sign In <ArrowRight size={18} />
          </button>

          <div style={{ position: 'relative', margin: '10px 0', textAlign: 'center' }}>
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'var(--border-color)', zIndex: -1 }} />
            <span style={{ background: 'var(--bg-card)', padding: '0 12px', color: 'var(--text-muted)', fontSize: 12, fontWeight: 600 }}>OR CONTINUE WITH</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
            <button type="button" style={{
              padding: '12px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)',
              borderRadius: 12, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              cursor: 'pointer', transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--bg-tertiary)')}
            >
              <Chrome size={18} /> Google
            </button>
          </div>
        </form>

        <p style={{ textAlign: 'center', marginTop: 32, color: 'var(--text-secondary)', fontSize: 14 }}>
          Don't have an account? <Link to="/signup" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', fontWeight: 600 }}>Sign up</Link>
        </p>
      </div>
    </div>
  );
}
