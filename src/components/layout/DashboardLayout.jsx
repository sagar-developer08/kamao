import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, Target, Bell, TrendingUp,
  IndianRupee, GraduationCap, Users, CheckSquare, Flag,
  BarChart3, MapPin, PieChart, FileText, Activity, Settings, LogOut,
} from 'lucide-react';
import Header from './Header';
import { useAuth } from '../../context/AuthContext';

export const entrepreneurNav = [
  { section: 'overview', label: 'Overview', icon: LayoutDashboard },
  { section: 'learning', label: 'Learning Progress', icon: BookOpen },
  { section: 'goals', label: 'Business Goals', icon: Target },
  { section: 'schemes', label: 'Scheme Eligibility', icon: FileText },
  { section: 'compliance', label: 'Compliance', icon: Bell },
  { section: 'market', label: 'Market Opportunities', icon: TrendingUp },
  { section: 'funding', label: 'Funding', icon: IndianRupee },
  { section: 'training', label: 'Training', icon: GraduationCap },
  { section: 'mentors', label: 'Mentors', icon: Users },
  { section: 'tasks', label: 'Task Tracker', icon: CheckSquare },
  { section: 'milestones', label: 'Milestones', icon: Flag },
];

export const adminNav = [
  { section: 'overview', label: 'Overview', icon: LayoutDashboard },
  { section: 'engagement', label: 'User Engagement', icon: Activity },
  { section: 'learning', label: 'Learning Analytics', icon: BookOpen },
  { section: 'performance', label: 'Business Performance', icon: BarChart3 },
  { section: 'funding', label: 'Funding Facilitated', icon: IndianRupee },
  { section: 'linkages', label: 'Market Linkages', icon: TrendingUp },
  { section: 'schemes', label: 'Scheme Applications', icon: FileText },
  { section: 'geographic', label: 'Geographic Coverage', icon: MapPin },
  { section: 'sector', label: 'Sector Analysis', icon: PieChart },
  { section: 'gender', label: 'Gender Insights', icon: Users },
  { section: 'impact', label: 'Programme Impact', icon: Flag },
  { section: 'settings', label: 'Settings', icon: Settings },
];

const sectionTitles = {
  entrepreneur: {
    overview: 'My Dashboard',
    learning: 'Learning Progress',
    goals: 'Business Goals',
    schemes: 'Scheme Eligibility',
    compliance: 'Compliance Reminders',
    market: 'Market Opportunities',
    funding: 'Funding Opportunities',
    training: 'Training Programmes',
    mentors: 'Mentor Recommendations',
    tasks: 'Task Tracker',
    milestones: 'Business Milestones',
  },
  admin: {
    overview: 'Programme Analytics Dashboard',
    engagement: 'User Engagement',
    learning: 'Learning Analytics',
    performance: 'Business Performance',
    funding: 'Funding Facilitated',
    linkages: 'Market Linkages',
    schemes: 'Scheme Applications',
    geographic: 'Geographic Coverage',
    sector: 'Sector Analysis',
    gender: 'Gender Insights',
    impact: 'Programme Impact',
    settings: 'Settings',
  },
};

export default function DashboardLayout({ type, children }) {
  const { section } = useParams();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const navItems = type === 'admin' ? adminNav : entrepreneurNav;
  const activeSection = section || 'overview';
  const basePath = type === 'admin' ? '/dashboard/admin' : '/dashboard/entrepreneur';
  const title = sectionTitles[type]?.[activeSection] || 'Dashboard';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navPath = (item) =>
    item.section === 'overview' ? basePath : `${basePath}/${item.section}`;

  const isActive = (item) => {
    if (item.section === 'overview') return !section;
    return section === item.section;
  };

  return (
    <div className="dashboard-shell">
      <Header minimal />
      <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
          <div className="sidebar-brand">
            <h3>{type === 'admin' ? 'Admin Portal' : 'Entrepreneur Portal'}</h3>
            <p>{user?.name || (type === 'admin' ? 'Programme Management' : 'My Business Dashboard')}</p>
          </div>
          <ul className="sidebar-nav">
            {navItems.map(({ section: sec, label, icon: Icon }) => (
              <li key={sec}>
                <Link
                  to={navPath({ section: sec })}
                  className={isActive({ section: sec }) ? 'active' : ''}
                >
                  <Icon size={18} />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="sidebar-footer">
            <Link to="/" className="btn btn-outline btn-sm sidebar-back-btn">
              ← Back to Home
            </Link>
          </div>
        </aside>
        <main className="dashboard-main">
          <div className="dashboard-topbar">
            <h2>{title}</h2>
            <div className="topbar-actions">
              {user && (
                <div className="user-info">
                  <span>{user.business || user.name}</span>
                  <div className="user-avatar">{user.avatar}</div>
                </div>
              )}
              <button type="button" className="btn btn-outline btn-sm logout-btn" onClick={handleLogout}>
                <LogOut size={16} /> Logout
              </button>
            </div>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
