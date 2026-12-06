import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="py-24 px-4 text-center"
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
        Ready to Start Your Journey?
      </h2>

      <p className="mt-4 text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
        Join thousands of learners building real skills and preparing for
        successful careers in technology.
      </p>

      <Link
        to="/courses"
        className="inline-block mt-8 px-8 py-3 bg-[#3B82F6] text-white font-semibold rounded-xl hover:bg-[#2563EB] hover:scale-105 transition-all duration-300"
      >
        Explore Courses
      </Link>
    </motion.section>
  );
}