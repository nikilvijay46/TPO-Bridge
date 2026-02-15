import React from 'react';

const Legal = () => {
  return (
    <section id="legal" className="section">
      <div className="card">
        <div className="hd">
          <div>
            <h1>Legal</h1>
            <p>Standard terms and policies for TPOBridge usage.</p>
          </div>
          <div className="meta">
          </div>
        </div>
        <div className="bd">
          <div className="grid">
            <div className="card span4">
              <div className="hd"><div><h2>Terms</h2><p>Service usage rules</p></div></div>
              <div className="bd"><div className="note">Users must provide accurate info, maintain confidentiality, and follow acceptable use. We may suspend abuse. Fees per plan.</div></div>
            </div>
            <div className="card span4">
              <div className="hd"><div><h2>Privacy</h2><p>Data processing</p></div></div>
              <div className="bd"><div className="note">TPOBridge processes placement data on behalf of colleges. Role-based access, logs, and security measures apply.</div></div>
            </div>
            <div className="card span4">
              <div className="hd"><div><h2>Refund</h2><p>Policy sample</p></div></div>
              <div className="bd"><div className="note">Refund requests within 15 days may be considered upon written request from authorized representative. Setup fees may be non-refundable.</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Legal;
