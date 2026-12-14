import { useState, useEffect } from "react";
import axios from "axios";
import { X } from "lucide-react";

function UpdateTaskModel({
  isOpen,
  onClose,
  tasks,
  fetchTasks,
    fetchDashboardStats,
}) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (tasks) {
      setFormData({
        title: tasks.title || "",
        description: tasks.description || "",
        priority: tasks.priority || "Medium",
        status: tasks.status || "Pending",
        dueDate: tasks.dueDate
          ? tasks.dueDate.substring(0, 10)
          : "",
      });
    }
  }, [tasks]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.description ||
      !formData.dueDate
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.put(
        `http://localhost:5000/api/task/update-task/${tasks._id}`,
        formData,
        {
          withCredentials: true,
        }
      );

      alert(res.data.message);

      if (fetchTasks) {
        await fetchTasks();
        await fetchDashboardStats();

      }

      onClose();

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl p-8">

        <div className="flex justify-between items-center">

          <h2 className="text-3xl font-bold">
            Update Task
          </h2>

          <button onClick={onClose}>
            <X />
          </button>

        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Task Title"
            className="w-full border rounded-xl p-4 outline-none"
          />

          <textarea
            rows="4"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full border rounded-xl p-4 outline-none resize-none"
          />

          <div className="grid grid-cols-2 gap-4">

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="border rounded-xl p-4"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="border rounded-xl p-4"
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">
                In Progress
              </option>
              <option value="Completed">
                Completed
              </option>
            </select>

          </div>

          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className="w-full border rounded-xl p-4"
          />

          <div className="flex justify-end gap-4">

            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-xl bg-gray-200 hover:bg-gray-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-300"
            >
              {loading
                ? "Updating..."
                : "Update Task"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default UpdateTaskModel;