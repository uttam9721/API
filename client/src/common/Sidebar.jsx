
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  MdDashboard,
  MdFavorite,
  MdChat,
  MdPerson,
  MdSettings,
  MdLogout,
} from "react-icons/md";


const Sidebar = () => {
  const navigate = useNavigate();
  const menuItems = [
    { name: "Dashboard", path: "/", icon: <MdDashboard /> },
    { name: "Matches", path: "/matches", icon: <MdFavorite /> },
    { name: "Chats", path: "/chats", icon: <MdChat /> },
    { name: "Profile", path: "/profile", icon: <MdPerson /> },
    { name: "Settings", path: "/settings", icon: <MdSettings /> },
  ];

  return (
    <aside className="w-64 h-screen shrink-0 bg-white text-gray-900 flex flex-col border-r border-rose-100 px-5 py-7">

      {/* Logo */}
      <div className="px-3 mb-12">
        <h1 className="text-3xl font-extrabold tracking-wide text-gray-900">
          Laventra<span className="text-rose-700">.</span>
        </h1>
        <p className="text-xs text-gray-400 mt-2 tracking-widest">
          FIND YOUR CONNECTION
        </p>
      </div>

      {/* Menu Heading */}
      <p className="text-xs font-semibold text-gray-400 tracking-[3px] px-3 mb-5">
        MENU
      </p>

      {/* Menu Items */}
      <ul className="space-y-2.5 flex-1">
        {menuItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-rose-700 text-white shadow-md shadow-rose-700/20"
                    : "text-gray-600 hover:bg-rose-50 hover:text-rose-700"
                }`
              }
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.name}</span>

              <span className="ml-auto">
                {window.location.pathname === item.path && (
                  <span className="block w-2 h-2 rounded-full bg-white" />
                )}
              </span>
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Logout */}
      <div className="border-t border-rose-100 pt-6">
        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("userId");
            navigate("/login");
          }}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-gray-600 hover:bg-rose-50 hover:text-rose-700 transition-all cursor-pointer"
        >
          <MdLogout className="text-xl" />
          <span className="text-sm font-medium">Logout</span>
        </button>

        <div className="mt-7 px-3">
          <p className="text-xs text-gray-400">
            © 2026 Laventra
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
