import { X, Pencil } from "lucide-react";

function ProfileModal({
  isOpen,
  onClose,
  user,
  onEdit,
}) {

  if (!isOpen) return null;

  return (

    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white rounded-3xl w-420px p-8 relative">

        <button
          onClick={onClose}
          className="absolute top-5 right-5"
        >
          <X />
        </button>

        <div className="flex flex-col items-center">

          <img
            src={
              user?.profilePhoto ||
              "https://i.pravatar.cc/150?img=5"
            }
            className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
          />

          <h2 className="text-3xl font-bold mt-5">
            {user?.name}
          </h2>

          <p className="-text-gray-500 mt-1">
            {user?.email}
          </p>

          <p className="text-center text-gray-600 mt-5">
            {user?.bio || "No bio added yet."}
          </p>

          <button
            onClick={onEdit}
            className="mt-8 flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
          >
            <Pencil size={18}/>
            Edit Profile
          </button>

        </div>

      </div>

    </div>

  );
}

export default ProfileModal;