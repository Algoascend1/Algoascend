import quote from "@/assets/testimonial/img.png";
import sohome from "@/assets/testimonial/sohome.png";

const testimonials = [
  {
    name: "Sohome Mandal",
    role: "Software Engineering Intern",
    image: sohome,
    text: "Yugank Singh played a huge role in helping me land my Software Engineering Internship. His guidance and the way he broke down complex concepts made a big difference in my preparation.",
  },
  {
    name: "Priya Patel",
    role: "Frontend Developer at Flipkart",
    image: null,
    text: "The system design sessions by the Google engineer were eye-opening. I gained insights that I couldn't find in any online course. Now I'm working at Flipkart!",
  },
  {
    name: "Arjun Reddy",
    role: "Backend Developer at Swiggy",
    image: null,
    text: "I started as a complete beginner. The structured curriculum and supportive instructors helped me build confidence. I'm now working as a backend developer at Swiggy.",
  },
];

export default function Testimonial() {return (
  <section className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 xl:px-20">

    <div className="max-w-7xl mx-auto">

      {/* Heading */}

      <div className="text-center">

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
          Success Stories
        </h2>

        <p className="mt-5 text-base sm:text-lg text-gray-400 max-w-3xl mx-auto leading-8">
          Hear from our alumni who successfully transitioned into
          top product companies through AlgoAscend.
        </p>

      </div>

      {/* Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-16">

        {testimonials.map((testimonial, index) => (

          <div
            key={index}
            className="group relative rounded-3xl p-[1px] bg-gradient-to-r from-[#970747] via-[#232949] to-[#970747]"
          >

            <div
              className="
                h-full
                rounded-3xl
                bg-[#18181B]
                border border-white/10
                p-8
                flex
                flex-col
                items-center
                text-center
                transition-all
                duration-500
                group-hover:-translate-y-2
                group-hover:shadow-[0_20px_60px_rgba(151,7,71,0.25)]
              "
            >

              <img
                src={quote}
                alt="Quote"
                className="w-10 mb-6 opacity-70"
              />

              <p className="text-gray-300 leading-8 flex-grow">
                "{testimonial.text}"
              </p>

              {testimonial.image ? (

                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-[#970747] mt-8"
                />

              ) : (

                <div
                  className="
                    w-20
                    h-20
                    rounded-full
                    bg-gradient-to-r
                    from-[#970747]
                    to-[#232949]
                    flex
                    items-center
                    justify-center
                    text-2xl
                    font-bold
                    mt-8
                  "
                >
                  {testimonial.name.charAt(0)}
                </div>

              )}

              <h3 className="mt-6 text-xl font-semibold">

                {testimonial.name}

              </h3>

              <p className="text-sm text-gray-400 mt-2">

                {testimonial.role}

              </p>

            </div>

          </div>

        ))}

      </div>

    </div>

  </section>
);
}