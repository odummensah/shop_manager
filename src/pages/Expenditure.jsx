import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Expenditure = () => {
  const [expenses, setExpenses] = useState([]);
  const [formData, setFormData] = useState({
    item: "",
    amount: "",
    category: "",
    description: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newExpense = { ...formData, id: Date.now() };
    setExpenses([...expenses, newExpense]);
    setFormData({
      item: "",
      amount: "",
      category: "",
      description: "",
      date: "",
      time: "",
    });
  };

  const totalExpenses = expenses.reduce(
    (acc, curr) => acc + Number(curr.amount || 0),
    0
  );

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Navbar />
        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-3xl font-semibold text-gray-700 mb-6">
            Expenditure
          </h1>

          {/* Add Expense Form */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-600">
              Add Expense
            </h2>
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <input
                type="text"
                name="item"
                value={formData.item}
                onChange={handleChange}
                placeholder="Item Name"
                className="border rounded p-2"
                required
              />
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Amount"
                className="border rounded p-2"
                required
              />
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="Category (e.g. Utilities, Supplies)"
                className="border rounded p-2"
              />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="border rounded p-2"
              />
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="border rounded p-2"
              />
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Description"
                rows="2"
                className="border rounded p-2 md:col-span-2"
              ></textarea>
              <button
                type="submit"
                className="bg-purple-600 text-white p-2 rounded col-span-2 hover:bg-purple-700 transition"
              >
                Add Expense
              </button>
            </form>
          </div>

          {/* Expense Summary */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-600 mb-2">
              Total Expenditure
            </h2>
            <p className="text-2xl font-bold text-red-600">
              ${totalExpenses.toFixed(2)}
            </p>
          </div>

          {/* Expense Table */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-600 mb-4">
              Expense List
            </h2>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2 border">Item</th>
                  <th className="p-2 border">Category</th>
                  <th className="p-2 border">Amount</th>
                  <th className="p-2 border">Date</th>
                  <th className="p-2 border">Time</th>
                  <th className="p-2 border">Description</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-gray-50">
                    <td className="p-2 border">{exp.item}</td>
                    <td className="p-2 border">{exp.category}</td>
                    <td className="p-2 border text-red-600">
                      ${exp.amount}
                    </td>
                    <td className="p-2 border">{exp.date}</td>
                    <td className="p-2 border">{exp.time}</td>
                    <td className="p-2 border">{exp.description}</td>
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

export default Expenditure;
