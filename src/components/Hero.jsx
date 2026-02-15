import React from 'react';

const Hero = ({ onOpenModal }) => {
  return (
    <section id="home" className="section">
      <div className="hero">
        {/* Main Content Card */}
        <div className="card">
          <div className="hd">
            <div>
              <h1>Placement Office Operating System for Colleges</h1>
              <p>
                TPOBridge replaces scattered emails, WhatsApp updates and Excel sheets with a structured workflow:
                <b> Recruiter CRM → Inbound/Outbound Links → Drive Manager → Round Outcomes → Offers & DOJ → Owner Analytics</b>.
              </p>
              <div className="meta">
                <span className="pill ok">Low-AI / No-AI Beta</span>
                <span className="pill warn">Trial → Upgrade</span>
                <span className="pill">Works for Engineering, Degree, Nursing, Hotel Mgmt, B-Schools</span>
              </div>
              <div className="meta">
                <button className="btn primary" onClick={() => onOpenModal('trial')}>Start Trial</button>
                <a className="btn" href="#pricing">View Pricing</a>
                <a className="btn" href="#features">Explore Features</a>
              </div>
            </div>
          </div>

          <div className="bd">
            <div className="kpis">
              <div className="kpi"><div className="t">Why it exists</div><div className="v">Continuity</div><div className="s">No recruiter history lost when TPO changes</div></div>
              <div className="kpi"><div className="t">Core workflow</div><div className="v">Links → CRM</div><div className="s">Capture intent and track follow-ups</div></div>
              <div className="kpi"><div className="t">Drive management</div><div className="v">Round-wise</div><div className="s">Registrations → Rounds → Offers → DOJ</div></div>
              <div className="kpi"><div className="t">Management view</div><div className="v">Dashboards</div><div className="s">Owner/principal governance KPIs</div></div>
            </div>

            <div className="divider"></div>

            <div className="grid">
              <div className="card span6">
                <div className="hd">
                  <div>
                    <h2>Website placement page vs TPOBridge</h2>
                    <p>Your placement page is a brochure. TPOBridge is the engine that captures intent, tracks actions, and produces analytics.</p>
                  </div>
                </div>
                <div className="bd">
                  <table className="table" aria-label="Website vs System comparison">
                    <thead><tr><th>Placement Page</th><th>TPOBridge System</th></tr></thead>
                    <tbody>
                      <tr><td>Shows TPO contact</td><td>Captures recruiter intent + creates CRM record</td></tr>
                      <tr><td>No tracking</td><td>View/click analytics on promo links</td></tr>
                      <tr><td>Inbox chaos</td><td>Pipeline stages + follow-up reminders</td></tr>
                      <tr><td>Excel drive sheets</td><td>Round outcomes + offers + DOJ dashboard</td></tr>
                      <tr><td>No governance</td><td>Owner dashboard with KPIs + alerts</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card span6">
                <div className="hd">
                  <div>
                    <h2>Most common outcomes (Tier 2/3 colleges)</h2>
                    <p>What you can improve within one placement season using structured workflows and reporting.</p>
                  </div>
                </div>
                <div className="bd">
                  <div className="list">
                    <div className="item">
                      <h4>Higher recruiter response rate</h4>
                      <p>Professional outreach links + follow-up discipline improves reply rate and reduces missed opportunities.</p>
                      <div className="meta"><span className="pill">Outbound promo link</span><span className="pill">Reminders</span></div>
                    </div>
                    <div className="item">
                      <h4>Better drive execution</h4>
                      <p>Students register on a single drive link; rounds tracked centrally; outcomes remain auditable.</p>
                      <div className="meta"><span className="pill">Drive Manager</span><span className="pill">Reason tags</span></div>
                    </div>
                    <div className="item">
                      <h4>Management confidence</h4>
                      <p>Principals see structured progress without chasing spreadsheets.</p>
                      <div className="meta"><span className="pill">Owner dashboard</span><span className="pill">Exports</span></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card span12">
                <div className="hd">
                  <div>
                    <h2>How it works (end-to-end)</h2>
                    <p>A repeatable workflow across any college category.</p>
                  </div>
                </div>
                <div className="bd">
                  <div className="grid">
                    <div className="item span3"><h4>1) Create links</h4><p>Inbound link on website + outbound promo link for outreach.</p></div>
                    <div className="item span3"><h4>2) Manage CRM</h4><p>Pipeline stages + notes + follow-ups + documents.</p></div>
                    <div className="item span3"><h4>3) Run drives</h4><p>Drive page + registrations + round outcomes.</p></div>
                    <div className="item span3"><h4>4) Report & govern</h4><p>Offers, CTC, DOJ + governance KPIs for owners.</p></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar / Aside */}
        <aside className="card">
          <div className="hd">
            <div>
              <h2>Quick actions</h2>
              <p>What colleges typically do first.</p>
            </div>
          </div>
          <div className="bd">
            <div className="list">
              <div className="item">
                <h4>Create an inbound placement link</h4>
                <p>Put it on your placement page so recruiter intent becomes structured data.</p>
                <div className="meta"><button className="btn primary" onClick={() => onOpenModal('trial')}>Start Trial</button></div>
              </div>
              <div className="item">
                <h4>Send outbound promo link to recruiters</h4>
                <p>Track views and reply rate; follow up with discipline.</p>
                <div className="meta"><a className="btn" href="#features">See Features</a></div>
              </div>
              <div className="item">
                <h4>Run drives inside one workflow</h4>
                <p>Registrations → rounds → offers → DOJ in one dashboard.</p>
                <div className="meta"><a className="btn" href="#pricing">Choose Plan</a></div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Hero;
