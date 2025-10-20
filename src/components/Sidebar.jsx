import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-purple-800 text-white flex flex-col h-screen p-4">
      <h2 className="text-2xl font-bold mb-6 text-center">Dashboard</h2>
      <nav className="flex flex-col space-y-4">
        <Link to="/dashboard" className="hover:bg-purple-600 p-2 rounded">
          Dashboard
        </Link>
        <Link to="/sales" className="hover:bg-purple-600 p-2 rounded">
          Sales
        </Link>
        <Link to="/stock" className="hover:bg-purple-600 p-2 rounded">
          Stock
        </Link>
        <Link to="/expenditure" className="hover:bg-purple-600 p-2 rounded">
          Expenditure
        </Link>
        <Link to="/reports" className="hover:bg-purple-600 p-2 rounded">
          Reports
        </Link>
        <Link to="/settings" className="hover:bg-purple-600 p-2 rounded">
          Settings
        </Link>
      </nav>
     
    </aside>
  );
};

export default Sidebar;
