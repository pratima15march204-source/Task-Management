import { Pencil } from "lucide-react";
import { useState } from "react";
import EditProfileModal from "./EditProfileModal";
function ProfileCard({ user, fetchProfile }) {
             const [openModal, setOpenModal] = useState(false);
  console.log(user)
  
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 text-center">

  <img
  src={user?.profilePhoto || "https://i.pravatar.cc/150?img=5"}
  alt="Profile"
  className="w-24 h-24 rounded-full object-cover mx-auto"
/>
      <h2 className="text-2xl font-bold mt-4">
        {user?.name}
      </h2>

      <p className="text-gray-500 mt-2">
        {user?.email}
      </p>

      <button   onClick={() => setOpenModal(true)} className="mt-5 flex items-center justify-center gap-2 w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition">
        <Pencil size={18} />
        Edit Profile
      </button>
      <EditProfileModal
  isOpen={openModal}
  onClose={() => setOpenModal(false)}
  fetchProfile={fetchProfile}
/>

    </div>
  );
}

export default ProfileCard;