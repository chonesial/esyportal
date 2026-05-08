import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../context/store';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    navigate('/');
    setIsMenuOpen(false);
  };

  const navLinks = isAuthenticated
    ? [
      { name: 'Dashboard', path: '/dashboard' },
      { name: 'My Profile', path: `/profile/${user?.id}` },
    ]
    : [
      { name: 'Pricing', path: '/subscription' },
    ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
      }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-premium group-hover:rotate-12 transition-transform">
            U
          </div>
          <span className="text-2xl font-bold tracking-tight text-gray-900">
            Uptime
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold transition-colors ${location.pathname === link.path ? 'text-brand-600' : 'text-gray-600 hover:text-brand-500'
                }`}
            >
              {link.name}
            </Link>
          ))}

          <div className="h-6 w-[1px] bg-gray-200 mx-2" />

          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-xs font-bold text-gray-900">{user?.name || 'Creator'}</span>
                <button
                  onClick={handleLogout}
                  className="text-[10px] uppercase tracking-widest text-red-500 hover:text-red-600 font-bold"
                >
                  Logout
                </button>
              </div>
              <div className="w-10 h-10 rounded-full bg-brand-100 border-2 border-white shadow-sm overflow-hidden">
                <img
                  src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}&background=8b5cf6&color=fff`}
                  alt="profile"
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className="btn-ghost text-sm font-bold">
                Login
              </Link>
              <Link to="/register" className="btn-primary py-2 shadow-premium">
                Join Uptime
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-lg bg-white/50 border border-white/50 shadow-sm"
        >
          <div className="w-6 h-5 relative flex flex-col justify-between">
            <span className={`w-full h-0.5 bg-gray-900 rounded-full transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-full h-0.5 bg-gray-900 rounded-full transition-all ${isMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-full h-0.5 bg-gray-900 rounded-full transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white/90 backdrop-blur-xl z-[-1] transition-all duration-500 md:hidden ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}>
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl font-bold text-gray-900 hover:text-brand-500"
            >
              {link.name}
            </Link>
          ))}
          {isAuthenticated ? (
            <button onClick={handleLogout} className="text-red-500 font-bold text-xl">Logout</button>
          ) : (
            <Link to="/register" onClick={() => setIsMenuOpen(false)} className="btn-primary text-xl px-12">Sign Up</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;