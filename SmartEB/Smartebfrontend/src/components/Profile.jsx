import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Profile() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    userName: '',
    address: '',
    email: '',
    phoneNo: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      console.warn("No userId found");
      navigate('/login');
      return;
    }

    setLoading(true);
    axios.get(`http://localhost:5000/api/auth/${userId}`) // Correct API endpoint
      .then(res => {
        const { name, address, email, phoneNo } = res.data; // Match backend response
        setUserData({
          userName: name, // Map name to userName
          address,
          email,
          phoneNo
        });
      })
      .catch(err => {
        console.error("Failed to fetch user data", err);
        alert("Session expired or user not found.");
        localStorage.removeItem('userId');
        navigate('/login');
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear(); // Clear all user-related data
    navigate('/login'); // Redirect to login page
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-light via-secondary/20 to-light text-dark">
      <div className="px-6 py-4 flex items-center justify-between bg-primary text-light shadow-md">
        <div className="flex items-center gap-2 font-semibold">
          <span role="img" aria-label="profile">👤</span>
          <span>Profile</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm">Consumer No: 00000000</span>
          <button
            className="rounded-xl bg-light text-primary px-4 py-2 font-semibold hover:bg-secondary transition"
            onClick={handleLogout}
          >
            Logout →
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10">
        {loading ? (
          <p className="text-center text-dark/70">Loading...</p>
        ) : (
          <div className="bg-white rounded-2xl shadow-2xl border border-secondary/40 p-8 space-y-4">
            <h2 className="text-2xl font-bold text-primary">Account details</h2>
            <div className="grid grid-cols-1 gap-4">
              <label className="flex flex-col gap-2 text-sm font-semibold text-dark">
                User Name
                <input
                  type="text"
                  value={userData.userName}
                  readOnly
                  className="rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold text-dark">
                Address
                <input
                  type="text"
                  value={userData.address}
                  readOnly
                  className="rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold text-dark">
                E-mail ID
                <input
                  type="email"
                  value={userData.email}
                  readOnly
                  className="rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold text-dark">
                Phone No
                <input
                  type="tel"
                  value={userData.phoneNo}
                  readOnly
                  className="rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark"
                />
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;