import { CalendarDays } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-surface-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-brand-700 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-brand-300 transition-all">
              <CalendarDays size={16} className="text-white" />
            </div>
            <span className="text-lg font-bold text-surface-900">
              Book<span className="text-brand-600">Ease</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive("/") ? "text-brand-600 bg-brand-50" : "text-surface-800 hover:text-surface-900 hover:bg-surface-50"}`}
            >
              Home
            </Link>
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive("/services") ? "text-brand-600 bg-brand-50" : "text-surface-800 hover:text-surface-900 hover:bg-surface-50"}`}
            >
              Services
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="btn-secondary py-2 px-4 text-sm">
              Sign in
            </Link>
            <Link to="/register" className="btn-primary py-2 px-4 text-sm">
              Get started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
