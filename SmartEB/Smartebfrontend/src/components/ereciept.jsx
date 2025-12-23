import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jsPDF } from 'jspdf';

function EReceipt() {
  const navigate = useNavigate();
  const [consumerNo, setConsumerNo] = useState('');
  const [receiptData, setReceiptData] = useState(null);
  const [userName, setUserName] = useState('');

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

  const handleDownload = (data) => {
    const doc = new jsPDF();
    doc.setFontSize(12);
    doc.text('E-Receipt', 20, 20);
    doc.text(`Consumer No: ${data.consumerNo}`, 20, 30);
    doc.text(`Consumer Name: ${data.consumerName}`, 20, 40);
    doc.text(`Bill Amount: ${data.billAmount}`, 20, 50);
    doc.text(`Bill Paid Date: ${data.billPaidDate}`, 20, 60);
    doc.save(`e-receipt-${data.consumerNo}.pdf`);
  };

  const fetchReceipt = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/receipts/${consumerNo}`);
      if (!response.ok) {
        throw new Error("Receipt not found");
      }
      const data = await response.json();
      setReceiptData(data);
    } catch (err) {
      alert("Receipt not found for this consumer number.");
      setReceiptData(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-light via-secondary/20 to-light text-dark">
      <div className="px-6 py-4 flex items-center justify-between bg-primary text-light shadow-md">
        <div className="flex items-center gap-2 font-semibold">
          <span role="img" aria-label="receipt">🧾</span>
          <span>E-Receipt</span>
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

      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl shadow-2xl border border-secondary/40 p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-primary">Download your e-receipt</h2>
            <p className="text-sm text-dark/70 mt-1">Enter your consumer number to fetch and download your receipt.</p>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="consumerNo" className="text-sm font-semibold text-dark">Consumer No</label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                id="consumerNo"
                value={consumerNo}
                onChange={(e) => setConsumerNo(e.target.value)}
                placeholder="Enter your consumer no"
                className="flex-1 rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark placeholder:text-dark/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
              />
              <button
                className="rounded-xl bg-primary text-light px-5 py-3 font-semibold hover:bg-dark transition"
                onClick={fetchReceipt}
                type="button"
              >
                Enter
              </button>
            </div>
          </div>

          {receiptData && (
            <div className="overflow-hidden rounded-xl border border-secondary/40 shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-secondary/30 text-dark font-semibold">
                  <tr>
                    <th className="px-4 py-3">Consumer No</th>
                    <th className="px-4 py-3">Consumer Name</th>
                    <th className="px-4 py-3">Bill Amount</th>
                    <th className="px-4 py-3">Bill Paid Date</th>
                    <th className="px-4 py-3 text-center">⬇️</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-light/60">
                    <td className="px-4 py-3 font-semibold text-primary">{receiptData.consumerNo}</td>
                    <td className="px-4 py-3">{receiptData.consumerName}</td>
                    <td className="px-4 py-3">{receiptData.billAmount}</td>
                    <td className="px-4 py-3">{receiptData.billPaidDate}</td>
                    <td className="px-4 py-3 text-center">
                      <button
                        className="rounded-lg bg-primary text-light px-4 py-2 font-semibold hover:bg-dark transition"
                        onClick={() => handleDownload(receiptData)}
                        type="button"
                      >
                        Download
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="text-center text-sm text-dark/70 pb-6">
        <p>© 2025 E-Receipt Inc. All rights reserved.</p>
        <p className="space-x-2"><a className="font-semibold text-primary" href="/privacy-policy">Privacy Policy</a><span>|</span><a className="font-semibold text-primary" href="/terms-of-service">Terms of Service</a></p>
      </div>
    </div>
  );
}

export default EReceipt;
