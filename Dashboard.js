import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [myFeedbacks, setMyFeedbacks] = useState([]);
  const [allFeedbacks, setAllFeedbacks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ 
    title: '', 
    content: '', 
    rating: 3, 
    category: 'general' 
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await api.get('/feedback');
      const feedbacks = res.data || [];
      setAllFeedbacks(feedbacks);
      setMyFeedbacks(feedbacks.filter(f => f.userId === user?.id));
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to load feedbacks');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) {
      toast.error('Please fill all fields');
      return;
    }
    try {
      await api.post('/feedback', formData);
      toast.success('Feedback posted! 🎉');
      setShowForm(false);
      setFormData({ title: '', content: '', rating: 3, category: 'general' });
      fetchData();
    } catch (error) {
      toast.error('Failed to post feedback');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this feedback?')) {
      try {
        await api.delete(`/feedback/${id}`);
        toast.success('Feedback deleted');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const handleLike = async (id) => {
    try {
      await api.post(`/feedback/${id}/like`);
      fetchData();
    } catch (error) {
      toast.error('Failed to like');
    }
  };

  const categories = [
    { value: 'general', label: 'General', icon: '💬', color: 'from-green-500 to-emerald-500' },
    { value: 'bug', label: 'Bug', icon: '🐛', color: 'from-red-500 to-orange-500' },
    { value: 'feature', label: 'Feature', icon: '✨', color: 'from-purple-500 to-pink-500' },
    { value: 'improvement', label: 'Improvement', icon: '📈', color: 'from-teal-500 to-green-500' }
  ];

  const getCategoryColor = (category) => {
    const cat = categories.find(c => c.value === category);
    return cat ? cat.color : 'from-gray-500 to-gray-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-purple-600 to-green-600 text-white">
        <div className="container mx-auto px-6 py-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Welcome back, {user?.name}! 👋
              </h1>
              <p className="text-purple-100">Share your thoughts and engage with the community</p>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-6 py-3 bg-white text-purple-600 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              {showForm ? '❌ Cancel' : '✨ New Feedback'}
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">My Feedbacks</p>
                <p className="text-3xl font-bold">{myFeedbacks.length}</p>
              </div>
              <div className="text-4xl">📝</div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Community Feedbacks</p>
                <p className="text-3xl font-bold">{allFeedbacks.length}</p>
              </div>
              <div className="text-4xl">🌍</div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-teal-500 to-green-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-teal-100 text-sm">Total Engagement</p>
                <p className="text-3xl font-bold">
                  {allFeedbacks.reduce((sum, f) => sum + (f.likes?.length || 0), 0)}
                </p>
              </div>
              <div className="text-4xl">❤️</div>
            </div>
          </div>
        </div>

        {/* Feedback Form */}
        {showForm && (
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border-l-4 border-green-500 animate-fadeIn">
            <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-green-600 to-purple-600 bg-clip-text text-transparent">
              Share Your Feedback
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Title *"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                required
              />
              <textarea
                placeholder="Your feedback *"
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
                rows="4"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                required
              />
              <div className="flex flex-wrap gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  <div className="flex gap-2">
                    {[1,2,3,4,5].map(r => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setFormData({...formData, rating: r})}
                        className={`text-2xl transition-transform hover:scale-110 ${
                          r <= formData.rating ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <div className="flex gap-2">
                    {categories.map(cat => (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() => setFormData({...formData, category: cat.value})}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                          formData.category === cat.value
                            ? `bg-gradient-to-r ${cat.color} text-white shadow-md`
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {cat.icon} {cat.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <button 
                type="submit" 
                className="w-full py-3 bg-gradient-to-r from-green-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all duration-300"
              >
                🚀 Post Feedback
              </button>
            </form>
          </div>
        )}

        {/* My Feedbacks Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span className="text-3xl">📝</span>
            <span className="bg-gradient-to-r from-green-600 to-purple-600 bg-clip-text text-transparent">
              My Feedbacks
            </span>
            <span className="text-sm bg-green-100 text-green-600 px-3 py-1 rounded-full">
              {myFeedbacks.length} total
            </span>
          </h2>
          
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin text-4xl">⏳</div>
              <p className="text-gray-500 mt-2">Loading...</p>
            </div>
          ) : myFeedbacks.length === 0 ? (
            <div className="bg-gradient-to-r from-green-50 to-purple-50 rounded-2xl p-12 text-center border-2 border-dashed border-green-300">
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No feedbacks yet</h3>
              <p className="text-gray-600 mb-4">Be the first to share your thoughts!</p>
              <button
                onClick={() => setShowForm(true)}
                className="px-6 py-2 bg-gradient-to-r from-green-500 to-purple-500 text-white rounded-full hover:shadow-lg transition-all"
              >
                Create Your First Feedback 
              </button>
            </div>
          ) : (
            <div className="grid gap-4">
              {myFeedbacks.map(feedback => (
                <div key={feedback.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
                  <div className="flex justify-between items-start p-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <div className={`px-2 py-1 rounded-lg text-xs font-medium bg-gradient-to-r ${getCategoryColor(feedback.category)} text-white`}>
                          {categories.find(c => c.value === feedback.category)?.icon} {categories.find(c => c.value === feedback.category)?.label}
                        </div>
                        <div className="flex text-yellow-400">
                          {'★'.repeat(feedback.rating)}{'☆'.repeat(5-feedback.rating)}
                        </div>
                      </div>
                      <h3 className="font-bold text-xl text-gray-800 mb-2">{feedback.title}</h3>
                      <p className="text-gray-600 mb-3">{feedback.content}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span>📅 {new Date(feedback.createdAt).toLocaleDateString()}</span>
                        <span>❤️ {feedback.likes?.length || 0} likes</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDelete(feedback.id)} 
                      className="text-red-400 hover:text-red-600 transition-colors p-2 hover:bg-red-50 rounded-lg"
                    >
                      🗑️
                    </button>
                  </div>
                  <div className="h-1 bg-gradient-to-r from-green-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Community Feedbacks Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span className="text-3xl">🌍</span>
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Community Feedbacks
            </span>
            <span className="text-sm bg-purple-100 text-purple-600 px-3 py-1 rounded-full">
              {allFeedbacks.length} total
            </span>
          </h2>
          
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin text-4xl">⏳</div>
              <p className="text-gray-500 mt-2">Loading...</p>
            </div>
          ) : allFeedbacks.length === 0 ? (
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-12 text-center border-2 border-dashed border-purple-300">
              <div className="text-6xl mb-4">🌟</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No feedbacks yet</h3>
              <p className="text-gray-600">Be the first to share your thoughts with the community!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {allFeedbacks.map(feedback => (
                <div key={feedback.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div className={`px-2 py-1 rounded-lg text-xs font-medium bg-gradient-to-r ${getCategoryColor(feedback.category)} text-white`}>
                        {categories.find(c => c.value === feedback.category)?.icon} {categories.find(c => c.value === feedback.category)?.label}
                      </div>
                      <div className="flex text-yellow-400">
                        {'★'.repeat(feedback.rating)}{'☆'.repeat(5-feedback.rating)}
                      </div>
                    </div>
                    
                    <h3 className="font-bold text-xl text-gray-800 mb-2">{feedback.title}</h3>
                    <p className="text-gray-600 mb-3 line-clamp-2">{feedback.content}</p>
                    
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                          {feedback.userName?.charAt(0).toUpperCase() || '?'}
                        </div>
                        <span className="text-sm font-medium text-gray-700">{feedback.userName}</span>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => handleLike(feedback.id)} 
                          className="flex items-center gap-1 px-3 py-1 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
                        >
                          ❤️ {feedback.likes?.length || 0}
                        </button>
                        <span className="text-xs text-gray-400">
                          {new Date(feedback.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="h-1 bg-gradient-to-r from-green-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;