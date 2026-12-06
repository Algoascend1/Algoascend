import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

import { useScrollTop } from "@/hooks/use-scroll-top";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { Logo } from "@/components/logo";
import ActionButton from "./_components/action-button";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const scrolled = useScrollTop();
  const [mobileOpen, setMobileOpen] = useState(false);

  /* Lock body scroll */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* Close mobile menu on desktop */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      {/* Navbar */}

      <header
        className={cn(
          "fixed top-0 left-0 w-full z-[9999] border-b border-gray-800 bg-[#0F1115]/95 backdrop-blur-lg transition-all duration-300",
          scrolled && "shadow-xl"
        )}
      >
        <div className="max-w-7xl mx-auto h-20 px-4 sm:px-6 lg:px-10 xl:px-16 flex items-center justify-between">

          {/* Logo */}

          <div onClick={() => setMobileOpen(false)}>
            <Logo />
          </div>

          {/* Desktop Navigation */}

          <div className="hidden lg:flex items-center gap-8">

            <NavigationMenu>

              <NavigationMenuList>

                <NavigationMenuItem>

                  <NavigationMenuTrigger>
                    Courses
                  </NavigationMenuTrigger>

                  <NavigationMenuContent className="bg-[#0F1115] border border-gray-800 text-white rounded-xl">

                    <div className="w-72 p-3">

                      <Link
                        to="/courses#foundations"
                        className="block rounded-lg px-4 py-3 hover:bg-zinc-800 transition"
                      >
                        Foundations Track
                      </Link>

                      <Link
                        to="/courses#software-engineering"
                        className="block rounded-lg px-4 py-3 hover:bg-zinc-800 transition"
                      >
                        Software Engineering Track
                      </Link>

                      <Link
                        to="/courses#data-analytics"
                        className="block rounded-lg px-4 py-3 hover:bg-zinc-800 transition"
                      >
                        Data & Analytics Track
                      </Link>

                      <div className="border-t border-zinc-800 mt-3 pt-3">

                        <Link
                          to="/courses"
                          className="text-sm text-blue-400 hover:text-blue-300"
                        >
                          View all courses →
                        </Link>

                      </div>

                    </div>

                  </NavigationMenuContent>

                </NavigationMenuItem>

                <NavigationMenuItem>

                  <NavigationMenuLink asChild>

                    <Link to="/institutions">
                      Schools & Institutions
                    </Link>

                  </NavigationMenuLink>

                </NavigationMenuItem>

                <NavigationMenuItem>

                  <NavigationMenuLink asChild>

                    <Link to="/about">
                      About Us
                    </Link>

                  </NavigationMenuLink>

                </NavigationMenuItem>

                <NavigationMenuItem>

                  <NavigationMenuLink asChild>

                    <Link to="/gallery">
                      Gallery
                    </Link>

                  </NavigationMenuLink>

                </NavigationMenuItem>

              </NavigationMenuList>

            </NavigationMenu>

            <ActionButton />

          </div>

          {/* Mobile Toggle */}

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden text-white p-2 rounded-lg hover:bg-zinc-800 transition"
          >
            {mobileOpen ? <X size={30} /> : <Menu size={30} />}
          </button>

        </div>

      </header>

      {/* Overlay */}

      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/60 z-[9997] lg:hidden"
        />
      )}
            {/* ================= Mobile Menu ================= */}

      <div
        className={cn(
          "fixed top-20 left-0 right-0 lg:hidden z-[9998] bg-[#0F1115] border-t border-gray-800 shadow-2xl transition-all duration-300 ease-in-out overflow-hidden",
          mobileOpen
            ? "max-h-screen opacity-100 translate-y-0"
            : "max-h-0 opacity-0 -translate-y-4 pointer-events-none"
        )}
      >
        <div className="px-6 py-8 flex flex-col gap-6">

          <Link
            to="/courses"
            onClick={() => setMobileOpen(false)}
            className="text-lg font-medium text-white hover:text-[#3B82F6] transition-colors"
          >
            Courses
          </Link>

          <Link
            to="/institutions"
            onClick={() => setMobileOpen(false)}
            className="text-lg font-medium text-white hover:text-[#3B82F6] transition-colors"
          >
            Schools & Institutions
          </Link>

          <Link
            to="/about"
            onClick={() => setMobileOpen(false)}
            className="text-lg font-medium text-white hover:text-[#3B82F6] transition-colors"
          >
            About Us
          </Link>

          <Link
            to="/gallery"
            onClick={() => setMobileOpen(false)}
            className="text-lg font-medium text-white hover:text-[#3B82F6] transition-colors"
          >
            Gallery
          </Link>

          <div className="border-t border-zinc-800 pt-6">
            <ActionButton />
          </div>

        </div>
      </div>
    </>
  );
}

