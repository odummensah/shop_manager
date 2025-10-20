import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Mon", sales: 400, expenses: 240 },
  { name: "Tue", sales: 300, expenses: 139 },
  { name: "Wed", sales: 200, expenses: 980 },
  { name: "Thu", sales: 278, expenses: 390 },
  { name: "Fri", sales: 189, expenses: 480 },
  { name: "Sat", sales: 239, expenses: 380 },
  { name: "Sun", sales: 349, expenses: 430 },
];

const SalesChart = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-full h-96">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">
        Weekly Sales vs Expenses
      </h2>
      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" stroke="#6B21A8" />
          <YAxis stroke="#6B21A8" />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="sales" stroke="#7C3AED" strokeWidth={3} />
          <Line type="monotone" dataKey="expenses" stroke="#F87171" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesChart;
