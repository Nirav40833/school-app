import React, { useState } from 'react';

const Quiz = ({ setView, callGroqAPI }) => {
  const [quizTopic, setQuizTopic] = useState("");
  const [quizData, setQuizData] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [loading, setLoading] = useState(false);

  const generateQuiz = async () => {
    if (!quizTopic) return;
    setLoading(true);
    setQuizData([]);
    setShowQuizResult(false);
    setScore(0);
    setCurrentQ(0);

    const prompt = `Generate 5 multiple choice questions on "${quizTopic}".
    Return ONLY a JSON array: [{"question": "...", "options": ["A", "B", "C", "D"], "answer": "Correct Option"}]`;

    const result = await callGroqAPI(prompt);
    if (result) {
      try {
        const cleanJson = result.replace(/```json/g, '').replace(/```/g, '').trim();
        const data = JSON.parse(cleanJson);
        setQuizData(data);
      } catch (e) {
        alert("Quiz format error. Try again.");
      }
    }
    setLoading(false);
  };

  const handleQuizAnswer = (selectedOption) => {
    if (selectedOption === quizData[currentQ].answer) setScore(score + 1);
    if (currentQ + 1 < quizData.length) setCurrentQ(currentQ + 1);
    else setShowQuizResult(true);
  };

  return (
    <div>
      <button onClick={() => setView('dashboard')} className="back-btn">← Back</button>
      
      {!quizData.length ? (
          <div>
              <div className="header"><h1 style={{color:'#facc15'}}>📝 AI Quiz</h1></div>
              <input type="text" placeholder="Quiz Topic..." value={quizTopic} onChange={(e)=>setQuizTopic(e.target.value)} />
              <button onClick={generateQuiz} className="submit-btn" disabled={loading}>
                  {loading ? "Generating..." : "Start Quiz"}
              </button>
          </div>
      ) : showQuizResult ? (
          <div className="dark-form-card">
              <h2>Score: {score} / {quizData.length}</h2>
              <button onClick={() => {setQuizData([]); setShowQuizResult(false);}} className="submit-btn">New Quiz</button>
          </div>
      ) : (
          <div className="dark-form-card">
              <h3>{quizData[currentQ].question}</h3>
              {quizData[currentQ].options.map((opt, i) => (
                  <button key={i} onClick={() => handleQuizAnswer(opt)} className="quiz-opt-btn">{opt}</button>
              ))}
          </div>
      )}
    </div>
  );
};

export default Quiz;