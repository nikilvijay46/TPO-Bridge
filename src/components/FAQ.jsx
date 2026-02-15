import React from 'react';

const FAQ = () => {
  const faqs = [
    {
      q: "We already have a placement page on our website. Why pay?",
      a: "Your placement page is visibility. TPOBridge is control: it captures recruiter intent, tracks outreach views, manages follow-ups, runs drive workflow, and generates governance analytics."
    },
    {
      q: "Is this good for India across engineering, degree, nursing, hotel management, B-schools?",
      a: "Yes. The workflow is universal: recruiter relationship management + drive execution + reporting. You can customize eligibility fields and round types per campus."
    },
    {
      q: "What happens when the TPO changes?",
      a: "Recruiter history stays in the system: company timeline, documents, outcomes, and notes. New TPO continues seamlessly without relying on old inbox threads."
    },

    {
      q: "Colleges might build their own app. How do we negate that?",
      a: "Win with speed + templates + admin feed + continuous improvements. Building is easy; maintaining workflow, analytics, governance dashboards and adoption is hard. Also offer multi-campus views for groups and standard reporting formats."
    }
  ];

  return (
    <section id="faq" className="section">
      <div className="card faq">
        <div className="hd">
          <div>
            <h1>Frequently Asked Questions</h1>
            <p>Common questions from TPOs, principals, and management teams.</p>
          </div>
          <div className="meta">
            <a className="btn" href="#contact">Ask a question</a>
          </div>
        </div>
        <div className="bd">
          {faqs.map((faq, index) => (
            <details key={index}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
