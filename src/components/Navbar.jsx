export default function Navbar({ active, onChange }) {
  const btn = (id, label) => (
    <button
      onClick={() => onChange(id)}
      className={
        "px-4 py-2 rounded-md font-medium transition " +
        (active === id
          ? "bg-blue-600 text-white shadow"
          : "text-gray-700 hover:bg-gray-100")
      }
      aria-current={active === id ? "page" : undefined}
    >
      {label}
    </button>
  );

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-lg font-semibold">Code Analyzer</div>

        <div className="flex items-center gap-2">
          {btn("last", "Last Code Sent")}
          {btn("errors", "Errors & Suggestions")}
          {btn("profile", "Profile")}
        </div>
      </div>
    </nav>
  );
}
