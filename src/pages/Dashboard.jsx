import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import SalesChart from "../components/SalesChart";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("ajUser");
    navigate("/");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <div className="flex justify-between items-center p-4 bg-white shadow">
          <h1 className="text-2xl font-semibold text-purple-700">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all"
          >
            Logout
          </button>
        </div>

        <div className="p-6">
          <SalesChart />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
