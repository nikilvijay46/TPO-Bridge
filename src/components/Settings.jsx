import React from 'react';

const Settings = ({ onShowToast }) => {
  return (
    <div className="dash-body">
      <div className="hd" style={{ marginBottom: '24px', border: 'none', background: 'transparent', padding: 0 }}>
        <div>
          <h1 style={{ fontSize: '24px' }}>Settings</h1>
          <p style={{ color: 'var(--sub)' }}>Configure your placement cell profile, domains, and team access.</p>
        </div>
      </div>

      <div className="grid">
        <div className="card span8" style={{ background: 'var(--panel)' }}>
          <div className="hd"><div><h3>Placement Cell Profile</h3></div></div>
          <div className="bd">
            <div className="formRow">
              <div className="field">
                <label>College Name</label>
                <input defaultValue="Sample Institute of Technology" />
              </div>
              <div className="field">
                <label>TPO Email</label>
                <input defaultValue="admin@gmail.com" />
              </div>
            </div>
            <div className="formRow" style={{ marginTop: '16px' }}>
              <div className="field">
                <label>Verification Domain</label>
                <input defaultValue="samplecollege.edu.in" />
              </div>
              <div className="field">
                <label>Accreditation</label>
                <input defaultValue="NAAC A+" />
              </div>
            </div>
            <div className="divider" style={{ margin: '24px 0' }}></div>
            <button className="btn primary" onClick={() => onShowToast('Profile settings saved successfully!')}>Save Changes</button>
          </div>
        </div>

        <div className="card span4" style={{ background: 'var(--panel)' }}>
          <div className="hd"><div><h3>Team Members</h3></div></div>
          <div className="bd">
            <div className="list">
              <div className="item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4>Administrator</h4>
                  <p style={{ fontSize: '11px' }}>Owner</p>
                </div>
                <span className="pill ok" style={{ fontSize: '10px' }}>Active</span>
              </div>
              <div className="item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4>Rahul V.</h4>
                  <p style={{ fontSize: '11px' }}>Coordinator</p>
                </div>
                <span className="pill ok" style={{ fontSize: '10px' }}>Active</span>
              </div>
              <div className="item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4>Priya S.</h4>
                  <p style={{ fontSize: '11px' }}>Coordinator</p>
                </div>
                <span className="pill warn" style={{ fontSize: '10px' }}>Away</span>
              </div>
            </div>
            <button className="btn ghost" style={{ width: '100%', marginTop: '16px' }} onClick={() => onShowToast('Opening team invitation dialog...')}>+ Invite Member</button>
          </div>
        </div>

        <div className="card span12" style={{ background: 'var(--panel)' }}>
          <div className="hd">
            <div>
              <h3>Subscription Plan</h3>
              <p>You are currently on the <b>Starter Plan</b></p>
            </div>
            <button className="btn primary" onClick={() => onShowToast('Redirecting to checkout for Enterprise upgrade...')}>Upgrade Plan</button>
          </div>
          <div className="bd">
            <div className="grid" style={{ gap: '20px' }}>
              <div className="span4">
                <div style={{ fontSize: '12px', color: 'var(--sub)' }}>Renewal Date</div>
                <div style={{ fontSize: '15px', fontWeight: '600', marginTop: '4px' }}>August 14, 2024</div>
              </div>
              <div className="span4">
                <div style={{ fontSize: '12px', color: 'var(--sub)' }}>Seat Usage</div>
                <div style={{ fontSize: '15px', fontWeight: '600', marginTop: '4px' }}>3 / 5 Seats</div>
              </div>
              <div className="span4">
                <div style={{ fontSize: '12px', color: 'var(--sub)' }}>Payment Method</div>
                <div style={{ fontSize: '15px', fontWeight: '600', marginTop: '4px' }}>UPI (**** 4291)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
