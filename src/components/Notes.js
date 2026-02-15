import React, { useState } from 'react';

const Notes = ({ setView, callGroqAPI }) => {
  const [noteContent, setNoteContent] = useState("");
  const [noteResult, setNoteResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // --- GENERATE NOTES FUNCTION ---
  const generateNotes = async () => {
    if (!noteContent.trim()) {
        alert("Please paste some text first!");
        return;
    }
    setLoading(true);
    setCopied(false);

    // AI માટે પ્રોમ્પ્ટ - જેથી તે પોઈન્ટ્સમાં જવાબ આપે
    const prompt = `Summarize the following text into clear, easy-to-read bullet points for a student. 
    Use emojis 🌟 for key points.
    Make it concise and structured.
    
    Text to summarize:
    "${noteContent}"`;

    const result = await callGroqAPI(prompt);
    
    if (result) {
        // AI ના જવાબને થોડો સાફ કરીએ (Markdown હટાવીએ)
        const cleanText = result.replace(/\*\*/g, '').trim(); 
        setNoteResult(cleanText);
    }
    setLoading(false);
  };

  // --- COPY FUNCTION ---
  const handleCopy = () => {
    if (!noteResult) return;
    navigator.clipboard.writeText(noteResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
        {/* Back Button */}
        <button onClick={() => setView('dashboard')} className="back-btn">
             🔙 Dashboard
        </button>

        <div className="header">
            <h1 className="gradient-text">📄 AI Smart Notes</h1>
            <p style={{color:'#94a3b8'}}>Paste your long paragraphs below and get instant summaries.</p>
        </div>

        {/* Input Area */}
        <textarea 
            className="input-area" 
            placeholder="Paste your content here..." 
            value={noteContent} 
            onChange={(e)=>setNoteContent(e.target.value)}
            style={{height: '150px'}} // થોડું મોટું બોક્સ
        />

        {/* Generate Button */}
        <button onClick={generateNotes} className="submit-btn" disabled={loading} style={{width:'100%'}}>
            {loading ? "✨ Summarizing..." : "Generate Notes 🚀"}
        </button>

        {/* Result Area */}
        {noteResult && (
            <div className="result-box" style={{
                marginTop: '30px',
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '25px',
                borderRadius: '15px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#e2e8f0',
                lineHeight: '1.8',
                position: 'relative',
                whiteSpace: 'pre-line' // લાઈન બ્રેક જાળવી રાખવા
            }}>
                
                {/* Copy Button inside Result */}
                <button 
                    onClick={handleCopy} 
                    style={{
                        position: 'absolute',
                        top: '15px',
                        right: '15px',
                        padding: '5px 12px',
                        background: copied ? '#22c55e' : 'rgba(255,255,255,0.1)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        transition: 'all 0.3s'
                    }}
                >
                    {copied ? "Copied! ✅" : "Copy 📋"}
                </button>

                {/* Displaying the Notes */}
                <div style={{marginTop: '10px'}}>
                    {noteResult}
                </div>
            </div>
        )}
    </div>
  );
};

export default Notes;