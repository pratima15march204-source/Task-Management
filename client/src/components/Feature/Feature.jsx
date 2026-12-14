import {
  ShieldCheck,
  Rocket,
  ChartColumn,
  Cloud,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

function Features() {
  return (
    <section className="py-24 bg-slate-50">

      <div className="max-w-7xl mx-auto px-8">

        <h1 className="text-5xl font-bold text-center">
          Why Choose
          <span className="text-blue-600">
            {" "}TaskForge?
          </span>
        </h1>

        <p className="text-center text-gray-500 mt-6 text-lg">
          Everything you need to organize your work and boost productivity.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          <FeatureCard
            icon={<Rocket size={34} />}
            title="Fast Performance"
            description="Create, update and manage tasks instantly with a smooth experience."
          />

          <FeatureCard
            icon={<ShieldCheck size={34} />}
            title="Secure Login"
            description="JWT Authentication keeps your account safe and secure."
          />

          <FeatureCard
            icon={<ChartColumn size={34} />}
            title="Analytics"
            description="Track your progress with beautiful charts and task statistics."
          />

          <FeatureCard
            icon={<Cloud size={34} />}
            title="Cloud Access"
            description="Access your tasks anytime from anywhere."
          />

        </div>

      </div>

    </section>
  );
}

export default Features;