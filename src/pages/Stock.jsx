import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Stock = () => {
  const [stockItems, setStockItems] = useState([]);
  const [formData, setFormData] = useState({
    itemNumber: "",
    name: "",
    category: "",
    quantity: "",
    buyingPrice: "",
    sellingPrice: "",
    dateAdded: "",
    status: "Available",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newItem = { ...formData, id: Date.now() };
    setStockItems([...stockItems, newItem]);
    setFormData({
      itemNumber: "",
      name: "",
      category: "",
      quantity: "",
      buyingPrice: "",
      sellingPrice: "",
      dateAdded: "",
      status: "Available",
    });
  };

  // Mark an item as sold
  const markAsSold = (id) => {
    const updated = stockItems.map((item) =>
      item.id === id ? { ...item, status: "Sold Out" } : item
    );
    setStockItems(updated);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Navbar />
        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-3xl font-semibold text-gray-700 mb-6">Stock</h1>

          {/* Add New Stock Form */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-600">
              Add New Stock
            </h2>
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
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
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Item Name"
                className="border rounded p-2"
                required
              />
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="Category"
                className="border rounded p-2"
              />
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="Quantity"
                className="border rounded p-2"
              />
              <input
                type="number"
                name="buyingPrice"
                value={formData.buyingPrice}
                onChange={handleChange}
                placeholder="Buying Price"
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
                type="date"
                name="dateAdded"
                value={formData.dateAdded}
                onChange={handleChange}
                className="border rounded p-2"
              />
              <button
                type="submit"
                className="bg-green-600 text-white p-2 rounded col-span-2 hover:bg-green-700 transition"
              >
                Add Stock
              </button>
            </form>
          </div>

          {/* Stock List Table */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-600">
              Stock List
            </h2>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2 border">Item No.</th>
                  <th className="p-2 border">Name</th>
                  <th className="p-2 border">Category</th>
                  <th className="p-2 border">Qty</th>
                  <th className="p-2 border">Status</th>
                  <th className="p-2 border">Action</th>
                </tr>
              </thead>
              <tbody>
                {stockItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="p-2 border">{item.itemNumber}</td>
                    <td className="p-2 border">{item.name}</td>
                    <td className="p-2 border">{item.category}</td>
                    <td className="p-2 border">{item.quantity}</td>
                    <td
                      className={`p-2 border ${
                        item.status === "Sold Out"
                          ? "text-red-600"
                          : "text-green-600"
                      }`}
                    >
                      {item.status}
                    </td>
                    <td className="p-2 border text-center">
                      {item.status === "Available" && (
                        <button
                          onClick={() => markAsSold(item.id)}
                          className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700"
                        >
                          Mark Sold
                        </button>
                      )}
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

export default Stock;
