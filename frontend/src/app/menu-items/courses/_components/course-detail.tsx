import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "@/app/navbar/navbar";
import Footer from "./footer";
import { Button } from "@/components/ui/button";
import { ShoppingCart, CheckCircle2, BookOpen, Clock, BarChart } from "lucide-react";
import { loadRazorpayCheckout, openCheckout } from "@/lib/razorpay";


import { toast } from 'react-toastify';

type CourseItem = {
  courseId: string;
  price: string;
  image: string;
  features: string[];
  demoVideo?: string;
  title: string;
  description: string;
};

// function rupeesToPaise(str: string) {
//   const clean = str.replace(/[^\d]/g, "");
//   const rupees = parseInt(clean, 10);
//   return rupees * 100;
// }

export default function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState<CourseItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCourse() {
      if (!courseId) return;

      try {
        setLoading(true);
        // Ensure fetching from the correct backend URL
        const response = await axios.get(`https://algofinalweb-backend-rohit.onrender.com/api/courses/${courseId}`);
        setCourse(response.data);
        setError(null);
      } catch (err: unknown) {
        if (axios.isAxiosError(err)) {
          setError(err.response?.data?.error || 'Login failed');    
        } else {
          setError('Something went wrong');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchCourse();
    window.scrollTo(0, 0);
  }, [courseId]);

async function handleBuy() {
  if (!course) return;

  const token = localStorage.getItem("token");

  if (!token) {
    toast.error("Please login to enroll in this course.");
    navigate("/login");
    return;
  }

  let currentUser;

  try {
    const response = await axios.get(
      "https://algofinalweb-backend-rohit.onrender.com/api/auth/me",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    currentUser = response.data.user;

  } catch (err) {

    console.error(err);

    toast.error("Session expired. Please login again.");

    localStorage.removeItem("token");

    navigate("/login");

    return;

  }

  const userId = currentUser.id || currentUser._id;

  if (!userId) {

    toast.error("Unable to identify user.");

    return;

  }

  const loaded = await loadRazorpayCheckout();

  if (!loaded) {

    toast.error("Unable to load Razorpay.");

    return;

  }

  try {

    const res = await axios.post(
      "https://algofinalweb-backend-rohit.onrender.com/api/payment/create-order",
      {
        courseId: course.courseId,
        userId,
      }
    );

    const {
      orderId,                
      key_id,
      currency,
      amount,
    } = res.data;

        openCheckout(
      {
        key: key_id,
        amount,
        currency,
        name: "AlgoAscend",
        description: course.title,
        order_id: orderId,

        prefill: {
          name: currentUser.name || "",
          email: currentUser.email || "",
          contact: currentUser.mobile || "",
        },

        theme: {
          color: "#2563EB",
        },
      },

      async (resp) => {

        try {

          const verify = await axios.post(
            "https://algofinalweb-backend-rohit.onrender.com/api/payment/verify",
            {
              razorpay_order_id: resp.razorpay_order_id,
              razorpay_payment_id: resp.razorpay_payment_id,
              razorpay_signature: resp.razorpay_signature,
              courseId: course.courseId,
              userId,
            }
          );

          if (verify.data.success) {

            toast.success(
              "Payment Successful! Course unlocked."
            );

            navigate("/profile");

          } else {

            toast.error(
              "Payment verification failed."
            );

          }

        } catch (err) {

          console.error(err);

          toast.error(
            "Payment verification failed."
          );

        }

      },

      () => {

        toast.error(
          "Payment cancelled."
        );

      }

    );

  } catch (err) {

    console.error(err);

    toast.error(
      "Unable to create Razorpay order."
    );

  }

}
  if (loading) {
    return (
      <div className="flex flex-col w-full min-h-screen bg-[#0F1115]">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-pulse text-xl text-[#3B82F6]">Loading Course Details...</div>
        </div>
        <Footer />
      </div>
    );
  }
  if (error || !course) {
    return (
      <div className="flex flex-col w-full min-h-screen bg-[#0F1115]">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-3xl font-bold mb-4 text-red-500">{error || "Course Not Found"}</h1>
          <p className="text-gray-400 mb-8 max-w-md">
            We couldn't find the course you're looking for. It might have been moved or doesn't exist.
          </p>
          <Link to="/courses">
            <Button variant="outline" className="border-[#3B82F6] text-[#3B82F6] hover:bg-[#2563EB]">
              ← Back to Courses
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-[#0F1115] text-white">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-12 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* LEFT COLUMN: CONTENT */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <nav className="flex mb-6 text-sm text-gray-500 gap-2">
                <Link to="/" className="hover:text-[#3B82F6]">Home</Link>
                <span>/</span>
                <Link to="/courses" className="hover:text-[#3B82F6]">Courses</Link>
                <span>/</span>
                <span className="text-[#3B82F6] truncate">{course.title}</span>
              </nav>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
                {course.title}
              </h1>
              <p className="text-lg text-gray-400 leading-relaxed mb-8">
                {course.description}
              </p>
              
              <div className="flex flex-wrap gap-6 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#3B82F6]" />
                  <span>Self-paced Learning</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart className="w-5 h-5 text-[#3B82F6]" />
                  <span>Beginner to Advanced</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#3B82F6]" />
                  <span>Hands-on Projects</span>
                </div>
              </div>
            </div>


{/* PREMIUM COURSE OVERVIEW SECTION */}

<div className="relative overflow-hidden rounded-3xl border border-gray-800 bg-gradient-to-br from-[#1A1D23] via-[#161A20] to-[#0F1115] shadow-2xl">

  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#3B82F620,transparent_40%)]" />

  <div className="relative p-8 md:p-10">

    <div className="flex flex-col lg:flex-row gap-10">

      {/* LEFT */}

      <div className="flex-1">

        <span className="inline-flex items-center px-4 py-2 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#60A5FA] text-sm font-semibold">
          🚀 Industry Ready Learning Path
        </span>

        <h2 className="text-3xl md:text-4xl font-black mt-6 mb-4">
          Transform Your Skills Into
          <span className="text-[#3B82F6]"> Real Opportunities</span>
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed">
          This course is designed to help you build practical skills,
          create portfolio-worthy projects, strengthen problem-solving,
          and prepare for real-world technical challenges.
        </p>

        <div className="grid grid-cols-2 gap-4 mt-8">

          <div className="bg-black/20 border border-gray-800 rounded-2xl p-5">
            <div className="text-3xl font-black text-[#3B82F6]">
              15+
            </div>
            <div className="text-sm text-gray-400">
              Real Projects
            </div>
          </div>

          <div className="bg-black/20 border border-gray-800 rounded-2xl p-5">
            <div className="text-3xl font-black text-[#3B82F6]">
              50+
            </div>
            <div className="text-sm text-gray-400">
              Assignments
            </div>
          </div>

          <div className="bg-black/20 border border-gray-800 rounded-2xl p-5">
            <div className="text-3xl font-black text-[#3B82F6]">
              1 Year
            </div>
            <div className="text-sm text-gray-400">
              Access
            </div>
          </div>

          <div className="bg-black/20 border border-gray-800 rounded-2xl p-5">
            <div className="text-3xl font-black text-[#3B82F6]">
              Certificate
            </div>
            <div className="text-sm text-gray-400">
              Included
            </div>
          </div>

        </div>

      </div>

      {/* RIGHT */}

      <div className="flex-1">

        <div className="rounded-3xl bg-[#0F1115] border border-gray-800 p-6">

          <h3 className="text-2xl font-bold mb-6">
            Learning Journey
          </h3>

          <div className="space-y-6">

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-[#3B82F6] flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h4 className="font-semibold">
                  Fundamentals
                </h4>
                <p className="text-sm text-gray-400">
                  Build a strong foundation.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-[#3B82F6] flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h4 className="font-semibold">
                  Guided Projects
                </h4>
                <p className="text-sm text-gray-400">
                  Apply concepts practically.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-[#3B82F6] flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h4 className="font-semibold">
                  Advanced Concepts
                </h4>
                <p className="text-sm text-gray-400">
                  Learn industry-level techniques.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-[#3B82F6] flex items-center justify-center font-bold">
                4
              </div>
              <div>
                <h4 className="font-semibold">
                  Career Readiness
                </h4>
                <p className="text-sm text-gray-400">
                  Portfolio, interviews & growth.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

</div>


            {/* FEATURES SECTION */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#3B82F6]" />
                What you'll learn
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 bg-[#1A1D23] p-4 rounded-xl border border-gray-800 hover:border-[#3B82F6]/30 transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-gray-300 leading-snug">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: STICKY SIDEBAR */}
          <div className="lg:col-span-1">
            <div className="sticky top-83 bg-[#1A1D23] rounded-2xl border border-gray-800 p-8 shadow-2xl space-y-8">
              <div className="space-y-2 text-center lg:text-left">
                <span className="text-[#3B82F6] text-sm font-bold tracking-widest uppercase">Premium Course</span>

                <div className="text-4xl font-black text-white">{course.price}</div>
                                <div className="text-sm font-black text-white">Inclusive of All Taxes</div>

              </div>

              <div className="space-y-3">
                <Button 
                  onClick={handleBuy}
                  className="w-full h-14 bg-[#3B82F6] hover:bg-[#2563EB] text-white font-bold text-lg rounded-xl shadow-lg shadow-[#3B82F6]/20 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3"
                >
                  <ShoppingCart className="w-6 h-6" />
                  Enroll Now
                </Button>
                <div className="grid grid-cols-2 gap-3">
                  {/* <Button variant="outline" className="h-12 border-gray-800 bg-gray-900/50 hover:bg-gray-800 text-gray-300 rounded-xl flex items-center justify-center gap-2">
                    <Heart className="w-5 h-5" />
                    Wishlist
                  </Button>
                  <Button variant="outline" className="h-12 border-gray-800 bg-gray-900/50 hover:bg-gray-800 text-gray-300 rounded-xl flex items-center justify-center gap-2">
                    <FileText className="w-5 h-5" />
                    Brochure
                  </Button> */}
                </div>
              </div>

              <div className="pt-8 border-t border-gray-800 space-y-4">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Includes:</p>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-center gap-3 italic">✓ Access on mobile and TV</li>
                  <li className="flex items-center gap-3 italic">✓ Certificate of completion</li>
                  <li className="flex items-center gap-3 italic">✓ Q&A with instructors</li>
                  <li className="flex items-center gap-3 italic">✓ Downloadable resources</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
