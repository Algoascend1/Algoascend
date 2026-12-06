import CardComponents from "@/components/card-components";
import {
  Users,
  GraduationCap,
  Briefcase,
} from "lucide-react";

export default function SmallCard() {
  return (
    <section className="bg-[#18181B] py-16 sm:py-20 lg:py-24 mt-20 lg:mt-32">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">

        <div className="text-center mb-14">

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Why Students Choose AlgoAscend
          </h2>

          <p className="mt-5 text-base sm:text-lg text-gray-400 max-w-3xl mx-auto leading-8">
            Build industry-ready skills through practical learning,
            mentorship and dedicated career guidance.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">

          <CardComponents
            icon={<GraduationCap size={60} />}
            title="Industry-Relevant Curriculum"
            description="Designed by experienced engineers to match the latest industry requirements and hiring standards."
          />

          <CardComponents
            icon={<Users size={60} />}
            title="Expert Mentors"
            description="Learn directly from experienced software engineers, AI specialists and industry professionals."
          />

          <CardComponents
            icon={<Briefcase size={60} />}
            title="Placement Assistance"
            description="Resume building, mock interviews, portfolio reviews and hiring support to help you land your dream job."
          />

        </div>

      </div>

    </section>
  );
}