import React from 'react';

const AdminFeed = ({ onShowToast }) => {
  const feeds = [
    { type: 'Update', user: 'Administrator', message: 'Uploaded Final Shortlist for TCS Ninja Round 2.', time: '10 mins ago', icon: '📝' },
    { type: 'System', user: 'TPOBridge AI', message: 'Zomato Inbound Intent automatically matched with 42 eligible CS students.', time: '1h ago', icon: '🤖' },
    { type: 'Action', user: 'Coordinator (Rahul)', message: 'Marked Microsoft follow-up as "Completed".', time: '4h ago', icon: '✅' },
    { type: 'Security', user: 'System', message: 'New login detected from Mumbai, India (IP: 103.21.x.x).', time: '6h ago', icon: '🛡️' },
    { type: 'Update', user: 'Administrator', message: 'Updated Salary Range for Accenture Offers to 6.5 LPA.', time: 'Yesterday', icon: '💰' },
  ];

  return (
    <div className="dash-body">
      <div className="hd" style={{ marginBottom: '24px', border: 'none', background: 'transparent', padding: 0 }}>
        <div>
          <h1 style={{ fontSize: '24px' }}>Admin Feed</h1>
          <p style={{ color: 'var(--sub)' }}>Global activity stream for your placement office team.</p>
        </div>
      </div>

      <div className="card" style={{ background: 'var(--panel)', maxWidth: '800px' }}>
        <div className="bd">
          <div className="list">
            {feeds.map((f, i) => (
              <div key={i} className="item" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', background: 'rgba(255,255,255,0.02)', cursor: 'pointer' }} onClick={() => onShowToast(`Viewing detailed log: ${f.message}`)}>
                <div style={{ fontSize: '24px', background: 'var(--panel2)', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {f.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <b style={{ fontSize: '14px' }}>{f.user}</b>
                    <span style={{ fontSize: '11px', color: 'var(--sub)' }}>{f.time}</span>
                  </div>
                  <p style={{ margin: 0, color: 'var(--text)', fontSize: '13px' }}>{f.message}</p>
                  <div style={{ marginTop: '8px' }}>
                    <span className="pill" style={{ fontSize: '10px', padding: '2px 8px' }}>{f.type}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="btn ghost" style={{ width: '100%', marginTop: '16px' }} onClick={() => onShowToast('Loading past activity from 24h ago...')}>Load More Activity</button>
        </div>
      </div>
    </div>
  );
};

export default AdminFeed;
