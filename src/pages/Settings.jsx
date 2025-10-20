import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Settings = () => {
  const [profile, setProfile] = useState({
    name: "AJ Ventures",
    email: "aj@example.com",
    password: "",
  });

  const [company, setCompany] = useState({
    logo: "",
    themeColor: "#7C3AED",
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const handleCompanyChange = (e) => {
    const { name, value } = e.target;
    setCompany({ ...company, [name]: value });
  };

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Navbar />

        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-3xl font-semibold text-gray-700 mb-6">Settings</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Profile Settings */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold text-gray-700 mb-4">
                Profile Settings
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-600 mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleProfileChange}
                    className="border rounded w-full p-2"
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    className="border rounded w-full p-2"
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={profile.password}
                    onChange={handleProfileChange}
                    className="border rounded w-full p-2"
                  />
                </div>
              </div>
            </div>

            {/* Company Settings */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold text-gray-700 mb-4">
                Company Settings
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-600 mb-1">Logo</label>
                  <input
                    type="file"
                    name="logo"
                    accept="image/*"
                    onChange={(e) =>
                      setCompany({ ...company, logo: e.target.files[0] })
                    }
                    className="border rounded w-full p-2"
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">Theme Color</label>
                  <input
                    type="color"
                    name="themeColor"
                    value={company.themeColor}
                    onChange={handleCompanyChange}
                    className="border rounded w-16 h-10 p-1"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-6">
            <button
              onClick={handleSave}
              className="bg-purple-600 text-white px-6 py-2 rounded-lg shadow hover:bg-purple-700"
            >
              Save Changes
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;
