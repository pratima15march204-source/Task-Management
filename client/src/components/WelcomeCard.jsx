import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

function WelcomeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-right from-blue-600 via-indigo-600 to-purple-600 rounded-3xl shadow-xl p-8 text-white flex flex-col md:flex-row items-center justify-between mb-8"
    >
      {/* Left Side */}
      <div>
        <h1 className="text-4xl font-bold mb-3">
          👋 Welcome Back, Pratima
        </h1>

        <p className="text-blue-100 text-lg">
          Stay organized, complete your tasks, and make today productive 🚀
        </p>

        <button className="mt-6 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition duration-300">
          View Tasks
        </button>
      </div>

      {/* Right Side */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          repeat: Infinity,
          duration: 3,
        }}
        className="mt-8 md:mt-0"
      >
        <div className="bg-white/20 backdrop-blur-lg rounded-full p-8">
          <Sparkles size={70} />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default WelcomeCard;