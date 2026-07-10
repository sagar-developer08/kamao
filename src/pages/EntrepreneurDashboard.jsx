import { Navigate, useParams } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import { entrepreneur as e } from '../data/entrepreneurData';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend, PieChart, Pie, Cell,
} from 'recharts';

const COLORS = ['#1a3a6b', '#ff9933', '#138808', '#0066cc', '#9333ea', '#dc2626'];
const VALID_SECTIONS = ['overview', 'learning', 'goals', 'schemes', 'compliance', 'market', 'funding', 'training', 'mentors', 'tasks', 'milestones'];

function StatCards({ items }) {
  return (
    <div className="stat-grid">
      {items.map((item) => (
        <div className="stat-card" key={item.label}>
          <div className="stat-label">{item.label}</div>
          <div className="stat-value">{item.value}</div>
          {item.trend && <div className={`stat-trend ${item.trendUp !== false ? 'up' : 'down'}`}>{item.trend}</div>}
        </div>
      ))}
    </div>
  );
}

function TableCard({ title, badge, headers, rows, action, count }) {
  return (
    <div className="card">
      <div className="card-header">
        <h3>{title}{count != null && <span style={{ fontWeight: 400, color: 'var(--gov-muted)', fontSize: '0.8rem', marginLeft: 8 }}>({count} records)</span>}</h3>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {badge && <span className="badge badge-blue">{badge}</span>}
          {action && <button type="button" className="btn btn-outline btn-sm">{action}</button>}
        </div>
      </div>
      <div className="table-scroll">
        <table className="data-table">
          <thead><tr>{headers.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{rows}</tbody>
        </table>
      </div>
    </div>
  );
}

function ChartCard({ title, children, fullWidth }) {
  return (
    <div className={`card ${fullWidth ? 'full-width' : ''}`}>
      <div className="card-header"><h3>{title}</h3></div>
      <div className="card-body">{children}</div>
    </div>
  );
}

function statusBadge(status) {
  const map = {
    completed: 'badge-green', done: 'badge-green', Approved: 'badge-green', Won: 'badge-green',
    'in-progress': 'badge-yellow', current: 'badge-yellow', 'Under Review': 'badge-yellow',
    'In Discussion': 'badge-yellow', pending: 'badge-gray', todo: 'badge-gray', upcoming: 'badge-blue',
    overdue: 'badge-red', Rejected: 'badge-red', Lost: 'badge-red',
    scheduled: 'badge-blue', Applied: 'badge-yellow', 'Not Applied': 'badge-gray',
    high: 'badge-red', medium: 'badge-yellow', low: 'badge-gray',
    High: 'badge-green', Medium: 'badge-yellow', Low: 'badge-gray',
    Available: 'badge-green', Busy: 'badge-red',
  };
  return <span className={`badge ${map[status] || 'badge-gray'}`}>{status}</span>;
}

function SectionContent({ section }) {
  switch (section) {
    case 'overview':
      return (
        <>
          <StatCards items={[
            { label: 'Business Health Score', value: `${e.healthScore}/100`, trend: `↑ ${e.healthTrend} from last month` },
            { label: 'Learning Progress', value: `${e.learningProgress}%`, trend: `${e.modulesCompleted}/${e.totalModules} modules` },
            { label: 'Active Goals', value: e.goals.filter(g => g.status !== 'completed').length, trend: `${e.goals.filter(g => g.status === 'completed').length} completed` },
            { label: 'Pending Tasks', value: e.tasks.filter(t => t.status !== 'done').length, trend: `${e.tasks.filter(t => t.status === 'done').length} done` },
            { label: 'Eligible Schemes', value: e.schemeEligibility.filter(s => s.eligible).length, trend: `of ${e.schemeEligibility.length} checked` },
            { label: 'Market Opportunities', value: e.marketOpportunities.filter(m => m.potential === 'High').length, trend: 'High potential matches' },
            { label: 'Open Compliance', value: e.complianceReminders.filter(c => c.status !== 'scheduled').length, trend: `${e.complianceReminders.filter(c => c.status === 'overdue').length} overdue` },
            { label: 'AI Insights', value: e.aiInsights.filter(i => i.actionable).length, trend: 'Actionable today' },
          ]} />
          <div className="dashboard-grid">
            <div className="card">
              <div className="card-header"><h3>Business Health Score</h3></div>
              <div className="card-body">
                <div className="health-score">
                  <div className="score-ring good"><div className="score-ring-inner">{e.healthScore}</div></div>
                  <div>
                    <p style={{ fontWeight: 600, color: 'var(--gov-navy)' }}>{e.business}</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--gov-muted)' }}>{e.stage} · {e.location} · {e.sector}</p>
                  </div>
                </div>
                {e.healthBreakdown.map((h) => (
                  <div key={h.factor} style={{ marginTop: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: 4 }}>
                      <span>{h.factor}</span><span>{h.score}/100</span>
                    </div>
                    <div className="progress-bar"><div className="progress-fill green" style={{ width: `${h.score}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>
            <ChartCard title="Platform Activity (7 Months)">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={e.monthlyActivity}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip /><Legend />
                  <Bar dataKey="logins" fill="#1a3a6b" name="Logins" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="modules" fill="#ff9933" name="Modules" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="tasks" fill="#138808" name="Tasks" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
            <TableCard
              title="AI Recommendations"
              badge={`${e.aiInsights.length} insights`}
              count={e.aiInsights.length}
              headers={['Insight', 'Category', 'Confidence', 'Action']}
              rows={e.aiInsights.map((i) => (
                <tr key={i.id}>
                  <td style={{ fontWeight: 500, maxWidth: 280 }}>{i.insight}</td>
                  <td>{i.category}</td>
                  <td>{i.confidence}</td>
                  <td>{i.actionable ? statusBadge('Available') : statusBadge('low')}</td>
                </tr>
              ))}
            />
            <TableCard
              title="Recent Notifications"
              count={e.recentNotifications.length}
              headers={['Message', 'Type', 'Time', 'Status']}
              rows={e.recentNotifications.map((n) => (
                <tr key={n.id} style={{ opacity: n.read ? 0.65 : 1 }}>
                  <td>{n.message}</td>
                  <td><span className="badge badge-blue">{n.type}</span></td>
                  <td style={{ color: 'var(--gov-muted)' }}>{n.time}</td>
                  <td>{n.read ? statusBadge('scheduled') : statusBadge('Available')}</td>
                </tr>
              ))}
            />
          </div>
        </>
      );

    case 'learning':
      return (
        <>
          <StatCards items={[
            { label: 'Overall Progress', value: `${e.learningProgress}%`, trend: `${e.modulesCompleted} of ${e.totalModules} modules` },
            { label: 'Certificates Earned', value: e.learningModules.filter(m => m.certificate).length, trend: 'Completed with cert' },
            { label: 'In Progress', value: e.learningModules.filter(m => m.progress > 0 && m.progress < 100).length, trend: 'Active modules' },
            { label: 'Not Started', value: e.learningModules.filter(m => m.progress === 0).length, trend: 'Available to start' },
            { label: 'Total Learning Time', value: '186h', trend: '↑ 24h this month' },
            { label: 'Avg Quiz Score', value: '82%', trend: '↑ 4%' },
          ]} />
          <div className="dashboard-grid">
            <ChartCard title="Module Completion Progress" fullWidth>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={e.learningModules.slice(0, 20)} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" domain={[0, 100]} fontSize={12} />
                  <YAxis dataKey="name" type="category" width={160} fontSize={10} />
                  <Tooltip />
                  <Bar dataKey="progress" fill="#138808" name="Progress %" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
            <TableCard
              title="All Learning Modules"
              action="Export"
              count={e.learningModules.length}
              headers={['Module', 'Category', 'Progress', 'Lessons', 'Duration', 'Last Accessed', 'Certificate']}
              rows={e.learningModules.map((m) => (
                <tr key={m.name}>
                  <td style={{ fontWeight: 500 }}>{m.name}</td>
                  <td>{m.category}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div className="progress-bar" style={{ width: 60, flex: 'none' }}><div className="progress-fill green" style={{ width: `${m.progress}%` }} /></div>
                      {m.progress}%
                    </div>
                  </td>
                  <td>{m.completedLessons}/{m.lessons}</td>
                  <td>{m.duration}</td>
                  <td style={{ color: 'var(--gov-muted)' }}>{m.lastAccessed || '—'}</td>
                  <td>{m.certificate ? statusBadge('Approved') : statusBadge('Not Applied')}</td>
                </tr>
              ))}
            />
            <TableCard
              title="Learning Activity History"
              count={e.learningHistory.length}
              headers={['Date', 'Module', 'Action', 'Time Spent', 'Score']}
              rows={e.learningHistory.map((h) => (
                <tr key={h.id}>
                  <td style={{ color: 'var(--gov-muted)' }}>{h.date}</td>
                  <td style={{ fontWeight: 500 }}>{h.module}</td>
                  <td>{h.action}</td>
                  <td>{h.timeSpent}</td>
                  <td>{h.score}</td>
                </tr>
              ))}
            />
          </div>
        </>
      );

    case 'goals':
      return (
        <>
          <StatCards items={[
            { label: 'Total Goals', value: e.goals.length, trend: 'Active tracking' },
            { label: 'Completed', value: e.goals.filter(g => g.status === 'completed').length, trend: `${Math.round(e.goals.filter(g => g.status === 'completed').length / e.goals.length * 100)}% done` },
            { label: 'In Progress', value: e.goals.filter(g => g.status === 'in-progress').length, trend: 'Currently working' },
            { label: 'Pending', value: e.goals.filter(g => g.status === 'pending').length, trend: 'Not started' },
            { label: 'Due This Month', value: e.goals.filter(g => g.due.startsWith('2026-07') || g.due.startsWith('2026-08')).length, trend: 'Upcoming deadlines' },
            { label: 'Avg Progress', value: `${Math.round(e.goals.reduce((a, g) => a + g.progress, 0) / e.goals.length)}%`, trend: 'Across all goals' },
          ]} />
          <div className="dashboard-grid">
            <TableCard
              title="Business Goals"
              action="Add Goal"
              count={e.goals.length}
              headers={['Goal', 'Category', 'Status', 'Progress', 'Owner', 'Due Date']}
              rows={e.goals.map((g) => (
                <tr key={g.id}>
                  <td style={{ fontWeight: 500 }}>{g.title}</td>
                  <td>{g.category}</td>
                  <td>{statusBadge(g.status)}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div className="progress-bar" style={{ width: 50, flex: 'none' }}><div className="progress-fill" style={{ width: `${g.progress}%` }} /></div>
                      {g.progress}%
                    </div>
                  </td>
                  <td>{g.owner}</td>
                  <td>{g.due}</td>
                </tr>
              ))}
            />
            <TableCard
              title="Recommended Actions"
              count={e.recommendedActions.length}
              headers={['Action', 'Category', 'Priority', 'Due Date']}
              rows={e.recommendedActions.map((a) => (
                <tr key={a.id}>
                  <td>{a.action}</td>
                  <td>{a.category}</td>
                  <td>{statusBadge(a.priority)}</td>
                  <td>{a.due}</td>
                </tr>
              ))}
            />
          </div>
        </>
      );

    case 'schemes':
      return (
        <>
          <StatCards items={[
            { label: 'Schemes Checked', value: e.schemeEligibility.length, trend: 'Full catalogue' },
            { label: 'Eligible', value: e.schemeEligibility.filter(s => s.eligible).length, trend: 'Ready to apply' },
            { label: 'Applied', value: e.schemeEligibility.filter(s => s.applied).length, trend: 'In pipeline' },
            { label: 'Approved', value: e.schemeEligibility.filter(s => s.status === 'Approved').length, trend: 'Successfully granted' },
            { label: 'Under Review', value: e.schemeEligibility.filter(s => s.status === 'Under Review').length, trend: 'Awaiting decision' },
            { label: 'Potential Benefit', value: '₹2.4Cr+', trend: 'If all eligible applied' },
          ]} />
          <div className="dashboard-grid">
            <ChartCard title="Scheme Status Breakdown">
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Eligible', value: e.schemeEligibility.filter(s => s.eligible && !s.applied).length },
                      { name: 'Applied', value: e.schemeEligibility.filter(s => s.applied).length },
                      { name: 'Not Eligible', value: e.schemeEligibility.filter(s => !s.eligible).length },
                    ]}
                    dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label
                  >
                    {[0, 1, 2].map(i => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip /><Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
            <TableCard
              title="Scheme Eligibility & Applications"
              action="Apply New"
              count={e.schemeEligibility.length}
              headers={['ID', 'Scheme', 'Ministry', 'Benefit', 'Eligible', 'Status', 'Applied', 'Deadline']}
              rows={e.schemeEligibility.map((s) => (
                <tr key={s.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.78rem' }}>{s.id}</td>
                  <td style={{ fontWeight: 500 }}>{s.name}</td>
                  <td>{s.ministry}</td>
                  <td>{s.benefit}</td>
                  <td>{statusBadge(s.eligible ? 'Approved' : 'Rejected')}</td>
                  <td>{statusBadge(s.status)}</td>
                  <td>{s.applied ? 'Yes' : 'No'}</td>
                  <td>{s.deadline}</td>
                </tr>
              ))}
            />
          </div>
        </>
      );

    case 'compliance':
      return (
        <>
          <StatCards items={[
            { label: 'Total Items', value: e.complianceReminders.length, trend: 'Tracked compliance' },
            { label: 'Overdue', value: e.complianceReminders.filter(c => c.status === 'overdue').length, trend: 'Needs immediate action', trendUp: false },
            { label: 'Upcoming', value: e.complianceReminders.filter(c => c.status === 'upcoming').length, trend: 'Next 30 days' },
            { label: 'Scheduled', value: e.complianceReminders.filter(c => c.status === 'scheduled').length, trend: 'On track' },
            { label: 'Compliance Score', value: '68%', trend: '↑ 5% this quarter' },
            { label: 'Est. Penalties at Risk', value: '₹12,500', trend: 'If overdue not cleared', trendUp: false },
          ]} />
          <TableCard
            title="Compliance Calendar & Reminders"
            action="Export Calendar"
            count={e.complianceReminders.length}
            headers={['Compliance Item', 'Authority', 'Due Date', 'Status', 'Penalty if Missed']}
            rows={e.complianceReminders.map((c) => (
              <tr key={c.id}>
                <td style={{ fontWeight: 500 }}>{c.item}</td>
                <td>{c.authority}</td>
                <td>{c.due}</td>
                <td>{statusBadge(c.status)}</td>
                <td style={{ color: c.status === 'overdue' ? 'var(--gov-danger)' : 'var(--gov-muted)' }}>{c.penalty}</td>
              </tr>
            ))}
          />
        </>
      );

    case 'market':
      return (
        <>
          <StatCards items={[
            { label: 'Total Opportunities', value: e.marketOpportunities.length, trend: 'AI-matched for you' },
            { label: 'High Potential', value: e.marketOpportunities.filter(m => m.potential === 'High').length, trend: 'Priority targets' },
            { label: 'In Discussion', value: e.marketOpportunities.filter(m => m.status === 'In Discussion').length, trend: 'Active pipeline' },
            { label: 'Won Deals', value: e.marketOpportunities.filter(m => m.status === 'Won').length, trend: 'Closed successfully' },
            { label: 'Est. Pipeline Value', value: '₹86Cr', trend: 'Annual potential' },
            { label: 'Avg Match Score', value: `${Math.round(e.marketOpportunities.reduce((a, m) => a + m.matchScore, 0) / e.marketOpportunities.length)}%`, trend: 'AI confidence' },
          ]} />
          <div className="dashboard-grid">
            <ChartCard title="Opportunities by Potential">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={[
                  { name: 'High', count: e.marketOpportunities.filter(m => m.potential === 'High').length },
                  { name: 'Medium', count: e.marketOpportunities.filter(m => m.potential === 'Medium').length },
                  { name: 'Low', count: e.marketOpportunities.filter(m => m.potential === 'Low').length },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" /><YAxis /><Tooltip />
                  <Bar dataKey="count" fill="#1a3a6b" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
            <TableCard
              title="Market Opportunities"
              action="View All"
              count={e.marketOpportunities.length}
              headers={['ID', 'Opportunity', 'Buyer', 'Region', 'Est. Value', 'Potential', 'Match', 'Status']}
              rows={e.marketOpportunities.map((m) => (
                <tr key={m.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.78rem' }}>{m.id}</td>
                  <td style={{ fontWeight: 500 }}>{m.title}</td>
                  <td>{m.buyer}</td>
                  <td>{m.region}</td>
                  <td>{m.estimatedValue}</td>
                  <td>{statusBadge(m.potential)}</td>
                  <td><span className="badge badge-green">{m.matchScore}%</span></td>
                  <td>{statusBadge(m.status)}</td>
                </tr>
              ))}
            />
          </div>
        </>
      );

    case 'funding':
      return (
        <>
          <StatCards items={[
            { label: 'Funding Options', value: e.fundingOpportunities.length, trend: 'Matched for your profile' },
            { label: '90%+ Match', value: e.fundingOpportunities.filter(f => f.match >= 90).length, trend: 'Top recommendations' },
            { label: 'Already Applied', value: e.fundingOpportunities.filter(f => f.applied).length, trend: 'In process' },
            { label: 'Equity Options', value: e.fundingOpportunities.filter(f => f.type === 'Equity').length, trend: 'Investor matches' },
            { label: 'Loan Options', value: e.fundingOpportunities.filter(f => f.type.includes('Loan') || f.type === 'Term Loan').length, trend: 'Debt financing' },
            { label: 'Max Available', value: '₹2Cr', trend: 'Highest match offer' },
          ]} />
          <TableCard
            title="Funding Opportunities"
            action="Compare All"
            count={e.fundingOpportunities.length}
            headers={['ID', 'Provider', 'Amount', 'Type', 'Interest', 'Tenure', 'Match', 'Applied']}
            rows={e.fundingOpportunities.map((f) => (
              <tr key={f.id}>
                <td style={{ fontFamily: 'monospace', fontSize: '0.78rem' }}>{f.id}</td>
                <td style={{ fontWeight: 500 }}>{f.name}</td>
                <td>{f.amount}</td>
                <td>{f.type}</td>
                <td>{f.interestRate}</td>
                <td>{f.tenure}</td>
                <td><span className={`badge ${f.match >= 85 ? 'badge-green' : 'badge-yellow'}`}>{f.match}%</span></td>
                <td>{f.applied ? statusBadge('Applied') : statusBadge('Not Applied')}</td>
              </tr>
            ))}
          />
        </>
      );

    case 'training':
      return (
        <>
          <StatCards items={[
            { label: 'Available Programmes', value: e.trainingProgrammes.length, trend: 'Open for registration' },
            { label: 'Free Programmes', value: e.trainingProgrammes.filter(t => t.fee === 'Free').length, trend: 'Govt sponsored' },
            { label: 'Registered', value: e.trainingProgrammes.filter(t => t.registered).length, trend: 'Your enrollments' },
            { label: 'Online', value: e.trainingProgrammes.filter(t => t.mode === 'Online').length, trend: 'Remote learning' },
            { label: 'Seats Available', value: e.trainingProgrammes.reduce((a, t) => a + t.seats, 0), trend: 'Total open seats' },
            { label: 'This Month', value: e.trainingProgrammes.filter(t => t.date.startsWith('2026-07')).length, trend: 'Starting soon' },
          ]} />
          <TableCard
            title="Training Programmes"
            action="Register"
            count={e.trainingProgrammes.length}
            headers={['ID', 'Programme', 'Date', 'Mode', 'Duration', 'Trainer', 'Fee', 'Seats', 'Registered']}
            rows={e.trainingProgrammes.map((t) => (
              <tr key={t.id}>
                <td style={{ fontFamily: 'monospace', fontSize: '0.78rem' }}>{t.id}</td>
                <td style={{ fontWeight: 500 }}>{t.title}</td>
                <td>{t.date}</td>
                <td>{statusBadge(t.mode)}</td>
                <td>{t.duration}</td>
                <td>{t.trainer}</td>
                <td>{t.fee}</td>
                <td>{t.seats}</td>
                <td>{t.registered ? statusBadge('Approved') : statusBadge('Not Applied')}</td>
              </tr>
            ))}
          />
        </>
      );

    case 'mentors':
      return (
        <>
          <StatCards items={[
            { label: 'Available Mentors', value: e.mentors.length, trend: 'Matched to your sector' },
            { label: 'Available Now', value: e.mentors.filter(m => m.availability === 'Available').length, trend: 'Book today' },
            { label: '4.5+ Rating', value: e.mentors.filter(m => parseFloat(m.rating) >= 4.5).length, trend: 'Top rated' },
            { label: 'Free Sessions', value: e.mentors.filter(m => m.hourlyRate.includes('Free')).length, trend: 'Govt programme' },
            { label: 'Sessions Completed', value: '24', trend: 'Your history' },
            { label: 'Next Session', value: 'Jul 18', trend: 'Dr. Kulkarni' },
          ]} />
          <TableCard
            title="Mentor Directory"
            action="Book Session"
            count={e.mentors.length}
            headers={['ID', 'Name', 'Expertise', 'Experience', 'Rating', 'Sessions', 'Language', 'Rate', 'Availability']}
            rows={e.mentors.map((m) => (
              <tr key={m.id}>
                <td style={{ fontFamily: 'monospace', fontSize: '0.78rem' }}>{m.id}</td>
                <td style={{ fontWeight: 500 }}>{m.name}</td>
                <td>{m.expertise}</td>
                <td>{m.experience}</td>
                <td>★ {m.rating}</td>
                <td>{m.sessions}</td>
                <td>{m.language}</td>
                <td>{m.hourlyRate}</td>
                <td>{statusBadge(m.availability)}</td>
              </tr>
            ))}
          />
        </>
      );

    case 'tasks':
      return (
        <>
          <StatCards items={[
            { label: 'Total Tasks', value: e.tasks.length, trend: 'All tracked items' },
            { label: 'To Do', value: e.tasks.filter(t => t.status === 'todo').length, trend: 'Not started' },
            { label: 'In Progress', value: e.tasks.filter(t => t.status === 'in-progress').length, trend: 'Being worked on' },
            { label: 'Completed', value: e.tasks.filter(t => t.status === 'done').length, trend: `${Math.round(e.tasks.filter(t => t.status === 'done').length / e.tasks.length * 100)}% done` },
            { label: 'High Priority', value: e.tasks.filter(t => t.priority === 'high').length, trend: 'Needs attention' },
            { label: 'Overdue', value: e.tasks.filter(t => t.due < '2026-07-10' && t.status !== 'done').length, trend: 'Past due date', trendUp: false },
          ]} />
          <TableCard
            title="Task Tracker"
            action="Add Task"
            count={e.tasks.length}
            headers={['Task', 'Category', 'Assignee', 'Priority', 'Status', 'Due Date']}
            rows={e.tasks.map((t) => (
              <tr key={t.id} style={{ opacity: t.status === 'done' ? 0.6 : 1 }}>
                <td style={{ fontWeight: 500, textDecoration: t.status === 'done' ? 'line-through' : 'none' }}>{t.task}</td>
                <td>{t.category}</td>
                <td>{t.assignee}</td>
                <td>{statusBadge(t.priority)}</td>
                <td>{statusBadge(t.status)}</td>
                <td style={{ color: t.due < '2026-07-10' && t.status !== 'done' ? 'var(--gov-danger)' : 'var(--gov-muted)' }}>{t.due}</td>
              </tr>
            ))}
          />
        </>
      );

    case 'milestones':
      return (
        <>
          <StatCards items={[
            { label: 'Total Milestones', value: e.milestones.length, trend: 'Business journey' },
            { label: 'Completed', value: e.milestones.filter(m => m.status === 'completed').length, trend: 'Achievements unlocked' },
            { label: 'Current Focus', value: e.milestones.filter(m => m.status === 'current').length, trend: 'In progress now' },
            { label: 'Upcoming', value: e.milestones.filter(m => m.status === 'upcoming').length, trend: 'Future targets' },
            { label: 'Years Active', value: '3+', trend: 'Since 2023' },
            { label: 'Next Milestone', value: '₹50L Revenue', trend: 'Due Mar 2026' },
          ]} />
          <div className="dashboard-grid">
            <div className="card">
              <div className="card-header"><h3>Business Milestone Timeline</h3><span className="badge badge-blue">{e.milestones.length} milestones</span></div>
              <div className="card-body table-scroll" style={{ maxHeight: 520 }}>
                <div className="timeline">
                  {e.milestones.map((m) => (
                    <div className={`timeline-item ${m.status}`} key={m.id}>
                      <h4>{m.title}</h4>
                      <p>{m.date} · {m.status}</p>
                      <p style={{ fontSize: '0.78rem', color: 'var(--gov-muted)', marginTop: 2 }}>{m.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <TableCard
              title="Milestone Details"
              count={e.milestones.length}
              headers={['Milestone', 'Date', 'Status', 'Description']}
              rows={e.milestones.map((m) => (
                <tr key={m.id}>
                  <td style={{ fontWeight: 500 }}>{m.title}</td>
                  <td>{m.date}</td>
                  <td>{statusBadge(m.status)}</td>
                  <td style={{ color: 'var(--gov-muted)', fontSize: '0.85rem' }}>{m.description}</td>
                </tr>
              ))}
            />
          </div>
        </>
      );

    default:
      return null;
  }
}

export default function EntrepreneurDashboard() {
  const { section } = useParams();
  const activeSection = section || 'overview';

  if (section && !VALID_SECTIONS.includes(section)) {
    return <Navigate to="/dashboard/entrepreneur" replace />;
  }

  return (
    <DashboardLayout type="entrepreneur">
      <SectionContent section={activeSection} />
    </DashboardLayout>
  );
}
