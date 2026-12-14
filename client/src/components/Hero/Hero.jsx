import { ArrowRight, PlayCircle } from "lucide-react";
import { motion } from "framer-motion";


function Hero() {
  return (
    <section className="bg-gradient-to-bottom-to-right from-blue-50 via-white to-indigo-50 min-h-screen">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center px-8 py-20">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
        >

          <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
            🚀 Smart Task Management
          </span>

          <h1 className="text-6xl font-black leading-tight mt-8">

            Organize Your

            <br />

            Work

            <span className="text-blue-600">
              {" "}Smarter
            </span>

          </h1>

          <p className="mt-8 text-gray-500 text-lg leading-8">

            TaskForge helps you organize projects,
            complete tasks faster,
            collaborate efficiently and stay productive every day.

          </p>

          <div className="flex gap-6 mt-10">

            <button className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl transition">

              Get Started

              <ArrowRight size={20} />

            </button>

            <button className="flex items-center gap-3 border px-8 py-4 rounded-xl hover:bg-gray-100 transition">

              <PlayCircle size={22} />

              Watch Demo

            </button>

          </div>

        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .9 }}
          className="relative"
        >
           

          <div className="bg-white rounded-3xl shadow-2xl p-8">

            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900"
              alt="dashboard"
              className="rounded-2xl"
            />

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;