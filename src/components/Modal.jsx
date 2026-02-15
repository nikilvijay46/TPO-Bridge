import React from 'react';

const Modal = ({ isOpen, kind, onClose, onOpenTrial, onShowToast, onLogin }) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target.id === 'modalBackdrop') onClose();
  };

  const renderContent = () => {
    if (kind === 'login') {
      return (
        <>
          <div className="hd">
            <div>
              <h2>Login / Signup</h2>
              <p className="muted">Use the credentials below to access the demo.</p>
            </div>
            <div className="meta">
              <button className="btn" onClick={onClose}>Close</button>
            </div>
          </div>
          <div className="bd">
            <div className="formRow">
              <div className="field">
                <label>Work Email</label>
                <input defaultValue="admin@gmail.com" />
              </div>
              <div className="field">
                <label>Password</label>
                <input defaultValue="admin" />
              </div>
            </div>
            <div className="meta" style={{ marginTop: '10px' }}>
              <button className="btn primary" onClick={() => { onLogin(); }}>Login</button>
              <button className="btn" onClick={() => onOpenTrial()}>Start Trial</button>
            </div>
          </div>
        </>
      );
    }

    if (kind === 'trial') {
      return (
        <>
          <div className="hd">
            <div>
              <h2>Start a Trial</h2>
              <p className="muted">Recommended: 30-day trial OR until caps hit. Upgrade to unlock full usage.</p>
            </div>
            <div className="meta">
              <button className="btn" onClick={onClose}>Close</button>
            </div>
          </div>
          <div className="bd">
            <div className="grid">
              <div className="card span6">
                <div className="hd"><div><h2>Trial caps (example)</h2><p>Enough to prove value, limited enough to convert.</p></div></div>
                <div className="bd">
                  <table className="table">
                    <thead><tr><th>Item</th><th>Trial limit</th><th>Upgrade unlocks</th></tr></thead>
                    <tbody>
                      <tr><td>Recruiter records</td><td>25</td><td>Unlimited</td></tr>
                      <tr><td>Inbound submissions</td><td>10</td><td>Unlimited</td></tr>
                      <tr><td>Outbound links / month</td><td>3</td><td>Unlimited</td></tr>
                      <tr><td>Exports</td><td>Locked</td><td>Enabled</td></tr>
                      <tr><td>Owner dashboard</td><td>Locked</td><td>Enabled</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card span6">
                <div className="hd"><div><h2>Start trial (preview form)</h2><p>Collect minimum details for quick onboarding.</p></div></div>
                <div className="bd">
                  <form onSubmit={(e) => { e.preventDefault(); onShowToast('Trial started (preview).'); onClose(); }} aria-label="Trial form">
                    <div className="formRow">
                      <div className="field"><label>College Name</label><input required placeholder="College name" /></div>
                      <div className="field"><label>College Type</label>
                        <select required>
                          <option value="">Select</option>
                          <option>Engineering</option><option>Degree</option><option>Nursing</option><option>Hotel Management</option><option>B-School</option><option>Other</option>
                        </select>
                      </div>
                    </div>
                    <div className="formRow" style={{ marginTop: '10px' }}>
                      <div className="field"><label>Work Email</label><input required type="email" placeholder="tpo@college.edu.in" /></div>
                      <div className="field"><label>Placement Page URL</label><input placeholder="https://college.edu.in/placements" /></div>
                    </div>
                    <div className="meta" style={{ marginTop: '10px' }}>
                      <button className="btn primary" type="submit">Start Trial</button>
                      <button className="btn" type="button" onClick={() => onShowToast('We will contact you (preview).')}>Request Demo</button>
                    </div>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </>
      );
    }

    return null;
  };

  return (
    <div id="modalBackdrop" onClick={handleBackdropClick}>
      <div className="card" style={{ maxWidth: '860px', width: '100%', overflowY: 'auto', maxHeight: '90vh' }}>
        {renderContent()}
      </div>
    </div>
  );
};

export default Modal;
