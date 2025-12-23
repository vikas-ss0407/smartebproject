import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Tesseract from 'tesseract.js';

function ScanReadings() {
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [consumerNo, setConsumerNo] = useState('');
  const [consumerName, setConsumerName] = useState('');
  const [meterNo, setMeterNo] = useState('');
  const [previousReading, setPreviousReading] = useState('');
  const [currentReading, setCurrentReading] = useState('');
  const [amount, setAmount] = useState('');
  const [tariff, setTariff] = useState(0);
  const [userName, setUserName] = useState('');
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    if (storedName) {
      setUserName(storedName);
    }
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });

      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setIsCameraOpen(true);
        } else {
          console.error("Video element not found");
        }
      }, 100);
    } catch (err) {
      console.error("Error accessing camera: ", err);
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject;
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    setIsCameraOpen(false);
  };

  const captureImage = () => {
    const context = canvasRef.current.getContext('2d');
    context.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);
    const imageData = canvasRef.current.toDataURL();

    Tesseract.recognize(imageData, 'eng')
      .then(({ data: { text } }) => {
        const extracted = parseFloat(text.match(/[\d.]+/g)?.[0] || 0).toFixed(2);
        setCurrentReading(`${extracted}`);
        const prev = parseFloat(previousReading) || 0;
        const curr = parseFloat(extracted);
        const units = curr - prev;
        setAmount((units * tariff).toFixed(2));
        stopCamera();
      })
      .catch(err => {
        console.error("OCR error:", err);
        stopCamera();
      });
  };

  const fetchConsumerDetails = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/consumers/${consumerNo}`);
      if (!response.ok) {
        throw new Error('Consumer not found');
      }
      const data = await response.json();
  
      console.log('Fetched Consumer Data:', data); // Debugging: Log the response
  
      setConsumerName(data.name);
      setMeterNo(data.meterSerialNumber);
      setPreviousReading(data.previousReading || 0); // Set the previous reading from the backend
      setTariff(data.tariffPlan); // Assuming tariffPlan is needed for calculations
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Consumer not found.");
    }
  };

  const handleLogout = () => {
    localStorage.clear(); // Clear all user-related data
    navigate('/login'); // Redirect to login page
  };

  const handleCurrentReadingChange = (e) => {
    const newReading = e.target.value;
    setCurrentReading(newReading);

    // Calculate the amount based on the new reading
    const prev = parseFloat(previousReading) || 0;
    const curr = parseFloat(newReading) || 0;
    const units = curr - prev;
    setAmount((units * tariff).toFixed(2));
  };

  const submitCitizenReading = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/consumers/citizen/update-reading/${consumerNo}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ unitsConsumed: parseFloat(currentReading), readingDate: new Date() }),
      });

      if (!response.ok) {
        throw new Error('Failed to update reading');
      }

      const data = await response.json();
      alert(data.message);
    } catch (error) {
      console.error('Error submitting reading:', error);
      alert('Failed to update reading');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-light via-secondary/20 to-light text-dark">
      <div className="px-6 py-4 flex items-center justify-between bg-primary text-light shadow-md">
        <div className="flex items-center gap-2 font-semibold">
          <span role="img" aria-label="scan">📷</span>
          <span>Scan Readings</span>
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

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl shadow-2xl border border-secondary/40 p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-primary">Capture and submit meter readings</h2>
            <p className="text-sm text-dark/70 mt-1">Fetch consumer details, scan readings, and calculate payable amount automatically.</p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="consumerNo" className="text-sm font-semibold text-dark">Consumer No</label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  id="consumerNo"
                  value={consumerNo}
                  onChange={e => setConsumerNo(e.target.value)}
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-dark">Consumer Name</label>
                <input
                  type="text"
                  value={consumerName}
                  readOnly
                  className="rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-dark">Meter No</label>
                <input
                  type="text"
                  value={meterNo}
                  readOnly
                  className="rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-dark">Previous Month Reading</label>
                <input
                  type="text"
                  value={`${previousReading} kwh`}
                  readOnly
                  className="rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-dark">Current Reading</label>
                <input
                  type="text"
                  value={currentReading}
                  onChange={handleCurrentReadingChange}
                  placeholder="Enter current reading"
                  className="rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark placeholder:text-dark/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-dark">Scan Readings</label>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  className="rounded-xl bg-primary text-light px-5 py-3 font-semibold hover:bg-dark transition"
                  onClick={startCamera}
                  type="button"
                >
                  Click Here to Scan
                </button>
                <span className="text-2xl">📸</span>
              </div>
            </div>

            {isCameraOpen && (
              <div className="space-y-3 rounded-xl border border-secondary/40 p-4 bg-light/60">
                <video ref={videoRef} className="w-full rounded-lg bg-black/20" autoPlay muted playsInline />
                <div className="flex flex-wrap gap-3">
                  <button
                    className="rounded-xl bg-primary text-light px-4 py-2 font-semibold hover:bg-dark transition"
                    onClick={captureImage}
                    type="button"
                  >
                    Take Photo
                  </button>
                  <button
                    className="rounded-xl bg-dark text-light px-4 py-2 font-semibold hover:bg-primary transition"
                    onClick={stopCamera}
                    type="button"
                  >
                    Stop Camera
                  </button>
                </div>
                <canvas ref={canvasRef} width="640" height="480" className="hidden" />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-dark">Amount</label>
                <input
                  type="text"
                  value={amount}
                  readOnly
                  className="rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark"
                />
              </div>
            </div>
          </div>

          <button
            className="w-full rounded-xl bg-primary py-3 text-light font-semibold shadow-md transition hover:bg-dark focus:outline-none focus:ring-2 focus:ring-secondary/50"
            onClick={submitCitizenReading}
            type="button"
          >
            Submit
          </button>
        </div>
      </div>

      <div className="text-center text-sm text-dark/70 pb-6">
        <p>© 2025 ScanReadings Inc. All rights reserved.</p>
        <p className="space-x-2"><a className="font-semibold text-primary" href="/privacy-policy">Privacy Policy</a><span>|</span><a className="font-semibold text-primary" href="/terms-of-service">Terms of Service</a></p>
      </div>
    </div>
  );
}

export default ScanReadings;