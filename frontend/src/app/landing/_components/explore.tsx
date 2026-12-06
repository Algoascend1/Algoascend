import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const tracks = [
  { title: "Foundations Track", slug: "foundations" },
  { title: "Software Engineering Track", slug: "software-engineering" },
  { title: "Data & Analytics Track", slug: "data-analytics" },
  { title: "AI & Machine Learning Track", slug: "ai-ml" },
  { title: "Generative AI & LLM Track", slug: "generative-ai" },
  { title: "Agentic AI Track (Flagship)", slug: "agentic-ai" },
  { title: "Career Acceleration Track", slug: "career-acceleration" },
];

export default function Explore() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 xl:px-20"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(151,7,71,0.15),transparent_65%)]" />

      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Explore the Learning Tracks
          </h2>

          <p className="mt-5 text-base sm:text-lg lg:text-xl text-gray-400 leading-8">
            Curated learning paths designed to take you from beginner to
            industry-ready professional.
          </p>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8 mt-14 lg:mt-20">

          {tracks.map((track, index) => (

            <Link
              key={index}
              to={`/courses#${track.slug}`}
              className="group"
            >

              <div
                style={{ transitionDelay: `${index * 120}ms` }}
                className={`
                  relative rounded-3xl p-[1px]
                  transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]

                  ${
                    visible
                      ? "opacity-100 translate-y-0 scale-100"
                      : "opacity-0 translate-y-10 scale-95"
                  }
                `}
              >

                {/* Gradient Border */}

                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#970747] via-[#232949] to-[#970747] opacity-20 group-hover:opacity-70 transition duration-500" />

                {/* Card */}

                <div
                  className="
                    relative
                    rounded-3xl
                    border border-white/10
                    bg-[#1C1C1E]/80
                    backdrop-blur-xl

                    h-48
                    sm:h-52
                    lg:h-56

                    flex
                    items-center
                    justify-center

                    px-6

                    transition-all
                    duration-500

                    group-hover:-translate-y-2
                    group-hover:scale-[1.02]
                    group-hover:shadow-[0_20px_50px_rgba(151,7,71,0.25)]
                  "
                >

                  <div className="absolute inset-0 rounded-3xl bg-[#970747]/0 group-hover:bg-[#970747]/10 transition duration-500" />

                  <h3 className="relative text-center text-lg sm:text-xl lg:text-2xl font-semibold text-gray-300 group-hover:text-white transition">
                    {track.title}
                  </h3>

                </div>

              </div>

            </Link>

          ))}

        </div>

      </div>
    </section>
  );
}