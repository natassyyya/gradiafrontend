import React from "react";
import { motion } from "framer-motion";
import {
  RiHashtag,
  RiUser3Line,
  RiPhoneLine,
  RiCalendarLine,
  RiTimerLine,
  RiDoorOpenLine,
  RiBook2Line,
  RiLink,
  RiUserFollowLine,
  RiWhatsappLine,
  RiArrowLeftSLine,
} from "react-icons/ri";

const CourseDetail = ({ course, onClose }) => {
  if (!course) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Overlay - klik di luar panel untuk close */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Panel Detail */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
        className="relative w-[450px] h-full bg-black shadow-lg p-6 z-50 overflow-y-auto ml-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-gray-400 hover:text-white"
          >
            <RiArrowLeftSLine size={24} /> Back
          </button>
        </div>

        {/* Content */}
        <h2 className="text-3xl font-bold mb-6">{course.title}</h2>

        <div className="space-y-4 text-sm">
          <div className="flex items-center gap-3">
            <RiHashtag className="text-gray-400" />
            <span className="w-32 text-gray-400">Alias</span>
            <span>{course.alias}</span>
          </div>

          <div className="flex items-center gap-3">
            <RiUser3Line className="text-gray-400" />
            <span className="w-32 text-gray-400">Lecturer</span>
            <span>{course.lecturer}</span>
          </div>

          <div className="flex items-center gap-3">
            <RiPhoneLine className="text-gray-400" />
            <span className="w-32 text-gray-400">Phone</span>
            <span>{course.phone}</span>
            <RiWhatsappLine className="ml-auto text-green-500" />
          </div>

          <div className="flex items-center gap-3">
            <RiCalendarLine className="text-gray-400" />
            <span className="w-32 text-gray-400">Day</span>
            <span>{course.day}</span>
          </div>

          <div className="flex items-center gap-3">
            <RiTimerLine className="text-gray-400" />
            <span className="w-32 text-gray-400">Start / end</span>
            <span>{course.time}</span>
          </div>

          <div className="flex items-center gap-3">
            <RiDoorOpenLine className="text-gray-400" />
            <span className="w-32 text-gray-400">Room</span>
            <span>{course.room}</span>
          </div>

          <div className="flex items-center gap-3">
            <RiBook2Line className="text-gray-400" />
            <span className="w-32 text-gray-400">SKS</span>
            <span className="bg-red-900 text-red-400 px-2 rounded">
              {course.sks}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <RiLink className="text-gray-400" />
            <span className="w-32 text-gray-400">Link</span>
            <a
              href={course.link}
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 underline"
            >
              {course.link}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <RiUserFollowLine className="text-gray-400" />
            <span className="w-32 text-gray-400">Presence / absent</span>
            <span>
              {course.present} / {course.absent}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CourseDetail;
