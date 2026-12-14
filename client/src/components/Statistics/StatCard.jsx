import { motion } from "framer-motion";


function StatCard({ number, suffix, title }) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.04,
      }}
      className="bg-white rounded-3xl shadow-xl p-8 text-center"
    >
      <h1 className="text-5xl font-bold text-blue-600">
       {number}{suffix}
      </h1>

      <p className="mt-4 text-gray-500">
        {title}
      </p>
    </motion.div>
  );
}

export default StatCard;