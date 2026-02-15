import React from 'react';

const Contact = ({ onOpenModal, onShowToast }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onShowToast('Demo request submitted (preview).');
  };

  return (
    <section id="contact" className="section">
      <div className="card">
        <div className="hd">
          <div>
            <h1>Contact & Demo Request</h1>
            <p>Send your college details and we’ll share a demo + onboarding plan. For groups with multiple colleges, mention number of campuses.</p>
          </div>
          <div className="meta">
            <span className="pill ok">Fast onboarding</span>
            <span className="pill">WhatsApp + Email support</span>
          </div>
        </div>
        <div className="bd">
          <form onSubmit={handleSubmit} aria-label="Contact form">
            <div className="formRow">
              <div className="field">
                <label>College Name</label>
                <input required placeholder="e.g., ABC Institute of Technology" />
              </div>
              <div className="field">
                <label>Your Role</label>
                <select required>
                  <option value="">Select</option>
                  <option>TPO</option>
                  <option>Principal / Owner</option>
                  <option>Coordinator</option>
                  <option>Recruiter</option>
                </select>
              </div>
            </div>

            <div className="formRow" style={{ marginTop: '10px' }}>
              <div className="field">
                <label>Work Email</label>
                <input type="email" required placeholder="name@college.edu.in" />
              </div>
              <div className="field">
                <label>Phone</label>
                <input required placeholder="+91 ..." />
              </div>
            </div>

            <div className="formRow" style={{ marginTop: '10px' }}>
              <div className="field">
                <label>Message</label>
                <textarea placeholder="College type, student count, placement challenges (outreach, tracking, reporting)."></textarea>
              </div>
            </div>

            <div className="meta">
              <button className="btn primary" type="submit">Request Demo</button>
              <button className="btn" type="button" onClick={() => onOpenModal('trial')}>Start Trial</button>
            </div>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
