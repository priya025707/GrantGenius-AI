import { Sparkles } from "lucide-react";

export default function WelcomeCard() {
  const userName =
    localStorage.getItem("userName") || "Founder";

  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  }

  const savedGrants = JSON.parse(
    localStorage.getItem("savedGrants") || "[]"
  ).length;

  const proposals = JSON.parse(
    localStorage.getItem("proposalHistory") || "[]"
  ).length;

  let readiness = 60;

  if (savedGrants > 0) readiness += 15;
  if (proposals > 0) readiness += 25;

  if (readiness > 100) readiness = 100;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 p-8">

      <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="relative z-10 flex items-center justify-between">

        <div>

          <p className="flex items-center gap-2 font-medium text-cyan-400">
            <Sparkles size={18} />
            GrantGenius AI Copilot
          </p>

          <h1 className="mt-3 text-4xl font-bold text-white">
            {greeting}, {userName} 👋
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-slate-400">
            Discover grants, evaluate eligibility, and generate winning proposals
            powered by <span className="font-semibold text-cyan-400">IBM watsonx.ai</span> and{" "}
            <span className="font-semibold text-cyan-400">IBM watsonx Orchestrate</span>.
          </p>

        </div>

        <div className="hidden lg:flex flex-col items-center">

          <div className="text-7xl font-bold text-cyan-400">
            {readiness}%
          </div>

          <p className="mt-2 text-slate-400">
            Funding Readiness
          </p>

        </div>

      </div>

    </div>
  );
}