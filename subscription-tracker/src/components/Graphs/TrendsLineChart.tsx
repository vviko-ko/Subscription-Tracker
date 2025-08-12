// components/Graphs/TrendsLineChart.tsx
"use client";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const data = [
  { month: "Jan", total: 120 },
  { month: "Feb", total: 200 },
  { month: "Mar", total: 180 },
  { month: "Apr", total: 220 },
  { month: "May", total: 190 },
  { month: "Jun", total: 250 },
];

export default function TrendsLineChart() {
  return (
    <div className="bg-white p-6 rounded-lg shadow mt-6">
      <h2 className="text-lg text-black font-semibold mb-4">Subscription Cost Trends</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="total" stroke="#2563eb" strokeWidth={2} dot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
