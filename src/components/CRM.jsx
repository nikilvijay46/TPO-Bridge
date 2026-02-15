import React from 'react';

const RecruiterCRM = ({ onShowToast }) => {
  const recruiters = [
    { name: 'Google India', status: 'Engaged', contact: 'Anjali Sharma', role: 'University Lead', lastUpdate: '2h ago', avatar: 'G' },
    { name: 'Microsoft', status: 'Proposal Sent', contact: 'Siddharth M.', role: 'HR Manager', lastUpdate: 'Yesterday', avatar: 'M' },
    { name: 'Amazon', status: 'Nurturing', contact: 'Priyanka K.', role: 'Campus Recruiter', lastUpdate: '3 days ago', avatar: 'A' },
    { name: 'Adobe', status: 'Dormant', contact: 'Vikram Singh', role: 'Talent Acquisition', lastUpdate: '1 week ago', avatar: 'A' },
    { name: 'Salesforce', status: 'Interested', contact: 'Rahul V.', role: 'Tech Lead', lastUpdate: '2h ago', avatar: 'S' },
  ];

  const getStatusPill = (status) => {
    switch (status) {
      case 'Engaged': return <span className="pill ok">Engaged</span>;
      case 'Proposal Sent': return <span className="pill warn">Proposal Sent</span>;
      case 'Nurturing': return <span className="pill">Nurturing</span>;
      case 'Interested': return <span className="pill ok">Interested</span>;
      default: return <span className="pill">{status}</span>;
    }
  };

  return (
    <div className="dash-body">
      <div className="hd" style={{ marginBottom: '24px', border: 'none', background: 'transparent', padding: 0 }}>
        <div>
          <h1 style={{ fontSize: '24px' }}>Recruiter CRM</h1>
          <p style={{ color: 'var(--sub)' }}>Manage relationships and track touchpoints with your target hiring partners.</p>
        </div>
        <div className="meta">
          <button className="btn primary" onClick={() => onShowToast('Opening "Add Recruiter" form...')}>+ Add Recruiter</button>
        </div>
      </div>

      <div className="card" style={{ background: 'var(--panel)' }}>
        <div className="bd" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Status</th>
                <th>Primary Contact</th>
                <th>Last Update</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {recruiters.map((r, i) => (
                <tr key={i}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--panel2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>{r.avatar}</div>
                      <b>{r.name}</b>
                    </div>
                  </td>
                  <td>{getStatusPill(r.status)}</td>
                  <td>
                    <div>{r.contact}</div>
                    <div style={{ fontSize: '11px', color: 'var(--sub)' }}>{r.role}</div>
                  </td>
                  <td>{r.lastUpdate}</td>
                  <td>
                    <button className="btn ghost" style={{ padding: '4px 8px' }} onClick={() => onShowToast(`Opening activity logs for ${r.name}...`)}>Log Activity</button>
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

export default RecruiterCRM;
