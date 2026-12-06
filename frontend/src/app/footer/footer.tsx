import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <>
      <footer className="mt-20 bg-[#18181B] w-full py-14 px-8 md:px-24">
        <div className="footercontainer">

          {/* About */}
          <div className="sec aboutus">
            <Link to="/">
              <img
                src="/logo.png"
                alt="AlgoAscend Logo"
                className="h-20 w-20 mb-4 cursor-pointer"
              />
            </Link>

            <p className="text-gray-400 leading-7">
              Transforming programming education through industry-aligned
              curriculum, hands-on projects, and expert mentors from leading
              technology companies.
            </p>
          </div>

          {/* Quick Links */}
          <div className="sec quickLinks">
            <h2 className="text-2xl font-semibold mb-5">Quick Links</h2>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="hover:text-[#c2185b] transition duration-300"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/courses"
                  className="hover:text-[#c2185b] transition duration-300"
                >
                  Courses
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="hover:text-[#c2185b] transition duration-300"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/gallery"
                  className="hover:text-[#c2185b] transition duration-300"
                >
                  Gallery
                </Link>
              </li>

              <li>
                <Link
                  to="/institutions"
                  className="hover:text-[#c2185b] transition duration-300"
                >
                  Schools & Institutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="sec contact">
            <h2 className="text-2xl font-semibold mb-5">Contact Us</h2>

            <ul className="info space-y-5">
              <li className="flex items-center gap-3">
                <Mail size={20} />
                <a
                  href="mailto:info@algoascend.in"
                  className="hover:text-[#c2185b]"
                >
                  info@algoascend.in
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={20} />
                <a
                  href="tel:+918873368527"
                  className="hover:text-[#c2185b]"
                >
                  +91 88733 68527
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin size={20} className="mt-1" />
                <span>
                  Nikaya Colony,
                  <br />
                  Bokaro, Jharkhand,
                  <br />
                  India
                </span>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      <div className="copyrightText bg-[#121214] text-center py-5 text-gray-400 border-t border-gray-800">
        <p>© 2026 AlgoAscend. All Rights Reserved.</p>
      </div>
    </>
  );
}