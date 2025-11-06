import { CheckCircle, Zap, Shield, TrendingUp, Users, Clock, BarChart3, Lock } from 'lucide-react';

export default function Features() {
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
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
          Powerful Features
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Everything you need to manage loans efficiently and securely.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 border border-slate-200 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 p-3 rounded-lg inline-block mb-4">
                <Icon className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-600 text-sm">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-12 border border-blue-200">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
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
    </main>
  );
}
