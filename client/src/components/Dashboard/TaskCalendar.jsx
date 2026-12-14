import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function TaskCalendar() {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        Task Calendar
      </h2>

      <Calendar className="w-full border-none" />

    </div>
  );
}

export default TaskCalendar;