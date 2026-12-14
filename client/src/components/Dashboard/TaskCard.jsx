import {
  Calendar,
  Pencil,
  Trash2,
  CheckCircle,
  Flag,
} from "lucide-react";

function TaskCard({ tasks, onEdit, onDelete }) {

const today = new Date();
today.setHours(0, 0, 0, 0);

const dueDate = new Date(tasks.dueDate);
dueDate.setHours(0, 0, 0, 0);

const diffDays = Math.ceil(
  (dueDate - today) / (1000 * 60 * 60 * 24)
);

let dueMessage = "";
let dueColor = "";

if (diffDays < 0) {
  dueMessage = `Overdue by ${Math.abs(diffDays)} day${
    Math.abs(diffDays) > 1 ? "s" : ""
  }`;
  dueColor = "bg-red-100 text-red-600";
} else if (diffDays === 0) {
  dueMessage = "Due Today";
  dueColor = "bg-orange-100 text-orange-600";
} else if (diffDays === 1) {
  dueMessage = "Due Tomorrow";
  dueColor = "bg-blue-100 text-blue-600";
} else {
  dueMessage = `Due in ${diffDays} days`;
  dueColor = "bg-green-100 text-green-600";
}
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 overflow-hidden">

      {/* Header */}
      <div className="flex justify-between items-start gap-4">

        <h2 className="flex-1 text-xl font-bold text-slate-800 break-words line-clamp-2">
          {tasks.title}
        </h2>

        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap
          ${
            tasks.priority === "High"
              ? "bg-red-100 text-red-600"
              : tasks.priority === "Medium"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {tasks.priority}
        </span>

      </div>

      {/* Description */}

      <p className="mt-5 text-slate-600 leading-7 break-words line-clamp-4">
        {tasks.description}
      </p>

      {/* Status */}

      <div className="mt-5 flex items-center gap-3">

        <Flag size={18} className="text-blue-500" />

        <span
          className={`px-3 py-1 rounded-full text-sm font-medium
          ${
            tasks.status === "Completed"
              ? "bg-green-100 text-green-700"
              : tasks.status === "Pending"
              ? "bg-red-100 text-red-600"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {tasks.status}
        </span>

      </div>

      {/* Footer */}

      <div className="mt-6 pt-5 border-t border-slate-200 flex justify-between items-center">

        {/* Due Date */}

       <div className="flex items-center gap-2">

  <Calendar size={18} />

  <span className="text-gray-600 text-sm">
    {new Date(tasks.dueDate).toLocaleDateString()}
  </span>

 <span
  className={`px-2 py-1 rounded-full text-xs font-semibold ${dueColor}`}
>
  {dueMessage}
</span>
</div>
        {/* Action Buttons */}

        <div className="flex items-center gap-2">

          <button
            className="w-10 h-10 rounded-xl bg-green-100 hover:bg-green-200 transition flex items-center justify-center"
          >
            <CheckCircle
              size={20}
              className="text-green-600"
            />
          </button>

          <button
            onClick={() => onEdit(tasks)}
            className="w-10 h-10 rounded-xl bg-blue-100 hover:bg-blue-200 transition flex items-center justify-center"
          >
            <Pencil
              size={20}
              className="text-blue-600"
            />
          </button>

          <button
            onClick={() => onDelete && onDelete(tasks)}
            className="w-5 h-5 rounded-xl bg-red-100 hover:bg-red-200 transition flex items-center justify-center "
          >
            <Trash2
              size={20}
              className="text-red-600"
            />
          </button>

        </div>

      </div>

    </div>
  );
}

export default TaskCard;