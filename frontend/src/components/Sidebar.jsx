import { useState } from "react";

import {
  FaHome,
  FaWallet,
  FaChartPie,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar({
  handleLogout,
  closeSidebar,
}) {

  const [active, setActive] =
    useState("Dashboard");

  return (

    <div className="w-64 min-h-screen bg-[#111827] text-white p-6 shadow-xl">

      {/* LOGO */}

      <h1 className="text-3xl font-bold mb-10 text-cyan-400">
        💰 Finance AI
      </h1>

      {/* MENU */}

      <ul className="space-y-4">

        {/* DASHBOARD */}

       
       <li
         onClick={() => {

         setActive("Dashboard");

         document
        .getElementById("dashboard")
         ?.scrollIntoView({
        behavior: "smooth",
        });

        closeSidebar();

        }}

          className={`flex items-center gap-3 cursor-pointer transition p-3 rounded-xl

          ${
            active === "Dashboard"
              ? "bg-cyan-500 text-white shadow-lg"
              : "hover:bg-gray-700 hover:text-cyan-400"
          }`}
        >
          <FaHome />

          <span>Dashboard</span>
        </li>

        {/* TRANSACTIONS */}

        
        <li
          onClick={() => {

          setActive("Transactions");

          document
          .getElementById("transactions")
          ?.scrollIntoView({
          behavior: "smooth",
         });

         closeSidebar();

         }}

          className={`flex items-center gap-3 cursor-pointer transition p-3 rounded-xl

          ${
            active === "Transactions"
              ? "bg-cyan-500 text-white shadow-lg"
              : "hover:bg-gray-700 hover:text-cyan-400"
          }`}
        >
          <FaWallet />

          <span>Transactions</span>
        </li>

        {/* ANALYTICS */}

        
<li
  onClick={() => {

    setActive("Analytics");

    document
      .getElementById("analytics")
      ?.scrollIntoView({
        behavior: "smooth",
      });

    closeSidebar();

  }}

          className={`flex items-center gap-3 cursor-pointer transition p-3 rounded-xl

          ${
            active === "Analytics"
              ? "bg-cyan-500 text-white shadow-lg"
              : "hover:bg-gray-700 hover:text-cyan-400"
          }`}
        >
          <FaChartPie />

          <span>Analytics</span>
        </li>

        {/* LOGOUT */}

        <li
          onClick={handleLogout}

          className="flex items-center gap-3 hover:bg-red-500 hover:text-white cursor-pointer transition p-3 rounded-xl mt-10"
        >
          <FaSignOutAlt />

          <span>Logout</span>
        </li>

      </ul>

    </div>

  );
}

export default Sidebar;