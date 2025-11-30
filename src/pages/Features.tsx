import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { CheckCircle, Zap, Shield, TrendingUp, Users, Clock, BarChart3, Lock, ArrowRight } from 'lucide-react';

const FEATURE_KEYS = {
  'Loan Application Management': 'loan-application-management',
  'Real-time Tracking': 'real-time-tracking',
  'Advanced Analytics': 'advanced-analytics',
  'Customer Portal': 'customer-portal',
  'Automated Scheduling': 'automated-scheduling',
  'Compliance & Security': 'compliance-security',
  'Data Encryption': 'data-encryption',
  'Integration Capabilities': 'integration-capabilities'
};

export default function Features() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);
  const features = [
    {
      icon: CheckCircle,
      title: "Loan Application Management",
      description: "Streamlined application process with automated verification and approval workflows."
    },
    {
      icon: TrendingUp,
      title: "Real-time Tracking",
      description: "Monitor loan status at every stage from application through final repayment."
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Comprehensive reports and insights to support data-driven decision making."
    },
    {
      icon: Users,
      title: "Customer Portal",
      description: "Self-service platform for customers to manage their loans and payments."
    },
    {
      icon: Clock,
      title: "Automated Scheduling",
      description: "Smart payment scheduling with customizable reminder systems."
    },
    {
      icon: Shield,
      title: "Compliance & Security",
      description: "Built-in compliance with financial regulations and enterprise-grade security."
    },
    {
      icon: Lock,
      title: "Data Encryption",
      description: "End-to-end encryption for all sensitive financial and personal data."
    },
    {
      icon: Zap,
      title: "Integration Capabilities",
      description: "Seamless integration with existing banking and accounting systems."
    }
  ];

  return (
    <main className="min-h-screen overflow-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-cyan-400 to-blue-400 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className={`text-center mb-16 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Powerful Features
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Everything you need to manage loans efficiently and securely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          const featureKey = FEATURE_KEYS[feature.title as keyof typeof FEATURE_KEYS];
          return (
            <button
              key={index}
              onClick={() => navigate(`/feature/${featureKey}`)}
              className={`bg-white rounded-xl shadow-lg p-6 border border-slate-200 hover:shadow-2xl hover:border-blue-300 transition-all duration-300 cursor-pointer text-left group transform hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms'
              }}
            >
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 p-3 rounded-lg inline-block mb-4 group-hover:from-blue-200 group-hover:to-cyan-200 transition-colors">
                <Icon className="h-6 w-6 text-blue-600 group-hover:animate-bounce" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-600 text-sm mb-4">
                {feature.description}
              </p>
              <div className="flex items-center justify-end text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-sm font-medium">Learn More</span>
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          );
        })}
        </div>

        <div className={`bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-12 border border-blue-200 transition-all duration-1000 transform hover:shadow-2xl ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '300ms' }}>
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Key Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">For Institutions</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">Automated underwriting process</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">Risk assessment tools</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">Portfolio management</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">Regulatory reporting</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-slate-900 mb-4">For Customers</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">Easy application process</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">Real-time loan tracking</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">Online payment management</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">Document management</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      </div>
    </main>
  );
}
