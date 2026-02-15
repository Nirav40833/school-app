import React from 'react';

const Sidebar = ({ view, setView }) => {
  return (
    <div className="sidebar">
      <div className="logo">🦙 EduAI <span style={{fontSize:'12px', background:'#333', padding:'2px 6px', borderRadius:'4px', marginLeft:'5px'}}>PRO</span></div>
      
      <div className={`menu-item ${view === 'dashboard' ? 'active' : ''}`} onClick={() => setView('dashboard')}>
        <span>📊</span> Dashboard
      </div>
      
      <div className={`menu-item ${view === 'mindmaps' ? 'active' : ''}`} onClick={() => setView('mindmaps')}>
        <span>🧠</span> Mind Maps
      </div>
      
      <div className={`menu-item ${view === 'notes' ? 'active' : ''}`} onClick={() => setView('notes')}>
        <span>📄</span> Notes
      </div>
      
      <div className={`menu-item ${view === 'practice' ? 'active' : ''}`} onClick={() => setView('practice')}>
        <span>📝</span> Quiz
      </div>

      <div className={`menu-item ${view === 'settings' ? 'active' : ''}`} onClick={() => setView('settings')} style={{marginTop: 'auto'}}>
        <span>⚙️</span> Settings
      </div>
    </div>
  );
};

export default Sidebar;