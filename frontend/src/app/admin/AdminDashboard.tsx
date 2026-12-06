import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { LogOut, Search, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Course {
  courseId: string;
  courseName: string;
}

interface Student {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: string;
  totalCourses: number;
  courses: Course[];
}

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "https://algofinalweb-backend-rohit.onrender.com/api/admin/students",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStudents(res.data.students);
    } catch (err) {
      console.error(err);
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const q = search.toLowerCase();

      return (
        student.name.toLowerCase().includes(q) ||
        student.email.toLowerCase().includes(q) ||
        student.mobile.toLowerCase().includes(q)
      );
    });
  }, [students, search]);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#0F1115] text-white">

      {/* Header */}

      <div className="border-b border-gray-800 bg-[#18181B]">

        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-6">

          <div>

            <h1 className="text-3xl font-bold">
              AlgoAscend Admin
            </h1>

            <p className="text-gray-400 mt-1">
              Student Management Dashboard
            </p>

          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-3 rounded-xl transition"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

      </div>

      <div className="max-w-7xl mx-auto px-8 py-10">

        {/* Card */}

        <div className="bg-[#18181B] rounded-3xl border border-gray-800 p-8 mb-8">

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center">

              <Users size={28} />

            </div>

            <div>

              <h2 className="text-xl font-semibold">
                Total Students
              </h2>

              <p className="text-4xl font-black mt-2">
                {students.length}
              </p>

            </div>

          </div>

        </div>

        {/* Search */}

        <div className="relative mb-6">

          <Search
            className="absolute left-4 top-4 text-gray-500"
            size={20}
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search student..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#18181B] border border-gray-800 outline-none"
          />

        </div>

        {/* Table */}

        <div className="overflow-x-auto rounded-3xl border border-gray-800">

          <table className="w-full">

            <thead className="bg-[#18181B]">

              <tr>

                <th className="text-left p-5">
                  Name
                </th>

                <th className="text-left p-5">
                  Email
                </th>

                <th className="text-left p-5">
                  Mobile
                </th>

                <th className="text-left p-5">
                  Courses
                </th>

              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>

                  <td
                    colSpan={4}
                    className="text-center p-10"
                  >
                    Loading...
                  </td>

                </tr>

              ) : filteredStudents.length === 0 ? (

                <tr>

                  <td
                    colSpan={4}
                    className="text-center p-10 text-gray-500"
                  >
                    No Students Found
                  </td>

                </tr>

              ) : (

                filteredStudents.map((student) => (

                  <tr
                    key={student.id}
                    className="border-t border-gray-800 hover:bg-[#181C24]"
                  >

                    <td className="p-5 font-semibold">
                      {student.name}
                    </td>

                    <td className="p-5">
                      {student.email}
                    </td>

                    <td className="p-5">
                      {student.mobile}
                    </td>

                    <td className="p-5">

                      <div className="flex flex-wrap gap-2">

                        {student.courses.length === 0 ? (

                          <span className="text-gray-500">
                            No Courses
                          </span>

                        ) : (

                          student.courses.map((course) => (

                            <span
                              key={course.courseId}
                              className="bg-blue-600 px-3 py-1 rounded-full text-sm"
                            >
                              {course.courseName}
                            </span>

                          ))

                        )}

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}