import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, Target, Trophy, BookOpen, Rocket, UserPlus, Users, Zap, Award, Brain } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ProfessionalSignup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      await signup({ name, email, password });
      navigate('/app');
    } catch (err) {
      setError(err?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: Brain, title: "Placement Test", desc: "Personalized skill assessment" },
    { icon: BookOpen, title: "Curriculum Preview", desc: "Explore learning paths" },
    { icon: Target, title: "Smart Recommendations", desc: "AI-powered content" },
    { icon: Award, title: "Parental Insights", desc: "Track progress together" }
  ];

  const benefits = [
    "Personalized learning journey",
    "Achievement-based progression",
    "Interactive challenges",
    "Community leaderboards",
    "Progress tracking tools",
    "Expert mentor support"
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Signup Form */}
        <div className="max-w-md mx-auto lg:mx-0">
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
            
            {/* Header */}
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                <UserPlus className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
                <p className="text-gray-500 text-sm">Start your learning adventure today</p>
              </div>
            </div>

            {/* Error Display */}
            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={onSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Alex Johnson"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="your@email.com"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="••••••••"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Must be at least 8 characters</p>
              </div>

              <div className="flex items-start space-x-2">
                <input 
                  type="checkbox" 
                  className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500" 
                />
                <label className="text-sm text-gray-600 leading-relaxed">
                  I agree to the{' '}
                  <button type="button" className="text-blue-600 hover:text-blue-700 hover:underline">
                    Terms of Service
                  </button>{' '}
                  and{' '}
                  <button type="button" className="text-blue-600 hover:text-blue-700 hover:underline">
                    Privacy Policy
                  </button>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                    <span>Creating account...</span>
                  </>
                ) : (
                  <>
                    <span>Start Learning Journey</span>
                    <Rocket className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

              <div className="mt-8 pt-6 border-t border-gray-200 text-center">
                <p className="text-gray-600 text-sm">
                  Already have an account?{' '}
                  <Link to="/login" className="text-blue-600 hover:text-blue-700 hover:underline font-medium">
                    Sign in
                  </Link>
                </p>
              </div>
          </div>

          {/* Company Logos */}
          <div className="mt-6 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <p className="text-center text-xs text-gray-500 mb-4">Trusted by teams at</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">G</span>
                </div>
                <span className="text-gray-600 text-sm font-medium">Google</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">M</span>
                </div>
                <span className="text-gray-600 text-sm font-medium">Microsoft</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">A</span>
                </div>
                <span className="text-gray-600 text-sm font-medium">Apple</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">N</span>
                </div>
                <span className="text-gray-600 text-sm font-medium">Netflix</span>
              </div>
            </div>
          </div>

          {/* Social Proof */}
          <div className="mt-6 text-center">
            <div className="flex items-center justify-center space-x-1 text-sm text-gray-500 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
              ))}
              <span className="ml-2">Trusted by 50,000+ learners worldwide</span>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="lg:pl-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Join EduQuest and unlock your potential
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Experience personalized learning with gamification elements designed to keep you 
              motivated and engaged throughout your educational journey.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            {features.map((feature, i) => (
              <div
                key={i}
                className="group p-6 border border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all duration-200 bg-white"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Benefits List */}
          <div className="bg-gray-50 rounded-2xl p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Trophy className="w-5 h-5 text-yellow-500 mr-2" />
              What you'll get:
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center text-sm text-gray-700">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0" />
                  {benefit}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">Free</div>
              <div className="text-xs text-gray-600">To get started</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">30 sec</div>
              <div className="text-xs text-gray-600">Setup time</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">24/7</div>
              <div className="text-xs text-gray-600">Access</div>
            </div>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-2xl shadow-xl text-center border border-gray-200">
            <div className="animate-spin w-8 h-8 border-3 border-gray-200 border-t-blue-600 rounded-full mx-auto mb-4" />
            <p className="text-gray-600 font-medium">Setting up your learning profile...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfessionalSignup;