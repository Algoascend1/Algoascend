import { Button } from "@/components/ui/button";
import { courseGroups } from "./data/course-data";

import {
  Search,
  Star,
  BookOpen,
  Award,
  Download,
  Heart,
  ArrowRight,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function CoursesList() {
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(
        location.hash.substring(1)
      );

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
        });
      }
    }
  }, [location]);

  const filteredGroups = useMemo(() => {
    if (!search.trim()) return courseGroups;

    return courseGroups
      .map((group) => ({
        ...group,
        courses: group.courses.filter((course) =>
          `${course.title} ${course.description} ${course.features.join(" ")}`
            .toLowerCase()
            .includes(search.toLowerCase())
        ),
      }))
      .filter((group) => group.courses.length > 0);
  }, [search]);

  return (
    <div className="min-h-screen bg-[#0F1115] text-white">

      {/* HERO */}

      <section className="relative overflow-hidden border-b border-gray-800">

        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-cyan-500/10 blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-24">

          <div className="max-w-4xl">

            <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-blue-300">

              🚀 India's Next Generation Tech Academy

            </span>

            <h1 className="mt-8 text-5xl lg:text-7xl font-black leading-tight">

              Master

              <span className="block text-blue-400">

                Future Ready Skills

              </span>

            </h1>

            <p className="mt-8 text-xl text-gray-400 leading-9 max-w-3xl">

              Industry-designed programs in Artificial Intelligence,
              Software Engineering, Cloud Computing, Data Science,
              Cybersecurity and Product Design.

            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 rounded-xl"
              >
                Explore Programs
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="rounded-xl border-gray-700 bg-[#18181B]"
              >
                Download Brochure
              </Button>

            </div>

          </div>

          {/* STATS */}

          <div className="grid md:grid-cols-4 gap-6 mt-20">

            <div className="bg-[#18181B] rounded-3xl border border-gray-800 p-6">

              <BookOpen
                className="text-blue-400"
                size={36}
              />

              <h2 className="text-4xl font-black mt-5">

                14+

              </h2>

              <p className="text-gray-400 mt-2">

                Industry Programs

              </p>

            </div>

            <div className="bg-[#18181B] rounded-3xl border border-gray-800 p-6">

              <Award
                className="text-blue-400"
                size={36}
              />

              <h2 className="text-4xl font-black mt-5">

                Live

              </h2>

              <p className="text-gray-400 mt-2">

                Mentor Support

              </p>

            </div>

            <div className="bg-[#18181B] rounded-3xl border border-gray-800 p-6">

              <Star
                className="text-blue-400"
                size={36}
              />

              <h2 className="text-4xl font-black mt-5">

                Projects

              </h2>

              <p className="text-gray-400 mt-2">

                Hands-on Learning

              </p>

            </div>

            <div className="bg-[#18181B] rounded-3xl border border-gray-800 p-6">

              <ArrowRight
                className="text-blue-400"
                size={36}
              />

              <h2 className="text-4xl font-black mt-5">

                Career

              </h2>

              <p className="text-gray-400 mt-2">

                Placement Guidance

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* SEARCH */}

      <section className="max-w-7xl mx-auto px-6 py-12">

        <div className="relative">

          <Search
            className="absolute left-5 top-5 text-gray-500"
            size={22}
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses..."
            className="w-full rounded-2xl bg-[#18181B] border border-gray-800 py-5 pl-14 pr-5 outline-none focus:border-blue-500"
          />

        </div>

      </section>

      <div className="max-w-7xl mx-auto px-6 pb-20">
              {/* Featured Course */}

      <div className="relative overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-r from-[#18181B] to-[#111827] p-10 mb-20">

        <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-blue-600/10 blur-3xl"></div>

        <div className="relative flex flex-col lg:flex-row justify-between gap-10">

          <div className="max-w-2xl">

            <span className="inline-flex px-4 py-2 rounded-full bg-blue-600/20 text-blue-300 border border-blue-500/30">

              ⭐ Featured Program

            </span>

            <h2 className="text-4xl lg:text-5xl font-black mt-6">

              Generative AI & LLM Engineering

            </h2>

            <p className="text-gray-400 text-lg mt-6 leading-8">

              Learn Prompt Engineering, Retrieval-Augmented Generation (RAG),
              AI Agents, OpenAI APIs, LangChain, Vector Databases and deploy
              production-ready Generative AI applications.

            </p>

            <div className="flex flex-wrap gap-3 mt-8">

              <span className="px-4 py-2 rounded-full bg-[#232949]">
                🤖 LLMs
              </span>

              <span className="px-4 py-2 rounded-full bg-[#232949]">
                🧠 Prompt Engineering
              </span>

              <span className="px-4 py-2 rounded-full bg-[#232949]">
                ⚡ AI Agents
              </span>

              <span className="px-4 py-2 rounded-full bg-[#232949]">
                📚 LangChain
              </span>

            </div>

          </div>

          <div className="flex flex-col justify-center">

            <p className="text-gray-400">

              Starting From

            </p>

            <h2 className="text-6xl font-black text-blue-400 mt-3">

              ₹20,000

            </h2>

            <p className="text-gray-500 mt-2">

              GST Included

            </p>

            <Button
              className="mt-8 bg-blue-600 hover:bg-blue-700 rounded-xl h-14"
              onClick={() => navigate("/course/12")}
            >
              Explore Program
            </Button>

          </div>

        </div>

      </div>

      {/* COURSE TRACKS */}

      {filteredGroups.map((group, groupIndex) => (

        <section
          key={groupIndex}
          id={group.slug}
          className="mb-20"
        >

          <div className="flex items-center justify-between mb-10">

            <div>

              <h2 className="text-4xl font-bold">

                {group.groupName}

              </h2>

              <p className="text-gray-400 mt-2">

                Industry curated curriculum with real-world projects.

              </p>

            </div>

            <span className="hidden md:inline-flex px-5 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300">

              {group.courses.length} Programs

            </span>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

            {group.courses.map((course) => (

              <div
                key={course.id}
                onClick={() => navigate(`/course/${course.id}`)}
                className="group cursor-pointer overflow-hidden rounded-3xl border border-gray-800 bg-[#18181B] hover:border-blue-500 transition-all duration-300 hover:-translate-y-2"
              >

                <div
                  className="h-64 bg-contain bg-center bg-no-repeat bg-[#111827]"
                  style={{
                    backgroundImage: `url(${course.image})`,
                  }}
                >

                  <div className="flex justify-between p-5">

                    <span className="rounded-full bg-blue-600 px-4 py-2 text-sm">

                      {course.level}

                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toast.success("Added to Wishlist ❤️");
                      }}
                      className="w-11 h-11 rounded-full bg-black/40 flex items-center justify-center"
                    >

                      <Heart size={18} />

                    </button>

                  </div>

                </div>

                <div className="p-7">
             <div className="flex items-start justify-between gap-4">

                  <h3 className="h-16 text-2xl font-bold leading-snug group-hover:text-blue-400 transition-colors flex items-start">
                    {course.title}

                  </h3>

                  <span className="rounded-full bg-emerald-500/20 border border-emerald-500/30 px-3 py-1 text-xs text-emerald-400 whitespace-nowrap">

                    GST Included

                  </span>

                </div>

                <p className="mt-5 text-gray-400 leading-7 min-h-[88px]">

                  {course.description}

                </p>

                {/* PRICE */}

                <div className="mt-6 flex items-end gap-3">

                  <span className="text-4xl font-black text-blue-400">

                    {course.price}

                  </span>

                  <span className="pb-1 text-gray-500">

                    One Time

                  </span>

                </div>

                {/* INFO */}

                <div className="flex flex-wrap gap-3 mt-6">

                  <span className="rounded-full bg-[#232949] px-4 py-2 text-sm">

                    ⏱ {course.duration}

                  </span>

                  <span className="rounded-full bg-[#232949] px-4 py-2 text-sm">

                    📚 {course.category}

                  </span>

                  <span className="rounded-full bg-[#232949] px-4 py-2 text-sm">

                    🎓 Certificate

                  </span>

                </div>

                {/* FEATURES */}

                <div className="mt-8 space-y-3">

                  {course.features.map((feature, index) => (

                    <div
                      key={index}
                      className="flex items-center gap-3 text-gray-300"
                    >

                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>

                      <span>

                        {feature}

                      </span>

                    </div>

                  ))}

                </div>

                {/* BUTTONS */}

                <div className="grid grid-cols-2 gap-4 mt-10">

                  <Button
                    variant="outline"
                    className="border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white"
                    onClick={(e) => {
                      e.stopPropagation();

                      if (course.syllabus) {
                        window.open(course.syllabus, "_blank");
                      } else {
                        toast.info("Syllabus will be available soon.");
                      }
                    }}
                  >

                    <Download
                      className="mr-2"
                      size={18}
                    />

                    Syllabus

                  </Button>

                  <Button
                    className="bg-blue-600 hover:bg-blue-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/course/${course.id}`);
                    }}
                  >

                    View Details

                    <ArrowRight
                      className="ml-2"
                      size={18}
                    />

                  </Button>

                </div>
                </div>

              </div>

            

                      ))}

          </div>

        </section>

      ))}

      {/* EMPTY SEARCH */}

      {filteredGroups.length === 0 && (

        <div className="py-24 flex flex-col items-center text-center">

          <Search
            size={60}
            className="text-gray-600"
          />

          <h2 className="text-3xl font-bold mt-8">

            No Courses Found

          </h2>

          <p className="text-gray-500 mt-4 max-w-xl">

            We couldn't find any courses matching your search.
            Try searching with a different keyword.

          </p>

          <Button
            className="mt-8 bg-blue-600 hover:bg-blue-700"
            onClick={() => setSearch("")}
          >
            View All Courses
          </Button>

        </div>

      )}

      {/* CALL TO ACTION */}

      <section className="mt-24 rounded-[32px] overflow-hidden border border-blue-500/20 bg-gradient-to-r from-blue-600 to-cyan-500 p-[1px]">

        <div className="rounded-[32px] bg-[#0F1115] px-8 md:px-16 py-16">

          <div className="max-w-4xl mx-auto text-center">

            <span className="inline-flex px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300">

              🚀 Start Your Journey Today

            </span>

            <h2 className="text-4xl md:text-6xl font-black mt-8">

              Ready to Build Your

              <span className="block text-blue-400">

                Dream Tech Career?

              </span>

            </h2>

            <p className="text-gray-400 text-lg mt-8 leading-8">

              Join industry-led programs designed to help you become
              job-ready with live mentorship, real-world projects,
              placement preparation and lifetime community access.

            </p>

            <div className="flex flex-wrap justify-center gap-5 mt-12">

              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 rounded-xl px-10"
                onClick={() => navigate("/signup")}
              >
                Enroll Now
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="rounded-xl border-gray-700 bg-[#18181B]"
                onClick={() =>
                  toast.info("Counselling feature coming soon!")
                }
              >
                Talk to a Mentor
              </Button>

            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">

              <div className="rounded-2xl bg-[#18181B] p-5 border border-gray-800">

                <h3 className="text-3xl font-black text-blue-400">

                  14+

                </h3>

                <p className="text-gray-400 mt-2">

                  Programs

                </p>

              </div>

              <div className="rounded-2xl bg-[#18181B] p-5 border border-gray-800">

                <h3 className="text-3xl font-black text-blue-400">

                  Live

                </h3>

                <p className="text-gray-400 mt-2">

                  Mentorship

                </p>

              </div>

              <div className="rounded-2xl bg-[#18181B] p-5 border border-gray-800">

                <h3 className="text-3xl font-black text-blue-400">

                  100+

                </h3>

                <p className="text-gray-400 mt-2">

                  Projects

                </p>

              </div>

              <div className="rounded-2xl bg-[#18181B] p-5 border border-gray-800">

                <h3 className="text-3xl font-black text-blue-400">

                  Career

                </h3>

                <p className="text-gray-400 mt-2">

                  Guidance

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>

  </div>

);
}