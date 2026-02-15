import React, { useState } from 'react';
import './App.css';

// Components Import
import Sidebar from './components/Sidebar';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import MindMap from './components/MindMap';
import Notes from './components/Notes';
import Quiz from './components/Quiz';
import Profile from './components/Profile';

function App() {

// લાઈન નંબર 15 અથવા જ્યાં પણ તમે ઉપયોગ કરો છો ત્યાં:
          const apiKey = process.env.REACT_APP_GROQ_API_KEY;
  // States
  const [user, setUser] = useState(null);
  const [view, setView] = useState('form'); 
  const [formData, setFormData] = useState({ role: '', name: '', age: '' });

  // --- API HELPER ---
  const callGroqAPI = async (prompt) => {
    if (!process.env.REACT_APP_GROQ_API_KEY) return alert("API Key Missing!");
    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${process.env.REACT_APP_GROQ_API_KEY}` },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.5
        })
      });
      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      alert("AI Error: " + error.message);
      return null;
    }
  };

  // --- RENDER ---
  if (!user) {
    return <Auth setUser={setUser} setFormData={setFormData} setView={setView} />;
  }

  return (
    <div className="app-container">
      <Sidebar view={view} setView={setView} />
      
      <div className="main-content">
        {view === 'dashboard' && <Dashboard setView={setView} />}
        {view === 'mindmaps' && <MindMap setView={setView} callGroqAPI={callGroqAPI} />}
        {view === 'notes' && <Notes setView={setView} callGroqAPI={callGroqAPI} />}
        {view === 'practice' && <Quiz setView={setView} callGroqAPI={callGroqAPI} />}
        {view === 'settings' && <Profile user={user} formData={formData} setView={setView} setUser={setUser} />}
      </div>
    </div>
  );
}

export default App;