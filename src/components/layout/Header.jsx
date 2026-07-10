import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Header({ minimal = false }) {
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();

  return (
    <>
      {!minimal && (
        <div className="utility-bar">
          <div className="container">
            <span>Government of India | Ministry of MSME</span>
            <div className="utility-links">
              <div className="lang-switch">
                <span className="active">EN</span>
                <span>हि</span>
                <span>मर</span>
                <span>த</span>
                <span>తె</span>
              </div>
              <a href="#accessibility">Accessibility</a>
              <a href="#sitemap">Sitemap</a>
            </div>
          </div>
        </div>
      )}

      <header className="gov-header">
        <div className="container">
          <Link to="/" className="gov-brand">
            <div className="gov-emblem">AI</div>
            <div className="gov-brand-text">
              <h1>Entrepreneur AI Platform</h1>
              <p>Empowering MSMEs with Intelligent Business Support</p>
            </div>
          </Link>

          {!minimal && (
            <nav className="gov-nav">
              <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
              <a href="#capabilities">Capabilities</a>
              <a href="#dashboards">Dashboards</a>
              <Link to="/dashboard/entrepreneur" className={location.pathname.includes('entrepreneur') ? 'active' : ''}>
                Entrepreneur Portal
              </Link>
              <Link to="/dashboard/admin" className={location.pathname.includes('admin') ? 'active' : ''}>
                Admin Portal
              </Link>
              {isAuthenticated ? (
                <Link to={user.role === 'admin' ? '/dashboard/admin' : '/dashboard/entrepreneur'} className="btn btn-primary btn-sm">
                  Dashboard
                </Link>
              ) : (
                <Link to="/login" className="btn btn-primary btn-sm">Login</Link>
              )}
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
