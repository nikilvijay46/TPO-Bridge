import React, { useState } from 'react';

const Sidebar = ({ activeView, onViewChange, onLogout, isOpen }) => {
  const [hoveredItem, setHoveredItem] = useState(null);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', description: 'Overview of all metrics' },
    { id: 'crm', label: 'Recruiter CRM', icon: '🏢', description: 'Manage hiring partners' },
    { id: 'intents', label: 'Inbound Intents', icon: '📥', description: 'Review new requests' },
    { id: 'links', label: 'Outbound Links', icon: '🔗', description: 'Track brochure views' },
    { id: 'drives', label: 'Drive Manager', icon: '🚀', description: 'End-to-end recruiter funnel' },
    { id: 'reports', label: 'Reports', icon: '📋', description: 'Download CSV/PDF analytics' },
    { id: 'feed', label: 'Admin Feed', icon: '📢', description: 'Team activity log' },
    { id: 'settings', label: 'Settings', icon: '⚙️', description: 'Configure cell profile' },
  ];

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-content">
        <div className="brand" style={{ padding: '0 12px' }}>
          <div className="logo" style={{ width: '28px', height: '28px' }}></div>
          <div className="t">
            <strong style={{ fontSize: '15px' }}>TPOBridge</strong>
            <span style={{ fontSize: '10px' }}>v1.0 Beta</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <div 
              key={item.id} 
              style={{ position: 'relative' }}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <button
                className={`sidebar-link ${activeView === item.id ? 'active' : ''}`}
                onClick={() => onViewChange(item.id)}
                style={{ border: 'none', background: 'transparent', textAlign: 'left', cursor: 'pointer', width: '100%', position: 'relative' }}
              >
                <span>{item.icon}</span>
                <span className="sidebar-label">{item.label}</span>
              </button>
              
              {/* Hover Popup / Tooltip */}
              {hoveredItem === item.id && (
                <div className="sidebar-popup">
                  <div style={{ fontWeight: '600', fontSize: '12px', marginBottom: '4px' }}>{item.label}</div>
                  <div style={{ fontSize: '11px', color: 'var(--sub)', lineHeight: '1.4' }}>{item.description}</div>
                  <div className="popup-arrow"></div>
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      <div style={{ padding: '16px', borderTop: '1px solid var(--line)' }}>
        <button 
          className="sidebar-link" 
          onClick={onLogout}
          style={{ border: 'none', background: 'transparent', textAlign: 'left', cursor: 'pointer', width: '100%', color: 'var(--bad)' }}
        >
          <span>🚪</span>
          <span className="sidebar-label">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
