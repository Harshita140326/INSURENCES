import { User, Mail, Phone, LogOut, Settings } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService, supabase } from '../services/authService';

interface UserData {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  created_at?: string;
}

export default function Profile() {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        setLoading(true);
        
        // Get current user from Supabase
        const { data: { user: authUser } } = await supabase.auth.getUser();
        
        if (!authUser) {
          navigate('/login');
          return;
        }

        // Try to get user profile from users table
        const { data, error: fetchError } = await supabase
          .from('users')
          .select('*')
          .eq('id', authUser.id)
          .single();

        if (fetchError && fetchError.code !== 'PGRST116') {
          console.error('Error fetching user:', fetchError);
        }

        if (data) {
          setUser(data);
        } else {
          // If no profile exists, use auth user data
          setUser({
            id: authUser.id,
            email: authUser.email || '',
            full_name: authUser.user_metadata?.full_name || 'User',
            phone: authUser.user_metadata?.phone || 'Not provided',
            created_at: authUser.created_at,
          });
        }
      } catch (err) {
        console.error('Error loading user data:', err);
        setError('Failed to load user data');
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      const result = await authService.signOut();
      if (result.success) {
        navigate('/');
      } else {
        setError(result.error || 'Logout failed');
      }
    } catch (err) {
      setError('Logout failed');
      console.error(err);
    }
  };  if (loading) {
    return (
      <main className="min-h-screen overflow-hidden relative">
        {/* Animated Background */}
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-cyan-400 to-blue-400 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-slate-600">Loading profile...</p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-cyan-400 to-blue-400 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className={`mb-8 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-4xl font-bold text-slate-900 mb-2 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Profile</h1>
            <p className="text-slate-600">Manage your account information</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg animate-bounce">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {/* Profile Card */}
          <div className={`bg-white rounded-2xl shadow-xl p-8 border border-slate-200 transition-all duration-1000 transform hover:shadow-2xl ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            {/* Avatar Section */}
            <div className="flex items-center space-x-6 mb-8 pb-8 border-b border-slate-200 transform transition-all duration-300 hover:scale-105">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full p-4 animate-bounce">
                <User className="h-16 w-16 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-1">
                  {user?.full_name || 'User Profile'}
                </h2>
                <p className="text-slate-600">{user?.email}</p>
              </div>
            </div>

            {/* User Information */}
            <div className="space-y-6 mb-8">
              {/* Email */}
              <div className="flex items-start space-x-4 transform transition-all duration-300 hover:translate-x-2">
                <div className="bg-blue-100 rounded-lg p-3 mt-1">
                  <Mail className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 mb-1">Email Address</h3>
                  <p className="text-slate-600">{user?.email}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4 transform transition-all duration-300 hover:translate-x-2">
                <div className="bg-cyan-100 rounded-lg p-3 mt-1">
                  <Phone className="h-6 w-6 text-cyan-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 mb-1">Phone Number</h3>
                  <p className="text-slate-600">{user?.phone || 'Not provided'}</p>
                </div>
              </div>

              {/* Account Created */}
              <div className="flex items-start space-x-4 transform transition-all duration-300 hover:translate-x-2">
                <div className="bg-slate-100 rounded-lg p-3 mt-1">
                  <Settings className="h-6 w-6 text-slate-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 mb-1">Account Created</h3>
                  <p className="text-slate-600">
                    {user?.created_at
                      ? new Date(user.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })
                      : 'Unknown'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-200 my-8"></div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => navigate('/features')}
              className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              Explore Features
            </button>
            <button
              onClick={handleLogout}
              className="flex-1 flex items-center justify-center space-x-2 bg-red-50 text-red-600 py-3 rounded-lg font-semibold hover:bg-red-100 transition-all duration-300 border border-red-200 group hover:scale-105"
            >
              <LogOut className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              <span>Logout</span>
            </button>
          </div>
          </div>

        {/* Additional Info */}
        <div className={`mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200 transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <h4 className="font-semibold text-blue-900 mb-2">Loan Status</h4>
            <p className="text-blue-700">No active loans yet. Start exploring!</p>
          </div>
          <div className="bg-cyan-50 rounded-lg p-4 border border-cyan-200 transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <h4 className="font-semibold text-cyan-900 mb-2">Account Status</h4>
            <p className="text-cyan-700">✓ Active and verified</p>
          </div>
        </div>
      </div>
    </main>
  );
}
