import React from 'react';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
  return (
    <div className="min-h-screen bg-surface-50 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[30%] h-[30%] bg-brand-200/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-10 left-10 w-[30%] h-[30%] bg-purple-200/20 rounded-full blur-[100px]"></div>

      <div className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        <div className="flex justify-between items-end mb-12">
          <div>
            <nav className="text-sm font-bold text-brand-600 mb-2 uppercase tracking-widest">
              Creator Hub
            </nav>
            <h1 className="text-5xl font-bold text-gray-900 tracking-tight">Creator Profile</h1>
          </div>
          <Link
            to="/dashboard"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-100 text-sm font-bold text-gray-600 hover:text-brand-500 hover:shadow-sm transition-all"
          >
            <span>←</span> Back to Dashboard
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Left Column: Avatar & Basic Info */}
          <div className="md:col-span-1 sticky top-24">
            <div className="glass-card p-8 text-center border-white/60">
              <div className="relative inline-block mb-6">
                <div className="w-40 h-40 bg-gradient-to-tr from-brand-500 to-purple-500 rounded-[2.5rem] p-1 shadow-premium rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="w-full h-full bg-white rounded-[2.3rem] flex items-center justify-center text-brand-500 text-5xl font-black">
                    U
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 border-4 border-white rounded-full"></div>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mb-1">User Name</h2>
              <p className="text-brand-600 font-bold mb-6 text-sm">@creator_handle</p>

              <div className="flex flex-col gap-3">
                <button className="btn btn-primary w-full py-3 shadow-premium">
                  Edit Profile
                </button>
                <button className="btn btn-secondary w-full py-3 bg-white/50">
                  Share Profile
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Content Stats */}
          <div className="md:col-span-2 space-y-8">
            <section className="glass-card p-8 border-white/60">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1.5 h-6 bg-brand-500 rounded-full"></div>
                <h3 className="text-xl font-bold text-gray-900">About Me</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                Welcome to my Uptime profile! I share exclusive content and updates here.
                Subscribe to get full access to my latest projects and insights. I focus on high-quality
                visuals and community interaction.
              </p>
            </section>

            <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { label: 'Subscribers', value: '1.2k', icon: '💎' },
                { label: 'Posts', value: '45', icon: '📝' },
                { label: 'Earned', value: '$4.5k', icon: '💰' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="glass-card p-6 border-white/40 group hover:border-brand-300 transition-colors"
                >
                  <span className="text-2xl mb-2 block">{stat.icon}</span>
                  <span className="block text-3xl font-black text-gray-900 group-hover:text-brand-600 transition-colors">
                    {stat.value}
                  </span>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                    {stat.label}
                  </span>
                </div>
              ))}
            </section>

            {/* Content Placeholder */}
            <div className="border-2 border-dashed border-gray-200 rounded-[2rem] p-20 text-center">
              <p className="text-gray-400 font-medium text-lg">Your exclusive posts will appear here.</p>
              <button className="mt-4 text-brand-500 font-bold hover:underline">Upload your first post</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;