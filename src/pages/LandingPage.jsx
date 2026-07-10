import { Link } from 'react-router-dom';
import {
  MessageSquare, Mic, Globe, Sparkles, FileText, ScanLine,
  BarChart3, Presentation, TrendingUp, Search, ArrowRight,
} from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { capabilities, personalizationFactors, announcements, adminStats } from '../data/mockData';

const iconMap = {
  message: MessageSquare,
  mic: Mic,
  globe: Globe,
  sparkles: Sparkles,
  file: FileText,
  scan: ScanLine,
  chart: BarChart3,
  presentation: Presentation,
  trending: TrendingUp,
  search: Search,
};

export default function LandingPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <div className="announcements-bar">
        <div className="container">
          <span className="announce-label">LATEST</span>
          <span className="announce-text">
            {announcements[0].title} — {announcements[0].date}
          </span>
        </div>
      </div>

      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="hero-badge">Ministry of MSME · Government of India</span>
            <h2>AI-Powered Platform for India's Entrepreneurs</h2>
            <p>
              Personalized business guidance, voice-enabled assistance in Indian languages,
              intelligent document analysis, scheme recommendations, and comprehensive
              dashboards — all in one unified digital platform.
            </p>
            <div className="hero-actions">
              <Link to="/login" className="btn btn-saffron">
                Entrepreneur Dashboard <ArrowRight size={16} />
              </Link>
              <Link to="/login" className="btn btn-outline" style={{ borderColor: '#fff', color: '#fff' }}>
                Admin Dashboard
              </Link>
            </div>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="num">{adminStats.totalUsers.toLocaleString()}+</div>
              <div className="label">Registered Entrepreneurs</div>
            </div>
            <div className="hero-stat">
              <div className="num">12</div>
              <div className="label">Indian Languages Supported</div>
            </div>
            <div className="hero-stat">
              <div className="num">₹{adminStats.fundingFacilitated}Cr</div>
              <div className="label">Funding Facilitated</div>
            </div>
            <div className="hero-stat">
              <div className="num">{adminStats.programmeImpactScore}%</div>
              <div className="label">Programme Impact Score</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="capabilities">
        <div className="container">
          <div className="section-header">
            <h3>Platform Capabilities</h3>
            <p>Comprehensive AI-powered tools designed to support every stage of your entrepreneurial journey</p>
            <div className="accent-line" />
          </div>
          <div className="cap-grid">
            {capabilities.map((cap) => {
              const Icon = iconMap[cap.icon];
              return (
                <div className="cap-card" key={cap.title}>
                  <div className="cap-icon"><Icon size={22} /></div>
                  <h4>{cap.title}</h4>
                  <p>{cap.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section personalization-section">
        <div className="container">
          <div className="section-header">
            <h3>Intelligent Personalization</h3>
            <p>Recommendations tailored using your unique profile, business context, and platform activity</p>
            <div className="accent-line" />
          </div>
          <div className="personal-tags">
            {personalizationFactors.map((factor) => (
              <span className="personal-tag" key={factor}>{factor}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section dashboard-preview" id="dashboards">
        <div className="container">
          <div className="section-header">
            <h3>Role-Based Dashboards</h3>
            <p>Separate portals for entrepreneurs and programme administrators with actionable insights</p>
            <div className="accent-line" />
          </div>
          <div className="preview-cards">
            <div className="preview-card">
              <div className="preview-card-header entrepreneur">
                <span>Entrepreneur Dashboard</span>
                <Link to="/login" className="btn btn-saffron btn-sm">Enter Portal →</Link>
              </div>
              <div className="preview-card-body">
                <ul>
                  <li>Learning progress & module tracking</li>
                  <li>Business Health Score</li>
                  <li>Business goals & recommended actions</li>
                  <li>Scheme eligibility checker</li>
                  <li>Compliance reminders</li>
                  <li>Market & funding opportunities</li>
                  <li>Training programmes & mentor matching</li>
                  <li>Task tracker & business milestones</li>
                </ul>
              </div>
            </div>
            <div className="preview-card">
              <div className="preview-card-header admin">
                <span>Administrative Dashboard</span>
                <Link to="/login" className="btn btn-sm" style={{ background: '#fff', color: 'var(--gov-green)' }}>Enter Portal →</Link>
              </div>
              <div className="preview-card-body">
                <ul>
                  <li>User engagement analytics</li>
                  <li>Learning completion rates</li>
                  <li>Business performance metrics</li>
                  <li>Funding facilitated tracking</li>
                  <li>Market linkages established</li>
                  <li>Scheme application statistics</li>
                  <li>Geographic coverage maps</li>
                  <li>Sector-wise & gender-disaggregated insights</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--gov-white)' }}>
        <div className="container">
          <div className="section-header">
            <h3>Latest Announcements</h3>
            <div className="accent-line" />
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Announcement</th>
                <th>Category</th>
              </tr>
            </thead>
            <tbody>
              {announcements.map((a) => (
                <tr key={a.title}>
                  <td>{a.date}</td>
                  <td>{a.title}</td>
                  <td><span className="badge badge-blue">{a.tag}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Footer />
    </div>
  );
}
