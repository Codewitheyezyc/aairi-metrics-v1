"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../ui/Logo";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 85, damping: 15 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "glass-panel bg-white/80 shadow-md py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* LOGO */}
            <Link href="/" className="flex items-center">
              <Logo size={46} showText={true} />
            </Link>

            {/* DESKTOP NAV ITEMS */}
            <div className="hidden md:flex items-center space-x-8">
              <ul className="flex items-center space-x-8">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.href} className="relative">
                      <Link
                        href={link.href}
                        className={`relative font-sans text-sm font-bold tracking-wider transition-colors py-2.5 px-1 block ${
                          isActive
                            ? "text-[#1864ab]"
                            : "text-slate-600 hover:text-brand-navy"
                        }`}
                      >
                        {link.label}
                        {isActive && (
                          <motion.span
                            layoutId="activeNavLine"
                            transition={{ type: "spring", stiffness: 100, damping: 15 }}
                            className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#1864ab] rounded-full"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* GET IN TOUCH CTA */}
              <Link href="/contact">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03, boxShadow: "0 8px 20px -4px rgba(10, 37, 64, 0.2)" }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-premium flex items-center space-x-2 py-2.5 px-5 bg-brand-navy text-white text-sm font-bold rounded-full shadow-lg shadow-brand-navy/15 hover:bg-brand-navy/95 transition-all duration-300"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 text-white animate-pulse"
                  >
                    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"></path>
                  </svg>
                  <span>Get In Touch</span>
                </motion.button>
              </Link>
            </div>

            {/* MOBILE MENU TOGGLER */}
            <div className="flex md:hidden items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-brand-navy hover:bg-slate-100 transition-colors focus:outline-none"
                aria-label="Toggle Menu"
              >
                {isOpen ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="4" y1="12" x2="20" y2="12"></line>
                    <line x1="4" y1="6" x2="20" y2="6"></line>
                    <line x1="4" y1="18" x2="20" y2="18"></line>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE DRAWER WITH ANIMATED ENTRY AND EXIT */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            {/* Sliding Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className="absolute top-0 right-0 bottom-0 w-[80%] max-w-sm bg-white shadow-2xl p-6 pt-24 flex flex-col justify-between"
            >
              <ul className="flex flex-col space-y-5">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`block font-sans text-lg font-extrabold transition-all py-2.5 border-b border-slate-100 ${
                          isActive
                            ? "text-[#1864ab] pl-3 border-l-4 border-l-[#1864ab] bg-slate-50 rounded-r-xl"
                            : "text-slate-700 hover:text-brand-navy hover:pl-2"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto">
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center space-x-2 py-3.5 px-6 bg-brand-navy text-white font-bold rounded-full shadow-lg"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4 text-white"
                    >
                      <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"></path>
                    </svg>
                    <span>Get In Touch</span>
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
