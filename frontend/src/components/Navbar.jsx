import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const userName =
    localStorage.getItem("userName") || "Founder";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");

    navigate("/login");
  };

  return (
    <div className="bg-white border-b px-8 py-5 flex justify-between items-center">

      {/* Left Section */}

      <div>
        <h2 className="text-3xl font-bold">
          Welcome back, {userName} 👋
        </h2>

        <p className="text-slate-500 mt-1">
          Find the best funding opportunities with AI.
        </p>
      </div>

      {/* Right Section */}

      <div className="flex items-center gap-4">

        <div className="bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-sm font-medium">
          AI Workspace
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2 text-white transition hover:bg-red-600"
        >
          <LogOut size={18} />
          Logout
        </button>

        <div className="w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold">
          {userName.charAt(0).toUpperCase()}
        </div>

      </div>

    </div>
  );
}

export default Navbar;