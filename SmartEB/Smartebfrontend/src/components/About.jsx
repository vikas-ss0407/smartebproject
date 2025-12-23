import React from 'react';
import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-light via-secondary/20 to-light text-dark">
      <div className="px-6 py-4 flex items-center justify-between bg-primary text-light shadow-md">
        <div className="flex items-center gap-2 font-semibold">
          <span role="img" aria-label="home">🏠</span>
          <span>Home</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-semibold">Welcome</span>
          <button
            className="rounded-xl bg-light text-primary px-4 py-2 font-semibold hover:bg-secondary transition"
            onClick={() => navigate('/login')}
          >
            Logout →
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl shadow-2xl border border-secondary/40 p-8 space-y-6 leading-relaxed">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-primary uppercase tracking-wide">About</p>
            <h2 className="text-3xl font-bold text-dark">SMART EB METER READER</h2>
          </div>

          <p className="text-dark/80">
            The <strong>Smart EB Meter Reader</strong> is an advanced technology-driven solution designed to modernize electricity
            meter reading, making it more efficient, transparent, and user-friendly. Traditional electricity bill calculations
            and manual meter readings often lead to inaccuracies, delays, and human errors. Our system overcomes these challenges
            by automating the entire process, ensuring accurate readings and real-time monitoring.
          </p>

          <div className="space-y-3">
            <h3 className="text-xl font-bold text-primary">Key Features</h3>
            <ul className="list-disc list-inside space-y-2 text-dark/80">
              <li><strong>Real-Time Monitoring:</strong> Users can check their electricity consumption instantly through a digital interface.</li>
              <li><strong>Automated Meter Readings:</strong> Eliminates manual efforts by providing automatic readings using IoT-based technology.</li>
              <li><strong>Accurate Billing System:</strong> Ensures precise calculations based on real-time usage, reducing billing discrepancies.</li>
              <li><strong>Seamless Digital Payments:</strong> Integrated with multiple payment gateways for instant and hassle-free transactions.</li>
              <li><strong>Usage History & Insights:</strong> Provides detailed analytics on energy consumption patterns, helping users optimize their usage.</li>
              <li><strong>Secure & Transparent:</strong> Ensures data security and transparency in billing and transactions.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-bold text-primary">How It Works</h3>
            <p className="text-dark/80">
              The system is designed to automatically capture meter readings through smart sensors embedded in electricity meters.
              These readings are transmitted securely to a centralized database, where they are processed to generate accurate bills.
              Users can access their electricity usage and billing details via a web portal or mobile app. Additionally, they can
              make payments instantly and track their previous transactions.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-bold text-primary">Benefits</h3>
            <ul className="list-disc list-inside space-y-2 text-dark/80">
              <li><strong>Enhanced Convenience:</strong> No more waiting for manual readings; users get updates anytime, anywhere.</li>
              <li><strong>Cost Efficiency:</strong> Reduces operational costs for electricity providers by eliminating manual processes.</li>
              <li><strong>Eco-Friendly:</strong> Paperless billing contributes to environmental conservation.</li>
              <li><strong>Improved User Experience:</strong> A user-friendly interface ensures smooth navigation and interaction.</li>
              <li><strong>Scalability:</strong> Suitable for residential, commercial, and industrial applications.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-bold text-primary">Future Scope</h3>
            <p className="text-dark/80">
              The Smart EB Meter Reader is designed for continuous innovation. Future enhancements may include AI-powered consumption
              predictions, automated energy-saving suggestions, and integration with renewable energy sources such as solar panels.
              With smart grid technology advancing, this system has the potential to revolutionize energy management at a global level.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center text-sm text-dark/70 pb-6">
        <p>© 2025 ScanReadings Inc. All rights reserved.</p>
        <p className="space-x-2"><a className="font-semibold text-primary" href="/privacy-policy">Privacy Policy</a><span>|</span><a className="font-semibold text-primary" href="/terms-of-service">Terms of Service</a></p>
      </div>
    </div>
  );
}

export default About;
