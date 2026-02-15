import React from 'react';
import { auth } from '../firebase'; // Firebase import for logout

const Profile = ({ user, formData, setView, setUser }) => {

  // --- LOGOUT FUNCTION ---
  const handleLogout = () => {
    auth.signOut().then(() => {
      setUser(null); // Clear user state
      setView('form'); // Go back to login/form
    }).catch((error) => {
      alert("Error logging out: " + error.message);
    });
  };

  return (
    <div>
      <button onClick={() => setView('dashboard')} className="back-btn">🔙 Dashboard</button>
      
      <div className="header">
        <h1 className="gradient-text">👤 User Profile</h1>
        <p style={{color:'#94a3b8'}}>Manage your account details here.</p>
      </div>

      <div className="center-box" style={{marginTop:'20px'}}>
        <div className="dark-form-card" style={{width:'100%', maxWidth:'600px', textAlign:'left'}}>
            
            {/* Header with Photo */}
            <div style={{display:'flex', alignItems:'center', gap:'20px', marginBottom:'30px', borderBottom:'1px solid rgba(255,255,255,0.1)', paddingBottom:'20px'}}>
                <img 
                    src={user?.photoURL} 
                    alt="Profile" 
                    style={{width:'80px', height:'80px', borderRadius:'50%', border:'3px solid #8b5cf6'}}
                />
                <div>
                    <h2 style={{margin:0}}>{formData.name || user.displayName}</h2>
                    <p style={{color:'#94a3b8', fontSize:'14px'}}>{user.email}</p>
                    <span style={{background:'#8b5cf6', padding:'3px 10px', borderRadius:'20px', fontSize:'12px', marginTop:'5px', display:'inline-block'}}>
                        {formData.role || "Student"}
                    </span>
                </div>
            </div>

            {/* Details Grid */}
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'20px'}}>
                
                <div className="info-box">
                    <label style={{color:'#94a3b8', fontSize:'12px'}}>FULL NAME</label>
                    <div style={{fontSize:'16px', fontWeight:'600'}}>{formData.name || user.displayName}</div>
                </div>

                <div className="info-box">
                    <label style={{color:'#94a3b8', fontSize:'12px'}}>ROLE</label>
                    <div style={{fontSize:'16px', fontWeight:'600'}}>{formData.role || "Not Set"}</div>
                </div>

                <div className="info-box">
                    <label style={{color:'#94a3b8', fontSize:'12px'}}>AGE</label>
                    <div style={{fontSize:'16px', fontWeight:'600'}}>{formData.age || "Not Set"}</div>
                </div>

                <div className="info-box">
                    <label style={{color:'#94a3b8', fontSize:'12px'}}>GOOGLE EMAIL</label>
                    <div style={{fontSize:'16px', fontWeight:'600'}}>{user.email}</div>
                </div>

            </div>

            {/* Logout Button */}
            <button 
                onClick={handleLogout} 
                className="submit-btn" 
                style={{
                    width:'100%', 
                    marginTop:'30px', 
                    background: 'linear-gradient(135deg, #ef4444, #b91c1c)', // Red Color for Logout
                    boxShadow: '0 4px 15px rgba(239, 68, 68, 0.4)'
                }}>
                🚪 Sign Out
            </button>

        </div>
      </div>
    </div>
  );
};

export default Profile;