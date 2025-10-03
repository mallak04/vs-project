import { useEffect, useState } from "react";
import axios from "axios";

function severityClass(type) {
  // map types to Tailwind classes
  if (!type) return "text-gray-700";
  const t = type.toLowerCase();
  if (t.includes("error")) return "text-red-600";
  if (t.includes("warn")) return "text-yellow-600";
  return "text-blue-600"; // suggestion/info
}

export default function Errors() {
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function fetchErrors() {
      try {
        // ✅ Your Mocki API
        const res = await axios.get(
          "https://mocki.io/v1/6a2ccbde-7fb5-4b3a-a32f-da4a0d2ea2d8"
        );

        if (!cancelled && Array.isArray(res.data.errors)) {
          setErrors(res.data.errors);
        }
      } catch (e) {
        if (!cancelled) {
          // fallback mock data if API fails
          setErrors([
            { line: 2, type: "SyntaxError", description: "Missing semicolon" },
            { line: 10, type: "LogicWarning", description: "Possible infinite loop" },
            { line: 23, type: "Suggestion", description: "Consider using const" },
          ]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchErrors();
    return () => (cancelled = true);
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Errors & Suggestions</h2>

      {loading ? (
        <div className="p-6 bg-white rounded shadow">Loading errors…</div>
      ) : (
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left">Line</th>
                <th className="px-4 py-2 text-left">Type</th>
                <th className="px-4 py-2 text-left">Description</th>
              </tr>
            </thead>
            <tbody>
              {errors.map((err, i) => (
                <tr key={i} className="border-t">
                  <td className="px-4 py-3">{err.line ?? "-"}</td>
                  <td className="px-4 py-3">
                    <span className={`${severityClass(err.type)} font-medium`}>
                      {err.type}
                    </span>
                  </td>
                  <td className="px-4 py-3">{err.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
