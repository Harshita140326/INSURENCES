import { CheckCircle, Users, Zap, Shield, BarChart3, Phone } from 'lucide-react';

export default function GetStarted() {
  const steps = [
    {
      number: 1,
      title: "Sign Up",
      description: "Create your account and verify your institution details."
    },
    {
      number: 2,
      title: "Configure Settings",
      description: "Set up your loan products, terms, and organizational structure."
    },
    {
      number: 3,
      title: "Integrate Systems",
      description: "Connect your existing banking and accounting systems."
    },
    {
      number: 4,
      title: "Train Your Team",
      description: "Onboard your staff with our comprehensive training program."
    },
    {
      number: 5,
      title: "Go Live",
      description: "Launch your loan management operations with full support."
    }
  ];

  const features = [
    { icon: Users, title: "Dedicated Support Team", description: "24/7 customer support for all your needs" },
    { icon: Zap, title: "Fast Implementation", description: "Get up and running in weeks, not months" },
    { icon: Shield, title: "Security First", description: "Enterprise-grade security and compliance" },
    { icon: BarChart3, title: "Advanced Analytics", description: "Real-time insights and reporting" }
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
          Get Started Today
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Simple steps to transform your loan management process and start delivering better results.
        </p>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-12 border border-blue-200 mb-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
          Implementation Process
        </h2>

        <div className="space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600">
                  <span className="text-white font-bold text-lg">{step.number}</span>
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
          What's Included
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 border border-slate-200"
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
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-12 border border-slate-200 mb-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
          Pricing Plans
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="rounded-xl border border-slate-300 p-8 hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Starter</h3>
            <p className="text-slate-600 mb-6">Perfect for small institutions</p>
            <div className="mb-6">
              <span className="text-4xl font-bold text-slate-900">$999</span>
              <span className="text-slate-600">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span className="text-slate-700">Up to 1,000 loans</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span className="text-slate-700">Basic reporting</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span className="text-slate-700">Email support</span>
              </li>
            </ul>
            <button className="w-full bg-slate-200 text-slate-900 px-6 py-2 rounded-lg font-semibold hover:bg-slate-300 transition-colors">
              Choose Plan
            </button>
          </div>

          <div className="rounded-xl border-2 border-blue-600 p-8 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-lg">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-3 py-1 rounded-full inline-block mb-4 text-sm font-semibold">
              Most Popular
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Professional</h3>
            <p className="text-slate-600 mb-6">For growing financial institutions</p>
            <div className="mb-6">
              <span className="text-4xl font-bold text-slate-900">$2,999</span>
              <span className="text-slate-600">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span className="text-slate-700">Up to 10,000 loans</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span className="text-slate-700">Advanced analytics</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span className="text-slate-700">Priority phone support</span>
              </li>
            </ul>
            <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-shadow">
              Choose Plan
            </button>
          </div>

          <div className="rounded-xl border border-slate-300 p-8 hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Enterprise</h3>
            <p className="text-slate-600 mb-6">For large-scale operations</p>
            <div className="mb-6">
              <span className="text-4xl font-bold text-slate-900">Custom</span>
              <span className="text-slate-600"> pricing</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span className="text-slate-700">Unlimited loans</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span className="text-slate-700">Custom integrations</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span className="text-slate-700">24/7 dedicated support</span>
              </li>
            </ul>
            <button className="w-full bg-slate-200 text-slate-900 px-6 py-2 rounded-lg font-semibold hover:bg-slate-300 transition-colors">
              Contact Sales
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-12 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-lg mb-8 opacity-90">
          Join hundreds of financial institutions transforming their loan operations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-colors">
            Start Free Trial
          </button>
          <button className="bg-white bg-opacity-20 text-white px-8 py-3 rounded-lg font-semibold border border-white hover:bg-opacity-30 transition-colors flex items-center justify-center space-x-2">
            <Phone className="h-5 w-5" />
            <span>Schedule Demo</span>
          </button>
        </div>
      </div>
    </main>
  );
}
