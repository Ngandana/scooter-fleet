import React, { useState } from 'react';
import axios from 'axios';
import QRCode from 'qrcode.react';

const DriverApp = () => {
  const [pin, setPin] = useState(null);
  const [scooterInfo, setScooterInfo] = useState(null);
  const [services, setServices] = useState([]);
  const [showPINModal, setShowPINModal] = useState(false);

  const generatePIN = () => {
    const newPin = Math.floor(100000 + Math.random() * 900000);
    setPin(newPin);
    setShowPINModal(true);
    setTimeout(() => setShowPINModal(false), 2 * 60 * 1000); // 2 minute timeout
  };

  const startService = async (scooterId) => {
    try {
      const token = localStorage.getItem('token');
      const { data } = await axios.post(
        'http://localhost:3001/api/services',
        { scooterId, serviceType: 'maintenance' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      generatePIN();
    } catch (error) {
      console.error('Failed to start service:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 to-green-700 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-4">
          <h1 className="text-3xl font-bold text-white">🛴 Driver App</h1>
          <p className="text-green-100 mt-2">Manage your scooter assignments</p>
        </div>

        {/* Assigned Scooters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Your Assigned Scooters</h2>
          
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
                <h3 className="font-semibold text-gray-800">Xiaomi Pro {i}</h3>
                <p className="text-gray-600 text-sm">Plate: GP {23 + i}XX</p>
                <button
                  onClick={() => startService(`scooter-${i}`)}
                  className="mt-3 w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700"
                >
                  Start Service
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* PIN Display Modal */}
        {showPINModal && pin && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-8 max-w-sm w-full">
              <h3 className="text-center text-2xl font-bold text-gray-800 mb-2">Service PIN</h3>
              <p className="text-center text-gray-600 mb-6">Show this to the mechanic</p>
              
              <div className="bg-green-100 rounded-xl p-8 mb-6 flex justify-center">
                <div className="text-6xl font-bold text-green-600 font-mono tracking-widest">
                  {String(pin).split('').join(' ')}
                </div>
              </div>

              <div className="flex justify-center mb-6">
                <QRCode value={`PIN:${pin}`} size={200} level="H" includeMargin={true} />
              </div>

              <p className="text-center text-sm text-gray-600 mb-4">
                PIN expires in 2 minutes
              </p>

              <button
                onClick={() => setShowPINModal(false)}
                className="w-full bg-gray-200 text-gray-800 py-2 rounded-lg font-semibold hover:bg-gray-300"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition">
            <div className="text-3xl mb-2">📍</div>
            <div className="font-semibold text-gray-800">Track Location</div>
          </button>
          <button className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition">
            <div className="text-3xl mb-2">📞</div>
            <div className="font-semibold text-gray-800">Contact Owner</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DriverApp;
