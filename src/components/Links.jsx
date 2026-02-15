import React from 'react';

const OutboundLinks = ({ onShowToast }) => {
  const links = [
    { title: 'Campus Profile 2024', recipient: 'Amazon HR Group', views: 42, clicks: 12, lastView: '15 mins ago', status: 'Active' },
    { title: 'Placement Brochure', recipient: 'General / Public', views: 156, clicks: 84, lastView: '1h ago', status: 'Active' },
    { title: 'Department PDF (CS)', recipient: 'Adobe Tech Team', views: 8, clicks: 2, lastView: 'Yesterday', status: 'Active' },
    { title: 'Student Excellence Report', recipient: 'Salesforce Leadership', views: 3, clicks: 1, lastView: '2 days ago', status: 'Expired' },
  ];

  return (
    <div className="dash-body">
      <div className="hd" style={{ marginBottom: '24px', border: 'none', background: 'transparent', padding: 0 }}>
        <div>
          <h1 style={{ fontSize: '24px' }}>Outbound Links</h1>
          <p style={{ color: 'var(--sub)' }}>Track which recruiters are viewing your marketing collateral and brochures.</p>
        </div>
        <div className="meta">
          <button className="btn primary" onClick={() => onShowToast('Opening "Generate Link" wizard...')}>Generate New Link</button>
        </div>
      </div>

      <div className="grid">
        {links.map((link, i) => (
          <div key={i} className="card span6" style={{ background: 'var(--panel)' }}>
            <div className="hd" style={{ cursor: 'pointer' }} onClick={() => onShowToast(`Opening analytics for ${link.title}...`)}>
              <div>
                <h3>{link.title}</h3>
                <p>Sent to: {link.recipient}</p>
              </div>
              <span className={`pill ${link.status === 'Active' ? 'ok' : ''}`}>{link.status}</span>
            </div>
            <div className="bd">
              <div className="kpi-row" style={{ marginBottom: 0 }}>
                <div className="kpi" style={{ border: 'none', padding: 0, background: 'transparent' }}>
                  <div className="t">Views</div>
                  <div className="v" style={{ fontSize: '20px' }}>{link.views}</div>
                </div>
                <div className="kpi" style={{ border: 'none', padding: 0, background: 'transparent' }}>
                  <div className="t">Clicks</div>
                  <div className="v" style={{ fontSize: '20px' }}>{link.clicks}</div>
                </div>
                <div className="kpi" style={{ border: 'none', padding: 0, background: 'transparent' }}>
                  <div className="t">Last Activity</div>
                  <div className="s" style={{ marginTop: '4px' }}>{link.lastView}</div>
                </div>
              </div>
              <div className="divider" style={{ margin: '16px 0' }}></div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn ghost" style={{ flex: 1, fontSize: '12px' }} onClick={() => onShowToast('Link copied to clipboard!')}>Copy Link</button>
                <button className="btn ghost" style={{ flex: 1, fontSize: '12px' }} onClick={() => onShowToast(`Loading detailed stats for ${link.recipient}...`)}>View Stats</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OutboundLinks;
