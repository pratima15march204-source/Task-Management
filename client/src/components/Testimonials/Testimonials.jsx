import TestimonialCard from "./TestimonialCard";

function Testimonials() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-8">

        <h1 className="text-5xl font-bold text-center">
          What Our Users Say
        </h1>

        <p className="text-gray-500 text-center mt-5">
          Thousands of users trust TaskForge every day.
        </p>

        <div className="grid lg:grid-cols-3 gap-8 mt-16">

          <TestimonialCard
            image="https://i.pravatar.cc/150?img=12"
            name="Rahul Sharma"
            role="Frontend Developer"
            review="TaskForge completely changed how I organize my daily work. It is fast and beautiful."
          />

          <TestimonialCard
            image="https://i.pravatar.cc/150?img=24"
            name="Priya Verma"
            role="UI Designer"
            review="The dashboard is clean, modern and very easy to use. Highly recommended!"
          />

          <TestimonialCard
            image="https://i.pravatar.cc/150?img=32"
            name="Amit Patel"
            role="MERN Developer"
            review="The best task management app I have used for personal projects."
          />

        </div>

      </div>

    </section>
  );
}

export default Testimonials;