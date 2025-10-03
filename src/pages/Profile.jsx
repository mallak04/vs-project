import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Profile() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    axios
      .get("https://mocki.io/v1/30b1bad5-2cf8-4b1c-b967-5373cd36395c") // replace with your mock API link
      .then((res) => setHistory(res.data.history))
      .catch(() =>
        setHistory([
          { date: "2025-09-20", errors: 5, warnings: 2 },
          { date: "2025-09-22", errors: 3, warnings: 1 },
          { date: "2025-09-25", errors: 1, warnings: 0 },
        ])
      );
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Profile & Progress</h2>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <p className="text-sm text-gray-500">Total Submissions</p>
          <p className="text-2xl font-bold">{history.length}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <p className="text-sm text-gray-500">Average Errors</p>
          <p className="text-2xl font-bold">
            {history.length
              ? (
                  history.reduce((sum, h) => sum + h.errors, 0) / history.length
                ).toFixed(1)
              : 0}
          </p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <p className="text-sm text-gray-500">Most Recent Submission</p>
          <p className="text-lg font-semibold">
            {history.length ? history[history.length - 1].date : "N/A"}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h3 className="text-lg font-semibold mb-2">Error Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="errors" stroke="#ef4444" name="Errors" />
            <Line type="monotone" dataKey="warnings" stroke="#f59e0b" name="Warnings" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* History Table */}
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Errors</th>
              <th className="px-4 py-2 text-left">Warnings</th>
            </tr>
          </thead>
          <tbody>
            {history.map((h, i) => (
              <tr key={i} className="border-t">
                <td className="px-4 py-2">{h.date}</td>
                <td className="px-4 py-2">{h.errors}</td>
                <td className="px-4 py-2">{h.warnings}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Profile;
