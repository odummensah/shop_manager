import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-purple-700 text-white px-6 py-4 flex justify-between items-center shadow">
      <h1 className="text-2xl font-semibold">AJ Shop Manager</h1>
      <div className="flex items-center space-x-4">
        <span className="text-sm">Welcome, AJ</span>
        <img
          src="https://via.placeholder.com/40"
          alt="User Avatar"
          className="w-10 h-10 rounded-full border-2 border-white"
        />
      </div>
    </nav>
  );
};

export default Navbar;
