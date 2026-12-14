import { CheckCircle2, Clock3, LoaderCircle } from "lucide-react";
import { motion } from "framer-motion";

function DashboardPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-lg"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">
          Dashboard
        </h2>

        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          P
        </div>
      </div>

      {/* Stats */}

      <div className="grid grid-cols-2 gap-4 mb-6">

        <div className="bg-blue-50 rounded-xl p-4">
          <p className="text-gray-500 text-sm">
            Total Tasks
          </p>

          <h2 className="text-3xl font-bold text-blue-600">
            24
          </h2>
        </div>

        <div className="bg-green-50 rounded-xl p-4">
          <p className="text-gray-500 text-sm">
            Completed
          </p>

          <h2 className="text-3xl font-bold text-green-600">
            18
          </h2>
        </div>

      </div>

      {/* Recent Tasks */}

      <div className="space-y-4">

        <div className="flex justify-between items-center bg-gray-50 rounded-xl p-4">

          <div className="flex items-center gap-3">

            <CheckCircle2 className="text-green-500" />

            <div>

              <h3 className="font-semibold">
                Design Dashboard
              </h3>

              <p className="text-sm text-gray-500">
                Completed
              </p>

            </div>

          </div>

        </div>

        <div className="flex justify-between items-center bg-gray-50 rounded-xl p-4">

          <div className="flex items-center gap-3">

            <LoaderCircle className="text-orange-500" />

            <div>

              <h3 className="font-semibold">
                Build API
              </h3>

              <p className="text-sm text-gray-500">
                In Progress
              </p>

            </div>

          </div>

        </div>

        <div className="flex justify-between items-center bg-gray-50 rounded-xl p-4">

          <div className="flex items-center gap-3">

            <Clock3 className="text-red-500" />

            <div>

              <h3 className="font-semibold">
                Deploy Project
              </h3>

              <p className="text-sm text-gray-500">
                Pending
              </p>

            </div>

          </div>

        </div>

      </div>
    </motion.div>
  );
}

export default DashboardPreview;