import { ArrowRight, Clock, Search, Shield, Star, Zap } from "lucide-react";
import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useQuery } from "@tanstack/react-query";
import { getAllService } from "../services/ServiceService";
import ServiceCard from "../components/ServiceCard";

function HomePage() {
  const FEATURES = [
    {
      icon: Zap,
      title: "Instant Booking",
      desc: "Book any service in under 60 seconds with real-time availability.",
    },
    {
      icon: Shield,
      title: "Secure Payments",
      desc: "All payments processed securely via Xendit payment gateway.",
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      desc: "Choose from multiple time slots that fit your schedule.",
    },
    {
      icon: Star,
      title: "Verified Services",
      desc: "All service providers are vetted and highly rated by our customers.",
    },
  ];

  const [search, setSearch] = useState("");

  const { data } = useQuery({
    queryKey: ["services-featured"],
    queryFn: () => getAllService({ limit: 4 }),
  });

  const services = data?.data?.services || [];

  return (
    <>
      <Helmet>
        <title>BookEase - Homepage</title>

        <meta name="description" content="BookEase - Homepage" />

        <meta property="og:title" content="BookEase - Homepage" />
        <meta property="og:description" content="BookEase - Homepage" />
      </Helmet>

      <Navbar />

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

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              { emoji: "🏓", label: "Sports" },
              { emoji: "💇", label: "Beauty" },
              { emoji: "💆", label: "Wellness" },
              { emoji: "🏋️‍♂️", label: "Fitness" },
            ].map(({ emoji, label }) => (
              <Link
                key={label}
                to={`/services?category=${label}`}
                className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-xl border border-surface-200 hover:border-brand-300
                        hover:bg-brand-50 transition-all text-sm font-medium text-surface-800 shadow-sm hover:shadow"
              >
                <span className="text-lg">{emoji}</span>
                {label}
              </Link>
            ))}
            <Link
              to="/services"
              className="flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 rounded-xl text-sm font-medium text-white shadow-sm hover:shadow
                    transition-all"
            >
              All Services <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-bold text-surface-900 text-2xl">
                Features Services
              </h2>
              <p className="text-surface-800 text-sm mt-1">
                Handpicked top-rated services
              </p>
            </div>
            <Link
              to="/services"
              className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 transition-all"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 md:grid-cols-3 gap-5">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </section>

        <section className="bg-white border-y border-surface-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-surface-900 mb-2">
                Why Choose BookEase?
              </h2>
              <p className="text-surface-800">
                Everything you need for a seamless booking experience
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FEATURES.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="text-center p-6">
                  <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon size={22} className="text-brand-600" />
                  </div>
                  <h3 className="font-semibold text-surface-900 mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-surface-800 leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-gradient-to-r from-brand-700 to-brand-600 rounded-3xl p-8 sm:p-12 text-white text-center relative overflow-hidden">
            <div className="relative">
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                Ready to book your next service?
              </h2>
              <p className="text-brand-200 mb-8 max-w-lg mx-auto">
                Join thousands of happy customers who book their favorite
                services through BookEase.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  to="/register"
                  className="bg-white text-brand-700 font-semibold px-6 py-3 rounded-xl hover:bg-brand-50 transition-all active:scale-95 shadow-lg"
                >
                  Create free account
                </Link>
                <Link
                  to="/services"
                  className="border border-white/30 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                >
                  Browse services
                </Link>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-surface-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-surface-400">
                © 2026 BookEase. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-surface-400">
                <Link
                  to="/services"
                  className="hover:text-white transition-colors"
                >
                  Services
                </Link>
                <Link
                  to="/privacy"
                  className="hover:text-white transition-colors"
                >
                  Privacy
                </Link>
                <Link
                  to="/terms"
                  className="hover:text-white transition-colors"
                >
                  Terms
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default HomePage;
