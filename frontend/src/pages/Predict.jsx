/**
 * LeafGuard - Predict Page (Image Upload)
 * Built by Ezra
 */

import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Predict() {
  const navigate  = useNavigate();
  const fileRef   = useRef(null);
  const plant     = sessionStorage.getItem('leafguard_plant') || 'Unknown';

  const [image,    setImage]    = useState(null);
  const [preview,  setPreview]  = useState(null);
  const [language, setLanguage] = useState('en');
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  const handleFile = (file) => {
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setError('');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files[0]);
  };

  const handleSubmit = async () => {
    if (!image) { setError('Please select an image first.'); return; }
    setLoading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('image',      image);
      formData.append('plant_type', plant);
      formData.append('language',   language);

      const res = await api.post('/predict', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      // Store results and go to results page
      sessionStorage.setItem('leafguard_result', JSON.stringify(res.data));
      navigate('/results');
    } catch (err) {
      setError(err.response?.data?.error || 'Prediction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-50 py-10 px-4">
      <div className="max-w-xl mx-auto">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-dark mb-1">Upload Leaf Photo</h1>
          <p className="text-gray-500">Plant: <strong className="text-primary">{plant}</strong></p>
        </div>

        {/* Language Toggle */}
        <div className="bg-white rounded-2xl p-4 mb-5 flex items-center justify-between shadow-sm border border-green-100">
          <span className="text-sm font-medium text-gray-700">Results Language:</span>
          <div className="flex gap-2">
            {[['en', '🇬🇧 English'], ['sw', '🇰🇪 Kiswahili']].map(([code, label]) => (
              <button
                key={code}
                onClick={() => setLanguage(code)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                  language === code
                    ? 'bg-primary text-white'
                    : 'bg-green-50 text-primary-dark hover:bg-green-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Drop Zone */}
        <div
          onDrop={handleDrop}
          onDragOver={e => e.preventDefault()}
          onClick={() => fileRef.current.click()}
          className="bg-white border-2 border-dashed border-primary-light rounded-2xl p-8 text-center cursor-pointer hover:border-primary hover:bg-green-50 transition mb-5 shadow-sm"
        >
          {preview ? (
            <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded-xl object-contain" />
          ) : (
            <div>
              <div className="text-6xl mb-4">📷</div>
              <p className="text-primary-dark font-semibold mb-1">Tap to upload or drag & drop</p>
              <p className="text-gray-400 text-sm">JPG, PNG up to 16MB</p>
              <p className="text-gray-400 text-xs mt-2">💡 Tip: Good lighting + focus on the affected leaf</p>
            </div>
          )}
          <input
            ref={fileRef} type="file" accept="image/*" capture="environment"
            className="hidden"
            onChange={e => handleFile(e.target.files[0])}
          />
        </div>

        {preview && (
          <button
            onClick={() => { setImage(null); setPreview(null); }}
            className="text-sm text-gray-400 hover:text-red-500 block mx-auto mb-4"
          >
            ✕ Remove image
          </button>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm mb-4">
            ⚠️ {error}
          </div>
        )}

        <button
          onClick={handleSubmit} disabled={loading || !image}
          className="w-full bg-primary text-white font-bold py-4 rounded-2xl hover:bg-primary-dark transition disabled:opacity-50 text-lg shadow-lg"
        >
          {loading
            ? <span className="flex items-center justify-center gap-3"><span className="spinner" style={{width:22,height:22,borderWidth:2}} /> Analysing... (may take 30s)</span>
            : '🔍 Predict Disease'
          }
        </button>

        <p className="text-center text-xs text-gray-400 mt-4">
          Powered by MobileNetV2 + Claude AI · Built by Ezra
        </p>
      </div>
    </div>
  );
}
