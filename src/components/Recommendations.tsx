import React, { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { MessageCircle, Send, Star, ShoppingCart, TrendingUp, Zap } from 'lucide-react';
import { mockRecommendations } from '../data/mockData';

export function Recommendations() {
  const { user } = useContext(AuthContext);
  const [chatQuery, setChatQuery] = useState('');
  const [recommendations, setRecommendations] = useState(mockRecommendations);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmitQuery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatQuery.trim()) return;

    setIsLoading(true);
    
    // Simulate AI processing
    setTimeout(() => {
      // Simple keyword-based recommendation simulation
      const query = chatQuery.toLowerCase();
      let filtered = mockRecommendations;
      
      if (query.includes('phone') || query.includes('mobile')) {
        filtered = mockRecommendations.filter(p => p.category === 'Electronics' && p.name.includes('Phone'));
      } else if (query.includes('budget') || query.includes('cheap') || query.includes('affordable')) {
        filtered = mockRecommendations.filter(p => p.price < 20000);
      } else if (query.includes('premium') || query.includes('expensive') || query.includes('high-end')) {
        filtered = mockRecommendations.filter(p => p.price > 50000);
      } else if (query.includes('fashion') || query.includes('clothes') || query.includes('shirt')) {
        filtered = mockRecommendations.filter(p => p.category === 'Fashion');
      }
      
      setRecommendations(filtered);
      setIsLoading(false);
      setChatQuery('');
    }, 1500);
  };

  const quickQueries = [
    "I need a OnePlus phone with best quality and minimal budget",
    "Show me premium laptops under ₹80,000",
    "Best running shoes for marathon training",
    "Affordable wireless earbuds with good battery life"
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">AI-Powered Recommendations</h1>
        <p className="text-gray-600 mt-2">Tell me what you're looking for in natural language</p>
      </div>

      {/* Chat Interface */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Smart Shopping Assistant</h2>
        </div>

        <form onSubmit={handleSubmitQuery} className="mb-6">
          <div className="flex space-x-4">
            <input
              type="text"
              value={chatQuery}
              onChange={(e) => setChatQuery(e.target.value)}
              placeholder="Ask me anything... e.g., 'I need a budget smartphone with good camera'"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !chatQuery.trim()}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 disabled:opacity-50 flex items-center space-x-2"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Ask AI</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Quick Query Suggestions */}
        <div className="space-y-2">
          <p className="text-sm text-gray-600 mb-3">Try these popular queries:</p>
          <div className="flex flex-wrap gap-2">
            {quickQueries.map((query, index) => (
              <button
                key={index}
                onClick={() => setChatQuery(query)}
                className="px-3 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
              >
                {query}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Personalized Recommendations Section */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-500 to-teal-500 p-2 rounded-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Personalized for You</h2>
              <p className="text-gray-600">Based on your preferences and search history</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Zap className="w-4 h-4" />
            <span>Updated 2 hours ago</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((product) => (
            <div key={product.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-600">{product.brand} • {product.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-900">₹{product.price.toLocaleString()}</p>
                  <div className="flex items-center justify-end">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Recommendation Score</span>
                  <span className="font-medium text-gray-900">{product.recommendationScore}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full" 
                    style={{ width: `${product.recommendationScore}%` }}
                  ></div>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-700 mb-2">
                  <strong>Why recommended:</strong> {product.reason}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.matchingFeatures.map((feature, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm">
                  <span className="text-gray-600">Best price on </span>
                  <span className="font-medium text-gray-900">{product.platform}</span>
                </div>
                <button
                  onClick={() => window.open(product.link, '_blank')}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>View</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* User Preferences */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Current Preferences</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Budget Range</h4>
            <p className="text-gray-600">₹{user?.preferences.budget.min.toLocaleString()} - ₹{user?.preferences.budget.max.toLocaleString()}</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Preferred Categories</h4>
            <div className="flex flex-wrap gap-2">
              {user?.preferences.categories.map((category, index) => (
                <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                  {category}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Favorite Brands</h4>
            <div className="flex flex-wrap gap-2">
              {user?.preferences.brands.map((brand, index) => (
                <span key={index} className="px-2 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}