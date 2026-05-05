/**
 * LeafGuard - Dashboard Page (Scan History)
 * Built by Ezra
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Dashboard() {
  const { user }  = useAuth();
  const [scans,   setScans]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/history')
      .then(res => setScans(res.data.scans))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-green-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-primary-dark">My Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Welcome back, <strong>{user?.name}</strong></p>
          </div>
          <Link to="/select"
            className="bg-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-primary-dark transition">
            + New Scan
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Total Scans',    value: scans.length,                                              icon: '🔍' },
            { label: 'Diseases Found', value: scans.filter(s => !s.disease_name.includes('healthy')).length, icon: '⚠️' },
            { label: 'Healthy Plants', value: scans.filter(s =>  s.disease_name.includes('healthy')).length, icon: '✅' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 text-center shadow-sm border border-green-100">
              <div className="text-3xl mb-1">{stat.icon}</div>
              <div className="text-2xl font-bold text-primary-dark">{stat.value}</div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scan History */}
        <div className="bg-white rounded-2xl shadow-sm border border-green-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-green-100">
            <h2 className="font-semibold text-primary-dark">Recent Scan History</h2>
          </div>

          {loading ? (
            <div className="flex justify-center py-12"><div className="spinner" /></div>
          ) : scans.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <div className="text-5xl mb-3">🌱</div>
              <p className="font-medium">No scans yet</p>
              <p className="text-sm mt-1">Upload your first leaf photo to get started</p>
              <Link to="/select" className="inline-block mt-4 bg-primary text-white px-6 py-2 rounded-full text-sm">
                Start Scanning
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-green-50">
              {scans.map((scan) => {
                const healthy = scan.disease_name.toLowerCase().includes('healthy');
                return (
                  <li key={scan.id} className="px-6 py-4 flex items-center gap-4 hover:bg-green-50 transition">
                    <span className="text-2xl">{healthy ? '✅' : '⚠️'}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-primary-dark text-sm truncate">
                        {scan.disease_name.replace(/_/g, ' ')}
                      </p>
                      <p className="text-xs text-gray-400">
                        {scan.plant_type} · {new Date(scan.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`text-sm font-bold ${scan.confidence >= 80 ? 'text-green-600' : 'text-yellow-600'}`}>
                        {scan.confidence}%
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
