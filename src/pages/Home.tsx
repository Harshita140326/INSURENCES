import { Target, TrendingUp, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="text-center mb-16">
        <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
          <Target className="h-4 w-4" />
          <span className="text-sm font-semibold">Project Overview</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
          Streamline Your{' '}
          <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Loan Operations
          </span>
        </h1>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12 border border-slate-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full blur-3xl opacity-50 -z-10"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-cyan-100 to-blue-100 rounded-full blur-3xl opacity-50 -z-10"></div>

          <div className="flex items-start space-x-4 mb-6">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-3 rounded-xl">
              <Target className="h-8 w-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                Project Objective
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full"></div>
            </div>
          </div>

          <p className="text-lg sm:text-xl text-slate-700 leading-relaxed mb-8">
            The objective of this project is to design a system that helps financial institutions{' '}
            <span className="font-semibold text-slate-900">track, manage, and automate</span> the loan issuance process – from{' '}
            <span className="font-semibold text-slate-900">application to repayment</span>.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-start space-x-3 bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-100">
              <div className="bg-blue-600 p-2 rounded-lg">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Track</h3>
                <p className="text-sm text-slate-600">Monitor loan lifecycle</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 bg-gradient-to-br from-cyan-50 to-blue-50 p-4 rounded-xl border border-cyan-100">
              <div className="bg-cyan-600 p-2 rounded-lg">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Manage</h3>
                <p className="text-sm text-slate-600">Centralized control</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-100">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Automate</h3>
                <p className="text-sm text-slate-600">Efficient processing</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/features"
              className="inline-block bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 text-center"
            >
              Explore Features
            </Link>
            <Link
              to="/get-started"
              className="inline-block bg-slate-200 text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-slate-300 transition-all duration-300 text-center"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
