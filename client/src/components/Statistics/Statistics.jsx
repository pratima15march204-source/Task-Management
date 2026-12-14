import StatCard from "./StatCard";

function Statistics() {
  return (
    <section className="py-28 bg-gradient-to-right from-blue-600 to-indigo-700">

      <div className="max-w-7xl mx-auto px-8">

        <h1 className="text-5xl font-bold text-white text-center">
          Trusted by Thousands
        </h1>

        <p className="text-blue-800 text-center mt-5 text-lg">
          Join developers who manage their work with TaskForge.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          <StatCard
            number={10000}
            suffix="+"
            title="Users"
          />

          <StatCard
            number={500000}
            suffix="+"
            title="Tasks Managed"
          />

          <StatCard
            number={99}
            suffix="%"
            title="Productivity"
          />

          <StatCard
            number={24}
            suffix="/7"
            title="Support"
          />

        </div>

      </div>

    </section>
  );
}

export default Statistics;