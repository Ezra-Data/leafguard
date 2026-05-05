/**
 * LeafGuard - Footer Component
 * Built by Ezra
 */

import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary-darker text-primary-lighter mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">

        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🌿</span>
            <span className="text-white font-bold text-lg">LeafGuard</span>
          </div>
          <p className="text-sm leading-relaxed">
            AI-powered plant disease detection for Kenyan farmers. Built by <strong className="text-white">Ezra</strong> as a 4th Year Project.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/"          className="hover:text-white transition">🏠 Home</Link></li>
            <li><Link to="/register"  className="hover:text-white transition">✏️ Register</Link></li>
            <li><Link to="/community" className="hover:text-white transition">👥 Community</Link></li>
            <li><Link to="/dashboard" className="hover:text-white transition">📊 Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Kenya Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>📍 Nairobi, Kenya</li>
            <li>🌾 Ministry of Agriculture Support</li>
            <li>📞 +254 (0) 700 000 000</li>
            <li>✉️ leafguard@agritech.co.ke</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary text-center py-4 text-xs text-primary-lighter">
        © {new Date().getFullYear()} LeafGuard by Ezra · All rights reserved ·
        Powered by TensorFlow &amp; Claude AI
      </div>
    </footer>
  );
}
