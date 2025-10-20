import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const Reports = () => {
  const [reportData, setReportData] = useState([
    { name: "Sales", value: 4500 },
    { name: "Stock", value: 2300 },
    { name: "Expenditure", value: 1800 },
  ]);

  const COLORS = ["#7C3AED", "#34D399", "#F87171"];

  const total = reportData.reduce((acc, curr) => acc + curr.value, 0);

  const handleValueChange = (index, newValue) => {
    const updated = [...reportData];
    updated[index].value = Number(newValue);
    setReportData(updated);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Navbar />

        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-3xl font-semibold text-gray-700 mb-6">Reports</h1>

          {/* Chart Section */}
          <div className="bg-white p-6 rounded-lg shadow mb-8 flex flex-col md:flex-row items-center justify-center">
            <PieChart width={300} height={300}>
              <Pie
                data={reportData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {reportData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>

            <div className="ml-6">
              <h2 className="text-xl font-semibold text-gray-700 mb-3">
                Summary
              </h2>
              <p className="text-gray-600 mb-1">
                <strong>Total:</strong> ${total.toFixed(2)}
              </p>
              <p className="text-gray-600">
                <strong>Profit:</strong>{" "}
                <span
                  className={`font-semibold ${
                    total > 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  ${Math.max(reportData[0].value - reportData[2].value, 0).toFixed(2)}
                </span>
              </p>
            </div>
          </div>

          {/* Editable Table */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              Report Breakdown
            </h2>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border p-2">Category</th>
                  <th className="border p-2">Value ($)</th>
                  <th className="border p-2">Adjust</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="border p-2 font-medium">{item.name}</td>
                    <td className="border p-2">{item.value}</td>
                    <td className="border p-2">
                      <input
                        type="number"
                        value={item.value}
                        onChange={(e) =>
                          handleValueChange(index, e.target.value)
                        }
                        className="border rounded p-1 w-24"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Reports;
