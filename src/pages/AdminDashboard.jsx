import { Navigate, useParams } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import { adminStats as s } from '../data/adminData';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend, AreaChart, Area,
} from 'recharts';

const COLORS = ['#1a3a6b', '#ff9933', '#138808', '#0066cc', '#9333ea', '#dc2626', '#0891b2'];
const VALID_SECTIONS = ['overview', 'engagement', 'learning', 'performance', 'funding', 'linkages', 'schemes', 'geographic', 'sector', 'gender', 'impact', 'settings'];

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

function TableCard({ title, badge, headers, rows, action, fullWidth, count }) {
  return (
    <div className={`card ${fullWidth ? 'full-width' : ''}`}>
      <div className="card-header">
        <h3>{title}{count != null && <span style={{ fontWeight: 400, color: 'var(--gov-muted)', fontSize: '0.8rem', marginLeft: 8 }}>({count} records)</span>}</h3>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {badge && <span className="badge badge-blue">{badge}</span>}
          {action && <button type="button" className="btn btn-outline btn-sm">{action}</button>}
        </div>
      </div>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>{headers.map((h) => <th key={h}>{h}</th>)}</tr>
          </thead>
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
    Active: 'badge-green', Approved: 'badge-green', Completed: 'badge-green', Disbursed: 'badge-green',
    Won: 'badge-green', 'On Track': 'badge-green', Available: 'badge-green',
    Pending: 'badge-yellow', 'Under Review': 'badge-yellow', 'Pending Docs': 'badge-yellow',
    Negotiating: 'badge-yellow', 'In Progress': 'badge-yellow', Warning: 'badge-yellow',
    Rejected: 'badge-red', Lost: 'badge-red', Critical: 'badge-red', Inactive: 'badge-red',
    Info: 'badge-blue', Scheduled: 'badge-blue',
  };
  return <span className={`badge ${map[status] || 'badge-gray'}`}>{status}</span>;
}

