import React, { useState, useEffect } from 'react';

const Header = ({ onOpenModal }) => {
  const [activeNav, setActiveNav] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      setActiveNav(hash);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    // Intersection Observer for Scroll Spy
    const options = {
      root: null,
      rootMargin: '-10% 0px -80% 0px', // Trigger when section is near the top
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    }, options);

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const navLinks = [
    { name: 'Home', target: 'home' },
    { name: 'Features', target: 'features' },
    { name: 'Segments', target: 'segments' },
    { name: 'Pricing', target: 'pricing' },
    { name: 'Security', target: 'security' },
    { name: 'FAQ', target: 'faq' },
    { name: 'Contact', target: 'contact' },
  ];

  return (
    <header className="site">
      <div className="top">
        <a className="brand" href="#home" aria-label="TPOBridge Home">
          <div className="logo" aria-hidden="true"></div>
          <div className="t">
            <strong>TPOBridge</strong>
            <span>Placement Office Operating System</span>
          </div>
        </a>

        <nav aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.target}
              className={`navlink ${activeNav === link.target ? 'active' : ''}`}
              href={`#${link.target}`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="ctaRow">
          <button className="btn ghost" onClick={() => onOpenModal('login')}>Login</button>
          <button className="btn primary" onClick={() => onOpenModal('trial')}>Start Trial</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
