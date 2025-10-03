import { useState } from "react";
import Navbar from "./components/Navbar";
import LastCodeSent from "./pages/LastCodeSent";
import Errors from "./pages/Errors";
import Profile from "./pages/Profile";

function App() {
  const [tab, setTab] = useState("last"); // "last" | "errors" | "profile"

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar active={tab} onChange={setTab} />

      <main className="p-6 max-w-6xl mx-auto">
        {tab === "last" && <LastCodeSent />}
        {tab === "errors" && <Errors />}
        {tab === "profile" && <Profile />}
      </main>
    </div>
  );
}

export default App;
