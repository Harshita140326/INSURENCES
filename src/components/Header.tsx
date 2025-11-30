import { Building2, Menu, X, LogOut, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase, authService } from '../services/authService';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setIsLoggedIn(!!user);
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event: string, session: any) => {
        setIsLoggedIn(!!session);
      }
    );

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    const result = await authService.signOut();
    if (result.success) {
      setIsLoggedIn(false);
      navigate('/');
    }
  };

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-slate-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-500 p-2 rounded-lg">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Loan Management System
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
              Home
            </Link>
            <Link to="/features" className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
              Features
            </Link>
            <Link to="/about" className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
              Contact
            </Link>
            
            {isLoggedIn ? (
              <>
                <Link to="/profile" className="text-slate-700 hover:text-blue-600 font-medium transition-colors flex items-center space-x-1">
                  <User className="h-5 w-5" />
                  <span>Profile</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-100 transition-all duration-300 border border-red-200 flex items-center space-x-1"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  Signup
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden text-slate-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-slate-200">
            <Link to="/" className="block text-slate-700 hover:text-blue-600 font-medium py-2">
              Home
            </Link>
            <Link to="/features" className="block text-slate-700 hover:text-blue-600 font-medium py-2">
              Features
            </Link>
            <Link to="/about" className="block text-slate-700 hover:text-blue-600 font-medium py-2">
              About
            </Link>
            <Link to="/contact" className="block text-slate-700 hover:text-blue-600 font-medium py-2">
              Contact
            </Link>
            
            {isLoggedIn ? (
              <>
                <Link to="/profile" className="block text-slate-700 hover:text-blue-600 font-medium py-2">
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left block bg-red-50 text-red-600 px-6 py-2 rounded-lg font-medium hover:bg-red-100 border border-red-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block text-slate-700 hover:text-blue-600 font-medium py-2">
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="w-full block bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-lg font-medium text-center"
                >
                  Signup
                </Link>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
