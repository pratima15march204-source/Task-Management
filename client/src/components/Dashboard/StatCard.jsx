function StatCard({ title, value, color }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">

      <h3 className="text-gray-500 text-sm">
        {title}
      </h3>

      <h1
        className={`text-4xl font-bold mt-3 ${color}`}
      >
        {value}
      </h1>

    </div>
  );
}

export default StatCard;