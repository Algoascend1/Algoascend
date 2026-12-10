import course1 from "@/assets/courses/school_courses/course1.jpg";
import course2 from "@/assets/courses/school_courses/course2.jpg";
import course3 from "@/assets/courses/school_courses/course3.jpg";

const schoolCourses = [
  {
    id: 16,
    title: "Python for Class 8",
    image: course1,
    description:
      "Build a strong programming foundation with Python through practical coding, logic building and real-world problem solving.",
    features: [
      "Tracking & Web Privacy",
      "AI Fundamentals",
      "AI Domains & Applications",
      "ML & Neural Networks",
      "Smart Ecosystems",
      "AI Ethics",
    ],
    syllabus: "/syllabus/Class_8_AI_Syllabus_AlgoAscend.pdf",
  },
  {
    id: 17,
    title: "Python for Class 9",
    image: course2,
    description:
      "Build a strong programming foundation with Python through practical coding, logic building and real-world problem solving.",
    features: [
      "Basic ICT Skills",
      "AI Reflection, Project Cycle & Ethics",
      "Data Literacy",
      "Math for AI (Statistics & Probability)",
      "Generative AI & AI Models",
      "Neural Networks",
      "Introduction to Python Programming",
    ],
    syllabus:
      "/syllabus/CBSE_Class_IX_AI_(Code 417)_Project_Oriented.pdf",
  },
  {
    id: 18,
    title: "Python for Class 10",
    image: course3,
    description:
      "Build a strong programming foundation with Python through practical coding, logic building and real-world problem solving.",
    features: [
      "Problem Framing, Ethics & AI Foundations",
      "Python Foundations, Data Science & Visualization",
      "Natural Language Processing (NLP) & Text Features",
      "Computer Vision (CV) & Convolutional Neural Networks (CNN)",
      "Model Approaches & Evaluation",
    ],
    syllabus: "/syllabus/Class_X_Artificial_Intelligence.pdf",
  },
];

export default function SchoolCourses() {
  return (
    <section className="py-20 px-6 bg-[#0F1115] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-blue-400 font-semibold tracking-wide">
            SCHOOL PROGRAMS
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Python & AI Courses for Classes 8–10
          </h2>

          <p className="text-gray-400 mt-4 max-w-3xl leading-7">
            Explore our school-level programs designed to build programming,
            artificial intelligence and practical problem-solving skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {schoolCourses.map((course) => (
            <article
              key={course.id}
              className="overflow-hidden rounded-3xl border border-gray-800 bg-[#18181B] hover:border-blue-500 transition-all duration-300"
            >
              <div className="h-64 bg-[#111827] flex items-center justify-center p-4">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-7">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-2xl font-bold text-white">
                    {course.title}
                  </h3>

                  <span className="rounded-full bg-emerald-500/20 border border-emerald-500/30 px-3 py-1 text-xs text-emerald-400 whitespace-nowrap">
                    GST Included
                  </span>
                </div>

                <p className="mt-5 text-gray-400 leading-7 min-h-[112px]">
                  {course.description}
                </p>

                <div className="mt-6">
                  <p className="text-sm text-gray-500">Course Fee</p>
                  <p className="text-4xl font-black text-blue-400 mt-2">
                    ₹13,287
                  </p>
                  <p className="text-gray-500 text-sm mt-1">Per Student</p>
                </div>

                <div className="flex flex-wrap gap-3 mt-6">
                  <span className="rounded-full bg-[#232949] px-4 py-2 text-sm text-gray-300">
                    16 Weeks
                  </span>
                  <span className="rounded-full bg-[#232949] px-4 py-2 text-sm text-gray-300">
                    Beginner
                  </span>
                  <span className="rounded-full bg-[#232949] px-4 py-2 text-sm text-gray-300">
                    Programming
                  </span>
                </div>

                <div className="mt-8">
                  <h4 className="text-lg font-semibold mb-4">
                    What You Will Learn
                  </h4>

                  <ul className="space-y-3">
                    {course.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-3 text-gray-300 text-sm leading-6"
                      >
                        <span className="text-blue-400">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={course.syllabus}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center justify-center w-full rounded-xl border border-blue-500/50 text-blue-300 hover:bg-blue-600 hover:text-white py-3 font-semibold transition-colors"
                >
                  Download Syllabus
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
