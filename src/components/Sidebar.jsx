import React from "react";
import {
  RiHome2Line,
  RiCalendarLine,
  RiListCheck2,
  RiBook2Line,
  RiLogoutBoxRLine,
  RiArrowLeftLine,
  RiUser3Line,
  RiArrowDownSLine,
} from "react-icons/ri";

const Sidebar = () => {
  return (
    <div className="w-72 h-full bg-black p-4 flex flex-col justify-between">
      {/* Card abu di dalam */}
      <div className="bg-zinc-900 rounded-2xl p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Logo */}
          <h1 className="text-2xl font-bold mb-8">
            <span className="bg-gradient-to-r from-purple-500 to-white bg-clip-text text-transparent">
              GRADIA
            </span>
          </h1>

          <nav className="space-y-4">
            {/* Dashboard */}
            <a
              href="/"
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-zinc-800 text-purple-400 font-medium"
            >
              <RiHome2Line size={20} /> Dashboard
            </a>

            {/* Calendar */}
            <a
              href="/calendar"
              className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-purple-400"
            >
              <RiCalendarLine size={20} /> Calendar
            </a>

            {/* Task Section */}
            <div>
              <p className="text-sm text-gray-400 mb-2 mt-4">Task</p>
              <a
                href="/tasks"
                className="flex items-center justify-between px-3 py-2 text-gray-300 hover:text-purple-400 rounded-lg"
              >
                <span className="flex items-center gap-3">
                  <RiListCheck2 size={20} /> My tasks
                </span>
                <RiArrowDownSLine size={16} />
              </a>
              <div className="ml-7 mt-2 space-y-2 text-sm text-gray-400 relative">
                {/* garis vertikal */}
                <div className="absolute left-0 top-0 h-full w-px bg-gray-600" />
                <a href="/tasks/today" className="block pl-4 hover:text-purple-400">
                  Due Today
                </a>
                <a href="/tasks/week" className="block pl-4 hover:text-purple-400">
                  This Week
                </a>
                <a href="/tasks/overdue" className="block pl-4 hover:text-purple-400">
                  Overdue
                </a>
              </div>
            </div>

            {/* University Section */}
            <div>
              <p className="text-sm text-gray-400 mb-2 mt-4">University things</p>
              <a
                href="/courses"
                className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-purple-400"
              >
                <RiBook2Line size={20} /> Courses
              </a>
              <a
                href="/presences"
                className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-purple-400"
              >
                <RiUser3Line size={20} /> Presences
              </a>
            </div>
          </nav>
        </div>

        {/* Footer buttons */}
        <div className="space-y-3 mt-8">
          <button className="flex items-center gap-3 text-gray-400 hover:text-white w-full px-3 py-2 rounded-lg">
            <RiArrowLeftLine size={20} /> Back
          </button>
          <button className="flex items-center gap-3 text-red-400 hover:text-red-500 w-full px-3 py-2 rounded-lg">
            <RiLogoutBoxRLine size={20} /> Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
