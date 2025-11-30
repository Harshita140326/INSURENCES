import { Target, TrendingUp, Shield, Zap, ArrowRight, CheckCircle, Sparkles, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <main className="min-h-screen overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-gradient-to-tr from-cyan-400 to-blue-400 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-gradient-to-br from-blue-300 to-purple-400 rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Hero Section */}
        <div className={`text-center mb-20 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 px-4 py-2 rounded-full mb-8 animate-bounce">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-semibold">AI-Powered Loan Management</span>
          </div>

          {/* Main Title with Animation */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
            Streamline Your
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent animate-pulse">
              Loan Operations
            </span>
          </h1>

          {/* Subtitle with fade-in */}
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Powerful, intelligent loan management system designed for modern financial institutions. 
            Automate, track, and optimize your entire lending workflow.
          </p>

          {/* CTA Buttons with Stagger Animation */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/features"
              className="group relative inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-110 text-center overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative flex items-center space-x-2">
                <span>Explore Features</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center space-x-2 bg-white text-slate-900 px-8 py-4 rounded-xl font-semibold border-2 border-slate-200 hover:border-blue-600 hover:text-blue-600 transition-all duration-300 hover:shadow-lg text-center"
            >
              <span>Get Started Free</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Main Card Section */}
        <div className="max-w-5xl mx-auto mb-24">
          <div className={`bg-white rounded-3xl shadow-2xl p-8 sm:p-14 border border-slate-200 relative overflow-hidden transition-all duration-1000 transform ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            {/* Animated Background Gradient Blobs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full blur-3xl opacity-60 -z-10 animate-float"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-cyan-100 to-blue-100 rounded-full blur-3xl opacity-60 -z-10 animate-float" style={{ animationDelay: '2s' }}></div>

            {/* Header with Icon */}
            <div className="flex items-start space-x-4 mb-8">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-4 rounded-2xl shadow-lg animate-bounce">
                <Target className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
                  Project Objective
                </h2>
                <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full"></div>
              </div>
            </div>

            {/* Description */}
            <p className="text-lg sm:text-xl text-slate-700 leading-relaxed mb-10">
              The objective of this project is to design a system that helps financial institutions{' '}
              <span className="font-bold bg-blue-100 px-2 py-1 rounded text-blue-900">track, manage, and automate</span> the loan issuance process – from{' '}
              <span className="font-bold bg-cyan-100 px-2 py-1 rounded text-cyan-900">application to repayment</span>.
            </p>

            {/* Three Pillars with Staggered Animation */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              {[
                {
                  icon: TrendingUp,
                  title: 'Track',
                  desc: 'Monitor loan lifecycle in real-time',
                  delay: 0
                },
                {
                  icon: Shield,
                  title: 'Manage',
                  desc: 'Centralized control & management',
                  delay: 1
                },
                {
                  icon: Zap,
                  title: 'Automate',
                  desc: 'Efficient automated processing',
                  delay: 2
                }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className={`flex flex-col items-center text-center space-y-4 bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-2xl border-2 border-slate-200 hover:border-blue-400 transition-all duration-300 hover:shadow-xl hover:scale-105 transform ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{ transitionDelay: `${item.delay * 200}ms` }}
                  >
                    <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-3 rounded-xl shadow-lg transform group-hover:scale-110 transition-transform">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg">{item.title}</h3>
                      <p className="text-sm text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Key Features List */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 mb-8 border border-blue-200">
              <h3 className="font-bold text-slate-900 text-lg mb-4 flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                <span>Why Choose Us?</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Lightning-fast loan processing',
                  'Military-grade security',
                  '24/7 Real-time monitoring',
                  'Seamless integrations',
                  'AI-powered analytics',
                  'Regulatory compliance built-in'
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-2 hover:translate-x-2 transition-transform">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 border-t border-slate-200">
              <Link
                to="/features"
                className="group relative inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative flex items-center space-x-2">
                  <span>Explore All Features</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center justify-center space-x-2 bg-slate-100 text-slate-900 px-8 py-3 rounded-xl font-semibold hover:bg-slate-200 transition-all duration-300 hover:shadow-lg"
              >
                <span>Create Account</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="max-w-5xl mx-auto mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: '10K+', label: 'Active Users' },
              { number: '500M+', label: 'Loans Processed' },
              { number: '99.99%', label: 'Uptime' },
              { number: '24/7', label: 'Support' }
            ].map((stat, idx) => (
              <div
                key={idx}
                className={`text-center p-6 bg-white rounded-2xl shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-sm sm:text-base text-slate-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(30px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
}
