import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import MainContent from "./MainContent";
import { useState, useEffect } from "react";
    
import axios from "axios";

function DashboardLayout() {

  const [user, setUser] = useState(null);
  const [openProfile, setOpenProfile] = useState(false);


  
  const fetchProfile = async () => {
  try {
    const res = await axios.get(
      "http://localhost:5000/api/users/profile",
      {
        withCredentials: true,
      }
    );
        console.log(res.data.user);
    setUser(res.data.user);

  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  fetchProfile();
}, []);

  return (
    <div className="min-h-screen flex bg-slate-100">

      {/* Left Sidebar */}
      <Sidebar />

      {/* Right Area */}
      <div className="flex-1 flex flex-col">

        <Topbar user={user}
        fetchProfile={fetchProfile}
         openProfile={openProfile}
    setOpenProfile={setOpenProfile} />

        <div className="flex flex-1">

          {/* Main Content */}
          <main className="flex-1 p-8 overflow-y-auto">
            <MainContent user={user} />
          </main>

          {/* Right Sidebar */}
         
        </div>

      </div>

    </div>
  );
}

export default DashboardLayout;