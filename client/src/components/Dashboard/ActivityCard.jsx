function ActivityCard() {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">

      <h2 className="font-bold text-xl mb-4">
        Today's Activity
      </h2>

      <ul className="space-y-3 text-gray-600">

        <li>✅ 3 Tasks Completed</li>

        <li>🟡 2 Tasks Pending</li>

        <li>🔥 Productivity 75%</li>

      </ul>

    </div>
  );
}

export default ActivityCard;