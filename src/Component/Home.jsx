import React, { useState } from 'react';



const Home = () => {
    const [form, setForm] = useState({ name: "", course: "", status: "Active" });
    const [students, setStudents] = useState([]);


    const addStudent = (e) => {
    e.preventDefault();
    const newStudent = {
      id: students.length + 1,
      name: form.name,
      email: `${form.name.split(" ").join(".").toLowerCase()}@example.com`,
      course: form.course,
      status: form.status,
    };
    setStudents([...students, newStudent]);
    setForm({ name: "", course: "", status: "Active" });
  };

  return (
    <div>
     <form onSubmit={addStudent} className="space-y-4">
      <div className='w-50 mx-auto bg-danger m-2 p-2 rounded'>
            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="w-full px-3 py-2 border rounded-lg form-control"
            />
            <select
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              required
              className="w-full px-3 py-2 border rounded-lg form-control mt-2"
            >
              <option value="">Select Course</option>
              <option value="BCA">BCA</option>
              <option value="BSc">BSc</option>
              <option value="MBA">MBA</option>
              <option value="MCA">MCA</option>
            </select>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg form-control mt-2"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <button
              type="submit"
              className="w-full bg-success  text-white py-2 rounded-lg shadow mt-2 form-control w-25 mx-auto"
            >
              Add Student
            </button>
            </div>
          </form>
      
    </div>
  )
}

export default Home
