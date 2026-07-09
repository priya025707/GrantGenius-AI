import {
  LayoutDashboard,
  Search,
  BadgeCheck,
  FileText,
  History,
  Bookmark,
  Bell,
  BarChart3,
  User,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

export default function Sidebar() {

  const navItem =
    "flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-slate-800";

  const activeItem =
    "bg-cyan-600 text-white";

  return (
    <aside className="w-72 min-h-screen bg-slate-950 border-r border-slate-800 p-6">

      <h1 className="text-3xl font-bold text-cyan-400">
        GrantGenius AI
      </h1>

      <p className="mt-2 text-sm text-slate-400">
        Powered by IBM watsonx.ai & IBM watsonx Orchestrate
      </p>

      <nav className="mt-10 space-y-2">

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `${navItem} ${isActive ? activeItem : ""}`
          }
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink
          to="/grant-explorer"
          className={({ isActive }) =>
            `${navItem} ${isActive ? activeItem : ""}`
          }
        >
          <Search size={20} />
          Grant Explorer
        </NavLink>

        <NavLink
          to="/eligibility"
          className={({ isActive }) =>
            `${navItem} ${isActive ? activeItem : ""}`
          }
        >
          <BadgeCheck size={20} />
          Eligibility
        </NavLink>

        <NavLink
          to="/proposal"
          className={({ isActive }) =>
            `${navItem} ${isActive ? activeItem : ""}`
          }
        >
          <FileText size={20} />
          Proposal Generator
        </NavLink>

        <NavLink
          to="/proposal-history"
          className={({ isActive }) =>
            `${navItem} ${isActive ? activeItem : ""}`
          }
        >
          <History size={20} />
          Proposal History
        </NavLink>

        <NavLink
          to="/saved-grants"
          className={({ isActive }) =>
            `${navItem} ${isActive ? activeItem : ""}`
          }
        >
          <Bookmark size={20} />
          Saved Grants
        </NavLink>

        <NavLink
          to="/analytics"
          className={({ isActive }) =>
            `${navItem} ${isActive ? activeItem : ""}`
          }
        >
          <BarChart3 size={20} />
          Analytics
        </NavLink>

        <NavLink
          to="/notifications"
          className={({ isActive }) =>
            `${navItem} ${isActive ? activeItem : ""}`
          }
        >
          <Bell size={20} />
          Notifications
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `${navItem} ${isActive ? activeItem : ""}`
          }
        >
          <User size={20} />
          Profile
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `${navItem} ${isActive ? activeItem : ""}`
          }
        >
          <Settings size={20} />
          Settings
        </NavLink>

      </nav>

    </aside>
  );
}