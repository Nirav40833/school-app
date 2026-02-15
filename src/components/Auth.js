import React from 'react';
import { auth, provider } from '../firebase'; 
import { signInWithPopup } from 'firebase/auth';

const Auth = ({ setUser, setFormData, setView }) => {
  
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      setUser(user);
      setFormData(prev => ({ ...prev, name: user.displayName, googleEmail: user.email }));
      setView('dashboard'); 
    } catch (error) {
      alert("Login Error: " + error.message);
    }
  };

  return (
    <div className="center-box">
      <div className="dark-form-card">
        <h2>Welcome to EduAI 🎓</h2>
        <button onClick={handleGoogleLogin} className="submit-btn" style={{backgroundColor:'white', color:'black'}}>
          Sign in with Google
        </button>
      </div>
    </div>
  );
};

export default Auth;