import React from 'react';
import { useNavigate } from 'react-router-dom'; // Mandated for routing between files

const DashboardPage = () => {
  const navigate = useNavigate(); // Hook initializer

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Dashboard</h1>
      
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Total Subscribers', value: '1,234', icon: '👥' },
          { label: 'Total Earnings', value: '$5,678', icon: '💰' },
          { label: 'Content Published', value: '45', icon: '📹' },
          { label: 'Views This Month', value: '12,345', icon: '👁️' },
        ].map((stat, index) => (
          <div key={index} className="card">
            <div className="text-3xl mb-2">{stat.icon}</div>
            <p className="text-gray-600 text-sm">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="text-gray-600">
                <p>New subscriber joined</p>
                <p className="text-sm text-gray-400">2 hours ago</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
          <div className="space-y-2">
            {/* Directs user to CreateContentPage.jsx */}
            <button 
              onClick={() => navigate('/content/create')} 
              className="btn btn-primary w-full"
            >
              Upload New Content
            </button>
            
            {/* Standard fallback to clear state/refresh view */}
            <button 
              onClick={() => navigate('/dashboard')} 
              className="btn btn-secondary w-full"
            >
              View Analytics
            </button>
            
            {/* Directs user to ContentFeedPage.jsx */}
            <button 
              onClick={() => navigate('/content')} 
              className="btn btn-ghost w-full"
            >
              Manage Subscriptions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;