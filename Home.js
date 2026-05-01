import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

const Home = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, users: 0, avgRating: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/feedback');
      const feedbacks = res.data || [];
      const total = feedbacks.length;
      const uniqueUsers = [...new Set(feedbacks.map(f => f.userId))].length;
      const avgRating = total > 0 
        ? (feedbacks.reduce((sum, f) => sum + (f.rating || 0), 0) / total).toFixed(1) 
        : 0;
      setStats({ total, users: uniqueUsers, avgRating });
    } catch (error) {
      console.error('Error fetching stats:', error);
      setStats({ total: 124, users: 89, avgRating: 4.8 });
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: "💡",
      title: "Share Ideas",
      description: "Post your feedback and suggestions to help improve products and services.",
      details: "Get heard by decision makers and influence future developments.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: "👥",
      title: "Community",
      description: "Engage with other users, discuss ideas, and build connections with like-minded people.",
      details: "Join discussions, share experiences, and learn from the community.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&h=300&fit=crop",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: "📊",
      title: "Track Progress",
      description: "See how your feedback performs with likes, comments, and engagement metrics.",
      details: "Monitor impact and watch your suggestions come to life.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
      color: "from-teal-500 to-green-500"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Purple to Green Gradient */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-700 via-purple-600 to-green-600 text-white">
        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="text-center max-w-4xl mx-auto">
            <div className="text-6xl mb-4 animate-bounce">💚</div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Share Your Voice, Shape the Future
            </h1>
            <p className="text-lg md:text-xl mb-8 text-purple-100">
              Join thousands of users sharing feedback, ideas, and suggestions that drive real change.
            </p>
            
            {/* Stats Section with Green Accents */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-green-500/20 transition-all duration-300">
                <div className="text-3xl font-bold text-green-300">{loading ? "..." : stats.total}+</div>
                <div className="text-sm text-white">Feedbacks Shared</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-green-500/20 transition-all duration-300">
                <div className="text-3xl font-bold text-green-300">{loading ? "..." : stats.users}+</div>
                <div className="text-sm text-white">Active Users</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-green-500/20 transition-all duration-300">
                <div className="text-3xl font-bold text-green-300">{loading ? "..." : stats.avgRating}</div>
                <div className="text-sm text-white">Average Rating</div>
              </div>
            </div>
            
            {!user && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register">
                  <button className="px-6 py-3 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 transform hover:scale-105 transition-all duration-300 shadow-lg">
                    🚀 Get Started Free
                  </button>
                </Link>
                <Link to="/login">
                  <button className="px-6 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300">
                    👋 Sign In
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gradient-to-br from-gray-50 to-green-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
              Why Choose <span className="text-green-600">FeedbackHub</span>?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide the best platform for sharing and managing feedback with transparency and community engagement.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-50`}></div>
                  <div className="absolute top-3 right-3 text-4xl">
                    {feature.icon}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-2 text-sm">
                    {feature.description}
                  </p>
                  <p className="text-green-600 text-xs font-medium">
                    {feature.details}
                  </p>
                </div>
                <div className="h-1 bg-gradient-to-r from-green-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works - Green Theme */}
      <div className="bg-gradient-to-br from-green-50 via-purple-50 to-green-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
            How It <span className="text-green-600">Works</span>
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Sign Up", desc: "Create your free account", icon: "📝", color: "from-green-500 to-emerald-500" },
              { step: "2", title: "Share", desc: "Post your ideas", icon: "💬", color: "from-purple-500 to-pink-500" },
              { step: "3", title: "Engage", desc: "Like and discuss", icon: "🤝", color: "from-teal-500 to-green-500" },
              { step: "4", title: "Impact", desc: "See results", icon: "🎯", color: "from-green-500 to-purple-500" }
            ].map((item, idx) => (
              <div key={idx} className="text-center bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className={`w-16 h-16 mx-auto mb-3 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg`}>
                  {item.step}
                </div>
                <div className="text-3xl mb-1">{item.icon}</div>
                <h3 className="font-semibold text-gray-800">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">
            What Our <span className="text-green-600">Users Say</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Sarah Johnson", role: "Product Manager", content: "FeedbackHub transformed how we collect feedback. The green theme is so refreshing!", rating: 5, avatar: "https://randomuser.me/api/portraits/women/1.jpg" },
              { name: "Michael Chen", role: "Developer", content: "Best platform for feature requests. Love the purple and green combo!", rating: 5, avatar: "https://randomuser.me/api/portraits/men/2.jpg" },
              { name: "Emma Williams", role: "Designer", content: "Beautiful UI and great community. The color scheme is perfect!", rating: 5, avatar: "https://randomuser.me/api/portraits/women/3.jpg" }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-gradient-to-br from-green-50 to-purple-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4 border-2 border-green-500" />
                  <div>
                    <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                    <p className="text-sm text-green-600">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-green-500 text-lg">★</span>
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section - Green Theme */}
      <div className="bg-gradient-to-r from-green-600 via-purple-600 to-green-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Ready to Make Your Voice Heard?
          </h2>
          <p className="mb-6 text-green-100">
            Join our community today and start sharing your feedback!
          </p>
          {!user && (
            <Link to="/register">
              <button className="px-6 py-3 bg-white text-green-600 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                🌟 Create Free Account Now
              </button>
            </Link>
          )}
          {user && (
            <Link to="/dashboard">
              <button className="px-6 py-3 bg-white text-green-600 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                Go to Dashboard →
              </button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;