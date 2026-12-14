import { Plus, Search } from "lucide-react";
import { useState } from "react";
import CreateTaskModal from "./CreateTaskModel";
function TaskToolbar({ fetchTasks, fetchDashboardStats, search,
  setSearch, status,
  setStatus ,priority,
  setPriority, }) {


const [openModal, setOpenModal] = useState(false);

  return (
    <div className="flex flex-col lg:flex-row justify-between items-center gap-4 mt-10">

      <div className="flex items-center bg-white rounded-xl shadow px-4 py-3 w-full lg:w-96">

        <Search size={20} />

       <input
  type="text"
  placeholder="Search tasks..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="ml-3 outline-none w-full"
/>

<select
  value={status}
  onChange={(e) => setStatus(e.target.value)}
  className="bg-white px-4 py-3 rounded-xl shadow outline-none"
>
  <option value="All">All</option>
  <option value="Pending">Pending</option>
  <option value="In Progress">In Progress</option>
  <option value="Completed">Completed</option>
</select>
<select
  value={priority}
  onChange={(e) => setPriority(e.target.value)}
  className="bg-white px-4 py-3 rounded-xl shadow outline-none"
>
  <option value="All">All Priority</option>
  <option value="High">High</option>
  <option value="Medium">Medium</option>
  <option value="Low">Low</option>
</select>

      </div>

     <button
  onClick={() => setOpenModal(true)}
  className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl"
>
  + Create Task
</button>
<CreateTaskModal
   isOpen={openModal}
   onClose={() => setOpenModal(false)}
   fetchTasks={fetchTasks}
     fetchDashboardStats={fetchDashboardStats}
/>
    </div>
  );
}

export default TaskToolbar;