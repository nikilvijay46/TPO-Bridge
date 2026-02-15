import React from 'react';

const DashHeader = ({ userRole = 'TPO Admin', onMenuClick }) => {
  return (
    <header className="dash-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
        <button className="btn ghost menu-toggle" onClick={onMenuClick} style={{ padding: '8px', fontSize: '20px' }}>
          ☰
        </button>
        <div style={{ position: 'relative', maxWidth: '400px', width: '100%', marginLeft: '8px' }}>
          <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }}>🔍</span>
          <input 
            type="text" 
            placeholder="Search companies, drives, students..." 
            style={{ 
              paddingLeft: '36px', 
              background: 'rgba(255,255,255,0.03)', 
              borderColor: 'var(--line)',
              fontSize: '13px'
            }} 
          />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button className="btn ghost" style={{ padding: '8px', position: 'relative' }}>
          <span>🔔</span>
          <span style={{ 
            position: 'absolute', 
            top: '4px', 
            right: '4px', 
            width: '8px', 
            height: '8px', 
            background: 'var(--bad)', 
            borderRadius: '50%',
            border: '2px solid var(--bg)'
          }}></span>
        </button>
        
        <div className="divider" style={{ height: '24px', width: '1px', margin: '0 8px', background: 'var(--line)' }}></div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '13px', fontWeight: '600' }}>Administrator</div>
            <div style={{ fontSize: '11px', color: 'var(--sub)' }}>{userRole}</div>
          </div>
          <div style={{ 
            width: '32px', 
            height: '32px', 
            borderRadius: '50%', 
            background: 'linear-gradient(135deg, var(--brand), var(--brand2))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            fontWeight: '700'
          }}>
            A
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashHeader;
