/**
 * LeafGuard - Navbar Component
 * Built by Ezra
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [dropOpen,    setDropOpen]    = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropOpen(false);
  };

  return (
    <nav className="bg-primary-dark shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🌿</span>
          <div>
            <span className="text-white font-bold text-xl tracking-tight">LeafGuard</span>
            <p className="text-primary-lighter text-xs leading-none">by Ezra</p>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/"          className="text-primary-lighter hover:text-white transition text-sm font-medium">Home</Link>
          <Link to="/community" className="text-primary-lighter hover:text-white transition text-sm font-medium">Community</Link>
          {user && (
            <Link to="/dashboard" className="text-primary-lighter hover:text-white transition text-sm font-medium">Dashboard</Link>
          )}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setDropOpen(!dropOpen)}
                className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-primary-light transition"
              >
                <span>👤</span>
                <span>{user.name.split(' ')[0]}</span>
                <span>{dropOpen ? '▲' : '▼'}</span>
              </button>
              {dropOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-xl border border-green-100 overflow-hidden">
                  <div className="px-4 py-3 border-b border-green-100">
                    <p className="text-xs text-gray-500">Signed in as</p>
                    <p className="text-sm font-semibold text-primary-dark truncate">{user.email}</p>
                  </div>
                  <Link to="/dashboard" onClick={() => setDropOpen(false)}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50">📊 Dashboard</Link>
                  <button onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">🚪 Logout</button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login"    className="text-white border border-primary-light px-4 py-2 rounded-full text-sm hover:bg-primary-light transition">Login</Link>
              <Link to="/register" className="bg-primary-light text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-primary transition">Sign Up</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white text-2xl">
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-primary-dark border-t border-primary px-4 pb-4 flex flex-col gap-3">
          <Link to="/"          onClick={() => setMenuOpen(false)} className="text-white py-2 border-b border-primary">🏠 Home</Link>
          <Link to="/community" onClick={() => setMenuOpen(false)} className="text-white py-2 border-b border-primary">👥 Community</Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="text-white py-2 border-b border-primary">📊 Dashboard</Link>
              <button onClick={handleLogout} className="text-red-300 py-2 text-left">🚪 Logout</button>
            </>
          ) : (
            <>
              <Link to="/login"    onClick={() => setMenuOpen(false)} className="text-white py-2">🔑 Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="text-white py-2">✏️ Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
