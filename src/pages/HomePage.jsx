import { Search } from "lucide-react";
import React, { useState } from "react";

function HomePage() {
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-surface-50">
      <section className="relative bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-bold mb-6">
            <span className="max-w-3xl w-2 h-2 bg-accent-400 rounded-full animate-pulse"></span>
            Book services instantly, no hassle
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Find & Book the
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-yellow-300">
              Best Services
            </span>
            Near You
          </h1>
          <p className="text-lg sm:text-xl text-brand-200 mb-8 max-w-xl">
            From padel courts to beauty salons — discover and book premium
            services with real-time availability and instant confirmation.
          </p>

          <form className="flex gap-2 max-w-lg">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3.5 top-3 text-surface-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search services..."
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-surface-900 placeholder-surface-400 text-sm focus:outline-none focus:ring-2 focus:ring-accent-400 shadow-lg"
              />
            </div>
            <button className="bg-accent-500 hover:bg-accent-600 text-white font-semibold px-6 py-3 rounded-xl transition-all active:scale-95 shadow-lg">
              Search
            </button>
          </form>

          <div className="flex flex-wrap gap-8 mt-12">
            <div>
              <p className="text-2xl sm:text-3xl font-bold">50+</p>
              <p className="text-sm text-brand-300 mt-0.5">Active Services</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold">2,400+</p>
              <p className="text-sm text-brand-300 mt-0.5">Happy Customers</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold">12,000+</p>
              <p className="text-sm text-brand-300 mt-0.5">Bookings Made</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
