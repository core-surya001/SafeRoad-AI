import { useState } from 'react';
import { Shield, Mail, Lock, ArrowRight, User, Building, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import BackgroundEffects from '../components/BackgroundEffects';

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('registeredEmail', email);
    localStorage.setItem('registeredPassword', password);
    navigate('/login');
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
        width: '100%', maxWidth: 480, padding: 40, background: 'var(--bg-card)',
        borderRadius: 32, border: '1px solid var(--border-color)',
        boxShadow: '0 40px 100px rgba(0,0,0,0.5)', animation: 'fadeInUp 0.6s ease-out',
        position: 'relative', zIndex: 10
      }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>Create Account</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Join the elite network of traffic authorities</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                  <User size={16} />
                </div>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  required
                  style={{
                    width: '100%', padding: '12px 12px 12px 40px', background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-color)', borderRadius: 10, color: 'var(--text-primary)',
                    fontSize: 14, transition: 'all 0.3s', outline: 'none'
                  }}
                />
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>Department</label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                  <Building size={16} />
                </div>
                <input 
                  type="text" 
                  placeholder="NHAI / RTO" 
                  required
                  style={{
                    width: '100%', padding: '12px 12px 12px 40px', background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-color)', borderRadius: 10, color: 'var(--text-primary)',
                    fontSize: 14, transition: 'all 0.3s', outline: 'none'
                  }}
                />
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>Work Email</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                <Mail size={16} />
              </div>
              <input 
                type="email" 
                placeholder="admin@gov.in" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%', padding: '12px 12px 12px 40px', background: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-color)', borderRadius: 10, color: 'var(--text-primary)',
                  fontSize: 14, transition: 'all 0.3s', outline: 'none'
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                <Lock size={16} />
              </div>
              <input 
                type={showPassword ? 'text' : 'password'} 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%', padding: '12px 40px 12px 40px', background: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-color)', borderRadius: 10, color: 'var(--text-primary)',
                  fontSize: 14, transition: 'all 0.3s', outline: 'none'
                }}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer'
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, margin: '4px 0' }}>
            <input type="checkbox" id="terms" style={{ cursor: 'pointer', marginTop: 4 }} required />
            <label htmlFor="terms" style={{ fontSize: 13, color: 'var(--text-secondary)', cursor: 'pointer', lineHeight: 1.4 }}>
              I agree to the <a href="#" style={{ color: 'var(--accent-cyan)', textDecoration: 'none' }}>Terms of Service</a> and <a href="#" style={{ color: 'var(--accent-cyan)', textDecoration: 'none' }}>Privacy Policy</a>
            </label>
          </div>

          <button 
            type="submit"
            style={{
              width: '100%', padding: '14px', background: 'var(--accent-cyan)', color: '#0a0e17',
              border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'all 0.3s',
              marginTop: 10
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
            Create Account <ArrowRight size={18} />
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 32, color: 'var(--text-secondary)', fontSize: 14 }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', fontWeight: 600 }}>Log in</Link>
        </p>
      </div>
    </div>
  );
}
