import { Bell } from "lucide-react";
import { useState } from "react";
import ProfileMenu from "./ProfileMenu";

function Topbar({ user,  openProfile,
  setOpenProfile,  fetchProfile}) {
  

  console.log(user);
  console.log(user?.profilePhoto);

  return (
    <header className="bg-white shadow px-8 py-5 flex justify-between items-center">

      <div></div>

      <div className="flex items-center gap-6">

        <Bell className="cursor-pointer" />

        <div className="relative">

          <img
            src={user?.profilePhoto || "https://i.pravatar.cc/150?img=5"}
            alt="Profile"
            onClick={() => setOpenProfile(!openProfile)}
            className="w-10 h-10 rounded-full object-cover border-2 border-blue-500 cursor-pointer"
          />

          <ProfileMenu
  isOpen={openProfile}
  onClose={() => setOpenProfile(false)}
  user={user}
    fetchProfile={fetchProfile}
/>

         
        </div>

      </div>

    </header>
  );
}

export default Topbar;