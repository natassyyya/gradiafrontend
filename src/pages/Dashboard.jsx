import React from "react";
import { RiFileList3Line, RiTimeLine } from "react-icons/ri";
import { FiArrowUpRight } from "react-icons/fi";

export default function Dashboard() {
  // ====== PROGRESS CONFIG ======
  const progress = 60; // %
  const R = 80;
  const CX = 110;
  const CY = 110;
  const trackLen = Math.PI * R;
  const dashArray = trackLen.toFixed(2);
  const dashOffset = (trackLen * (1 - progress / 100)).toFixed(2);

  const endAngle = Math.PI * (1 - progress / 100);
  const endX = CX + R * Math.cos(endAngle);
  const endY = CY - R * Math.sin(endAngle);

  return (
    <div className="p-6 space-y-6 bg-black min-h-screen text-white">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold">Welcome in, Abdee Alamsyah</h1>
        <p className="text-gray-400 text-sm">
          Track your learning progress, courses and tasks for today
        </p>
      </div>

      {/* GRID MAIN */}
      <div className="grid grid-cols-3 gap-6">
        {/* LEFT COLUMN (col-span-2) */}
        <div className="col-span-2 space-y-6">
          {/* Row 1 */}
          <div className="grid grid-cols-2 gap-6">
            {/* Due Today */}
            <div className="bg-zinc-950 rounded-xl shadow p-4 h-[220px] flex flex-col">
              <div className="flex justify-between items-center mb-3">
                <h2 className="font-semibold">Due Today</h2>
                <div className="w-7 h-7 rounded-full border border-white flex items-center justify-center cursor-pointer">
                  <FiArrowUpRight className="text-white" />
                </div>
              </div>
              <div className="space-y-3 overflow-y-auto pr-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-zinc-900 p-3 rounded-lg flex items-center gap-3"
                  >
                    <RiFileList3Line className="text-purple-400 text-xl" />
                    <div className="flex-1">
                      <h3 className="font-medium">Penilaian Harian 4</h3>
                      <p className="text-gray-400 text-sm">Jarkom</p>
                      <span className="text-xs text-green-400 bg-green-900 px-2 py-1 rounded">
                        Low
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Courses Today */}
            <div className="bg-zinc-950 rounded-xl shadow p-4 h-[220px] flex flex-col">
              <div className="flex justify-between items-center mb-3">
                <h2 className="font-semibold">Courses Today</h2>
                <div className="w-7 h-7 rounded-full border border-white flex items-center justify-center cursor-pointer">
                  <FiArrowUpRight className="text-white" />
                </div>
              </div>
              <div className="flex space-x-4 overflow-x-auto scrollbar-hide">
                <div className="min-w-[240px] bg-zinc-900 p-3 rounded-lg flex flex-col justify-between">
                  <div>
                    <p className="text-sm text-gray-400 flex items-center gap-1">
                      <RiTimeLine className="text-purple-400" />
                      08.30 - 10.30
                    </p>
                    <h3 className="font-medium">Rekayasa Perangkat Lunak</h3>
                    <p className="text-sm text-gray-400">Rek - 303</p>
                    <p className="text-sm text-gray-400">Aulia Dwi Utomo</p>
                  </div>
                  <div className="border-t border-gray-700 mt-2 pt-2">
                    <span className="text-xs text-yellow-400 bg-yellow-900 px-2 py-1 rounded">
                      On Going
                    </span>
                  </div>
                </div>

                <div className="min-w-[240px] bg-zinc-900 p-3 rounded-lg flex flex-col justify-between">
                  <div>
                    <p className="text-sm text-gray-400 flex items-center gap-1">
                      <RiTimeLine className="text-purple-400" />
                      13.30 - 16.30
                    </p>
                    <h3 className="font-medium">Dasar Kecerdasan Artifisial</h3>
                    <p className="text-sm text-gray-400">Rek - 303</p>
                    <p className="text-sm text-gray-400">Dany Chandra</p>
                  </div>
                  <div className="border-t border-gray-700 mt-2 pt-2">
                    <span className="text-xs text-red-400 bg-red-900 px-2 py-1 rounded">
                      Upcoming
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Weather */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-400 rounded-xl shadow p-6 text-center">
            <span className="text-5xl font-bold">32°</span>
            <p className="text-sm mt-1">Monday, 14 January</p>
            <p className="font-medium">Purwokerto</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-zinc-950 rounded-lg shadow p-6 text-center">
              <span className="text-4xl font-bold text-yellow-400">24</span>
              <p className="text-sm text-gray-300 mt-2">Tasks Completed</p>
            </div>
            <div className="bg-zinc-950 rounded-lg shadow p-6 text-center">
              <span className="text-4xl font-bold text-yellow-400">2</span>
              <p className="text-sm text-gray-300 mt-2">Tasks Pending</p>
            </div>
            <div className="bg-zinc-950 rounded-lg shadow p-6 text-center">
              <span className="text-4xl font-bold text-yellow-400">8</span>
              <p className="text-sm text-gray-300 mt-2">Tasks On Progress</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-6 flex flex-col">
          {/* Task Progress */}
          <div className="bg-zinc-950 rounded-xl shadow p-6 flex flex-col">
            <h2 className="font-semibold mb-3">Task Progress</h2>

            <svg
              width="200"
              height="120"
              viewBox="0 0 220 140"
              className="mx-auto block"
            >
              <path
                d="M30,110 A80,80 0 0,1 190,110"
                fill="none"
                stroke="#232323"
                strokeWidth="20"
                strokeLinecap="round"
              />
              <path
                d="M30,110 A80,80 0 0,1 190,110"
                fill="none"
                stroke="#9333ea"
                strokeWidth="20"
                strokeLinecap="round"
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
              />
              <circle cx={endX} cy={endY} r="12" fill="#E5E7EB" />
              <text
                x="110"
                y="95"
                textAnchor="middle"
                fontSize="28"
                fontWeight="700"
                fill="#ffffff"
              >
                {progress}%
              </text>
            </svg>

            <p className="mt-1 text-sm text-purple-400 text-center">
              task completed
            </p>

            <div className="flex justify-center gap-6 mt-3 text-xs text-gray-200">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-purple-400" />
                Completed
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-purple-700" />
                In Progress
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-300" />
                Pending
              </div>
            </div>
          </div>

          {/* Total Tasks */}
          <div className="relative bg-gradient-to-br from-purple-700 to-purple-900 rounded-xl shadow p-8 flex flex-col justify-center text-white h-[240px]">
            <div className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white">
              <FiArrowUpRight className="text-black" />
            </div>
            <span className="text-6xl font-bold leading-none">32</span>
            <p className="text-lg font-medium mt-2">Total Tasks</p>
            <span className="text-sm text-yellow-300 mt-1">
              3 tasks completed today
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
