import { motion } from "framer-motion";

function WelcomeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .5 }}
      className="bg-gradient-to-right from-blue-600 to-indigo-600 rounded-3xl p-8 text-white shadow-xl"
    >
      <h1 className="text-4xl font-bold text-black">
        Welcome Back 👋
      </h1>

      <p className="mt-3 text-blue-600 font-bold">
        Let's organize your day and finish your tasks efficiently.
      </p>
    </motion.div>
  );
}

export default WelcomeCard;