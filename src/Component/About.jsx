import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "tailwindcss/tailwind.css";


export default function Home() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch student data from API
  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.users.map((u) => ({
          id: u.id,
          name: `${u.firstName} ${u.lastName}`,
          email: u.email,
          course: ["BCA", "BSc", "MBA", "MCA"][u.id % 4],
          status: u.id % 2 === 0 ? "Active" : "Inactive",
        }));
        setStudents(formatted);
      });
  }, []);

  // Add student handler

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Dashboard */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 bg-white rounded-2xl shadow p-6"
      >
        <h1 className="text-2xl font-bold text-danger">
          Welcome to Student Management System
        </h1>
        <p className="text-gray-600 mt-2 w-50 bg-dark text-white mx-auto p-3 rounded m-3 mb-3"><h2>Total Students: {students.length}</h2></p>
      </motion.div>

      {/* Search & Students Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 bg-white rounded-2xl shadow p-6"
        >
          <h2 className="text-xl font-semibold mb-4">Students List</h2>
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mb-4 w-full px-3 py-2 border rounded-lg form-control mx-auto w-50 border-danger"
          />

          <div className="overflow-x-auto">
            <table className="w-full table border table-dark text-white">
              <thead>
                <tr className="bg-gray-200 text-left">
                  <th className="p-2">ID</th>
                  <th className="p-2">Name</th>
                  <th className="p-2">Email</th>
                  <th className="p-2">Course</th>
                  <th className="p-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {students
                  .filter((s) =>
                    s.name.toLowerCase().includes(search.toLowerCase()) && s.email.toLowerCase().includes(search.toLowerCase())
                  )
                  .map((s) => (
                    <tr
                      key={s.id}
                      className="border-b hover:bg-gray-50 transition"
                    >
                      <td className="p-2">{s.id}</td>
                      <td className="p-2">{s.name}</td>
                      <td className="p-2">{s.email}</td>
                      <td className="p-2">{s.course}</td>
                      <td
                        className={`p-2 font-medium ${
                          s.status === "Active" ? "text-success" : "text-danger"
                        }`}
                      >
                        {s.status}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Add Student */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-2xl shadow p-6"
        >
          <h2 className="text-xl font-semibold mb-4">Add Student</h2>
        
        </motion.div>
      </div>
    </div>
  );
}