import React from 'react';

const Footer = () => {
  return (
    <footer className="wrap">
      <div className="cols">
        <div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '8px' }}>
            <div className="logo" aria-hidden="true" style={{ width: '28px', height: '28px', borderRadius: '10px' }}></div>
            <div>
              <div style={{ fontWeight: 700, color: 'var(--text)' }}>TPOBridge</div>
              <div className="muted">Placement CRM + Drive Manager + Dashboards</div>
            </div>
          </div>
          <div className="muted">TPOBridge helps colleges manage recruiter engagement, campus drives, round outcomes, offers and DOJ with a structured workflow.</div>
        </div>
        <div>
          <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>Product</div>
          <div className="list">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#security">Security</a>
          </div>
        </div>
        <div>
          <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>Use Cases</div>
          <div className="list">
            <a href="#segments">TPO / Owner / Coordinator</a>
            <a href="#segments">Students (Optional)</a>
            <a href="#segments">Admin Panel</a>
          </div>
        </div>
        <div>
          <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>Legal</div>
          <div className="list">
            <a href="#legal">Terms</a>
            <a href="#legal">Privacy</a>
            <a href="#legal">Refund</a>
          </div>
        </div>
      </div>
      <div className="divider"></div>
      <div className="muted">© {new Date().getFullYear()} TPOBridge. All rights reserved.</div>
    </footer>
  );
};

export default Footer;
