import CardComponents from "@/components/card-components";
import { GraduationCap } from "lucide-react";

const services = [
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Designed by industry experts to match the latest technologies and hiring trends.",
  },
  {
    title: "Hands-on Learning",
    description:
      "Build real-world projects that strengthen your portfolio and practical experience.",
  },
  {
    title: "Expert Mentorship",
    description:
      "Learn directly from experienced software engineers, AI experts and industry mentors.",
  },
  {
    title: "Placement Assistance",
    description:
      "Resume reviews, mock interviews, career guidance and hiring support for students.",
  },
];

export default function Services() {
  return (
    <section className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 xl:px-20">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Why Choose AlgoAscend?
          </h2>

          <p className="mt-5 text-base sm:text-lg lg:text-xl text-gray-400 leading-8">
            Learn through industry-focused curriculum, real-world projects,
            expert mentorship and continuous career support.
          </p>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 mt-14 lg:mt-20">

          {services.map((service, index) => (

            <CardComponents
              key={index}
              icon={<GraduationCap size={60} />}
              title={service.title}
              description={service.description}
            />

          ))}

        </div>

      </div>

    </section>
  );
}