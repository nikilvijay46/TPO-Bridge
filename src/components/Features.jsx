import React from 'react';

const Features = ({ onOpenModal }) => {
  return (
    <section id="features" className="section">
      <div className="card">
        <div className="hd">
          <div>
            <h1>Features built for the TPO Office</h1>
            <p>Every module reduces manual work, prevents missed follow-ups, and preserves institutional recruiter memory.</p>
          </div>
          <div className="meta">
            <span className="pill ok">Beta-ready</span>
            <button className="btn primary" onClick={() => onOpenModal('trial')}>Start Trial</button>
          </div>
        </div>

        <div className="bd">
          <div className="grid">
            <div className="card span6">
              <div className="hd"><div><h2>Recruiter CRM (Continuity Vault)</h2><p>Company profiles, contacts, notes, documents, and a timeline view across years.</p></div></div>
              <div className="bd">
                <div className="list">
                  <div className="item"><h4>Pipeline stages</h4><p>Contacted → Responded → JD Received → Scheduled → Drive Completed → Offers/Joined.</p></div>
                  <div className="item"><h4>Follow-up reminders</h4><p>Rule-based reminders to avoid missed conversations.</p></div>
                  <div className="item"><h4>Document locker</h4><p>JD, MoU, outcome reports, and drive artifacts.</p></div>
                </div>
              </div>
            </div>

            <div className="card span6">
              <div className="hd"><div><h2>Inbound + Outbound Promo Links</h2><p>Capture recruiter intent from your website and track outreach performance.</p></div></div>
              <div className="bd">
                <div className="list">
                  <div className="item"><h4>Inbound intent form</h4><p>Recruiters submit role, date, eligibility and upload JD. Auto-creates a CRM opportunity.</p></div>
                  <div className="item"><h4>Outbound promo page</h4><p>Shareable college page with highlights + CTA. Tracks views & clicks.</p></div>
                  <div className="item"><h4>Analytics</h4><p>Know which companies opened your link and when.</p></div>
                </div>
              </div>
            </div>

            <div className="card span12">
              <div className="hd"><div><h2>Campus Drive Manager</h2><p>A structured, auditable drive workflow: registrations → rounds → offers → DOJ.</p></div></div>
              <div className="bd">
                <table className="table" aria-label="Drive Manager table">
                  <thead><tr><th>Stage</th><th>What TPOBridge captures</th><th>Why it matters</th></tr></thead>
                  <tbody>
                    <tr><td><b>Drive creation</b></td><td>Company, role, CTC, date, eligibility, rounds</td><td>Single source of truth</td></tr>
                    <tr><td><b>Student registration link</b></td><td>Applications + resume uploads</td><td>Replace Google Forms</td></tr>
                    <tr><td><b>Round tracking</b></td><td>Participated, cleared, not cleared, reason tags</td><td>Improve training & insights</td></tr>
                    <tr><td><b>Offers</b></td><td>Offers released, CTC, offer letter uploads</td><td>Audit-ready outcomes</td></tr>
                    <tr><td><b>DOJ</b></td><td>Confirmed / pending / dropped</td><td>Real placement impact</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card span6">
              <div className="hd"><div><h2>Owner / Principal Dashboard</h2><p>Governance KPIs without chasing spreadsheets.</p></div></div>
              <div className="bd">
                <div className="list">
                  <div className="item"><h4>Placement KPIs</h4><p>Offers, median/highest CTC, offer-to-join ratio, recruiter count.</p></div>
                  <div className="item"><h4>Pipeline health</h4><p>Overdue follow-ups and stalled stages highlighted.</p></div>
                  <div className="item"><h4>Department analytics</h4><p>Eligible vs placed trends by stream.</p></div>
                </div>
              </div>
            </div>

            <div className="card span6">
              <div className="hd"><div><h2>Admin Panel + Admin-only Feed</h2><p>Scale onboarding and daily engagement using admin-only broadcast posts.</p></div></div>
              <div className="bd">
                <div className="list">
                  <div className="item"><h4>College onboarding</h4><p>Plans, limits, seats, trial extensions, suspensions.</p></div>
                  <div className="item"><h4>Admin-only feed</h4><p>Post verified opportunities; TPOs request intros and express interest.</p></div>
                  <div className="item"><h4>Audit logs</h4><p>Track admin actions: roles, plans, exports, deletions, impersonation.</p></div>
                </div>
              </div>
            </div>

          </div>

          <div className="divider"></div>
          <div className="meta">
            <a className="btn" href="#segments">See Workflows by Segment</a>
            <a className="btn" href="#pricing">Pricing</a>
            <button className="btn primary" onClick={() => onOpenModal('trial')}>Start Trial</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
