import { Button } from "@/components/ui/button";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="pt-28 md:pt-36 lg:pt-44 pb-16 px-5 sm:px-8 lg:px-12 xl:px-20">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="max-w-5xl">

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight tracking-tight text-center lg:text-left">

            Launchpad to
            <br />
            <span className="text-white">
              Tech Excellence
            </span>

          </h1>

        </div>

        {/* Description */}

        <div className="mt-8 max-w-2xl">

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[#A1A1AA] leading-8 text-center lg:text-left">

            Not just another EdTech—we're a SaaS-powered talent accelerator
            where you learn by building, ship real AI & ML products, solve
            industry problems, and grow continuously through hands-on
            experience.

          </p>

        </div>

        {/* CTA */}

        <div className="mt-10 flex justify-center lg:justify-start">

          <Link to="/courses">

            <Button
              size="lg"
              className="bg-[#3B82F6] hover:bg-[#2563EB] text-white px-8 py-7 text-lg md:text-xl rounded-xl transition-all duration-300"
            >
              Explore Tracks

              <MdOutlineKeyboardArrowRight className="ml-3 h-6 w-6 md:h-7 md:w-7" />

            </Button>

          </Link>

        </div>

      </div>
    </section>
  );
}