import { useState } from 'react';
import { useNavigate, useLocation, Link, Navigate } from 'react-router-dom';
import { LogIn, User, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function LoginPage() {
  const [role, setRole] = useState('entrepreneur');
  const [username, setUsername] = useState('entrepreneur');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (isAuthenticated) {
    const dest = user.role === 'admin' ? '/dashboard/admin' : '/dashboard/entrepreneur';
    return <Navigate to={dest} replace />;
  }

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setUsername(newRole === 'admin' ? 'admin' : 'entrepreneur');
    setPassword('demo123');
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = login(username, password, role);
    setLoading(false);
    if (result.ok) {
      const from = location.state?.from;
      const defaultDest = result.role === 'admin' ? '/dashboard/admin' : '/dashboard/entrepreneur';
      navigate(from && from.startsWith('/dashboard') ? from : defaultDest, { replace: true });
    } else {
      setError(result.error);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <div className="login-page">
        <div className="login-container">
          <div className="login-header">
            <div className="gov-emblem" style={{ margin: '0 auto 16px' }}>AI</div>
            <h2>Secure Login</h2>
            <p>Entrepreneur AI Platform — Ministry of MSME</p>
          </div>

          <div className="login-role-tabs">
            <button
              type="button"
              className={`login-role-tab ${role === 'entrepreneur' ? 'active' : ''}`}
              onClick={() => handleRoleChange('entrepreneur')}
            >
              <User size={18} /> Entrepreneur
            </button>
            <button
              type="button"
              className={`login-role-tab ${role === 'admin' ? 'active' : ''}`}
              onClick={() => handleRoleChange('admin')}
            >
              <Shield size={18} /> Administrator
            </button>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username">Username / Udyam ID</label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                autoComplete="username"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
                required
              />
            </div>

            {error && <div className="login-error">{error}</div>}

            <button type="submit" className="btn btn-primary login-btn" disabled={loading}>
              <LogIn size={18} />
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <div className="login-demo-hint">
            <strong>Demo credentials:</strong><br />
            Entrepreneur — <code>entrepreneur</code> / <code>demo123</code><br />
            Administrator — <code>admin</code> / <code>demo123</code>
          </div>

          <p className="login-back">
            <Link to="/">← Back to Home</Link>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
