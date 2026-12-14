import { motion } from "framer-motion";
import { Star } from "lucide-react";

function TestimonialCard({ image, name, role, review }) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8"
    >
      <div className="flex items-center gap-4">

        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-full object-cover"
        />

        <div>

          <h2 className="font-bold text-xl">
            {name}
          </h2>

          <p className="text-gray-500">
            {role}
          </p>

        </div>

      </div>

      <div className="flex gap-1 mt-5 text-yellow-400">
        <Star fill="currentColor" size={20}/>
        <Star fill="currentColor" size={20}/>
        <Star fill="currentColor" size={20}/>
        <Star fill="currentColor" size={20}/>
        <Star fill="currentColor" size={20}/>
      </div>

      <p className="text-gray-600 mt-5 leading-7">
        "{review}"
      </p>

    </motion.div>
  );
}

export default TestimonialCard;