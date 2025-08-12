"use client";

import { useState } from "react";

export default function SubscriptionTable() {
  const [subscriptions, setSubscriptions] = useState([
    // { name: "Netflix", price: "$15", renewal: "2025-09-01" },
    // { name: "Spotify", price: "$10", renewal: "2025-09-05" },
    // { name: "Adobe", price: "$30", renewal: "2025-08-30" },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    startDate: "",
    renewal: "",
  });

  const handleAddSubscription = () => {
    if (!formData.name || !formData.price || !formData.startDate) return;

    setSubscriptions([
      ...subscriptions,
      {
        name: formData.name,
        price: formData.price,
        renewal: formData.renewal,
      },
    ]);

    setFormData({ name: "", price: "", startDate: "", renewal: "" });
    setShowForm(false);
  };

  const handleDateChange = (e) => {
    const startDate = e.target.value;
    if (startDate) {
      const date = new Date(startDate);
      date.setMonth(date.getMonth() + 1); // Add 1 month
      const renewalDate = date.toISOString().split("T")[0]; // format YYYY-MM-DD
      setFormData({
        ...formData,
        startDate,
        renewal: renewalDate,
      });
    } else {
      setFormData({
        ...formData,
        startDate: "",
        renewal: "",
      });
    }
  };

  return (
    <div className="bg-white text-black p-6 rounded-xl shadow mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Active Subscriptions</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          + Add Subscription
        </button>
      </div>

      {/* Table */}
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-3">Name</th>
            <th className="p-3">Price</th>
            <th className="p-3">Renewal Date</th>
          </tr>
        </thead>
        <tbody>
          {subscriptions.map((sub, idx) => (
            <tr key={idx} className="border-t hover:bg-gray-50">
              <td className="p-3">{sub.name}</td>
              <td className="p-3">{sub.price}</td>
              <td className="p-3">{sub.renewal}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">Add New Subscription</h3>

            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="border p-2 rounded w-full mb-3"
            />

            <input
              type="text"
              placeholder="Price (e.g. $15)"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              className="border p-2 rounded w-full mb-3"
            />

            <input
              type="date"
              value={formData.startDate}
              onChange={handleDateChange}
              className="border p-2 rounded w-full mb-3"
            />

            {formData.renewal && (
              <p className="text-sm text-gray-600 mb-3">
                Renewal Date: <strong>{formData.renewal}</strong>
              </p>
            )}

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleAddSubscription}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
