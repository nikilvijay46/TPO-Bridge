import React from 'react';

const Reports = ({ onShowToast }) => {
  const reports = [
    { title: 'Placement Progress Report', period: 'Aug 2023 - Feb 2024', type: 'Executive Summary', icon: '📊' },
    { title: 'Salary Analysis by Sector', period: '2024 Batch', type: 'Financial', icon: '💰' },
    { title: 'Offer to DOJ Conversion', period: 'Last 3 Years', type: 'Retention', icon: '✅' },
    { title: 'Coordinator Audit Log', period: 'Feb 2024', type: 'Audit', icon: '🛡️' },
  ];

  return (
    <div className="dash-body">
      <div className="hd" style={{ marginBottom: '24px', border: 'none', background: 'transparent', padding: 0 }}>
        <div>
          <h1 style={{ fontSize: '24px' }}>Analytics & Reports</h1>
          <p style={{ color: 'var(--sub)' }}>Download detailed CSV/PDF reports for the principal and college governance.</p>
        </div>
      </div>

      <div className="grid">
        <div className="card span8" style={{ background: 'var(--panel)' }}>
          <div className="hd"><div><h3>Generated Reports</h3></div></div>
          <div className="bd" style={{ padding: 0 }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Report Name</th>
                  <th>Period</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r, i) => (
                  <tr key={i}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '18px' }}>{r.icon}</span>
                        <b>{r.title}</b>
                      </div>
                    </td>
                    <td>{r.period}</td>
                    <td>{r.type}</td>
                    <td>
                      <button className="btn ghost" style={{ padding: '4px 8px' }} onClick={() => onShowToast(`Downloading ${r.title} as PDF...`)}>Download</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card span4" style={{ background: 'var(--panel)' }}>
          <div className="hd"><div><h3>Batch Statistics</h3></div></div>
          <div className="bd">
            <div className="list">
              <div className="item">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Placed Students</span>
                  <b>840 / 1200</b>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', marginTop: '10px' }}>
                  <div style={{ width: '70%', height: '100%', background: 'var(--ok)' }}></div>
                </div>
              </div>
              <div className="item">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Avg Package</span>
                  <b>6.2 LPA</b>
                </div>
              </div>
              <div className="item">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Highest Package</span>
                  <b>24.0 LPA</b>
                </div>
                <div style={{ fontSize: '11px', color: 'var(--sub)', marginTop: '4px' }}>Company: Microsoft</div>
              </div>
            </div>
            <button className="btn primary" style={{ width: '100%', marginTop: '20px' }} onClick={() => onShowToast('Opening Custom Report Builder...')}>Generate Custom Report</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
