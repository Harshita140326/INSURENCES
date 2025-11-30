import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle, Zap, Shield, TrendingUp, Users, Clock, BarChart3, Lock } from 'lucide-react';

const FEATURE_DETAILS = {
  'loan-application-management': {
    title: 'Loan Application Management',
    icon: CheckCircle,
    description: 'Streamlined application process with automated verification and approval workflows.',
    fullDescription: 'Our Loan Application Management system revolutionizes the way financial institutions handle loan requests. From initial application submission to final approval, every step is optimized for efficiency and accuracy.',
    features: [
      'Digital application forms with real-time validation',
      'Automated document verification and extraction',
      'Intelligent risk assessment algorithms',
      'Customizable approval workflows',
      'Multi-stage verification process',
      'Applicant communication automation',
      'Application status tracking',
      'Integration with identity verification services'
    ],
    benefits: [
      'Reduce application processing time by 70%',
      'Minimize manual data entry errors',
      'Improve customer experience with faster decisions',
      'Ensure compliance with regulatory requirements',
      'Lower operational costs',
      'Increase approval rates with better risk assessment'
    ],
    useCases: [
      'Banks and financial institutions',
      'Microfinance organizations',
      'Credit unions and cooperative banks',
      'P2P lending platforms',
      'Online lending startups'
    ]
  },
  'real-time-tracking': {
    title: 'Real-time Tracking',
    icon: TrendingUp,
    description: 'Monitor loan status at every stage from application through final repayment.',
    fullDescription: 'Track every aspect of your loan in real-time with our comprehensive monitoring system. Get instant updates on application status, approval progress, disbursement details, and repayment schedules.',
    features: [
      'Live loan status dashboard',
      'Milestone-based tracking',
      'Automated status notifications',
      'Historical timeline view',
      'Document upload tracking',
      'Payment schedule visualization',
      'Early repayment options',
      'Custom alerts and reminders'
    ],
    benefits: [
      'Customers always know their loan status',
      'Reduce support inquiries by 50%',
      'Improve customer satisfaction',
      'Enable proactive issue resolution',
      'Better forecasting and planning',
      'Increased transparency builds trust'
    ],
    useCases: [
      'Customer self-service portals',
      'Mobile banking applications',
      'Institutional dashboards',
      'Loan officer tracking systems',
      'Collection management'
    ]
  },
  'advanced-analytics': {
    title: 'Advanced Analytics',
    icon: BarChart3,
    description: 'Comprehensive reports and insights to support data-driven decision making.',
    fullDescription: 'Leverage powerful analytics tools to gain actionable insights from your loan portfolio. Make informed business decisions with comprehensive reports, predictive analytics, and customizable dashboards.',
    features: [
      'Pre-built analytical dashboards',
      'Custom report builder',
      'Predictive analytics and forecasting',
      'Portfolio performance metrics',
      'Risk analysis and scoring',
      'Trend analysis and patterns',
      'Profitability analysis',
      'Data export in multiple formats'
    ],
    benefits: [
      'Data-driven decision making',
      'Identify trends and opportunities',
      'Better risk management',
      'Improved profitability tracking',
      'Competitive market analysis',
      'Early warning systems for defaults'
    ],
    useCases: [
      'Executive dashboards',
      'Risk management teams',
      'Portfolio optimization',
      'Strategic planning',
      'Regulatory compliance reporting'
    ]
  },
  'customer-portal': {
    title: 'Customer Portal',
    icon: Users,
    description: 'Self-service platform for customers to manage their loans and payments.',
    fullDescription: 'Empower your customers with a modern, intuitive portal where they can manage all aspects of their loans independently, reducing the burden on your support team.',
    features: [
      'Self-service loan applications',
      'Document management system',
      'Payment scheduling and management',
      'Loan statement downloads',
      'Profile and personal data management',
      'Notification preferences',
      'Request and complaint submission',
      'Support ticket tracking'
    ],
    benefits: [
      'Reduced customer service costs',
      'Improved customer satisfaction',
      'Available 24/7 access',
      'Faster customer onboarding',
      'Increased customer retention',
      'Better customer engagement'
    ],
    useCases: [
      'Retail banking portals',
      'Business lending platforms',
      'Consumer finance companies',
      'Microfinance institutions',
      'Online lending platforms'
    ]
  },
  'automated-scheduling': {
    title: 'Automated Scheduling',
    icon: Clock,
    description: 'Smart payment scheduling with customizable reminder systems.',
    fullDescription: 'Never miss a payment deadline again. Our intelligent scheduling system automatically creates optimized payment plans and sends timely reminders to ensure on-time payments.',
    features: [
      'Intelligent payment schedule creation',
      'Multiple payment method support',
      'Automated reminder notifications',
      'SMS and email notifications',
      'Push notifications to mobile apps',
      'Holiday and custom date handling',
      'Flexible payment rescheduling',
      'Payment confirmation automation'
    ],
    benefits: [
      'Reduce default rates by 40%',
      'Automated collection efficiency',
      'Improved customer compliance',
      'Reduced manual scheduling errors',
      'Better cash flow forecasting',
      'Enhanced payment success rates'
    ],
    useCases: [
      'Installment loan programs',
      'Mortgage management',
      'Business term loans',
      'Auto financing',
      'Consumer credit management'
    ]
  },
  'compliance-security': {
    title: 'Compliance & Security',
    icon: Shield,
    description: 'Built-in compliance with financial regulations and enterprise-grade security.',
    fullDescription: 'Ensure your operations meet all regulatory requirements while protecting sensitive financial data with our comprehensive compliance and security framework.',
    features: [
      'Regulatory compliance automation',
      'Audit trail logging',
      'Role-based access control',
      'Data residency compliance',
      'KYC/AML integration',
      'SOX compliance support',
      'GDPR compliance',
      'Regular security audits'
    ],
    benefits: [
      'Avoid regulatory penalties',
      'Maintain customer trust',
      'Streamlined compliance processes',
      'Reduced audit time',
      'Better risk management',
      'Protection from fraud and data breaches'
    ],
    useCases: [
      'Regulated financial institutions',
      'Cross-border lending',
      'Institutional lending',
      'Compliance-heavy industries',
      'International financial services'
    ]
  },
  'data-encryption': {
    title: 'Data Encryption',
    icon: Lock,
    description: 'End-to-end encryption for all sensitive financial and personal data.',
    fullDescription: 'Protect your most sensitive data with military-grade encryption. All financial and personal information is encrypted both in transit and at rest, ensuring maximum security.',
    features: [
      'AES-256 encryption at rest',
      'TLS 1.3 encryption in transit',
      'End-to-end encryption',
      'Key management system',
      'Hardware security module integration',
      'Secure key rotation',
      'Data masking for sensitive fields',
      'Compliance with PCI DSS standards'
    ],
    benefits: [
      'Maximum data protection',
      'Customer confidence',
      'Regulatory compliance',
      'Protection against cyber attacks',
      'Reduced liability',
      'Industry-leading security standards'
    ],
    useCases: [
      'Banking systems',
      'Payment processing',
      'Identity verification',
      'Medical and sensitive data',
      'Government services'
    ]
  },
  'integration-capabilities': {
    title: 'Integration Capabilities',
    icon: Zap,
    description: 'Seamless integration with existing banking and accounting systems.',
    fullDescription: 'Connect your loan management system seamlessly with your existing IT infrastructure. Our flexible integration capabilities support both modern APIs and legacy systems.',
    features: [
      'RESTful API framework',
      'Webhook support',
      'Pre-built integrations',
      'Custom integration development',
      'Real-time data synchronization',
      'Bulk data import/export',
      'Legacy system compatibility',
      'EDI/SWIFT support'
    ],
    benefits: [
      'Reduce implementation time',
      'Minimize disruption to operations',
      'Better data flow across systems',
      'Eliminate manual data entry',
      'Real-time data synchronization',
      'Lower total cost of ownership'
    ],
    useCases: [
      'Enterprise resource planning',
      'Accounting system integration',
      'Banking core systems',
      'CRM integration',
      'Digital transformation initiatives'
    ]
  }
};

