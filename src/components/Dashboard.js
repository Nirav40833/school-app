import React from 'react';

const Dashboard = ({ setView }) => {
  return (
    <div className="tools-grid">
      <div className="tool-card" onClick={() => setView('mindmaps')}><h3>🧠 Mind Maps</h3></div>
      <div className="tool-card" onClick={() => setView('notes')}><h3>📄 Notes</h3></div>
      <div className="tool-card" onClick={() => setView('practice')}><h3>📝 Quiz</h3></div>
    </div>
  );
};

export default Dashboard;