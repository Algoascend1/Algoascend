import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const courses = [
  "Programming with Python – Beginner to Advanced",
  "Data Structures & Algorithms Mastery",
  "System Design Fundamentals",
  "Git, Linux & Developer Tools Bootcamp",
  "Java Full Stack Development Program",
  "Backend Engineering with Spring Boot",
  "Frontend Engineering with React",
  "REST API & Microservices Development",
  "DevOps & Cloud Deployment (Docker + AWS)",
  "Data Analytics Professional Program",
  "SQL for Data Professionals",
  "Machine Learning Engineering Program",
  "Deep Learning & Computer Vision",
  "Generative AI Engineering Program",
  "Agentic AI",
  "FAANG Interview Preparation (DSA + System Design)",
];

export default function Contact() {
const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://algofinalweb-backend-rohit.onrender.com";

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    topic: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);

    try {
      await axios.post(
        `${API_URL}/api/contact`,
        formData
      );

      toast.success("Request sent successfully!");

      setSuccess(true);

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        topic: "",
        message: "",
      });

      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (error) {
      console.error(error);

      toast.error(
        "Failed to send request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };
return (
  <section className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 xl:px-20">

    <div className="max-w-7xl mx-auto">

      {/* Heading */}

      <div className="text-center">

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
          Ready to Start Your Coding Journey?
        </h2>

        <p className="mt-6 text-base sm:text-lg text-gray-400 max-w-3xl mx-auto leading-8">
          Join AlgoAscend today and transform your programming skills
          with industry mentors, real-world projects and placement-focused
          learning.
        </p>

      </div>

      {/* Main Grid */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-16">

        {/* Left Contact Card */}

        <div className="rounded-3xl border border-white/10 bg-[#18181B] p-8 lg:p-10">

          <h2 className="text-3xl font-bold mb-10">
            Contact Information
          </h2>

          <div className="space-y-8">

            <div className="flex items-start gap-5">

              <div className="w-12 h-12 rounded-xl bg-[#970747]/20 flex items-center justify-center flex-shrink-0">

                <MapPin className="text-[#970747]" />

              </div>

              <div>

                <h3 className="font-semibold text-lg">
                  Address
                </h3>

                <p className="text-gray-400 mt-2 leading-7">
                  Bokaro,
                  <br />
                  Jharkhand,
                  <br />
                  India
                </p>

              </div>

            </div>

            <div className="flex items-start gap-5">

              <div className="w-12 h-12 rounded-xl bg-[#970747]/20 flex items-center justify-center flex-shrink-0">

                <Mail className="text-[#970747]" />

              </div>

              <div>

                <h3 className="font-semibold text-lg">
                  Email
                </h3>

                <a
                  href="mailto:info@algoascend.in"
                  className="text-gray-400 hover:text-white transition mt-2 block"
                >
                  info@algoascend.in
                </a>

              </div>

            </div>

            <div className="flex items-start gap-5">

              <div className="w-12 h-12 rounded-xl bg-[#970747]/20 flex items-center justify-center flex-shrink-0">

                <Phone className="text-[#970747]" />

              </div>

              <div>

                <h3 className="font-semibold text-lg">
                  Phone
                </h3>

                <a
                  href="tel:+918873368527"
                  className="text-gray-400 hover:text-white transition mt-2 block"
                >
                  +91 88733 68527
                </a>

              </div>

            </div>

          </div>

        </div>

        {/* Contact Form */}

        <div className="rounded-3xl border border-white/10 bg-[#18181B] p-8 lg:p-10">

          <h2 className="text-3xl font-bold mb-8">
            Send a Request
          </h2>

<form
  onSubmit={handleSubmit}
  className="grid grid-cols-1 md:grid-cols-2 gap-5"
>

  {/* First Name */}

  <Input
    type="text"
    placeholder="First Name"
    required
    value={formData.firstName}
    onChange={(e) =>
      setFormData({
        ...formData,
        firstName: e.target.value,
      })
    }
    className="h-12"
  />

  {/* Last Name */}

  <Input
    type="text"
    placeholder="Last Name"
    required
    value={formData.lastName}
    onChange={(e) =>
      setFormData({
        ...formData,
        lastName: e.target.value,
      })
    }
    className="h-12"
  />

  {/* Email */}

  <Input
    type="email"
    placeholder="Email Address"
    required
    value={formData.email}
    onChange={(e) =>
      setFormData({
        ...formData,
        email: e.target.value,
      })
    }
    className="h-12"
  />

  {/* Phone */}

  <Input
    type="text"
    placeholder="Mobile Number"
    required
    value={formData.phone}
    onChange={(e) =>
      setFormData({
        ...formData,
        phone: e.target.value,
      })
    }
    className="h-12"
  />

  {/* Course */}

  <div className="md:col-span-2">

    <Select
      value={formData.topic}
      onValueChange={(value) =>
        setFormData({
          ...formData,
          topic: value,
        })
      }
    >

      <SelectTrigger className="h-12">

        <SelectValue placeholder="Select a Course" />

      </SelectTrigger>

      <SelectContent>

        <SelectGroup>

          <SelectLabel>
            Courses
          </SelectLabel>

          {courses.map((course) => (

            <SelectItem
              key={course}
              value={course}
            >
              {course}
            </SelectItem>

          ))}

        </SelectGroup>

      </SelectContent>

    </Select>

  </div>

  {/* Message */}

  <div className="md:col-span-2">

    <Textarea
      rows={6}
      placeholder="Tell us about your goals..."
      required
      value={formData.message}
      onChange={(e) =>
        setFormData({
          ...formData,
          message: e.target.value,
        })
      }
      className="resize-none"
    />

  </div>
        {/* Success Message */}

      {success && (
        <div className="md:col-span-2 rounded-xl border border-green-500/20 bg-green-500/10 px-5 py-4 text-center text-green-400">
          ✅ Request sent successfully! We'll get back to you shortly.
        </div>
      )}

      {/* Submit Button */}

      <div className="md:col-span-2">

        <Button
          type="submit"
          disabled={loading}
          className="w-full h-12 bg-[#970747] hover:bg-[#b50957] text-white font-semibold transition-all duration-300"
        >
          {loading ? "Sending..." : "Send Request"}
        </Button>

      </div>

    </form>

  </div>

</div>

</div>

</section>
);
}