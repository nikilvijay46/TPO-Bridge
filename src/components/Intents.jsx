import React from 'react';

const InboundIntents = ({ onShowToast }) => {
  const intents = [
    { company: 'Zomato', requirement: 'Software Engineer Interns', count: '10-15', salary: '50k/mo', date: 'Just now', status: 'New' },
    { company: 'Swiggy', requirement: 'Product Management Trainee', count: '5', salary: '12 LPA', date: '3h ago', status: 'Pending Review' },
    { company: 'Ola Electric', requirement: 'GET - Mechanical', count: '20', salary: '6.5 LPA', date: 'Yesterday', status: 'Shortlisted' },
    { company: 'Urban Company', requirement: 'Business Analyst', count: '3', salary: '15 LPA', date: '2 days ago', status: 'Pending Review' },
  ];

  return (
    <div className="dash-body">
      <div className="hd" style={{ marginBottom: '24px', border: 'none', background: 'transparent', padding: 0 }}>
        <div>
          <h1 style={{ fontSize: '24px' }}>Inbound Intents</h1>
          <p style={{ color: 'var(--sub)' }}>Hiring requests received through your public placement page.</p>
        </div>
      </div>

      <div className="card" style={{ background: 'var(--panel)' }}>
        <div className="bd" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Requirement</th>
                <th>Openings</th>
                <th>Comp (Est)</th>
                <th>Received</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {intents.map((item, i) => (
                <tr key={i}>
                  <td><b>{item.company}</b></td>
                  <td>{item.requirement}</td>
                  <td>{item.count}</td>
                  <td>{item.salary}</td>
                  <td>{item.date}</td>
                  <td>
                    <span className={`pill ${item.status === 'New' ? 'ok' : 'warn'}`}>{item.status}</span>
                  </td>
                  <td>
                    <button className="btn ghost" style={{ padding: '4px 8px' }} onClick={() => onShowToast(`Reviewing intent from ${item.company}...`)}>Review</button>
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

export default InboundIntents;
