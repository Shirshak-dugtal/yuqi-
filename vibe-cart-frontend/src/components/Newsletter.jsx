import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <div className="bg-black text-white rounded-3xl p-8 md:p-12 mb-16">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
          STAY UPTO DATE ABOUT OUR LATEST OFFERS
        </h2>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-8">
          <div className="flex flex-col gap-3">
            <div className="relative">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full pl-12 pr-4 py-4 rounded-full bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-white text-black py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              {subscribed ? 'Subscribed! ✓' : 'Subscribe to Newsletter'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Newsletter;
