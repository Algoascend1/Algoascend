export default function ProgramOverview() {
  return (
    <section className="py-20 px-6">

      {/* VIDEO */}
      <div className="text-center mb-16">
        <h2 className="text-3xl font-semibold mb-6">Program Introduction</h2>
        <h3>Gen AI with Python is an exciting course designed to introduce students to the world of Artificial Intelligence and programming. Students will learn Python from the basics and explore how Generative AI can create text, images, and smart applications. Through fun, hands-on projects, they will develop problem-solving, logical thinking, and coding skills while building real-world AI-powered applications. This course prepares students for the future by combining creativity with technology.</h3>

      </div>

      {/* CURRICULUM */}
      <h2 className="text-3xl font-semibold text-center mb-10">
        Curriculum Highlights
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          "AI Foundations & Ethics",
          "Python Programming",
          "Prompt Engineering",
          "AI Tools (ChatGPT, Canva)",
          "Machine Learning Basics",
          "Capstone Projects"
        ].map((item, i) => (
          <div key={i} className="p-6 bg-[#18181B] rounded-xl border border-gray-800 hover:border-blue-500 transition">
            <h3 className="font-semibold">{item}</h3>
          </div>
        ))}
      </div>

    </section>
  );
}