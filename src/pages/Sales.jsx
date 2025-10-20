import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [formData, setFormData] = useState({
    itemNumber: "",
    type: "",
    markedPrice: "",
    sellingPrice: "",
    discount: "",
    customerName: "",
    contact: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newSale = { ...formData, id: Date.now() };
    setSales([...sales, newSale]);
    setFormData({
      itemNumber: "",
      type: "",
      markedPrice: "",
      sellingPrice: "",
      discount: "",
      customerName: "",
      contact: "",
      date: "",
      time: "",
    });
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Navbar />
        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-3xl font-semibold text-gray-700 mb-6">Sales</h1>

          {/* Form Section */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-600">Add Sale</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="itemNumber"
                value={formData.itemNumber}
                onChange={handleChange}
                placeholder="Item Number"
                className="border rounded p-2"
                required
              />
              <input
                type="text"
                name="type"
                value={formData.type}
                onChange={handleChange}
                placeholder="Item Type"
                className="border rounded p-2"
              />
              <input
                type="number"
                name="markedPrice"
                value={formData.markedPrice}
                onChange={handleChange}
                placeholder="Marked Price"
                className="border rounded p-2"
              />
              <input
                type="number"
                name="sellingPrice"
                value={formData.sellingPrice}
                onChange={handleChange}
                placeholder="Selling Price"
                className="border rounded p-2"
              />
              <input
                type="number"
                name="discount"
                value={formData.discount}
                onChange={handleChange}
                placeholder="Discount (%)"
                className="border rounded p-2"
              />
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="Customer Name"
                className="border rounded p-2"
              />
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                placeholder="Contact"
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
              <button
                type="submit"
                className="bg-purple-600 text-white p-2 rounded col-span-2 hover:bg-purple-700 transition"
              >
                Add Sale
              </button>
            </form>
          </div>

          {/* List Section */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-600">Sales History</h2>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2 border">Item No.</th>
                  <th className="p-2 border">Type</th>
                  <th className="p-2 border">Selling Price</th>
                  <th className="p-2 border">Customer</th>
                  <th className="p-2 border">Date</th>
                  <th className="p-2 border">Time</th>
                </tr>
              </thead>
              <tbody>
                {sales.map((sale) => (
                  <tr key={sale.id} className="hover:bg-gray-50">
                    <td className="p-2 border">{sale.itemNumber}</td>
                    <td className="p-2 border">{sale.type}</td>
                    <td className="p-2 border">${sale.sellingPrice}</td>
                    <td className="p-2 border">{sale.customerName}</td>
                    <td className="p-2 border">{sale.date}</td>
                    <td className="p-2 border">{sale.time}</td>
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

export default Sales;
