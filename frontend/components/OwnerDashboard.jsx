import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import axios from 'axios';

const OwnerDashboard = () => {
  const [scooters, setScooters] = useState([]);
  const [services, setServices] = useState([]);
  const [socket, setSocket] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('scooters');

  useEffect(() => {
    const socketInstance = io('http://localhost:3001');
    setSocket(socketInstance);

    socketInstance.on('service_updated', (service) => {
      setServices(prev => 
        prev.map(s => s.id === service.id ? service : s)
      );
    });

    socketInstance.on('photo_uploaded', (photo) => {
      console.log('Photo uploaded:', photo);
    });

    return () => socketInstance.disconnect();
  }, []);

  useEffect(() => {
    fetchScooters();
  }, []);

  const fetchScooters = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const { data } = await axios.get('http://localhost:3001/api/scooters', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setScooters(data);
    } catch (error) {
      console.error('Failed to fetch scooters:', error);
    } finally {
      setLoading(false);
    }
  };

  const createScooter = async (e) => {
    e.preventDefault();
    const model = e.target.model.value;
    const cost = e.target.cost.value;
    const licensePlate = e.target.licensePlate.value;

    try {
      const token = localStorage.getItem('token');
      const { data } = await axios.post(
        'http://localhost:3001/api/scooters',
        { model, cost, licensePlate },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setScooters([...scooters, data]);
      e.target.reset();
    } catch (error) {
      console.error('Failed to create scooter:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🛴 Scooter Fleet Dashboard</h1>
          <p className="text-blue-100">Real-time management of your delivery scooter fleet</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8">
          {['scooters', 'services', 'payments'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-semibold transition ${
                activeTab === tab
                  ? 'bg-white text-blue-600'
                  : 'bg-blue-500 text-white hover:bg-blue-400'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Scooters Tab */}
        {activeTab === 'scooters' && (
          <div>
            {/* Add Scooter Form */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Scooter</h2>
              <form onSubmit={createScooter} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  name="model"
                  placeholder="Model (e.g., Xiaomi Pro 3)"
                  required
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="number"
                  name="cost"
                  placeholder="Daily Rental Cost (ZAR)"
                  required
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  name="licensePlate"
                  placeholder="License Plate"
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="md:col-span-3 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
                >
                  Add Scooter
                </button>
              </form>
            </div>

            {/* Scooters List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {scooters.map((scooter) => (
                <div key={scooter.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4">
                    <h3 className="text-xl font-bold text-white">{scooter.model}</h3>
                    <p className="text-blue-100">{scooter.license_plate}</p>
                  </div>
                  <div className="p-4">
                    <div className="mb-3">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        scooter.status === 'available' ? 'bg-green-100 text-green-800' :
                        scooter.status === 'assigned' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {scooter.status}
                      </span>
                    </div>
                    <p className="text-gray-700 font-semibold">R {scooter.cost}/day</p>
                    <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                      Assign to Driver
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Services Tab */}
        {activeTab === 'services' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Service Requests</h2>
            <p className="text-gray-600">No service requests yet</p>
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === 'payments' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Payment History</h2>
            <p className="text-gray-600">No payments recorded yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OwnerDashboard;
