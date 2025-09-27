import React from "react";
import { RiBook2Line, RiGraduationCapLine } from "react-icons/ri";

export default function CourseCard({ course, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-zinc-900 rounded-lg p-3 cursor-pointer hover:bg-zinc-800 transition"
    >
      <p className="text-sm text-gray-400 flex items-center gap-2">
        <span
          className={`w-2 h-2 rounded-full ${
            course.color === "red"
              ? "bg-red-500"
              : course.color === "yellow"
              ? "bg-yellow-400"
              : "bg-green-400"
          }`}
        />
        {course.start} - {course.end}
      </p>
      <h3 className="font-semibold text-white">{course.title}</h3>
      <p className="text-sm text-purple-400 flex items-center gap-2 mt-1">
        <RiBook2Line /> {course.room}
      </p>
      <p className="text-sm text-gray-400 flex items-center gap-2 mt-1">
        <RiGraduationCapLine /> {course.lecturer}
      </p>
    </div>
  );
}
