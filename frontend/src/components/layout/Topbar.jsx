import {
  Bell,
  Search,
  Moon,
} from "lucide-react";

export default function Topbar() {
  const userName =
    localStorage.getItem("userName") || "Founder";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl">

      <div className="flex items-center justify-between px-8 py-5">

        {/* Search */}

        <div className="relative w-full max-w-lg">

          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            size={18}
          />

          <input
            type="text"
            placeholder="Search grants, proposals..."
            className="w-full rounded-2xl border border-slate-700 bg-slate-900 py-3 pl-12 pr-4 text-white outline-none transition focus:border-cyan-500"
          />

        </div>

        {/* Right */}

        <div className="ml-8 flex items-center gap-5">

          <button className="rounded-xl border border-slate-700 p-3 text-slate-300 transition hover:border-cyan-500 hover:text-cyan-400">
            <Bell size={20} />
          </button>

          <button className="rounded-xl border border-slate-700 p-3 text-slate-300 transition hover:border-cyan-500 hover:text-cyan-400">
            <Moon size={20} />
          </button>

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cyan-500 text-lg font-bold text-white">
              {userName.charAt(0).toUpperCase()}
            </div>

            <div className="hidden md:block">

              <div className="font-semibold text-white">
                {userName}
              </div>

              <div className="text-sm text-slate-400">
                Founder
              </div>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
}