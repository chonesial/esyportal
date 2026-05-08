import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SubscriptionPage = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'Fan',
      price: isAnnual ? 4.99 : 5.99,
      features: ['Access to all posts', 'Ad-free experience', 'Supporter badge'],
      color: 'brand-500',
    },
    {
      name: 'Super Fan',
      price: isAnnual ? 12.99 : 14.99,
      features: ['Everything in Fan', 'Exclusive video content', 'Direct messaging', 'Monthly Q&A'],
      color: 'brand-600',
      popular: true,
    },
    {
      name: 'V.I.P',
      price: isAnnual ? 24.99 : 29.99,
      features: ['Everything in Super Fan', 'Personalized shoutouts', 'Early access to drops', 'Private community'],
      color: 'brand-700',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Choose Your Plan</h1>
        <p className="text-gray-600 mb-8">Support your favorite creators and get exclusive access.</p>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4">
          <span className={`text-sm ${!isAnnual ? 'font-bold' : ''}`}>Monthly</span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-12 h-6 bg-brand-500 rounded-full relative transition-colors"
          >
            <div className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all ${isAnnual ? 'left-7' : 'left-1'}`} />
          </button>
          <span className={`text-sm ${isAnnual ? 'font-bold' : ''}`}>Annual (Save 20%)</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <div key={index} className={`relative p-8 rounded-2xl border ${plan.popular ? 'border-brand-500 shadow-xl' : 'border-gray-200'} bg-white flex flex-col`}>
            {plan.popular && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                Most Popular
              </span>
            )}

            <h3 className="text-xl font-bold text-gray-800 mb-2">{plan.name}</h3>
            <div className="mb-6">
              <span className="text-4xl font-bold">${plan.price}</span>
              <span className="text-gray-500">/{isAnnual ? 'yr' : 'mo'}</span>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center text-gray-600">
                  <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              to={`/checkout?plan=${plan.name.toLowerCase()}`}
              className={`btn w-full text-center py-3 rounded-lg font-bold transition-all ${plan.popular ? 'bg-brand-500 text-white hover:bg-brand-600' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
            >
              Get Started
            </Link>
          </div>
        ))}
      </div>

      <p className="text-center text-gray-500 mt-12 text-sm">
        Need help? <Link to="/support" className="text-brand-500">Contact Support</Link>
      </p>
    </div>
  );
};

export default SubscriptionPage;