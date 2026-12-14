import axios from "axios";
import { X } from "lucide-react";
import { useState, useEffect } from "react";

function EditProfileModal({
  isOpen,
  onClose,
  fetchProfile,
  user,
}) {
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [name, setName] = useState("");
const [bio, setBio] = useState("");

 
useEffect(() => {
  if (isOpen) {
    setPreview(user?.profilePhoto || "");
    setName(user?.name || "");
    setBio(user?.bio || "");
  } else {
    setPhoto(null);
    setPreview("");
  }
}, [isOpen, user]);
  if (!isOpen) return null;

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleUpload = async (e) => {
  e.preventDefault();

  try {

    // 1. Name aur Bio update
    await axios.put(
      "http://localhost:5000/api/users/updateProfile",
      {
        name,
        bio,
      },
      {
        withCredentials: true,
      }
    );

    // 2. Agar photo select ki hai tabhi upload karo
    if (photo) {

      const formData = new FormData();

      formData.append("photo", photo);

      await axios.post(
        "http://localhost:5000/api/users/upload",
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

    }

    alert("Profile Updated Successfully");

    setPhoto(null);
    setPreview("");

    await fetchProfile();

    onClose();

  } catch (error) {

    console.log(error);

    alert(
      error.response?.data?.message ||
      "Update Failed"
    );

  }
};

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white rounded-3xl p-8 w-full max-w-md">

        <div className="flex justify-between items-center">

          <h2 className="text-2xl font-bold">
            Edit Profile
          </h2>

          <button onClick={onClose}>
            <X />
          </button>

        </div>

        <div className="mt-8 flex flex-col items-center">

          <img
            src={
              preview ||
              "https://i.pravatar.cc/150?img=5"
            }
            alt="Profile"
            className="w-28 h-28 rounded-full object-cover border-4 border-blue-500"
          />

          <input
            type="file"
            id="photo"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />

          <div className="mt-6 space-y-4">

  <input
    type="text"
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="Full Name"
    className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
  />

  <textarea
    rows="3"
    value={bio}
    onChange={(e) => setBio(e.target.value)}
    placeholder="Write your bio..."
    className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
  />

</div>


          <label
            htmlFor="photo"
            className="mt-6 px-5 py-3 bg-slate-200 rounded-xl cursor-pointer hover:bg-slate-300 transition"
          >
            Choose Image
          </label>

        </div>

        <div className="flex justify-end gap-4 mt-8">

          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl bg-gray-200 hover:bg-gray-300"
          >
            Cancel
          </button>

          <button
            onClick={handleUpload}
            className="px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
          >
            Save Changes
          </button>

        </div>

      </div>

    </div>
  );
}

export default EditProfileModal;