import React, { useState } from 'react';

const Segments = ({ onOpenModal }) => {
  const [activeTab, setActiveTab] = useState('tpo');

  const tabs = [
    { id: 'tpo', label: 'TPO Workflow' },
    { id: 'owner', label: 'Owner/Principal Workflow' },
    { id: 'coord', label: 'Coordinator Workflow' },
    { id: 'student', label: 'Student Workflow (Optional)' },
    { id: 'admin', label: 'Admin Workflow' }
  ];

  return (
    <section id="segments" className="section">
      <div className="card">
        <div className="hd">
          <div>
            <h1>Workflow by Segment</h1>
            <p>Role-based workflows for: <b>TPOs, Owners/Principals, Coordinators</b> and optional <b>Students</b>.</p>
          </div>
          <div className="meta">
            <span className="pill ok">Role-based access</span>
            <a className="btn" href="#security">Security</a>
          </div>
        </div>

        <div className="bd">
          <div className="tabs" role="tablist" aria-label="Segment tabs">
            {tabs.map(tab => (
              <button 
                key={tab.id}
                className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                role="tab"
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="divider"></div>

          {/* Tab Panels */}
          {activeTab === 'tpo' && (
            <div className="tabpanel">
              <div className="grid">
                <div className="card span6">
                  <div className="hd"><div><h2>Daily checklist</h2><p>What a TPO does each day in TPOBridge.</p></div></div>
                  <div className="bd">
                    <div className="list">
                      <div className="item"><h4>Inbound intents</h4><p>Review recruiter submissions → accept/reject → auto-create CRM opportunity.</p></div>
                      <div className="item"><h4>Outreach</h4><p>Send outbound promo link → track views → follow-up based on pipeline stage.</p></div>
                      <div className="item"><h4>Drive prep</h4><p>Create drive → publish student registration link → share eligibility details.</p></div>
                    </div>
                  </div>
                </div>
                <div className="card span6">
                  <div className="hd"><div><h2>During & after drive</h2><p>Round outcomes + offers + DOJ.</p></div></div>
                  <div className="bd">
                    <div className="list">
                      <div className="item"><h4>Round updates</h4><p>Update counts (participated/cleared/not cleared) + reason tags.</p></div>
                      <div className="item"><h4>Offer capture</h4><p>Upload offer letters, capture CTC, final list, and join status.</p></div>
                      <div className="item"><h4>Reporting</h4><p>Generate exports for NAAC/AICTE/internal reviews and management dashboards.</p></div>
                    </div>
                  </div>
                </div>
                <div className="card span12">
                  <div className="hd"><div><h2>Why TPOs say “Yes”</h2><p>The real reasons adoption happens.</p></div></div>
                  <div className="bd">
                    <div className="grid">
                      <div className="item span4"><h4>Career protection</h4><p>Your work is documented and visible to management—no more “where is the data?” stress.</p></div>
                      <div className="item span4"><h4>Time saved</h4><p>Less Excel, fewer duplicated sheets, fewer missed follow-ups.</p></div>
                      <div className="item span4"><h4>Professional image</h4><p>Structured communication improves trust with recruiters & principals.</p></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'owner' && (
            <div className="tabpanel">
              <div className="grid">
                <div className="card span6">
                  <div className="hd"><div><h2>Governance KPIs</h2><p>Metrics owners care about.</p></div></div>
                  <div className="bd">
                    <div className="list">
                      <div className="item"><h4>Recruiter engagement</h4><p>Contacted, responded, scheduled, completed drives.</p></div>
                      <div className="item"><h4>Outcome KPIs</h4><p>Offers, median/highest CTC, offer-to-join ratio, DOJ pending list.</p></div>
                      <div className="item"><h4>Department insights</h4><p>Eligible vs placed by branch/stream and year-wise comparison.</p></div>
                    </div>
                  </div>
                </div>
                <div className="card span6">
                  <div className="hd"><div><h2>Alerts (no AI)</h2><p>Early warnings.</p></div></div>
                  <div className="bd">
                    <div className="list">
                      <div className="item"><h4>Overdue follow-ups</h4><p>High-intent leads not responded within 48 hours.</p></div>
                      <div className="item"><h4>Dormant recruiters</h4><p>Past recruiters not engaged for months → revival list.</p></div>
                      <div className="item"><h4>Season readiness</h4><p>Pipeline health + upcoming drive calendar.</p></div>
                    </div>
                  </div>
                </div>
                <div className="card span12">
                  <div className="hd"><div><h2>Owner value (why buy)</h2><p>Placements become structured, auditable, and resilient to staff changes.</p></div></div>
                  <div className="bd">
                    <table className="table">
                      <thead><tr><th>Concern</th><th>Today</th><th>With TPOBridge</th></tr></thead>
                      <tbody>
                        <tr><td>TPO transition</td><td>New TPO starts from old inbox</td><td>Full recruiter history preserved</td></tr>
                        <tr><td>Reporting</td><td>Manual Excel compilation</td><td>Dashboards + exports</td></tr>
                        <tr><td>Drive tracking</td><td>WhatsApp updates + sheets</td><td>Round-wise funnel + offers + DOJ</td></tr>
                        <tr><td>Governance</td><td>No early warnings</td><td>Alerts + pipeline health</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'coord' && (
            <div className="tabpanel">
              <div className="grid">
                <div className="card span6">
                  <div className="hd"><div><h2>Coordinator tasks</h2><p>Delegation without losing control.</p></div></div>
                  <div className="bd">
                    <div className="list">
                      <div className="item"><h4>Drive ops support</h4><p>Manage student registrations, venue details, lists, and announcements.</p></div>
                      <div className="item"><h4>Round updates</h4><p>Update participation and shortlist counts during rounds.</p></div>
                      <div className="item"><h4>Document collection</h4><p>Collect offer letters, attendance sheets, and upload artifacts.</p></div>
                    </div>
                  </div>
                </div>
                <div className="card span6">
                  <div className="hd"><div><h2>Role permissions</h2><p>Safety by design.</p></div></div>
                  <div className="bd">
                    <div className="list">
                      <div className="item"><h4>Restricted access</h4><p>Only assigned drives + limited CRM fields.</p></div>
                      <div className="item"><h4>No billing/export</h4><p>Billing and sensitive exports stay with TPO/owner roles.</p></div>
                      <div className="item"><h4>Activity logs</h4><p>Track who updated what, when.</p></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'student' && (
            <div className="tabpanel">
              <div className="grid">
                <div className="card span6">
                  <div className="hd"><div><h2>Student dashboard (optional)</h2><p>Keep it lightweight in beta.</p></div></div>
                  <div className="bd">
                    <div className="list">
                      <div className="item"><h4>Drive registrations</h4><p>One account to view eligible drives and register with resume upload.</p></div>
                      <div className="item"><h4>Status tracking</h4><p>See round status updates and final selection (if college enables).</p></div>
                      <div className="item"><h4>Feedback capture</h4><p>After each round: round type, experience, difficulty, reason for rejection.</p></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'admin' && (
            <div className="tabpanel">
              <div className="grid">
                <div className="card span6">
                  <div className="hd"><div><h2>Admin panel requirements</h2><p>Everything needed to run the SaaS.</p></div></div>
                  <div className="bd">
                    <div className="list">
                      <div className="item"><h4>Colleges</h4><p>Create/edit colleges, domains, logos, placement page links, multi-campus grouping.</p></div>
                      <div className="item"><h4>Plans & limits</h4><p>Trial length, caps, seats, module toggles, billing status.</p></div>
                      <div className="item"><h4>Roles & seats</h4><p>TPO/owner/coordinator access control and invites.</p></div>
                    </div>
                  </div>
                </div>
                <div className="card span6">
                  <div className="hd"><div><h2>Growth & trust tools</h2><p>Reduce churn and increase adoption.</p></div></div>
                  <div className="bd">
                    <div className="list">
                      <div className="item"><h4>Admin-only feed</h4><p>Post verified hiring needs; colleges request intros.</p></div>
                      <div className="item"><h4>Template library</h4><p>Outreach email templates, follow-up templates, JD request templates.</p></div>
                      <div className="item"><h4>Audit logs</h4><p>Mandatory logs for admin actions and impersonation.</p></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="divider"></div>
          <div className="meta">
            <button className="btn primary" onClick={() => onOpenModal('trial')}>Start Trial</button>
            <a className="btn" href="#pricing">See Pricing</a>
            <a className="btn" href="#contact">Book Demo</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Segments;