const FEATURE_KEYS = Object.keys(FEATURE_DETAILS) as Array<keyof typeof FEATURE_DETAILS>;

export default function FeatureDetail() {
  const { featureName } = useParams<{ featureName: string }>();
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, [featureName]);

  const feature = featureName ? FEATURE_DETAILS[featureName as keyof typeof FEATURE_DETAILS] : null;

  if (!feature) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Feature Not Found</h1>
          <p className="text-slate-600 mb-6">The feature you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/features')}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Features</span>
          </button>
        </div>
      </main>
    );
  }

  const Icon = feature.icon;
  const currentIndex = FEATURE_KEYS.indexOf(featureName as keyof typeof FEATURE_DETAILS);
  const nextFeature = currentIndex < FEATURE_KEYS.length - 1 ? FEATURE_KEYS[currentIndex + 1] : FEATURE_KEYS[0];
  const prevFeature = currentIndex > 0 ? FEATURE_KEYS[currentIndex - 1] : FEATURE_KEYS[FEATURE_KEYS.length - 1];

  return (
    <main className="min-h-screen overflow-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-cyan-400 to-blue-400 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Back Button */}
        <button
          onClick={() => navigate('/features')}
          className={`inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-8 transition-all duration-500 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="font-medium">Back to Features</span>
        </button>

        {/* Header Section */}
        <div className={`mb-12 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center space-x-4 mb-6 hover:scale-105 transition-transform duration-300">
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 p-4 rounded-lg animate-bounce">
              <Icon className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                {feature.title}
              </h1>
              <p className="text-lg text-slate-600 mt-2">
                {feature.description}
              </p>
            </div>
          </div>
        </div>

        {/* Full Description */}
        <div className={`bg-white rounded-2xl shadow-lg p-8 sm:p-12 mb-12 border border-slate-200 transition-all duration-1000 transform hover:shadow-2xl ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '200ms' }}>
          <h2 className="text-2xl font-bold text-slate-900 mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Overview</h2>
          <p className="text-slate-700 text-lg leading-relaxed">
            {feature.fullDescription}
          </p>
        </div>

        {/* Features Grid */}
        <div className={`mb-12 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '400ms' }}>
          <h2 className="text-2xl font-bold text-slate-900 mb-8 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {feature.features.map((item, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg p-6 border border-slate-200 hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: isVisible ? `${400 + index * 100}ms` : '0ms' }}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-blue-600 mt-1 animate-bounce" style={{ animationDelay: `${index * 100}ms` }} />
                </div>
                <p className="text-slate-700 font-medium">{item}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className={`bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 sm:p-12 mb-12 border border-blue-200 transition-all duration-1000 transform hover:shadow-2xl ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '600ms' }}>
        <h2 className="text-2xl font-bold text-slate-900 mb-8 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Benefits</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {feature.benefits.map((benefit, index) => (
            <div key={index} className="flex items-start space-x-3 transform transition-all duration-300 hover:translate-x-2">
              <TrendingUp className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0 animate-bounce" style={{ animationDelay: `${index * 100}ms` }} />
              <p className="text-slate-700">{benefit}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Use Cases Section */}
      <div className={`mb-12 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '800ms' }}>
        <h2 className="text-2xl font-bold text-slate-900 mb-8 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Use Cases</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {feature.useCases.map((useCase, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg p-6 border border-slate-200 text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: isVisible ? `${800 + index * 100}ms` : '0ms' }}
            >
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-3 animate-bounce" style={{ animationDelay: `${index * 100}ms` }} />
              <p className="text-slate-700 font-medium">{useCase}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Between Features */}
      <div className={`flex justify-between items-center mt-16 pt-8 border-t border-slate-200 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '1000ms' }}>
        <button
          onClick={() => navigate(`/feature/${prevFeature}`)}
          className="inline-flex items-center space-x-2 px-6 py-3 bg-slate-200 text-slate-900 rounded-lg hover:bg-slate-300 transition-all duration-300 font-medium transform hover:scale-105 hover:shadow-lg group"
        >
          <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          <span>Previous Feature</span>
        </button>

        <button
          onClick={() => navigate('/features')}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-2xl transition-all duration-300 font-medium transform hover:scale-105"
        >
          View All Features
        </button>

        <button
          onClick={() => navigate(`/feature/${nextFeature}`)}
          className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 font-medium transform hover:scale-105 hover:shadow-lg group"
        >
          <span>Next Feature</span>
          <ArrowLeft className="h-5 w-5 rotate-180 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      </div>
    </main>
  );
}
