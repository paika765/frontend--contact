import React from "react";

const Navbar = ({ onLogout }) => {
  return (
    <nav className="bg-gradient-to-r from-blue-400 to-purple-500 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <h2 className="text-xl sm:text-2xl font-semibold flex items-center gap-2">
          <span className="text-2xl">📇</span>
          Contact Dashboard
        </h2>
        <button
          onClick={onLogout}
          className="relative px-4 py-2 rounded-lg border border-white/30 bg-white/10 backdrop-blur-sm 
                   hover:bg-white/25 hover:border-white/50 hover:-translate-y-0.5 hover:shadow-md 
                   transition-all duration-200 ease-in-out flex items-center gap-2 group"
        >
          <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;