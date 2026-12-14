import { Calendar } from "lucide-react";

function CalendarCard() {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">

      <div className="flex items-center gap-3 mb-4">
        <Calendar className="text-blue-600" />
        <h2 className="font-bold text-xl">
          Today's Date
        </h2>
      </div>

      <p className="text-gray-500">
        25 July 2026
      </p>

    </div>
  );
}

export default CalendarCard;