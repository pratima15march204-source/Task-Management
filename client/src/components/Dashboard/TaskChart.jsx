import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

function TaskChart({ stats }) {
 const data = [
  {
    name: "Pending",
    value: stats.pendingTasks,
  },
  {
    name: "In Progress",
    value: stats.inProgressTasks,
  },
  {
    name: "Completed",
    value: stats.completedTasks,
  },
];

  const COLORS = [
    "#ef4444",
    "#22c55e",
    "#f59e0b",
  ];

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        Task Overview
      </h2>

      <div className="w-full h-80">

        <ResponsiveContainer>

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default TaskChart;