import React from 'react';

const DashboardTPO = ({ onShowToast }) => {
  const kpis = [
    { label: 'Total Recruiters', value: '142', sub: '+12 this month', icon: '🏢' },
    { label: 'Active Pipeline', value: '28', sub: '8 at JD received', icon: '📈' },
    { label: 'Drives This Month', value: '14', sub: '6 completed', icon: '📅' },
    { label: 'Offers Released', value: '840', sub: 'Avg CTC 6.2 LPA', icon: '🏆' },
    { label: 'DOJ Confirmed', value: '612', sub: '73% conversion', icon: '✅' },
    { label: 'Overdue Follow-ups', value: '09', sub: 'Action required', icon: '⚠️', alert: 'red' },
  ];

  return (
    <div className="dash-body">
      <div className="hd" style={{ marginBottom: '24px', border: 'none', background: 'transparent', padding: 0 }}>
        <div>
          <h1 style={{ fontSize: '24px' }}>TPO Dashboard</h1>
          <p style={{ color: 'var(--sub)' }}>Welcome back. Here is your placement cell overview for Today.</p>
        </div>
      </div>

      {/* KPI Row */}
      <div className="kpi-row">
        {kpis.map((kpi, i) => (
          <div key={i} className="card" style={{ padding: '20px', background: 'var(--panel)', cursor: 'pointer' }} onClick={() => onShowToast(`Drilling down into ${kpi.label}...`)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ fontSize: '12px', color: 'var(--muted)', fontWeight: '600', textTransform: 'uppercase' }}>{kpi.label}</span>
              <span>{kpi.icon}</span>
            </div>
            <div style={{ fontSize: '28px', fontWeight: '700', color: kpi.alert === 'red' ? 'var(--bad)' : 'var(--text)' }}>
              {kpi.value}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--sub)', marginTop: '4px' }}>{kpi.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid">
        {/* Recent Activity */}
        <div className="card span8" style={{ background: 'var(--panel)' }}>
          <div className="hd">
            <div>
              <h3>Recent Activity</h3>
              <p>Last 5 recruiter and drive updates</p>
            </div>
            <button className="btn ghost" style={{ fontSize: '12px' }} onClick={() => onShowToast('Loading full activity logs...')}>View All</button>
          </div>
          <div className="bd" style={{ padding: 0 }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Entity</th>
                  <th>Action</th>
                  <th>User</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><b>Google India</b></td>
                  <td><span className="pill ok" style={{ fontSize: '10px' }}>JD Received</span></td>
                  <td>Administrator</td>
                  <td>2h ago</td>
                </tr>
                <tr>
                  <td><b>TCS Ninja Drive</b></td>
                  <td><span className="pill" style={{ fontSize: '10px' }}>Round 1 Started</span></td>
                  <td>Coordinator</td>
                  <td>4h ago</td>
                </tr>
                <tr>
                  <td><b>Microsoft</b></td>
                  <td><span className="pill warn" style={{ fontSize: '10px' }}>Follow-up Sent</span></td>
                  <td>Administrator</td>
                  <td>Yesterday</td>
                </tr>
                <tr>
                  <td><b>Accenture</b></td>
                  <td><span className="pill ok" style={{ fontSize: '10px' }}>Offers Released</span></td>
                  <td>Administrator</td>
                  <td>Yesterday</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerts Panel */}
        <div className="card span4" style={{ background: 'var(--panel)' }}>
          <div className="hd">
            <h3>Alerts Panel</h3>
          </div>
          <div className="bd">
            <div className="list">
              <div className="item" style={{ background: 'rgba(255, 91, 110, 0.05)', borderColor: 'rgba(255, 91, 110, 0.2)', cursor: 'pointer' }} onClick={() => onShowToast('Opening overdue follow-up tasks...')}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span className="status-indicator alert-red"></span>
                  <h4 style={{ fontSize: '13px' }}>9 Overdue Follow-ups</h4>
                </div>
                <p style={{ fontSize: '12px', marginTop: '4px' }}>Companies like Adobe and Oracle haven't been responded to in 48h.</p>
              </div>
              
              <div className="item" style={{ background: 'rgba(255, 204, 102, 0.05)', borderColor: 'rgba(255, 204, 102, 0.2)', cursor: 'pointer' }} onClick={() => onShowToast('Navigating to Inbound Intents...')}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span className="status-indicator alert-yellow"></span>
                  <h4 style={{ fontSize: '13px' }}>4 Pending Intents</h4>
                </div>
                <p style={{ fontSize: '12px', marginTop: '4px' }}>Review new inbound hiring requests from the public placement page.</p>
              </div>

              <div className="item" style={{ background: 'rgba(43, 214, 123, 0.05)', borderColor: 'rgba(43, 214, 123, 0.2)', cursor: 'pointer' }} onClick={() => onShowToast('Opening upcoming drive schedules...')}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span className="status-indicator alert-green"></span>
                  <h4 style={{ fontSize: '13px' }}>3 Upcoming Drives</h4>
                </div>
                <p style={{ fontSize: '12px', marginTop: '4px' }}>Zomato, Swiggy, and Uber drives scheduled for this week.</p>
              </div>
            </div>
            
            <div className="divider" style={{ margin: '20px 0' }}></div>
            <button className="btn primary" style={{ width: '100%' }} onClick={() => onShowToast('Generating Daily Placement Report...')}>Run Daily Report</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardTPO;
