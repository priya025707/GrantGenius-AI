import {
  FileText,
  BadgeCheck,
  Bookmark,
  Sparkles,
} from "lucide-react";

export default function StatsGrid({
  totalGrants,
  eligibleGrants,
  savedGrants,
  proposalCount,
}) {
  const stats = [
    {
      title: "Available Grants",
      value: totalGrants,
      icon: FileText,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      change: "Live Data",
    },
    {
      title: "Eligible Grants",
      value: eligibleGrants,
      icon: BadgeCheck,
      color: "text-green-400",
      bg: "bg-green-500/10",
      change: "AI Calculated",
    },
    {
      title: "Saved Grants",
      value: savedGrants,
      icon: Bookmark,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
      change: "Bookmarked",
    },
    {
      title: "AI Proposals",
      value: proposalCount,
      icon: Sparkles,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      change: "Generated",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-3xl border border-slate-800 bg-slate-900 p-6 transition duration-300 hover:-translate-y-2 hover:border-cyan-500"
          >
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg}`}
            >
              <Icon className={item.color} size={28} />
            </div>

            <h3 className="mt-6 text-slate-400">
              {item.title}
            </h3>

            <div className="mt-2 text-4xl font-bold text-white">
              {item.value}
            </div>

            <p className="mt-2 text-sm text-cyan-400">
              {item.change}
            </p>
          </div>
        );
      })}
    </div>
  );
}