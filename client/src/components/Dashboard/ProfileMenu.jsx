import { X, Settings, LogOut, User, Pencil } from "lucide-react";
import { useState } from "react";
import EditProfileModal from "./EditProfileModal";
import ProfileModal from "./ProfileModal";

function ProfileMenu({
  isOpen,
  onClose,
  user,
   fetchProfile
}) {


const [openEditModal, setOpenEditModal] = useState(false);
const [openProfileModal, setOpenProfileModal] = useState(false);
  if (!isOpen) return null;

  return (
    <>
      {/* Background */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/20 z-40"
      />

      {/* Menu */}
     <div
  className={`fixed top-20 right-6 w-80 bg-white rounded-3xl shadow-2xl z-50 overflow-hidden
  transition-all duration-300 origin-top-right
  ${
    isOpen
      ? "opacity-100 scale-100"
      : "opacity-0 scale-95 pointer-events-none"
  }`}
>

        <div className="p-6 text-center border-b">

          <img
            src={user?.profilePhoto || "https://i.pravatar.cc/150?img=5"}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-blue-500"
          />

          <h2 className="text-xl font-bold mt-4">
            {user?.name}
          </h2>

          <p className="text-gray-500 mt-1">
            {user?.email}
          </p>

          <p className="text-sm text-blue-600 mt-2">
  MERN Stack Developer 🚀
</p>

        </div>

      <div className="p-4 space-y-2">
<button
  onClick={() => {
    setOpenProfileModal(true);
    onClose(); // Profile menu band ho jayega
  }}
  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-100 transition"
>
  <User size={20} />
  <span>My Profile</span>
</button>

  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-100 transition">
    <Settings size={20} />
    <span>Settings</span>
  </button>

  <hr className="my-2" />

  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition">
    <LogOut size={20} />
    <span>Logout</span>
  </button>

</div>
      </div>

      <EditProfileModal
  isOpen={openEditModal}
  onClose={() => setOpenEditModal(false)}
  user={user}
   fetchProfile={fetchProfile}
/>

<ProfileModal
  isOpen={openProfileModal}
  onClose={() => setOpenProfileModal(false)}
  user={user}
  onEdit={() => {
    setOpenProfileModal(false);
    setOpenEditModal(true);
  }}
/>

    </>
    

    
  );
}

export default ProfileMenu;