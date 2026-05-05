/**
 * LeafGuard - Home Page
 * Built by Ezra
 */

import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const FEATURES = [
  { icon: '📸', title: 'Upload a Photo',     desc: 'Take a photo of an affected leaf with your phone camera' },
  { icon: '🧠', title: 'AI Diagnosis',        desc: 'Our MobileNetV2 model identifies the disease instantly' },
  { icon: '💊', title: 'Treatment Advice',    desc: 'Get organic and chemical treatment options in English or Kiswahili' },
  { icon: '🤖', title: 'Claude AI Agent',     desc: 'Detailed agricultural advice from our AI expert powered by Anthropic' },
];

const PLANTS = ['🍎 Apple','🍇 Grape','🍅 Tomato','🥔 Potato','🌽 Corn','🍓 Strawberry','🫑 Pepper','🍑 Peach'];

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-7xl mb-4">🌿</div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            LeafGuard
          </h1>
          <p className="text-primary-lighter text-lg mb-2">Plant Disease Detection · Built by Ezra</p>
          <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-2xl mx-auto">
            Upload a photo of your plant leaf and get instant AI-powered disease diagnosis with treatment advice in <strong>English</strong> & <strong>Kiswahili</strong>.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <Link to="/select"
                className="bg-white text-primary-dark font-bold px-8 py-4 rounded-full text-lg hover:bg-green-50 transition shadow-lg">
                🔍 Start New Prediction
              </Link>
            ) : (
              <>
                <Link to="/register"
                  className="bg-white text-primary-dark font-bold px-8 py-4 rounded-full text-lg hover:bg-green-50 transition shadow-lg">
                  🌱 Get Started Free
                </Link>
                <Link to="/login"
                  className="border-2 border-white text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-white hover:text-primary-dark transition">
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-primary-dark mb-10">How LeafGuard Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <div key={i} className="text-center p-6 rounded-2xl border border-green-100 hover:shadow-lg hover:border-primary-light transition">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-primary-dark mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Plants */}
      <section className="py-14 px-4 bg-green-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary-dark mb-3">38 Plant Diseases Detected</h2>
          <p className="text-gray-600 mb-8">Trained on the PlantVillage dataset with 87,000+ images</p>
          <div className="flex flex-wrap justify-center gap-3">
            {PLANTS.map((p, i) => (
              <span key={i} className="bg-white border border-green-200 text-primary-dark px-5 py-2 rounded-full font-medium text-sm shadow-sm">
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-dark text-white py-16 px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to protect your farm?</h2>
        <p className="text-primary-lighter mb-8 text-lg">Join thousands of Kenyan farmers using LeafGuard</p>
        <Link to={user ? '/select' : '/register'}
          className="bg-primary-light text-white font-bold px-10 py-4 rounded-full text-lg hover:bg-primary transition shadow-lg inline-block">
          {user ? '🔍 Scan a Plant Now' : '🌱 Create Free Account'}
        </Link>
      </section>
    </div>
  );
}
