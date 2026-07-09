import AppLayout from "../components/layout/AppLayout";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const navigate = useNavigate();

  const clearSavedGrants = () => {
    localStorage.removeItem("savedGrants");
    toast.success("Saved grants cleared!");
  };

  const clearProposalHistory = () => {
    localStorage.removeItem("proposalHistory");
    toast.success("Proposal history cleared!");
  };

  const clearNotifications = () => {
    localStorage.removeItem("notifications");
    toast.success("Notifications cleared!");
  };

  const clearProfile = () => {
    localStorage.removeItem("startupProfile");
    toast.success("Startup profile cleared!");
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");

    toast.success("Logged out successfully!");

    navigate("/login");
  };

  return (
    <AppLayout>

      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-bold text-white">
          Settings
        </h1>

        <p className="text-slate-400 mt-2">
          Manage your GrantGenius account.
        </p>

        <div className="mt-10 space-y-5">

          <button
            onClick={clearSavedGrants}
            className="w-full rounded-xl bg-slate-900 p-5 text-left hover:bg-slate-800"
          >
            Clear Saved Grants
          </button>

          <button
            onClick={clearProposalHistory}
            className="w-full rounded-xl bg-slate-900 p-5 text-left hover:bg-slate-800"
          >
            Clear Proposal History
          </button>

          <button
            onClick={clearNotifications}
            className="w-full rounded-xl bg-slate-900 p-5 text-left hover:bg-slate-800"
          >
            Clear Notifications
          </button>

          <button
            onClick={clearProfile}
            className="w-full rounded-xl bg-slate-900 p-5 text-left hover:bg-slate-800"
          >
            Reset Startup Profile
          </button>

          <button
            onClick={logout}
            className="w-full rounded-xl bg-red-600 p-5 hover:bg-red-700"
          >
            Logout
          </button>

        </div>

      </div>

    </AppLayout>
  );
}