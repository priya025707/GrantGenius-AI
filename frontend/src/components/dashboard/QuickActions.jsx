import { useNavigate } from "react-router-dom";

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-2xl font-bold text-white mb-6">
        Quick Actions
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <button
          onClick={() => navigate("/grant-explorer")}
          className="rounded-xl bg-cyan-600 py-4 font-semibold hover:bg-cyan-700"
        >
          Explore Grants
        </button>

        <button
          onClick={() => navigate("/saved-grants")}
          className="rounded-xl bg-slate-800 py-4 font-semibold hover:bg-slate-700"
        >
          Saved Grants
        </button>

        <button
          onClick={() => navigate("/analytics")}
          className="rounded-xl bg-slate-800 py-4 font-semibold hover:bg-slate-700"
        >
          Analytics
        </button>

        <button
          onClick={() => navigate("/profile")}
          className="rounded-xl bg-slate-800 py-4 font-semibold hover:bg-slate-700"
        >
          Profile
        </button>
        <button
         onClick={() => navigate("/proposal-history")}
        className="rounded-xl bg-slate-800 py-4 font-semibold hover:bg-slate-700"
          > 
        Proposal History
         </button>

         <button
  onClick={() => navigate("/notifications")}
  className="rounded-xl bg-slate-800 py-4 font-semibold hover:bg-slate-700"
>
  Notifications
</button>

      </div>
    </div>
  );
}