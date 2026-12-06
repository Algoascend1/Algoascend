import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import faqBg from "@/assets/faq/abstract-image-3.svg"; // Change filename if needed

export default function FAQ() {
  return (
    <section
      className="relative py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 xl:px-20 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${faqBg})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

      <div className="relative z-10 max-w-5xl mx-auto">

        {/* Heading */}

        <div className="text-center">

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-base sm:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto">
            Find answers to the most common questions about AlgoAscend,
            admissions, curriculum, placements and scholarships.
          </p>

        </div>

        {/* FAQ */}

        <Accordion
          type="single"
          collapsible
          defaultValue="commonquestions"
          className="mt-12 bg-[#18181B]/80 backdrop-blur-xl rounded-3xl border border-white/10 p-6 sm:p-8 shadow-2xl"
        >
          <AccordionItem value="commonquestions">
            <AccordionTrigger>
              How long is the program?
            </AccordionTrigger>

            <AccordionContent>
              Our comprehensive learning programs typically span around
              10 months. Students learn through structured live sessions,
              hands-on projects, assessments, and industry mentorship to
              become job-ready.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="prerequisites">
            <AccordionTrigger>
              What are the prerequisites?
            </AccordionTrigger>

            <AccordionContent>
              No prior programming experience is mandatory. However,
              basic computer knowledge and a willingness to learn will
              help you progress faster.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="placement">
            <AccordionTrigger>
              Do you provide placement assistance?
            </AccordionTrigger>

            <AccordionContent>
              Yes. Eligible students receive resume reviews, mock
              interviews, portfolio guidance, aptitude preparation and
              referrals through our hiring network.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="scholarships">
            <AccordionTrigger>
              Are scholarships available?
            </AccordionTrigger>

            <AccordionContent>
              Yes. We offer merit-based scholarships and special discounts
              for outstanding students, depending on performance and
              eligibility.
            </AccordionContent>
          </AccordionItem>
        </Accordion>

      </div>
    </section>
  );
}