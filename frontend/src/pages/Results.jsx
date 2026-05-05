/**
 * LeafGuard - Results Page
 * Built by Ezra
 */

import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Results() {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    const data = sessionStorage.getItem('leafguard_result');
    if (!data) { navigate('/select'); return; }
    setResult(JSON.parse(data));
  }, [navigate]);

  if (!result) return null;

  const { disease, confidence, treatment, ai_advice } = result;
  const isHealthy   = disease.toLowerCase().includes('healthy');
  const displayName = disease.replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2');
  const confColor   = confidence >= 80 ? 'text-green-600' : confidence >= 60 ? 'text-yellow-600' : 'text-red-500';

  return (
    <div className="min-h-screen bg-green-50 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-5">

        {/* Header Card */}
        <div className={`rounded-3xl p-6 text-white shadow-lg ${isHealthy ? 'bg-gradient-to-br from-green-500 to-green-700' : 'bg-gradient-to-br from-orange-500 to-red-600'}`}>
          <div className="text-5xl mb-3">{isHealthy ? '✅' : '⚠️'}</div>
          <h1 className="text-2xl font-bold mb-1">
            {isHealthy ? 'Your Plant is Healthy!' : 'Disease Detected'}
          </h1>
          <p className="text-lg font-semibold opacity-90">{displayName}</p>
          <div className="mt-3 flex items-center gap-2">
            <div className="bg-white bg-opacity-20 rounded-full px-4 py-1 text-sm font-medium">
              Confidence: <span className="font-bold">{confidence}%</span>
            </div>
          </div>
        </div>

        {/* Confidence Bar */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-green-100">
          <h3 className="font-semibold text-primary-dark mb-3">📊 Detection Confidence</h3>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${confidence >= 80 ? 'bg-green-500' : confidence >= 60 ? 'bg-yellow-400' : 'bg-red-500'}`}
              style={{ width: `${confidence}%` }}
            />
          </div>
          <p className={`text-sm font-semibold mt-2 ${confColor}`}>{confidence}% confident</p>
        </div>

        {/* Treatment */}
        {!isHealthy && treatment && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-green-100">
            <h3 className="font-semibold text-primary-dark mb-3">💊 Treatment Recommendations</h3>
            <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{treatment}</p>
          </div>
        )}

        {/* AI Advice */}
        {ai_advice && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-primary-light">
            <h3 className="font-semibold text-primary-dark mb-3 flex items-center gap-2">
              🤖 AI Expert Advice <span className="text-xs bg-primary-light text-white px-2 py-0.5 rounded-full">Claude AI</span>
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{ai_advice}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <Link to="/select"
            className="bg-primary text-white text-center font-semibold py-3 rounded-2xl hover:bg-primary-dark transition text-sm">
            🔍 New Scan
          </Link>
          <Link to="/dashboard"
            className="bg-white border border-primary text-primary text-center font-semibold py-3 rounded-2xl hover:bg-green-50 transition text-sm">
            📊 View History
          </Link>
        </div>

        <p className="text-center text-xs text-gray-400">
          LeafGuard by Ezra · Results are AI-generated; consult an agronomist for critical decisions.
        </p>
      </div>
    </div>
  );
}
