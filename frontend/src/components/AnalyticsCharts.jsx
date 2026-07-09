import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function AnalyticsCharts({
  savedGrants = [],
  notifications = [],
  proposals = [],
}) {
 const categoryCount = {};

savedGrants.forEach((grant) => {
    categoryCount[grant.category] =
      (categoryCount[grant.category] || 0) + 1;
  });

  const barData = Object.keys(categoryCount).map((key) => ({
    category: key,
    count: categoryCount[key],
  }));

return (
  <div className="grid lg:grid-cols-2 gap-8 mt-10">

    {/* Saved Grants */}

    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-xl font-bold mb-6">
        Saved Grants by Category
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={barData}>
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="count"
            fill="#06b6d4"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>

    {/* Proposal vs Saved */}

    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-xl font-bold mb-6">
        Platform Activity
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={[
            {
              name: "Saved Grants",
              value: savedGrants.length,
            },
            {
              name: "Proposals",
              value: proposals.length,
            },
          ]}
        >
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="value"
            fill="#22c55e"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>

  </div>
);
  
}

export default AnalyticsCharts;