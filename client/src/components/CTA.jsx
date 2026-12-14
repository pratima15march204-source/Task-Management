import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="bg-blue-600 py-20">
      <div className="max-w-5xl mx-auto px-8 text-center">

        <h2 className="text-5xl font-bold text-white mb-6">
          Ready to Boost Your Productivity?
        </h2>

        <p className="text-blue-100 text-lg mb-10">
          Join TaskForge today and organize your work,
          manage deadlines, and achieve more every day.
        </p>

        <div className="flex justify-center gap-5">

          <Link
            to="/register"
            className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition"
          >
            Login
          </Link>

        </div>

      </div>
    </section>
  );
}

export default CTA;