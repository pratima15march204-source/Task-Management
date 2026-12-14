import { motion } from "framer-motion";

function FeatureCard({ icon, title, description }) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl duration-300 border border-gray-100"
    >
      <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 mb-6">
        {icon}
      </div>

      <h2 className="text-2xl font-bold mb-4">
        {title}
      </h2>

      <p className="text-gray-500 leading-7">
        {description}
      </p>
    </motion.div>
  );
}

export default FeatureCard;