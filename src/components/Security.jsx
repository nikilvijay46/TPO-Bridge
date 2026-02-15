import React from 'react';

const Security = () => {
  return (
    <section id="security" className="section">
      <div className="card">
        <div className="hd">
          <div>
            <h1>Security & Data Protection</h1>
            <p>Placement data includes student resumes and recruitment outcomes. TPOBridge is designed with role-based access and auditability.</p>
          </div>
          <div className="meta">
            <span className="pill ok">Role-based access</span>
            <span className="pill">Audit logs</span>
          </div>
        </div>
        <div className="bd">
          <div className="grid">
            <div className="card span6">
              <div className="hd"><div><h2>Access control</h2><p>Clear roles for each stakeholder.</p></div></div>
              <div className="bd">
                <div className="list">
                  <div className="item"><h4>TPO (college admin)</h4><p>Create links, manage CRM, create drives, update rounds, exports (as per plan).</p></div>
                  <div className="item"><h4>Coordinator</h4><p>Update assigned drives and tasks. No billing access.</p></div>
                  <div className="item"><h4>Owner/Principal</h4><p>View-only governance dashboard.</p></div>
                </div>
              </div>
            </div>

            <div className="card span6">
              <div className="hd"><div><h2>Audit logs</h2><p>Track admin actions and sensitive operations.</p></div></div>
              <div className="bd">
                <div className="list">
                  <div className="item"><h4>Admin actions tracked</h4><p>Plan changes, role changes, suspensions, trial extensions, impersonation, exports, deletions.</p></div>
                  <div className="item"><h4>College actions tracked</h4><p>Drive edits, offer updates, DOJ changes (recommended in v1.1).</p></div>
                </div>
              </div>
            </div>

            <div className="card span12">
              <div className="hd"><div><h2>File handling (resumes & documents)</h2><p>Secure storage, limits, and safe defaults.</p></div></div>
              <div className="bd">
                <div className="note">
                  <b>Security baseline:</b><br />
                  • File type + size limits<br />
                  • Public form rate limits (anti-spam)<br />
                  • Work-email domain validation for TPO/owner accounts<br />
                  • Admin 2FA recommended<br />
                  • Impersonation logs mandatory
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Security;