function SectionContent({ section }) {
  switch (section) {
    case 'overview':
      return (
        <>
          <StatCards items={[
            { label: 'Total Registered Users', value: s.totalUsers.toLocaleString(), trend: `+${s.newRegistrations} this month` },
            { label: 'Active Users', value: s.activeUsers.toLocaleString(), trend: `${Math.round((s.activeUsers / s.totalUsers) * 100)}% active rate` },
            { label: 'Learning Completion Rate', value: `${s.learningCompletionRate}%`, trend: '↑ 4% from last quarter' },
            { label: 'Avg Business Health Score', value: s.avgHealthScore, trend: '↑ 3 points' },
            { label: 'Funding Facilitated', value: `₹${s.fundingFacilitated}Cr`, trend: '↑ ₹6.2Cr this quarter' },
            { label: 'Programme Impact Score', value: `${s.programmeImpactScore}%`, trend: 'Target: 85%' },
          ]} />
          <div className="dashboard-grid">
            <ChartCard title="User Engagement Trends" fullWidth>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={s.userEngagement}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="users" stroke="#1a3a6b" strokeWidth={2} name="Active Users" dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="sessions" stroke="#ff9933" strokeWidth={2} name="Total Sessions" dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="completions" stroke="#138808" strokeWidth={2} name="Module Completions" dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
            <ChartCard title="Sector Distribution">
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie data={s.sectorAnalysis.slice(0, 5)} dataKey="count" nameKey="sector" cx="50%" cy="50%" outerRadius={80} label={({ sector, percent }) => `${sector.slice(0, 8)}… ${(percent * 100).toFixed(0)}%`}>
                    {s.sectorAnalysis.slice(0, 5).map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
            <ChartCard title="Funding Trend (₹ Cr)">
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={s.fundingByQuarter}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="quarter" fontSize={11} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Area type="monotone" dataKey="amount" stroke="#138808" fill="#138808" fillOpacity={0.2} name="Funding (₹Cr)" />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
            <TableCard
              title="Recent Platform Activity"
              badge={`${s.recentActivities.length} events`}
              count={s.recentActivities.length}
              headers={['User', 'Action', 'State', 'Type', 'Time']}
              rows={s.recentActivities.map((a) => (
                <tr key={a.id}>
                  <td style={{ fontWeight: 500 }}>{a.user}</td>
                  <td>{a.action}</td>
                  <td>{a.state}</td>
                  <td><span className="badge badge-blue">{a.type}</span></td>
                  <td style={{ color: 'var(--gov-muted)' }}>{a.time}</td>
                </tr>
              ))}
            />
            <TableCard
              title="Platform Alerts"
              count={s.platformAlerts.length}
              headers={['Alert', 'Severity', 'Time', 'Status']}
              rows={s.platformAlerts.map((a) => (
                <tr key={a.id}>
                  <td>{a.alert}</td>
                  <td>{statusBadge(a.severity)}</td>
                  <td style={{ color: 'var(--gov-muted)' }}>{a.time}</td>
                  <td>{statusBadge(a.resolved ? 'Completed' : 'Pending')}</td>
                </tr>
              ))}
            />
          </div>
        </>
      );

    case 'engagement':
      return (
        <>
          <StatCards items={[
            { label: 'Daily Active Users', value: s.engagementMetrics.dailyActiveUsers.toLocaleString(), trend: `+${s.engagementMetrics.newUsersThisWeek} new this week` },
            { label: 'Weekly Active Users', value: s.engagementMetrics.weeklyActiveUsers.toLocaleString(), trend: '↑ 6% vs last week' },
            { label: 'Avg Session Duration', value: s.engagementMetrics.avgSessionDuration, trend: '↑ 1m 12s' },
            { label: 'Sessions per User', value: s.engagementMetrics.avgSessionsPerUser, trend: '↑ 0.3' },
            { label: 'Retention Rate', value: `${s.engagementMetrics.retentionRate}%`, trend: '↑ 2%' },
            { label: 'Bounce Rate', value: `${s.engagementMetrics.bounceRate}%`, trend: '↓ 3%', trendUp: false },
          ]} />
          <div className="dashboard-grid">
            <TableCard
              title="Engagement by District"
              action="Export"
              count={s.engagementByState.length}
              headers={['District', 'State', 'Active Users', 'Sessions', 'Avg Duration', 'Retention', 'Trend']}
              rows={s.engagementByState.map((r) => (
                <tr key={r.state}>
                  <td style={{ fontWeight: 500 }}>{r.state}</td>
                  <td>{r.region}</td>
                  <td>{r.activeUsers.toLocaleString()}</td>
                  <td>{r.sessions.toLocaleString()}</td>
                  <td>{r.avgDuration}</td>
                  <td>{r.retention}%</td>
                  <td><span className="stat-trend up">{r.trend}</span></td>
                </tr>
              ))}
            />
            <TableCard
              title="Top Engaged Entrepreneurs"
              count={s.topEngagedUsers.length}
              headers={['Rank', 'Name', 'Business', 'State', 'Sessions', 'Modules', 'Score', 'Last Active']}
              rows={s.topEngagedUsers.map((u) => (
                <tr key={u.rank}>
                  <td><span className="badge badge-green">#{u.rank}</span></td>
                  <td style={{ fontWeight: 500 }}>{u.name}</td>
                  <td>{u.business}</td>
                  <td>{u.state}</td>
                  <td>{u.sessions}</td>
                  <td>{u.modules}</td>
                  <td><span className="badge badge-green">{u.score}</span></td>
                  <td style={{ color: 'var(--gov-muted)' }}>{u.lastActive}</td>
                </tr>
              ))}
            />
            <TableCard
              title="Engagement by Channel"
              count={s.engagementByChannel.length}
              headers={['Channel', 'Users', 'Sessions', 'Share']}
              rows={s.engagementByChannel.map((c) => (
                <tr key={c.channel}>
                  <td style={{ fontWeight: 500 }}>{c.channel}</td>
                  <td>{c.users.toLocaleString()}</td>
                  <td>{c.sessions.toLocaleString()}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 80, flex: 'none' }}>
                        <div className="progress-fill" style={{ width: `${Math.min(c.percentage, 100)}%` }} />
                      </div>
                      {c.percentage}%
                    </div>
                  </td>
                </tr>
              ))}
            />
            <TableCard
              title="Daily Engagement Log"
              count={s.engagementDailyLog.length}
              fullWidth
              headers={['Date', 'Active Users', 'New Users', 'Sessions', 'Avg Duration', 'Bounce Rate']}
              rows={s.engagementDailyLog.map((d) => (
                <tr key={d.id}>
                  <td>{d.date}</td>
                  <td>{d.activeUsers.toLocaleString()}</td>
                  <td>{d.newUsers}</td>
                  <td>{d.sessions.toLocaleString()}</td>
                  <td>{d.avgDuration}</td>
                  <td>{d.bounceRate}</td>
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
            { label: 'Overall Completion Rate', value: `${s.learningCompletionRate}%`, trend: '↑ 4% this quarter' },
            { label: 'Modules Enrolled', value: s.moduleStats.reduce((a, m) => a + m.enrolled, 0).toLocaleString(), trend: `Across ${s.moduleStats.length} modules` },
            { label: 'Modules Completed', value: s.moduleStats.reduce((a, m) => a + m.completed, 0).toLocaleString(), trend: '↑ 320 this month' },
            { label: 'In Progress', value: s.moduleStats.reduce((a, m) => a + m.inProgress, 0).toLocaleString(), trend: 'Active learners' },
            { label: 'Avg Time to Complete', value: '4.2 days', trend: '↓ 0.8 days' },
            { label: 'Dropout Rate', value: '18%', trend: '↓ 2%', trendUp: false },
          ]} />
          <div className="dashboard-grid">
            <TableCard
              title="Module-wise Performance"
              action="Export"
              count={s.moduleStats.length}
              headers={['Module', 'Category', 'Enrolled', 'Completed', 'In Progress', 'Rate', 'Avg Days']}
              rows={s.moduleStats.map((m) => (
                <tr key={m.module}>
                  <td style={{ fontWeight: 500 }}>{m.module}</td>
                  <td>{m.category}</td>
                  <td>{m.enrolled.toLocaleString()}</td>
                  <td>{m.completed.toLocaleString()}</td>
                  <td>{m.inProgress.toLocaleString()}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 60, flex: 'none' }}>
                        <div className="progress-fill green" style={{ width: `${m.rate}%` }} />
                      </div>
                      {m.rate}%
                    </div>
                  </td>
                  <td>{m.avgDays} days</td>
                </tr>
              ))}
            />
            <ChartCard title="Completions by Month">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={s.userEngagement}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="completions" fill="#138808" name="Completions" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
            <TableCard
              title="Learning by District"
              fullWidth
              count={s.learningByState.length}
              headers={['District', 'State', 'Enrolled', 'Completed', 'Completion Rate']}
              rows={s.learningByState.map((r) => (
                <tr key={r.state}>
                  <td style={{ fontWeight: 500 }}>{r.state}</td>
                  <td>{r.region}</td>
                  <td>{r.enrolled.toLocaleString()}</td>
                  <td>{r.completed.toLocaleString()}</td>
                  <td><span className={`badge ${r.rate >= 60 ? 'badge-green' : 'badge-yellow'}`}>{r.rate}%</span></td>
                </tr>
              ))}
            />
            <TableCard
              title="Recent Enrollments"
              fullWidth
              count={s.learningEnrollments.length}
              headers={['ID', 'User', 'Module', 'Enrolled', 'Progress', 'Status', 'Score']}
              rows={s.learningEnrollments.map((r) => (
                <tr key={r.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.78rem' }}>{r.id}</td>
                  <td style={{ fontWeight: 500 }}>{r.user}</td>
                  <td>{r.module}</td>
                  <td style={{ color: 'var(--gov-muted)' }}>{r.enrolled}</td>
                  <td>{r.progress}%</td>
                  <td>{statusBadge(r.status)}</td>
                  <td>{r.score}</td>
                </tr>
              ))}
            />
          </div>
        </>
      );

    case 'performance':
      return (
        <>
          <StatCards items={[
            ...s.businessPerformance.map((b) => ({ label: b.metric, value: b.value, trend: b.trend })),
            { label: 'Avg Health Score', value: s.avgHealthScore, trend: '↑ 3 points' },
            { label: 'Businesses Formalized', value: '3,280', trend: '82% of target' },
          ]} />
          <div className="dashboard-grid">
            <ChartCard title="Performance Trend (6 Quarters)" fullWidth>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={s.performanceTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="quarter" fontSize={11} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" stroke="#1a3a6b" strokeWidth={2} name="Revenue Growth (%)" dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="jobs" stroke="#ff9933" strokeWidth={2} name="Jobs Created" dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="survival" stroke="#138808" strokeWidth={2} name="Survival Rate (%)" dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="healthScore" stroke="#0066cc" strokeWidth={2} name="Avg Health Score" dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
            <ChartCard title="Monthly Revenue Growth (%)">
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={s.monthlyPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" fontSize={12} />
                  <YAxis fontSize={12} domain={[12, 20]} />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" stroke="#1a3a6b" fill="#1a3a6b" fillOpacity={0.15} name="Revenue Growth (%)" />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
            <ChartCard title="Health Score Distribution">
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie data={s.healthScoreDistribution} dataKey="count" nameKey="range" cx="50%" cy="50%" outerRadius={80} label={({ percentage }) => `${percentage}%`}>
                    {s.healthScoreDistribution.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
            <TableCard
              title="Performance by Sector"
              action="Export"
              count={s.performanceBySector.length}
              headers={['Sector', 'Avg Revenue', 'Growth', 'Jobs', 'Survival', 'Health Score', 'Export %', 'Formalization']}
              rows={s.performanceBySector.map((p) => (
                <tr key={p.sector}>
                  <td style={{ fontWeight: 500 }}>{p.sector}</td>
                  <td>{p.avgRevenue}</td>
                  <td><span className="stat-trend up">{p.growth}</span></td>
                  <td>{p.jobsCreated.toLocaleString()}</td>
                  <td>{p.survivalRate}%</td>
                  <td><span className="badge badge-blue">{p.healthScore}</span></td>
                  <td>{p.exportRate}%</td>
                  <td>{p.formalization}%</td>
                </tr>
              ))}
            />
            <TableCard
              title="Performance by District"
              count={s.performanceByState.length}
              headers={['District', 'State', 'Businesses', 'Avg Revenue', 'Growth', 'Health', 'Jobs', 'Survival', 'Top Sector']}
              rows={s.performanceByState.map((p) => (
                <tr key={p.state}>
                  <td style={{ fontWeight: 500 }}>{p.state}</td>
                  <td>{p.region}</td>
                  <td>{p.businesses.toLocaleString()}</td>
                  <td>{p.avgRevenue}</td>
                  <td><span className="stat-trend up">{p.growth}</span></td>
                  <td><span className="badge badge-blue">{p.healthScore}</span></td>
                  <td>{p.jobs.toLocaleString()}</td>
                  <td>{p.survival}%</td>
                  <td>{p.topSector}</td>
                </tr>
              ))}
            />
            <TableCard
              title="Performance by Business Stage"
              headers={['Stage', 'Count', 'Avg Revenue', 'Survival Rate', 'Health Score', 'Funding Access']}
              rows={s.performanceByStage.map((p) => (
                <tr key={p.stage}>
                  <td style={{ fontWeight: 500 }}>{p.stage}</td>
                  <td>{p.count.toLocaleString()}</td>
                  <td>{p.avgRevenue}</td>
                  <td>{p.survival}%</td>
                  <td><span className="badge badge-blue">{p.healthScore}</span></td>
                  <td>{p.fundingAccess}%</td>
                </tr>
              ))}
            />
            <TableCard
              title="Top Performing Businesses"
              count={s.topPerformingBusinesses.length}
              headers={['Rank', 'Business', 'Owner', 'Sector', 'State', 'Revenue', 'Growth', 'Score', 'Jobs']}
              rows={s.topPerformingBusinesses.map((b) => (
                <tr key={b.rank}>
                  <td><span className="badge badge-green">#{b.rank}</span></td>
                  <td style={{ fontWeight: 500 }}>{b.name}</td>
                  <td>{b.owner}</td>
                  <td>{b.sector}</td>
                  <td>{b.state}</td>
                  <td style={{ fontWeight: 600, color: 'var(--gov-green)' }}>{b.revenue}</td>
                  <td><span className="stat-trend up">{b.growth}</span></td>
                  <td><span className="badge badge-green">{b.healthScore}</span></td>
                  <td>{b.jobs}</td>
                </tr>
              ))}
            />
            <ChartCard title="Revenue Band Distribution">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={s.revenueBands}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="band" fontSize={10} angle={-15} textAnchor="end" height={50} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#ff9933" name="Businesses" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
            <TableCard
              title="Compliance Performance"
              count={s.compliancePerformance.length}
              fullWidth
              headers={['Category', 'Compliant', 'Total Eligible', 'Compliance Rate', 'Status']}
              rows={s.compliancePerformance.map((c) => (
                <tr key={c.category}>
                  <td style={{ fontWeight: 500 }}>{c.category}</td>
                  <td>{c.compliant.toLocaleString()}</td>
                  <td>{c.total.toLocaleString()}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 80, flex: 'none' }}>
                        <div className="progress-fill green" style={{ width: `${c.rate}%` }} />
                      </div>
                      {c.rate}%
                    </div>
                  </td>
                  <td><span className={`badge ${c.rate >= 70 ? 'badge-green' : c.rate >= 55 ? 'badge-yellow' : 'badge-red'}`}>{c.rate >= 70 ? 'Good' : c.rate >= 55 ? 'Moderate' : 'Needs Attention'}</span></td>
                </tr>
              ))}
            />
            <ChartCard title="Formalization & Export Growth" fullWidth>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={s.performanceTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="quarter" fontSize={11} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="formalized" fill="#1a3a6b" name="Businesses Formalized" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="exports" fill="#138808" name="Export-Ready Businesses" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </>
      );

    case 'funding':
      return (
        <>
          <StatCards items={[
            { label: 'Total Funding Facilitated', value: `₹${s.fundingFacilitated}Cr`, trend: '↑ ₹6.2Cr this quarter' },
            { label: 'Total Applications', value: s.schemeApplications.toLocaleString(), trend: 'All schemes' },
            { label: 'Approval Rate', value: '68%', trend: '↑ 3%' },
            { label: 'Avg Disbursement', value: '₹11.6L', trend: 'Per beneficiary' },
            { label: 'Beneficiaries', value: '2,650', trend: '+180 this quarter' },
            { label: 'Pending Applications', value: '420', trend: 'Under review' },
          ]} />
          <div className="dashboard-grid">
            <ChartCard title="Funding by Quarter (₹ Cr)">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={s.fundingByQuarter}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="quarter" fontSize={11} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="amount" fill="#138808" name="Amount (₹Cr)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
            <TableCard
              title="Funding by Scheme"
              count={s.schemeStats.length}
              headers={['Scheme', 'Applied', 'Approved', 'Amount Disbursed', 'Approval Rate']}
              rows={s.schemeStats.map((sc) => (
                <tr key={sc.scheme}>
                  <td style={{ fontWeight: 500 }}>{sc.scheme}</td>
                  <td>{sc.applications.toLocaleString()}</td>
                  <td>{sc.approved.toLocaleString()}</td>
                  <td style={{ fontWeight: 600, color: 'var(--gov-green)' }}>{sc.amount}</td>
                  <td>{Math.round((sc.approved / sc.applications) * 100)}%</td>
                </tr>
              ))}
            />
            <TableCard
              title="Funding by District"
              fullWidth
              count={s.fundingByState.length}
              headers={['District', 'State', 'Amount (₹Cr)', 'Beneficiaries', 'Applications']}
              rows={s.fundingByState.map((f) => (
                <tr key={f.state}>
                  <td style={{ fontWeight: 500 }}>{f.state}</td>
                  <td>{f.region}</td>
                  <td style={{ fontWeight: 600, color: 'var(--gov-green)' }}>₹{f.amount}Cr</td>
                  <td>{f.beneficiaries}</td>
                  <td>{f.schemes}</td>
                </tr>
              ))}
            />
            <TableCard
              title="Funding Disbursements"
              fullWidth
              count={s.fundingDisbursements.length}
              headers={['ID', 'Beneficiary', 'Business', 'Scheme', 'Amount', 'State', 'Date', 'Status']}
              rows={s.fundingDisbursements.map((f) => (
                <tr key={f.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.78rem' }}>{f.id}</td>
                  <td style={{ fontWeight: 500 }}>{f.beneficiary}</td>
                  <td>{f.business}</td>
                  <td>{f.scheme}</td>
                  <td style={{ fontWeight: 600, color: 'var(--gov-green)' }}>{f.amount}</td>
                  <td>{f.state}</td>
                  <td style={{ color: 'var(--gov-muted)' }}>{f.date}</td>
                  <td>{statusBadge(f.status)}</td>
                </tr>
              ))}
            />
          </div>
        </>
      );

    case 'linkages':
      return (
        <>
          <StatCards items={[
            { label: 'Total Linkages', value: s.marketLinkages.toLocaleString(), trend: '+45 this month' },
            { label: 'Active Linkages', value: '980', trend: '76% of total' },
            { label: 'Total Deal Value', value: '₹142Cr', trend: 'Annual estimated' },
            { label: 'Export Linkages', value: '220', trend: '17% of total' },
            { label: 'Pending Approvals', value: '86', trend: 'Awaiting confirmation' },
            { label: 'Avg Deal Size', value: '₹11.1L', trend: 'Per linkage' },
          ]} />
          <div className="dashboard-grid">
            <TableCard
              title="Market Linkages"
              action="Export"
              count={s.linkagesList.length}
              headers={['ID', 'Buyer', 'Seller', 'Sector', 'State', 'Value', 'Status', 'Date']}
              rows={s.linkagesList.map((l) => (
                <tr key={l.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{l.id}</td>
                  <td style={{ fontWeight: 500 }}>{l.buyer}</td>
                  <td>{l.seller}</td>
                  <td>{l.sector}</td>
                  <td>{l.state}</td>
                  <td>{l.value}</td>
                  <td>{statusBadge(l.status)}</td>
                  <td style={{ color: 'var(--gov-muted)' }}>{l.date}</td>
                </tr>
              ))}
            />
            <TableCard
              title="Linkages by Type"
              headers={['Type', 'Count', 'Share']}
              rows={s.linkagesByType.map((l) => (
                <tr key={l.type}>
                  <td style={{ fontWeight: 500 }}>{l.type}</td>
                  <td>{l.count}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 80, flex: 'none' }}>
                        <div className="progress-fill saffron" style={{ width: `${l.percentage}%` }} />
                      </div>
                      {l.percentage}%
                    </div>
                  </td>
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
            { label: 'Total Applications', value: s.schemeApplications.toLocaleString(), trend: '+124 this month' },
            { label: 'Approved', value: '2,650', trend: '68% approval rate' },
            { label: 'Under Review', value: '620', trend: 'Avg 5 days processing' },
            { label: 'Rejected', value: '420', trend: '11% rejection rate', trendUp: false },
            { label: 'Total Disbursed', value: '₹45.2Cr', trend: 'All schemes' },
            { label: 'Most Applied', value: 'MUDRA', trend: '1,240 applications' },
          ]} />
          <div className="dashboard-grid">
            <TableCard
              title="Recent Scheme Applications"
              count={s.schemeApplicationsList.length}
              action="Export"
              headers={['ID', 'Applicant', 'Business', 'Scheme', 'Amount', 'State', 'Status', 'Date']}
              rows={s.schemeApplicationsList.map((a) => (
                <tr key={a.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{a.id}</td>
                  <td style={{ fontWeight: 500 }}>{a.applicant}</td>
                  <td>{a.business}</td>
                  <td>{a.scheme}</td>
                  <td>{a.amount}</td>
                  <td>{a.state}</td>
                  <td>{statusBadge(a.status)}</td>
                  <td style={{ color: 'var(--gov-muted)' }}>{a.date}</td>
                </tr>
              ))}
            />
            <ChartCard title="Applications vs Approvals by Scheme">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={s.schemeStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="scheme" fontSize={11} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="applications" fill="#1a3a6b" name="Applied" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="approved" fill="#138808" name="Approved" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
            <TableCard
              title="Scheme Summary"
              count={s.schemeStats.length}
              fullWidth
              headers={['Scheme', 'Ministry', 'Applied', 'Approved', 'Rejected', 'Amount', 'Approval Rate']}
              rows={s.schemeStats.map((sc) => (
                <tr key={sc.scheme}>
                  <td style={{ fontWeight: 500 }}>{sc.scheme}</td>
                  <td>{sc.ministry}</td>
                  <td>{sc.applications.toLocaleString()}</td>
                  <td>{sc.approved.toLocaleString()}</td>
                  <td>{(sc.applications - sc.approved).toLocaleString()}</td>
                  <td style={{ fontWeight: 600, color: 'var(--gov-green)' }}>{sc.amount}</td>
                  <td>{Math.round((sc.approved / sc.applications) * 100)}%</td>
                </tr>
              ))}
            />
          </div>
        </>
      );

    case 'geographic':
      return (
        <>
          <StatCards items={[
            { label: 'States Covered', value: '28', trend: 'All states & UTs' },
            { label: 'Districts Covered', value: '412', trend: '+18 this quarter' },
            { label: 'Top State', value: 'Maharashtra', trend: '2,840 users' },
            { label: 'Rural Users', value: '45%', trend: '5,620 entrepreneurs' },
            { label: 'Urban Users', value: '55%', trend: '6,830 entrepreneurs' },
            { label: 'Coverage Target', value: '85%', trend: 'Current: 78%' },
          ]} />
          <div className="dashboard-grid">
            <ChartCard title="Users by State">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={s.geographicCoverage}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="state" fontSize={10} angle={-20} textAnchor="end" height={60} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="users" fill="#1a3a6b" name="Users" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
            <TableCard
              title="State-wise Coverage"
              headers={['State', 'Users', 'Share', 'Coverage']}
              rows={s.geographicCoverage.map((g) => (
                <tr key={g.state}>
                  <td style={{ fontWeight: 500 }}>{g.state}</td>
                  <td>{g.users.toLocaleString()}</td>
                  <td>{g.percentage}%</td>
                  <td>
                    <div className="progress-bar" style={{ width: 120 }}>
                      <div className="progress-fill" style={{ width: `${g.percentage * 3}%` }} />
                    </div>
                  </td>
                </tr>
              ))}
            />
            <TableCard
              title="Top Districts"
              count={s.geographicDistricts.length}
              fullWidth
              headers={['District', 'State', 'Users', 'Programmes', 'Schemes', 'Rural Share', 'Active Rate']}
              rows={s.geographicDistricts.map((d) => (
                <tr key={d.district}>
                  <td style={{ fontWeight: 500 }}>{d.district}</td>
                  <td>{d.state}</td>
                  <td>{d.users.toLocaleString()}</td>
                  <td>{d.programmes}</td>
                  <td>{d.schemes}</td>
                  <td>{d.ruralShare}</td>
                  <td>{d.activeRate}</td>
                </tr>
              ))}
            />
          </div>
        </>
      );

    case 'sector':
      return (
        <>
          <StatCards items={[
            { label: 'Total Sectors', value: s.sectorAnalysis.length, trend: 'Active categories' },
            { label: 'Largest Sector', value: 'Agriculture', trend: '2,890 entrepreneurs' },
            { label: 'Fastest Growing', value: 'Technology', trend: '+22% growth' },
            { label: 'Avg Sector Growth', value: '12%', trend: '↑ 2% YoY' },
            { label: 'Women in Handicrafts', value: '72%', trend: 'Highest female share' },
            { label: 'Export-oriented', value: 'Food Processing', trend: '18% growth' },
          ]} />
          <div className="dashboard-grid">
            <ChartCard title="Entrepreneurs by Sector">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={s.sectorAnalysis} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" fontSize={12} />
                  <YAxis dataKey="sector" type="category" fontSize={11} width={100} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#1a3a6b" name="Entrepreneurs" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
            <TableCard
              title="Sector Analysis Details"
              count={s.sectorAnalysis.length}
              headers={['Sector', 'Entrepreneurs', 'Growth Rate', 'Share']}
              rows={s.sectorAnalysis.map((sec) => (
                <tr key={sec.sector}>
                  <td style={{ fontWeight: 500 }}>{sec.sector}</td>
                  <td>{sec.count.toLocaleString()}</td>
                  <td><span className={`stat-trend ${sec.growth >= 10 ? 'up' : ''}`}>+{sec.growth}%</span></td>
                  <td>{Math.round((sec.count / s.totalUsers) * 100)}%</td>
                </tr>
              ))}
            />
          </div>
        </>
      );

    case 'gender':
      return (
        <>
          <StatCards items={[
            { label: 'Women Entrepreneurs', value: '4,980', trend: '40% of total' },
            { label: 'Men Entrepreneurs', value: '6,720', trend: '54% of total' },
            { label: 'Women Funding (₹Cr)', value: '18.5', trend: '41% of total funding' },
            { label: 'Women-led Startups', value: '+22%', trend: 'Growth this year' },
            { label: 'Stand-Up India (Women)', value: '420', trend: 'Approved loans' },
            { label: 'Gender Gap (Funding)', value: '13%', trend: '↓ 2% improvement', trendUp: false },
          ]} />
          <div className="dashboard-grid">
            <ChartCard title="Gender Distribution">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={s.genderDisaggregated} dataKey="count" nameKey="category" cx="50%" cy="50%" outerRadius={90} label={({ percentage }) => `${percentage}%`}>
                    {s.genderDisaggregated.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
            <TableCard
              title="Gender-Disaggregated Data"
              headers={['Category', 'Count', 'Share', 'Funding (₹Cr)', 'Avg Health Score']}
              rows={s.genderDisaggregated.map((g, i) => (
                <tr key={g.category}>
                  <td style={{ fontWeight: 500 }}>{g.category}</td>
                  <td>{g.count.toLocaleString()}</td>
                  <td>{g.percentage}%</td>
                  <td>{g.funding}</td>
                  <td>{[74, 69, 71][i]}</td>
                </tr>
              ))}
            />
            <TableCard
              title="Gender by District"
              fullWidth
              count={s.genderByDistrict.length}
              headers={['District', 'State', 'Women', 'Men', 'Women Share', 'Women Funding']}
              rows={s.genderByDistrict.map((g) => (
                <tr key={g.district}>
                  <td style={{ fontWeight: 500 }}>{g.district}</td>
                  <td>{g.state}</td>
                  <td>{g.women.toLocaleString()}</td>
                  <td>{g.men.toLocaleString()}</td>
                  <td>{g.womenShare}</td>
                  <td>{g.fundingWomen}</td>
                </tr>
              ))}
            />
          </div>
        </>
      );

    case 'impact':
      return (
        <>
          <StatCards items={[
            { label: 'Programme Impact Score', value: `${s.programmeImpactScore}%`, trend: 'Target: 85%' },
            { label: 'Jobs Created', value: '4,280', trend: '+520 this year' },
            { label: 'Business Survival Rate', value: '76%', trend: '↑ 2%' },
            { label: 'Export Enabled', value: '340', trend: '+45 this quarter' },
            { label: 'Avg Revenue Growth', value: '18%', trend: '↑ 3%' },
            { label: 'Lives Impacted', value: '18,400', trend: 'Direct + indirect' },
            { label: 'GDP Contribution', value: '₹842Cr', trend: 'Annual estimate' },
            { label: 'Women-led Startups', value: '4,980', trend: '40% of total' },
          ]} />
          <div className="highlight-cards">
            {s.impactHighlights.map((h) => (
              <div className="highlight-card" key={h.title}>
                <div className="highlight-label">{h.title}</div>
                <div className="highlight-value">{h.value}</div>
                <div className="highlight-detail">{h.detail}</div>
              </div>
            ))}
          </div>
          <div className="dashboard-grid">
            <ChartCard title="Programme Growth Over Years (2021–2026)" fullWidth>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={s.impactTimeline}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="year" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="entrepreneurs" stroke="#1a3a6b" strokeWidth={2} name="Entrepreneurs" dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="funding" stroke="#138808" strokeWidth={2} name="Funding (₹Cr)" dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="jobs" stroke="#ff9933" strokeWidth={2} name="Jobs Created" dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="womenLed" stroke="#9333ea" strokeWidth={2} name="Women-led" dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="rural" stroke="#0891b2" strokeWidth={2} name="Rural Entrepreneurs" dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
            <ChartCard title="Quarterly Impact (2025–2026)">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={s.impactQuarterly}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="quarter" fontSize={10} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="newEntrepreneurs" fill="#1a3a6b" name="New Entrepreneurs" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="jobs" fill="#ff9933" name="Jobs Created" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
            <ChartCard title="Funding & Linkages by Quarter">
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={s.impactQuarterly}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="quarter" fontSize={10} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="funding" stroke="#138808" strokeWidth={2} name="Funding (₹Cr)" dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="linkages" stroke="#0066cc" strokeWidth={2} name="Market Linkages" dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
            <TableCard
              title="Impact vs Targets"
              count={s.impactMetrics.length}
              action="Download Report"
              headers={['Metric', 'Achieved', 'Target', 'Progress', 'Status']}
              rows={s.impactMetrics.map((m) => (
                <tr key={m.metric}>
                  <td style={{ fontWeight: 500 }}>{m.metric}</td>
                  <td>{m.value}</td>
                  <td>{m.target}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 80, flex: 'none' }}>
                        <div className="progress-fill green" style={{ width: `${m.progress}%` }} />
                      </div>
                      {m.progress}%
                    </div>
                  </td>
                  <td><span className={`badge ${m.progress >= 80 ? 'badge-green' : m.progress >= 65 ? 'badge-yellow' : 'badge-red'}`}>{m.progress >= 80 ? 'On Track' : m.progress >= 65 ? 'In Progress' : 'At Risk'}</span></td>
                </tr>
              ))}
            />
            <TableCard
              title="Impact by District"
              count={s.impactByState.length}
              headers={['District', 'State', 'Entrepreneurs', 'Jobs', 'Funding (₹Cr)', 'Women-led', 'Impact Score']}
              rows={s.impactByState.map((r) => (
                <tr key={r.state}>
                  <td style={{ fontWeight: 500 }}>{r.state}</td>
                  <td>{r.region}</td>
                  <td>{r.entrepreneurs.toLocaleString()}</td>
                  <td>{r.jobs.toLocaleString()}</td>
                  <td style={{ fontWeight: 600, color: 'var(--gov-green)' }}>₹{r.funding}Cr</td>
                  <td>{r.womenLed.toLocaleString()}</td>
                  <td><span className={`badge ${r.impactScore >= 80 ? 'badge-green' : 'badge-yellow'}`}>{r.impactScore}</span></td>
                </tr>
              ))}
            />
            <TableCard
              title="Impact by Programme"
              count={s.impactByProgramme.length}
              fullWidth
              headers={['Programme', 'Participants', 'Completion %', 'Jobs', 'Funding (₹Cr)', 'Rating']}
              rows={s.impactByProgramme.map((p) => (
                <tr key={p.programme}>
                  <td style={{ fontWeight: 500 }}>{p.programme}</td>
                  <td>{p.participants.toLocaleString()}</td>
                  <td>{p.completion}%</td>
                  <td>{p.jobs.toLocaleString()}</td>
                  <td>₹{p.funding}Cr</td>
                  <td>★ {p.rating}</td>
                </tr>
              ))}
            />
            <TableCard
              title="SDG Contributions"
              fullWidth
              headers={['SDG Goal', 'Key Indicator', 'Contribution', 'Status']}
              rows={s.sdgContributions.map((sdg) => (
                <tr key={sdg.sdg}>
                  <td style={{ fontWeight: 500 }}>{sdg.sdg}</td>
                  <td>{sdg.indicator}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 80, flex: 'none' }}>
                        <div className="progress-fill" style={{ width: `${sdg.contribution}%` }} />
                      </div>
                      {sdg.contribution}%
                    </div>
                  </td>
                  <td><span className={`badge ${sdg.status === 'On Track' ? 'badge-green' : 'badge-yellow'}`}>{sdg.status}</span></td>
                </tr>
              ))}
            />
            <TableCard
              title="Economic Impact Summary"
              count={s.economicImpact.length}
              fullWidth
              headers={['Metric', 'Value', 'Description']}
              rows={s.economicImpact.map((e) => (
                <tr key={e.metric}>
                  <td style={{ fontWeight: 500 }}>{e.metric}</td>
                  <td style={{ fontWeight: 600, color: 'var(--gov-navy)' }}>{e.value}</td>
                  <td style={{ color: 'var(--gov-muted)', fontSize: '0.85rem' }}>{e.description}</td>
                </tr>
              ))}
            />
            <TableCard
              title="Success Stories"
              count={s.successStories.length}
              fullWidth
              action="View All"
              headers={['Name', 'Business', 'State', 'Story', 'Impact', 'Year']}
              rows={s.successStories.map((story, i) => (
                <tr key={`${story.name}-${i}`}>
                  <td style={{ fontWeight: 500 }}>{story.name}</td>
                  <td>{story.business}</td>
                  <td>{story.state}</td>
                  <td style={{ maxWidth: 280, fontSize: '0.85rem', color: 'var(--gov-muted)' }}>{story.story}</td>
                  <td style={{ fontWeight: 500, color: 'var(--gov-green)' }}>{story.impact}</td>
                  <td><span className="badge badge-blue">{story.year}</span></td>
                </tr>
              ))}
            />
          </div>
        </>
      );

    case 'settings':
      return (
        <div className="dashboard-grid">
          <div className="card">
            <div className="card-header"><h3>Programme Settings</h3></div>
            <div className="card-body">
              <div className="settings-form">
                <div className="form-group">
                  <label>Programme Name</label>
                  <input type="text" defaultValue="National MSME Entrepreneurship Programme" readOnly />
                </div>
                <div className="form-group">
                  <label>Reporting Period</label>
                  <select defaultValue="quarterly">
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Notification Email</label>
                  <input type="email" defaultValue="admin@msme.gov.in" />
                </div>
                <div className="form-group">
                  <label><input type="checkbox" defaultChecked /> Enable automated compliance reminders</label>
                </div>
                <div className="form-group">
                  <label><input type="checkbox" defaultChecked /> Send weekly engagement reports</label>
                </div>
                <button type="button" className="btn btn-primary btn-sm">Save Settings</button>
              </div>
            </div>
          </div>
          <TableCard
            title="Admin Users"
            count={s.adminUsers.length}
            action="Add User"
            headers={['ID', 'Name', 'Role', 'Email', 'State', 'Last Login', 'Status']}
            rows={s.adminUsers.map((u) => (
              <tr key={u.id}>
                <td style={{ fontFamily: 'monospace', fontSize: '0.78rem' }}>{u.id}</td>
                <td style={{ fontWeight: 500 }}>{u.name}</td>
                <td>{u.role}</td>
                <td>{u.email}</td>
                <td>{u.state}</td>
                <td style={{ color: 'var(--gov-muted)' }}>{u.lastLogin}</td>
                <td>{statusBadge(u.status)}</td>
              </tr>
            ))}
          />
        </div>
      );

    default:
      return null;
  }
}

export default function AdminDashboard() {
  const { section } = useParams();

  if (section && !VALID_SECTIONS.includes(section)) {
    return <Navigate to="/dashboard/admin" replace />;
  }

  return (
    <DashboardLayout type="admin">
      <SectionContent section={section || 'overview'} />
    </DashboardLayout>
  );
}
