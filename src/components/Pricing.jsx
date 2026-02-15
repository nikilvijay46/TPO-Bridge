import React from 'react';

const Pricing = ({ onOpenModal, onShowToast }) => {
  return (
    <section id="pricing" className="section">
      <div className="card">
        <div className="hd">
          <div>
            <h1>Pricing for Indian Colleges</h1>
            <p>Simple plans for Tier 2/3 realities: start with trial, upgrade when value is proven, and scale with seats and modules.</p>
          </div>
          <div className="meta">
            <span className="pill warn">Recommended: 30-day trial</span>
            <button className="btn primary" onClick={() => onOpenModal('trial')}>Start Trial</button>
          </div>
        </div>
        <div className="bd">
          <div className="grid">
            <div className="card span4">
              <div className="hd"><div><h2>Freemium (Trial-style)</h2><p>Useful but capped.</p></div></div>
              <div className="bd">
                <div className="list">
                  <div className="item"><h4>Recruiter CRM</h4><p>Up to 25 recruiters</p></div>
                  <div className="item"><h4>Inbound intents</h4><p>Up to 10 submissions</p></div>
                  <div className="item"><h4>Outbound links</h4><p>3 links per month</p></div>
                </div>
                <div className="divider"></div>
                <button className="btn primary" onClick={() => onOpenModal('trial')}>Start</button>
              </div>
            </div>

            <div className="card span4">
              <div className="hd"><div><h2>Starter (Most common)</h2><p>₹49,000 / year</p></div></div>
              <div className="bd">
                <div className="list">
                  <div className="item"><h4>Unlimited CRM</h4><p>Companies, contacts, notes, docs</p></div>
                  <div className="item"><h4>Links + analytics</h4><p>Inbound + outbound tracking</p></div>
                  <div className="item"><h4>Owner dashboard</h4><p>Governance KPIs</p></div>
                  <div className="item"><h4>Exports</h4><p>CSV/Excel reports</p></div>
                </div>
                <div className="divider"></div>
                <button className="btn primary" onClick={() => onShowToast('Proposal request sent (preview).')}>Get Proposal</button>
              </div>
            </div>

            <div className="card span4">
              <div className="hd"><div><h2>Pro</h2><p>₹69,000–₹79,000 / year</p></div></div>
              <div className="bd">
                <div className="list">
                  <div className="item"><h4>Drive Manager</h4><p>Registrations → rounds → offers → DOJ</p></div>
                  <div className="item"><h4>More seats</h4><p>TPO + coordinators</p></div>
                  <div className="item"><h4>Advanced analytics</h4><p>Year-wise comparisons</p></div>
                  <div className="item"><h4>Priority support</h4><p>Implementation assistance</p></div>
                </div>
                <div className="divider"></div>
                <button className="btn primary" onClick={() => onShowToast('Enterprise call booked (preview).')}>Talk to Sales</button>
              </div>
            </div>



            <div className="card span12">
              <div className="hd"><div><h2>Multi-college owners / groups</h2><p>Pricing when one trust/owner runs multiple campuses.</p></div></div>
              <div className="bd">
                <table className="table">
                  <thead><tr><th>Scenario</th><th>Suggested approach</th><th>Why it works</th></tr></thead>
                  <tbody>
                    <tr><td>2–3 colleges</td><td>Per college fee + small group discount</td><td>Simple & predictable</td></tr>
                    <tr><td>4–10 colleges</td><td>Enterprise tier with multi-campus dashboard</td><td>Central governance value</td></tr>
                    <tr><td>10+ colleges</td><td>Custom contract + onboarding + SLAs</td><td>Lower churn, higher ACV</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
