import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiAddLine, RiSearchLine } from "react-icons/ri";
import CourseDetail from "../components/CourseDetail";

const coursesData = {
  Monday: [
    {
      id: 1,
      title: "Manajemen Projek TIK (Mapro)",
      alias: "Mapro",
      lecturer: "Susilo Widyono",
      phone: "082117223856",
      day: "Monday",
      time: "06:30 - 09:30",
      room: "REK - 203",
      sks: 3,
      link: "https://www.telkomuniversity.ac.id",
      present: 6,
      absent: 1,
      color: "red",
    },
    {
      id: 2,
      title: "Tata Tulis Ilmiah (Tatul)",
      alias: "Tatul",
      lecturer: "Ari Setia Budi",
      phone: "08123456789",
      day: "Monday",
      time: "14:30 - 16:30",
      room: "REK - 305",
      sks: 2,
      link: "#",
      present: 5,
      absent: 0,
      color: "yellow",
    },
  ],
  Tuesday: [
    {
      id: 3,
      title: "Implementasi Pengujian Perangkat Lunak (IPPL)",
      alias: "IPPL",
      lecturer: "Sintia Ali Wibowo",
      phone: "08121212121",
      day: "Tuesday",
      time: "06:30 - 09:30",
      room: "DSP - 303",
      sks: 3,
      link: "#",
      present: 4,
      absent: 2,
      color: "red",
    },
  ],
  Wednesday: [
    {
      id: 4,
      title: "Komputasi Awan dan Terdistribusi (Kater)",
      alias: "Kater",
      lecturer: "Widi Dewi Puspita",
      phone: "0877123456",
      day: "Wednesday",
      time: "13:30 - 16:30",
      room: "REK - 205",
      sks: 3,
      link: "#",
      present: 3,
      absent: 1,
      color: "red",
    },
  ],
  Thursday: [
    {
      id: 5,
      title: "Keamanan Siber (Cyber)",
      alias: "Cyber",
      lecturer: "Rangga Alif Mustajab",
      phone: "08381234567",
      day: "Thursday",
      time: "08:30 - 11:30",
      room: "IOT - 302",
      sks: 3,
      link: "#",
      present: 6,
      absent: 0,
      color: "red",
    },
  ],
  Friday: [
    {
      id: 6,
      title: "Sosio Informatik dan Keprofesian",
      alias: "Sosio",
      lecturer: "Angga Yunandar",
      phone: "08981234567",
      day: "Friday",
      time: "06:30 - 08:30",
      room: "REK - 305",
      sks: 2,
      link: "#",
      present: 7,
      absent: 0,
      color: "yellow",
    },
    {
      id: 7,
      title: "Kecerdasan Artifisial (AI)",
      alias: "AI",
      lecturer: "Yesi Nanda Arifin",
      phone: "08131111222",
      day: "Friday",
      time: "15:30 - 18:30",
      room: "IOT - 302",
      sks: 3,
      link: "#",
      present: 5,
      absent: 1,
      color: "red",
    },
  ],
};

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("time"); // default sort

  // fungsi filter + sort
  const getFilteredAndSortedCourses = (courses) => {
    let filtered = courses.filter(
      (c) =>
        c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.lecturer.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortBy === "title") {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "lecturer") {
      filtered.sort((a, b) => a.lecturer.localeCompare(b.lecturer));
    } else if (sortBy === "time") {
      filtered.sort((a, b) => a.time.localeCompare(b.time));
    }

    return filtered;
  };

  return (
    <div className="text-white">
      <h1 className="text-2xl font-bold">Courses</h1>
      <p className="text-gray-400 mb-6">
        Keep track of your courses all in one place.
      </p>

      {/* Search + Actions */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center bg-zinc-900 rounded-lg px-3 py-2 w-64">
          <RiSearchLine className="text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent outline-none w-full text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3">
          <select
            className="bg-zinc-900 px-4 py-2 rounded-lg text-sm hover:bg-zinc-800"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="time">Sort by Time</option>
            <option value="title">Sort by Title</option>
            <option value="lecturer">Sort by Lecturer</option>
          </select>
          <button className="flex items-center gap-2 bg-purple-600 px-4 py-2 rounded-lg text-sm hover:bg-purple-700">
            <RiAddLine /> Add course
          </button>
        </div>
      </div>

      {/* Overview */}
      <h2 className="text-lg font-semibold mb-4">Overview</h2>
      <div className="grid grid-cols-5 gap-4">
        {Object.entries(coursesData).map(([day, courses]) => {
          const filteredCourses = getFilteredAndSortedCourses(courses);
          if (filteredCourses.length === 0) return null;

          return (
            <div key={day} className="bg-zinc-950 p-3 rounded-xl">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-medium">{day}</h3>
                <span className="text-xs bg-yellow-600 px-2 py-1 rounded-full">
                  {filteredCourses.length}
                </span>
              </div>
              <div className="space-y-3">
                {filteredCourses.map((course) => (
                  <div
                    key={course.id}
                    className="bg-zinc-900 p-3 rounded-lg cursor-pointer hover:bg-zinc-800 transition"
                    onClick={() => setSelectedCourse(course)}
                  >
                    <p
                      className={`text-sm flex items-center gap-2 ${
                        course.color === "red"
                          ? "text-red-400"
                          : "text-yellow-400"
                      }`}
                    >
                      ● {course.time}
                    </p>
                    <h4 className="font-semibold text-sm">{course.title}</h4>
                    <p className="text-purple-400 text-sm">{course.room}</p>
                    <p className="text-gray-400 text-sm">{course.lecturer}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail Course */}
      <AnimatePresence>
        {selectedCourse && (
          <CourseDetail
            course={selectedCourse}
            onClose={() => setSelectedCourse(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Courses;
