import { NavLink } from "react-router-dom";
import { Bell, ChevronDown } from "lucide-react";
import api from "../services/api";


function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg shadow-sm border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <h1 className="text-3xl font-extrabold text-blue-600">
          TaskForge
        </h1>

        {/* Center Menu */}
        <div className="hidden md:flex gap-10 font-medium">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">

          <button className="relative">
            <Bell size={22} />
            <span className="absolute -top-2 -right-2 h-2 w-2 bg-red-500 rounded-full"></span>
          </button>

          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
            className="w-11 h-11 rounded-full border-2 border-blue-500"
          />

          <div className="hidden md:block">
            <h3 className="font-semibold">Pratima Singh</h3>
            <p className="text-sm text-gray-500">
              MERN Developer
            </p>
          </div>

          <ChevronDown size={18} />

        </div>

      </div>
    </nav>
  );
}

export default Navbar;