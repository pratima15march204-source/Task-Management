import StatCard from "./StatCard";

function StatsCard({ stats }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

      <StatCard
        title="Total Tasks"
        value={stats.totalTasks}
        color="text-blue-600"
      />

      <StatCard
        title="Pending"
        value={stats.pendingTasks}
        color="text-red-500"
      />

     <StatCard
  title="In Progress"
  value={stats.inProgressTasks}
  color="text-yellow-500"
/>
      <StatCard
        title="Completed"
        value={stats.completedTasks}
        color="text-green-600"
      />

    </div>
  );
}

export default StatsCard;