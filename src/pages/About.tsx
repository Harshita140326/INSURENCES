import { Users, Target, Lightbulb, Award } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <main className="min-h-screen overflow-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-gradient-to-tr from-cyan-400 to-blue-400 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className={`text-center mb-16 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            About Loan Management System
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Revolutionizing how financial institutions manage loans with modern technology and innovative solutions.
          </p>
        </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div className={`bg-white rounded-2xl shadow-xl p-8 border border-slate-200 transition-all duration-1000 transform hover:shadow-2xl hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-3 rounded-lg inline-block mb-4 animate-bounce">
            <Target className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h2>
          <p className="text-slate-700 leading-relaxed">
            To provide financial institutions with a comprehensive, user-friendly platform that streamlines loan management from application through repayment, enabling better decision-making and improved customer experiences.
          </p>
        </div>

        <div className={`bg-white rounded-2xl shadow-xl p-8 border border-slate-200 transition-all duration-1000 transform hover:shadow-2xl hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
          <div className="bg-gradient-to-br from-cyan-600 to-blue-600 p-3 rounded-lg inline-block mb-4 animate-bounce" style={{ animationDelay: '0.3s' }}>
            <Lightbulb className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h2>
          <p className="text-slate-700 leading-relaxed">
            To become the leading intelligent loan management platform trusted by financial institutions worldwide, delivering innovation, reliability, and exceptional value in every transaction.
          </p>
        </div>
      </div>

      <div className={`bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-12 border border-blue-200 mb-16 transition-all duration-1000 transform ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { icon: Award, title: 'Industry Leading', desc: 'Built with decades of financial industry expertise and best practices to ensure reliability and compliance.', delay: 0 },
            { icon: Users, title: 'User Focused', desc: 'Intuitive interface designed with users in mind, reducing training time and increasing productivity.', delay: 1 },
            { icon: Target, title: 'Scalable Solution', desc: 'From small institutions to large enterprises, our platform scales to meet your growing needs.', delay: 2 },
            { icon: Lightbulb, title: 'Continuous Innovation', desc: 'Regular updates and new features keep your institution ahead of the curve in digital transformation.', delay: 3 }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`flex space-x-4 p-6 rounded-xl bg-white border border-slate-200 hover:shadow-lg hover:scale-105 transition-all duration-300 transform ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                }`}
                style={{ transitionDelay: `${item.delay * 200}ms` }}
              >
                <div className="bg-blue-600 p-3 rounded-lg h-fit animate-bounce" style={{ animationDelay: `${item.delay * 0.2}s` }}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-700">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className={`bg-white rounded-2xl shadow-xl p-12 border border-slate-200 transition-all duration-1000 transform hover:shadow-2xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '400ms' }}>
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Our Commitment</h2>
        <p className="text-lg text-slate-700 leading-relaxed mb-6 text-center max-w-3xl mx-auto">
          We are committed to providing exceptional service, ensuring data security, maintaining regulatory compliance, and delivering continuous value to our clients. Your success is our success.
        </p>
      </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
}
