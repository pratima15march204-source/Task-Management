import TaskCard from "./TaskCard";
import EmptyState from "./EmptyState";
import { useState } from "react";
import axios from "axios";
import UpdateTaskModel from "./UpdateTaskModel";

function TaskGrid({
  tasks,
  fetchTasks,
  fetchDashboardStats,
}) {
  const [selectedTask, setSelectedTask] = useState(null);
  const [openEditModal, setOpenEditModal] = useState(false);

  const [deleteModal, setDeleteModal] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  // Open Delete Modal
  const handleDelete = (task) => {
    setTaskToDelete(task);
    setDeleteModal(true);
  };

  // Confirm Delete
  const confirmDelete = async () => {
    try {
      const res = await axios.delete(
        `http://localhost:5000/api/task/delete-task/${taskToDelete._id}`,
        {
          withCredentials: true,
        }
      );

      alert(res.data.message);

      fetchTasks();

      if (fetchDashboardStats) {
        fetchDashboardStats();
      }

      setDeleteModal(false);
      setTaskToDelete(null);

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Failed to delete task"
      );
    }
  };

  return (
    <>
      {/* Delete Confirmation Modal */}

      {deleteModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

          <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl">

            <h2 className="text-2xl font-bold text-red-600">
              Delete Task
            </h2>

            <p className="mt-4 text-gray-600">
              Are you sure you want to delete this task?
            </p>

            <p className="text-sm text-gray-400 mt-2">
              This action cannot be undone.
            </p>

            <div className="flex justify-end gap-4 mt-8">

              <button
                onClick={() => {
                  setDeleteModal(false);
                  setTaskToDelete(null);
                }}
                className="px-6 py-3 rounded-xl bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="px-6 py-3 rounded-xl bg-red-600 text-white hover:bg-red-700"
              >
                Delete
              </button>

            </div>

          </div>

        </div>
      )}

      <section className="mt-10">

        <h2 className="text-3xl font-bold mb-6">
          Recent Tasks
        </h2>

        {tasks.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                tasks={task}
                onEdit={(task) => {
                  setSelectedTask(task);
                  setOpenEditModal(true);
                }}
                onDelete={handleDelete}
              />
            ))}

          </div>
        )}

        <UpdateTaskModel
          isOpen={openEditModal}
          onClose={() => setOpenEditModal(false)}
          tasks={selectedTask}
          fetchTasks={fetchTasks}
          fetchDashboardStats={fetchDashboardStats}
        />

      </section>
    </>
  );
}

export default TaskGrid;