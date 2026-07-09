import { FileText, Bookmark, BadgeCheck } from "lucide-react";

export default function RecentActivity() {
  const history = JSON.parse(
    localStorage.getItem("proposalHistory") || "[]"
  );

  const saved = JSON.parse(
    localStorage.getItem("savedGrants") || "[]"
  );

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-2xl font-bold text-white mb-6">
        Recent Activity
      </h2>

      <div className="space-y-5">

        <div className="flex items-center gap-4">
          <FileText className="text-cyan-400" />
          <div>
            <p className="text-white">
              Proposals Generated
            </p>
            <p className="text-slate-400 text-sm">
              {history.length}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Bookmark className="text-yellow-400" />
          <div>
            <p className="text-white">
              Saved Grants
            </p>
            <p className="text-slate-400 text-sm">
              {saved.length}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <BadgeCheck className="text-green-400" />
          <div>
            <p className="text-white">
              Eligibility Checks
            </p>
            <p className="text-slate-400 text-sm">
              Available in Grant Explorer
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}