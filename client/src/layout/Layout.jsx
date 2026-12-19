
import { Outlet } from "react-router-dom";
import Sidebar from "../common/Sidebar";
import { MdNotifications, MdSearch } from "react-icons/md";

const Layout = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-[#FFFBF7] text-gray-900">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Section */}
      <div className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">

        {/* Navbar */}
        <header className="h-20 bg-white border-b border-rose-100 flex items-center justify-between px-8 shrink-0">

          <div>
            <h2 className="text-xl font-semibold text-gray-900">Welcome Back!</h2>
            <p className="text-sm text-gray-500">
              Find your meaningful connection
            </p>
          </div>

          <div className="flex items-center gap-6">

            <button className="text-gray-500 hover:text-rose-700 transition">
              <MdSearch size={24} />
            </button>

            <button className="relative text-gray-500 hover:text-rose-700 transition">
              <MdNotifications size={24} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-600 rounded-full"></span>
            </button>

            <div className="w-10 h-10 rounded-full bg-rose-700 text-white flex items-center justify-center font-bold shadow-sm">
              U
            </div>

          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto no-scrollbar p-6 md:p-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default Layout;
