import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function QuickPay() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');
  const [consumerNo, setConsumerNo] = useState('');
  const [consumerName, setConsumerName] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    if (storedName) {
      setUserName(storedName);
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear(); // Clear all user-related data
    navigate('/login'); // Redirect to login page
  };

  const fetchConsumerDetails = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/consumers/details/${consumerNo}`);
      if (!response.ok) {
        throw new Error('Consumer not found');
      }
      const data = await response.json();

      setConsumerName(data.name);
      setAmount(data.amount);

      // Calculate due date (15 days from the last reading date)
      if (data.lastReadingDate) {
        const readingDate = new Date(data.lastReadingDate);
        const dueDate = new Date(readingDate);
        dueDate.setDate(readingDate.getDate() + 15); // Add 15 days
        setDueDate(dueDate.toISOString().split('T')[0]); // Format as YYYY-MM-DD
      } else {
        setDueDate('N/A'); // If no reading date is available
      }
    } catch (error) {
      console.error('Error fetching consumer details:', error);
      alert('Consumer not found.');
    }
  };

  const handlePayNow = () => {
    // Navigate to the payment portal with consumer details
    navigate('/payment', {
      state: {
        consumerNo,
        consumerName,
        amount,
        dueDate,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-light via-secondary/20 to-light text-dark">
      <div className="px-6 py-4 flex items-center justify-between bg-primary text-light shadow-md">
        <div className="flex items-center gap-2 font-semibold">
          <span role="img" aria-label="quick">⚡</span>
          <span>Quick Pay</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-semibold">Hi {userName}, Welcome!</span>
          <button
            className="rounded-xl bg-light text-primary px-4 py-2 font-semibold hover:bg-secondary transition"
            onClick={handleLogout}
          >
            Logout →
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl shadow-2xl border border-secondary/40 p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-primary">Pay your bill instantly</h2>
            <p className="text-sm text-dark/70 mt-1">Fetch consumer details and proceed to the secure payment page.</p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="consumerNo" className="text-sm font-semibold text-dark">Consumer No</label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  id="consumerNo"
                  placeholder="Enter your consumer no"
                  value={consumerNo}
                  onChange={(e) => setConsumerNo(e.target.value)}
                  className="flex-1 rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark placeholder:text-dark/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                />
                <button
                  className="rounded-xl bg-primary text-light px-5 py-3 font-semibold hover:bg-dark transition"
                  onClick={fetchConsumerDetails}
                  type="button"
                >
                  Enter
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="consumerName" className="text-sm font-semibold text-dark">Consumer Name</label>
                <input
                  type="text"
                  id="consumerName"
                  value={consumerName}
                  readOnly
                  className="rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="amount" className="text-sm font-semibold text-dark">Amount</label>
                <input
                  type="text"
                  id="amount"
                  value={amount}
                  readOnly
                  className="rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="dueDate" className="text-sm font-semibold text-dark">Due Date</label>
              <input
                type="text"
                id="dueDate"
                value={dueDate}
                readOnly
                className="rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark"
              />
            </div>
          </div>

          <button
            className="w-full rounded-xl bg-primary py-3 text-light font-semibold shadow-md transition hover:bg-dark focus:outline-none focus:ring-2 focus:ring-secondary/50"
            onClick={handlePayNow}
            type="button"
          >
            Pay Now
          </button>
        </div>
      </div>

      <div className="text-center text-sm text-dark/70 pb-6">
        <p>© 2025 QuickPay Inc. All rights reserved.</p>
        <p className="space-x-2"><a className="font-semibold text-primary" href="/privacy-policy">Privacy Policy</a><span>|</span><a className="font-semibold text-primary" href="/terms-of-service">Terms of Service</a></p>
      </div>
    </div>
  );
}

export default QuickPay;