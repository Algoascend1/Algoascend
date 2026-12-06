import dhirendra from "@/assets/teams/dhirendra.jpg";
import chandan from "@/assets/teams/chandan.jpg";
import sarmishtha from "@/assets/teams/sarmishtha.jpg";
import kshitij from "@/assets/teams/kshitij.jpg";
import yugank from "@/assets/teams/yugank.jpg";
import mayukhroy from "@/assets/teams/mayukh-roy.jpg";
import atishaygangwal from "@/assets/teams/atishay-gangwal.jpg";

// import AnantVinayak from "@/assets/teams/Anant Vinayak.png";
import Mostafijur from "@/assets/teams/Mostafijur.png";
import agnibha from "@/assets/teams/image.png";

import google from "@/assets/teams/data/google.jpg";
import iit from "@/assets/teams/data/iit-guwahati.jpg";
import oracle from "@/assets/teams/data/oracle.jpg";
import yahoo from "@/assets/teams/data/yahoo_logo.jpg";
import medadock from "@/assets/teams/data/medadock.jpg";
import syven from "@/assets/teams/data/syven.jpg";
import calcuttauniversity from "@/assets/teams/data/calcutta-university.jpg";
import iimshillong from "@/assets/teams/data/iim-shillong.jpg";
import thomasassessments from "@/assets/teams/data/thomas-assessments.jpg";
import codalien from "@/assets/teams/data/codalien.jpg";
import sarlok from "@/assets/teams/data/sarlok.jpg";

const teamMembers = [
  {
    name: "Dhirendra Sinha",
    role: "System Design Expert",
    image: dhirendra,
    description:
      "Senior engineer from Google teaching advanced system design concepts.",
    companies: [google, iit, oracle, yahoo],
  },
  {
    name: "Chandan Jha",
    role: "Instructor",
    image: chandan,
    description:
      "Experienced Data Engineer and Mentor specializing in Python, SQL, Snowflake, Web Development and Applied Statistics.",
    companies: [medadock, syven],
  },
  {
    name: "Sarmishtha M",
    role: "Founder",
    image: sarmishtha,
    description:
      "Visionary leader focused on building impactful learning experiences.",
    companies: [calcuttauniversity],
  },
  {
    name: "Kshitij P",
    role: "Instructor",
    image: kshitij,
    description:
      "Expert developer focused on creating industry-relevant curriculum.",
    companies: [iimshillong, thomasassessments],
  },
  {
    name: "Yugank Singh",
    role: "Instructor",
    image: yugank,
    description:
      "Tech enthusiast with a passion for teaching programming the right way.",
    companies: [codalien, sarlok],
  },
  {
    name: "Mayukh Roy",
    role: "Instructor",
    image: mayukhroy,
    description:
      "BITS undergraduate, Smart India Hackathon regional finalist and top-rated DSA instructor with 1000+ coding problems solved.",
    companies: [],
  },
  {
    name: "Atishay Gangwal",
    role: "AI/ML Mentor",
    image: atishaygangwal,
    description:
      "AI/ML mentor skilled in Python, Spark, SQL, Cloud, ETL and MLOps with experience building scalable AI systems.",
    companies: [],
  },
  // {
  //   name: "Anant Vinayak",
  //   role: "Graphic Designing Mentor",
  //   image: AnantVinayak,
  //   description:
  //     "Creative graphic designer specializing in branding, UI assets, visual storytelling and portfolio building.",
  //   companies: [],
  // },
  {
    name: "Mostafijur Rehman",
    role: "DSA Mentor",
    image: Mostafijur,
    description:
      "Experienced DSA mentor who has trained 100+ students for product-based companies and coding interviews.",
    companies: [],
  },
  {
    name: "Agnibha Dutta",
    role: "Cyber Security Mentor",
    image: agnibha,
    description:
      "Cybersecurity professional specializing in ethical hacking, network security, cloud security and penetration testing.",
    companies: [],
  },
];
export default function Team() {
  return (
    <section className="py-24 bg-[#0F1115]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white">
            Meet Our Team
          </h2>

          <p className="text-gray-400 text-lg mt-5 max-w-3xl mx-auto">
            Learn from industry professionals, researchers and mentors with
            real-world experience from leading organizations.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">

          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group rounded-3xl bg-[#171A21] border border-[#272A33] overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-[#970747] hover:shadow-[0_15px_40px_rgba(151,7,71,0.35)]"
            >

              {/* Image */}
              <div className="relative h-80 overflow-hidden">

                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

              </div>

              {/* Content */}

              <div className="p-7">

                <h3 className="text-2xl font-bold text-white">
                  {member.name}
                </h3>

                <p className="text-[#c2185b] font-semibold mt-2">
                  {member.role}
                </p>

                {member.companies.length > 0 && (

                  <div className="flex flex-wrap gap-3 mt-5">

                    {member.companies.map((logo, i) => (
                      <div
                        key={i}
                        className="bg-white rounded-lg p-2 flex items-center justify-center"
                      >
                        <img
                          src={logo}
                          alt="Company"
                          className="h-7 object-contain"
                        />
                      </div>
                    ))}

                  </div>

                )}

                <p className="text-gray-400 text-sm leading-7 mt-6">
                  {member.description}
                </p>

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}