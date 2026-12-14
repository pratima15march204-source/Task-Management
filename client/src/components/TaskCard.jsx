function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5">

      <h2 className="text-xl font-bold">
        {task.title}
      </h2>

      <p className="text-gray-600 mt-2">
        {task.description}
      </p>

      <div className="mt-4 space-y-2">

        <p>
          <span className="font-semibold">
            Status :
          </span>{" "}
          {task.status}
        </p>

        <p>
          <span className="font-semibold">
            Priority :
          </span>{" "}
          {task.priority}
        </p>

        <p>
          <span className="font-semibold">
            Due Date :
          </span>{" "}
          {new Date(task.dueDate).toLocaleDateString()}
        </p>

      </div>

      <div className="flex gap-4 mt-6">

        <button
          onClick={() => onEdit(task._id)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(task._id)}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskCard;