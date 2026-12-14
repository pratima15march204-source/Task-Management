import WelcomeCard from "./WelcomeCard";
import StatsCards from "./StatsCard";
import TaskToolbar from "./TaskToolbar";
import TaskGrid from "./TaskGrid";
import TaskChart from "./TaskChart";
import TaskCalendar from "./TaskCalendar";


import { useState, useEffect } from "react";


    
import axios from "axios";

function MainContent({user}) {
  
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
const [stats, setStats] = useState({
  totalTasks: 0,
  pendingTasks: 0,
  inProgressTasks: 0,
  completedTasks: 0,
});
 const fetchTasks = async (searchText = "") => {
  try {
    const res = await axios.get(
      "http://localhost:5000/api/task/get-all-task",
      {
      params: {
  search: searchText,
  status: status,
  priority: priority,
},
        withCredentials: true,
      }
    );

    setTasks(res.data.tasks);

  } catch (error) {
    console.log(error);
  }
};

const fetchDashboardStats = async () => {
  try {
    const res = await axios.get(
      "http://localhost:5000/api/task/dashboard-stats",
      {
        withCredentials: true,
      }
    );

    setStats(res.data.stats);

  } catch (error) {
    console.log(error);
  }
};
 
useEffect(() => {
  fetchTasks(search);
  fetchDashboardStats();
}, [search, status, priority]);
  return (
    <main className="flex-1 p-8 bg-slate-100">

      <WelcomeCard />

      <StatsCards stats={stats} />

      <TaskChart stats={stats} />

<TaskCalendar />

   <TaskToolbar
  fetchTasks={fetchTasks}
    fetchDashboardStats={fetchDashboardStats}
  search={search}
  setSearch={setSearch}
  status={status}
  setStatus={setStatus}
  priority={priority}
  setPriority={setPriority}
/>
      <TaskGrid tasks={tasks}
       fetchTasks={fetchTasks}
        fetchDashboardStats={fetchDashboardStats} />

       

    </main>
  );
}
 
export default MainContent;