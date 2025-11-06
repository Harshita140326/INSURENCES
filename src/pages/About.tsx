import { Users, Target, Lightbulb, Award } from 'lucide-react';

export default function About() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
          About Loan Management System
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Revolutionizing how financial institutions manage loans with modern technology and innovative solutions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-3 rounded-lg inline-block mb-4">
            <Target className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h2>
          <p className="text-slate-700 leading-relaxed">
            To provide financial institutions with a comprehensive, user-friendly platform that streamlines loan management from application through repayment, enabling better decision-making and improved customer experiences.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <div className="bg-gradient-to-br from-cyan-600 to-blue-600 p-3 rounded-lg inline-block mb-4">
            <Lightbulb className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h2>
          <p className="text-slate-700 leading-relaxed">
            To become the leading intelligent loan management platform trusted by financial institutions worldwide, delivering innovation, reliability, and exceptional value in every transaction.
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-12 border border-blue-200 mb-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex space-x-4">
            <div className="bg-blue-600 p-3 rounded-lg h-fit">
              <Award className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Industry Leading</h3>
              <p className="text-slate-700">
                Built with decades of financial industry expertise and best practices to ensure reliability and compliance.
              </p>
            </div>
          </div>

          <div className="flex space-x-4">
            <div className="bg-cyan-600 p-3 rounded-lg h-fit">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">User Focused</h3>
              <p className="text-slate-700">
                Intuitive interface designed with users in mind, reducing training time and increasing productivity.
              </p>
            </div>
          </div>

          <div className="flex space-x-4">
            <div className="bg-blue-600 p-3 rounded-lg h-fit">
              <Target className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Scalable Solution</h3>
              <p className="text-slate-700">
                From small institutions to large enterprises, our platform scales to meet your growing needs.
              </p>
            </div>
          </div>

          <div className="flex space-x-4">
            <div className="bg-cyan-600 p-3 rounded-lg h-fit">
              <Lightbulb className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Continuous Innovation</h3>
              <p className="text-slate-700">
                Regular updates and new features keep your institution ahead of the curve in digital transformation.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-12 border border-slate-200">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Our Commitment</h2>
        <p className="text-lg text-slate-700 leading-relaxed mb-6 text-center max-w-3xl mx-auto">
          We are committed to providing exceptional service, ensuring data security, maintaining regulatory compliance, and delivering continuous value to our clients. Your success is our success.
        </p>
      </div>
    </main>
  );
}
