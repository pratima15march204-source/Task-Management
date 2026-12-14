import {
  LayoutDashboard,
  CheckSquare,
  User,
  Settings,
  LogOut,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="w-72 bg-slate-900 text-white p-6">

      <h1 className="text-3xl font-bold text-blue-400">
        TaskForge
      </h1>

      <nav className="mt-12 space-y-4">

        <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-blue-600">
          <LayoutDashboard size={20}/>
          Dashboard
        </button>

        <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 transition">
          <CheckSquare size={20}/>
          Tasks
        </button>

        <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 transition">
          <User size={20}/>
          Profile
        </button>

        <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 transition">
          <Settings size={20}/>
          Settings
        </button>

      </nav>

      <button className="absolute bottom-8 flex items-center gap-3 text-red-400">
        <LogOut />
        Logout
      </button>

    </aside>
  );
}

export default Sidebar;