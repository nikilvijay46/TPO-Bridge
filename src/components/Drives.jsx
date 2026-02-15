import React from 'react';

const DriveManager = ({ onShowToast }) => {
  const drives = [
    { company: 'TCS Ninja', year: '2024', stage: 'Round 2', active: 450, total: 1200, status: 'In-Progress' },
    { company: 'Accenture', year: '2024', stage: 'Offers Released', active: 84, total: 950, status: 'Completed' },
    { company: 'Cognizant GenC', year: '2024', stage: 'Round 1 Results', active: 312, total: 1500, status: 'In-Progress' },
    { company: 'Wipro Elite', year: '2024', stage: 'Registration', active: 0, total: 0, status: 'Upcoming' },
  ];

  const getStageColor = (status) => {
    if (status === 'Completed') return 'ok';
    if (status === 'In-Progress') return 'warn';
    return '';
  };

  return (
    <div className="dash-body">
      <div className="hd" style={{ marginBottom: '24px', border: 'none', background: 'transparent', padding: 0 }}>
        <div>
          <h1 style={{ fontSize: '24px' }}>Drive Manager</h1>
          <p style={{ color: 'var(--sub)' }}>Track end-to-end campus recruitment workflows from JD to DOJ.</p>
        </div>
        <div className="meta">
          <button className="btn primary" onClick={() => onShowToast('Opening "Create Drive" wizard...')}>+ Create Drive</button>
        </div>
      </div>

      <div className="card" style={{ background: 'var(--panel)' }}>
        <div className="bd" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Batch</th>
                <th>Current Stage</th>
                <th>Funnel</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {drives.map((d, i) => (
                <tr key={i}>
                  <td style={{ cursor: 'pointer' }} onClick={() => onShowToast(`Opening drive details for ${d.company}...`)}><b>{d.company}</b></td>
                  <td>{d.year}</td>
                  <td>{d.stage}</td>
                  <td>
                    <div style={{ width: '120px', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', marginTop: '8px', overflow: 'hidden' }}>
                      <div style={{ width: d.total > 0 ? `${(d.active / d.total) * 100}%` : '0%', height: '100%', background: 'var(--brand)' }}></div>
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--sub)', marginTop: '4px' }}>{d.active} / {d.total} candidates</div>
                  </td>
                  <td>
                    <span className={`pill ${getStageColor(d.status)}`}>{d.status}</span>
                  </td>
                  <td>
                    <button className="btn ghost" style={{ padding: '4px 8px' }} onClick={() => onShowToast(`Transitioning ${d.company} to next stage...`)}>Update Stage</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DriveManager;
