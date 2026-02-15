import React, { useState } from 'react';
import Mermaid from '../mermaid'; 

const MindMap = ({ setView, callGroqAPI }) => {
  const [mmTopic, setMmTopic] = useState("");
  const [mmResult, setMmResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false); // New state for copy feedback

  // --- ERROR-FREE JSON MIND MAP GENERATOR ---
  const generateMindMap = async () => {
    if (!mmTopic) {
        alert("Please enter a topic");
        return;
    }
    setLoading(true);
    setCopied(false); // Reset copy status
    
    const prompt = `Generate a nested mind map structure for: "${mmTopic}" as JSON.
    Format:
    {
      "root": "${mmTopic}",
      "branches": [
        { "title": "Main 1", "items": ["Sub 1", "Sub 2"] },
        { "title": "Main 2", "items": ["Sub A", "Sub B"] }
      ]
    }
    RULES:
    1. Create 4-5 main branches.
    2. Add emojis to every title.
    3. Keep text very short (2-3 words).
    4. Return ONLY JSON.`;

    try {
      let result = await callGroqAPI(prompt);
      
      if (result) {
        const jsonString = result.replace(/```json/g, '').replace(/```/g, '').trim();
        const data = JSON.parse(jsonString);

        let mermaidCode = `mindmap\n`;
        mermaidCode += `  root((${data.root.replace(/[()]/g, '')}))\n`;

        data.branches.forEach(branch => {
            const cleanTitle = branch.title.replace(/[()]/g, '');
            mermaidCode += `    ${cleanTitle}\n`;
            
            if (branch.items) {
                branch.items.forEach(item => {
                    const cleanItem = item.replace(/[()]/g, '');
                    mermaidCode += `      ::(${cleanItem})\n`; 
                });
            }
        });

        setMmResult(mermaidCode);
      }
    } catch (error) {
      console.error(error);
      alert("Error generating map. Try again.");
    }
    setLoading(false);
  };

  // --- COPY FUNCTION ---
  const handleCopy = () => {
    if (!mmResult) return;
    navigator.clipboard.writeText(mmResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
  };

  return (
    <div>
      <button onClick={() => setView('dashboard')} className="back-btn">
    🔙 Dashboard
</button>
      <div className="header"><h1 style={{color:'#c084fc'}}>🧠 Visual Mind Maps</h1></div>
      
      <div className="search-bar" style={{display:'flex', gap:'10px'}}>
        <input type="text" placeholder="Enter topic..." value={mmTopic} onChange={(e)=>setMmTopic(e.target.value)} />
        <button onClick={generateMindMap} className="back-btn" style={{width:'auto'}} disabled={loading}>
          {loading ? "Generating..." : "Generate Map 🚀"}
        </button>
      </div>

      <div className="result-box" style={{background: 'white', color: 'black', minHeight: '400px', position: 'relative'}}>
        
        {/* --- COPY BUTTON (Only show if there is a result) --- */}
        {mmResult && (
            <button 
                onClick={handleCopy} 
                cla
                style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    padding: '8px 12px',
                    background: copied ? '#4ade80' : '#333', // Green if copied
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    zIndex: 10
                }}
            >
                {copied ? "Copied! ✅" : "Copy Code 📋"}
            </button>
        )}

        {mmResult ? (
            <Mermaid chart={mmResult} />
        ) : (
            <div style={{textAlign:'center', color:'#64748b', marginTop:'150px'}}>
                Graph Preview Area
            </div>
        )}
      </div>
    </div>
  );
};

export default MindMap;