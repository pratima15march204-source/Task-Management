import { useEffect, useState } from "react";
import api from "../../services/api";

function Profile() {

  const [user, setUser] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    getProfile();
  }, []);

  const getProfile = async () => {
    try {

      const response = await api.get("/users/profile");

      setUser(response.data.user);

    } catch (error) {
      alert(error.response?.data?.message || "Profile Fetch Failed");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-lg w-450px">

        <h1 className="text-3xl font-bold text-center mb-8">
          My Profile
        </h1>

        <div className="space-y-5">

          <div>
            <label className="font-semibold">Name</label>

            <input
              type="text"
              value={user.name}
              readOnly
              className="w-full border p-3 rounded-lg mt-2"
            />
          </div>

          <div>
            <label className="font-semibold">Email</label>

            <input
              type="email"
              value={user.email}
              readOnly
              className="w-full border p-3 rounded-lg mt-2"
            />
          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;