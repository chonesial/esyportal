import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section with Animated Gradient Mesh */}
      <section className="relative overflow-hidden py-24 px-6">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-brand-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-brand-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow delay-700"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow delay-1000"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-brand-700 uppercase bg-brand-50 rounded-full animate-fadeIn">
            The Future of Exclusive Content
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-8 tracking-tight text-gray-900 animate-slideUp">
            Elevate Your <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-brand-400">Content Empire</span>
          </h1>

          <p className="text-xl md:text-2xl mb-12 text-gray-600 max-w-3xl mx-auto leading-relaxed animate-slideUp delay-200">
            Share exclusive content, build your fan base, and earn money doing what you love on a platform built for premium creators.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slideUp delay-300">
            <Link to="/register" className="btn btn-primary px-10 py-4 text-lg">
              Get Started for Free
            </Link>
            <Link to="/login" className="btn btn-secondary px-10 py-4 text-lg bg-white/50 backdrop-blur-sm">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-surface-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Why Choose Uptime?</h2>
            <div className="w-20 h-1.5 bg-brand-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Easy to Use',
                icon: '⚡',
                description: 'Intuitive interface designed for both creators and subscribers.',
              },
              {
                title: 'Secure Payments',
                icon: '🔒',
                description: 'Built-in Stripe integration for safe and secure transactions.',
              },
              {
                title: 'Global Reach',
                icon: '🌍',
                description: 'Connect with fans worldwide with fast, reliable streaming.',
              },
              {
                title: 'Full Control',
                icon: '⚙️',
                description: 'Set your own prices, manage subscriptions, and track earnings.',
              },
              {
                title: 'Advanced Analytics',
                icon: '📊',
                description: 'Detailed insights into your audience and content performance.',
              },
              {
                title: 'Content Protection',
                icon: '🛡️',
                description: 'Watermarking and encryption to protect your exclusive content.',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="glass-card p-8 group hover:-translate-y-2 transition-all duration-500 hover:shadow-premium-hover border-white/60"
              >
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300 block w-fit">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>

                <div className="mt-6 flex items-center text-brand-600 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <span className="ml-2">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Call-to-Action */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto rounded-[3rem] bg-gray-900 p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
          {/* Decorative Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/20 rounded-full blur-[100px]"></div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 relative z-10">
            Ready to start earning?
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto relative z-10">
            Join thousands of creators who have found their home on Uptime. Start building your subscription business today.
          </p>
          <Link to="/register" className="btn btn-primary px-12 py-4 text-xl relative z-10">
            Create Your Channel
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;