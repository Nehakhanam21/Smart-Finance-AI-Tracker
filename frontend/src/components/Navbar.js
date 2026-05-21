
import {
  FaBell,
  FaSearch,
  FaUserCircle,
  FaMoon,
  FaSun,
} from "react-icons/fa";

import { useEffect, useState } from "react";

function Navbar({
  handleLogout,
  setTransactions,
  darkMode,
  setDarkMode,
}) {

  const [showProfile, setShowProfile] =
    useState(false);

  const [showNotifications, setShowNotifications] =
    useState(false);

  const [profile, setProfile] = useState({});

  // FETCH PROFILE
  useEffect(() => {

    fetch(
      "http://127.0.0.1:8000/api/profile/",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    )
      .then((res) => res.json())
      .then((data) => setProfile(data));

  }, []);

  // SEARCH
  const handleSearch = async (e) => {

    const value = e.target.value;

    const response = await fetch(
      "http://127.0.0.1:8000/api/transactions/",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    const data = await response.json();

    const filtered = data.filter((item) =>
      item.title
        .toLowerCase()
        .includes(value.toLowerCase())
    );

    setTransactions(filtered);
  };

  const notifications = [

    `Welcome back, ${
      localStorage.getItem("username") || "User"
    } 👋`,

    `Today: ${new Date().toLocaleDateString()}`,

    darkMode
      ? "Dark mode enabled 🌙"
      : "Light mode enabled ☀️",

    "Finance dashboard synced ✅",

  ];

  return (

    <div
      className={
        darkMode

          ? "flex justify-between items-center mb-8 backdrop-blur-lg bg-white/10 border border-white/10 p-4 rounded-2xl shadow-xl text-white"

          : "flex justify-between items-center mb-8 bg-white border border-gray-200 p-4 rounded-2xl shadow-xl text-black"
      }
    >

      {/* LEFT */}
      <div>

        <h1 className="text-3xl font-bold">
          💰 Finance Dashboard
        </h1>

      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4 relative">

        {/* SEARCH */}
        <div
          className={
            darkMode

              ? "flex items-center bg-[#1e293b] px-4 py-2 rounded-xl"

              : "flex items-center bg-gray-100 px-4 py-2 rounded-xl"
          }
        >

          <FaSearch className="text-gray-400 mr-2" />

          <input
            type="text"
            placeholder="Search..."
            onChange={handleSearch}

            className={
              darkMode

                ? "bg-transparent outline-none text-white placeholder-gray-400"

                : "bg-transparent outline-none text-black placeholder-gray-500"
            }
          />

        </div>

        {/* DARK MODE */}
        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }

          className={
            darkMode

              ? "bg-[#1e293b] p-3 rounded-xl hover:bg-[#334155] transition"

              : "bg-gray-100 p-3 rounded-xl hover:bg-gray-200 transition"
          }
        >

          {darkMode
            ? <FaMoon />
            : <FaSun />
          }

        </button>

        {/* NOTIFICATION */}
        <div className="relative">

          <button
            title="Notifications"

            onClick={() =>
              setShowNotifications(!showNotifications)
            }

            className={
              darkMode

                ? "bg-[#1e293b] p-3 rounded-xl hover:bg-[#334155] relative transition"

                : "bg-gray-100 p-3 rounded-xl hover:bg-gray-200 relative transition"
            }
          >

            <FaBell />

            {/* RED DOT */}
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>

          </button>

          {/* DROPDOWN */}
          {showNotifications && (

            <div
              className={
                darkMode

                  ? "absolute right-0 mt-3 w-72 bg-[#1e293b] text-white rounded-2xl shadow-2xl p-5 z-50 border border-gray-700"

                  : "absolute right-0 mt-3 w-72 bg-white text-black rounded-2xl shadow-2xl p-5 z-50"
              }
            >

              <h2 className="text-lg font-bold mb-4">
                Notifications
              </h2>

              <div className="space-y-3 text-sm">

                {notifications.map((note, index) => (

                  <div
                    key={index}

                    className={
                      darkMode

                        ? "bg-[#334155] p-3 rounded-xl"

                        : "bg-gray-100 p-3 rounded-xl"
                    }
                  >

                    {note}

                  </div>

                ))}

              </div>

            </div>

          )}

        </div>

        {/* PROFILE */}
        <div className="relative">

          <button
            onClick={() =>
              setShowProfile(!showProfile)
            }

            className={
              darkMode

                ? "bg-[#1e293b] p-3 rounded-xl hover:bg-[#334155] transition"

                : "bg-gray-100 p-3 rounded-xl hover:bg-gray-200 transition"
            }
          >

            <FaUserCircle size={22} />

          </button>

          {/* DROPDOWN */}
          {showProfile && (

            <div
              className={
                darkMode

                  ? "absolute right-0 mt-3 w-64 bg-[#1e293b] text-white rounded-2xl shadow-2xl p-5 z-50 border border-gray-700"

                  : "absolute right-0 mt-3 w-64 bg-white text-black rounded-2xl shadow-2xl p-5 z-50"
              }
            >

              <div className="flex flex-col items-center">

                <img
                  src={
                    localStorage.getItem("profileImage") ||

                    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  }

                  alt="profile"

                  className="w-20 h-20 rounded-full object-cover border-4 border-blue-500"
                />

                <h2 className="text-xl font-bold mt-3">

                  {localStorage.getItem("username")}

                </h2>

                <p
                  className={
                    darkMode
                      ? "text-gray-400 text-sm"
                      : "text-gray-500 text-sm"
                  }
                >

                  {localStorage.getItem("email")}

                </p>

                <button
                  onClick={handleLogout}

                  className="mt-5 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl w-full transition"
                >

                  Logout

                </button>

              </div>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default Navbar;