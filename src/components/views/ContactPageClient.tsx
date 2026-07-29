"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Glow from "@/components/ui/Glow";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 95, damping: 15 },
  },
} as const;

export default function ContactPageClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmitError(null);
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) tempErrors.name = "Full Name is required.";
    if (!formData.email.trim()) {
      tempErrors.email = "Email address is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required.";
    if (!formData.message.trim()) tempErrors.message = "Message cannot be empty.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message. Please try again.");
      }

      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err: unknown) {
      console.error("Form submit error:", err);
      setIsSubmitting(false);
      setSubmitError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred while sending your message. Please try again."
      );
    }
  };

  return (
    <div className="relative overflow-hidden min-h-screen bg-brand-gray">
      {/* ================= HEADER HERO ================= */}
      <section className="bg-brand-dark text-white py-20 md:py-28 relative overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full stroke-white/5 [mask-image:radial-gradient(100%_100%_at_bottom,white,transparent)] z-0 pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="cyber-grid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
              x="-1"
              y="-1"
            >
              <path d="M.5 60V.5H60" fill="none" strokeDasharray="3 3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cyber-grid)" />
        </svg>

        <Glow color="sky" size="lg" className="-top-20 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <motion.h1
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display tracking-tight text-white leading-none"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-slate-300 font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Get in touch with Aairi Metrics today to discuss evaluations, baseline studies, or localized enumerator training.
          </motion.p>
        </div>
      </section>

      {/* ================= DETAILS & FORM GRID ================= */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            {/* Left Contact Info Column */}
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 space-y-8"
            >
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest bg-brand-sky/10 text-brand-navy px-4 py-1.5 rounded-full inline-block">
                  Get in touch
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900 font-display">
                  Start a Collaboration
                </h2>
                <p className="text-slate-500 font-sans text-base leading-relaxed">
                  We look forward to partnering with your organization. Feel free to visit
                  our head office in Abuja or call us directly.
                </p>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                {/* Address Card */}
                <motion.div
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 4 }}
                  className="flex gap-4.5 p-6 bg-slate-50 border border-slate-200/60 rounded-3xl shadow-sm cursor-default transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-slate-200 shrink-0 shadow-sm">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      className="w-6 h-6 text-brand-sky"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 font-display text-base">Office Address</h4>
                    <p className="text-sm text-slate-500 font-sans mt-1 leading-snug">
                      18A Biltmore Homes Estate, Galadimawa, Abuja, Nigeria
                    </p>
                  </div>
                </motion.div>

                {/* Direct Contact Card */}
                <motion.div
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 4 }}
                  className="flex gap-4.5 p-6 bg-slate-50 border border-slate-200/60 rounded-3xl shadow-sm cursor-default transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-slate-200 shrink-0 shadow-sm">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      className="w-6 h-6 text-brand-sky"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.802-5.183-4.161-6.984-6.984l1.292-.97c.362-.271.528-.733.417-1.173L6.763 2.553a1.228 1.228 0 00-1.091-.852H4.125a2.25 2.25 0 00-2.25 2.25v2.25z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 font-display text-base">Direct Contact</h4>
                    <p className="text-sm text-slate-500 font-sans mt-1 leading-normal">
                      <a href="tel:+2348034053307" className="hover:text-[#1864ab] font-bold transition-colors">
                        +234 803 4053307
                      </a>
                      <br />
                      <a href="mailto:info@aairimetrics.com" className="hover:text-[#1864ab] font-bold transition-colors">
                        info@aairimetrics.com
                      </a>
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right Contact Form Column with EmailJS */}
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-7 bg-slate-50 p-8 sm:p-12 rounded-[2.5rem] border border-slate-200 shadow-lg relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-sky/5 to-transparent pointer-events-none z-0" />

              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 100 }}
                    className="relative z-10 py-12 text-center space-y-6 flex flex-col items-center"
                  >
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center border-2 border-emerald-500 shadow-md">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="3"
                        stroke="currentColor"
                        className="w-8 h-8 text-emerald-600 animate-pulse"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </div>
                    <div className="space-y-2 select-none">
                      <h3 className="text-2xl font-extrabold font-display text-slate-900">Thank You!</h3>
                      <p className="text-sm sm:text-base text-slate-600 font-sans max-w-sm mx-auto leading-relaxed">
                        Your inquiry has been successfully received. An experienced MERL specialist from Aairi Metrics will reach out to you within 24 hours.
                      </p>
                    </div>
                    <motion.button
                      onClick={() => setSubmitSuccess(false)}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-premium py-2.5 px-6 bg-brand-navy hover:bg-brand-navy/95 text-white font-extrabold rounded-full shadow-md text-xs uppercase tracking-widest transition-all"
                    >
                      Send Another Message
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="relative z-10 space-y-6"
                  >
                    {submitError && (
                      <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl">
                        {submitError}
                      </div>
                    )}

                    <div className="flex flex-col space-y-1.5 relative">
                      <label htmlFor="name" className="text-xs font-bold text-slate-700 uppercase tracking-widest font-display">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Dr. John Doe"
                        className={`w-full py-3 px-4 rounded-xl bg-white border font-sans text-sm outline-none transition-all ${
                          errors.name
                            ? "border-red-400 focus:border-red-500"
                            : "border-slate-200 focus:border-brand-sky focus:ring-1 focus:ring-brand-sky"
                        }`}
                      />
                      {errors.name && <span className="text-xs font-bold text-red-500 mt-1 font-sans">{errors.name}</span>}
                    </div>

                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold text-slate-700 uppercase tracking-widest font-display">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. john@organization.org"
                        className={`w-full py-3 px-4 rounded-xl bg-white border font-sans text-sm outline-none transition-all ${
                          errors.email
                            ? "border-red-400 focus:border-red-500"
                            : "border-slate-200 focus:border-brand-sky focus:ring-1 focus:ring-brand-sky"
                        }`}
                      />
                      {errors.email && <span className="text-xs font-bold text-red-500 mt-1 font-sans">{errors.email}</span>}
                    </div>

                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="subject" className="text-xs font-bold text-slate-700 uppercase tracking-widest font-display">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        placeholder="e.g. Baseline Survey Inquiry"
                        className={`w-full py-3 px-4 rounded-xl bg-white border font-sans text-sm outline-none transition-all ${
                          errors.subject
                            ? "border-red-400 focus:border-red-500"
                            : "border-slate-200 focus:border-brand-sky focus:ring-1 focus:ring-brand-sky"
                        }`}
                      />
                      {errors.subject && <span className="text-xs font-bold text-red-500 mt-1 font-sans">{errors.subject}</span>}
                    </div>

                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="message" className="text-xs font-bold text-slate-700 uppercase tracking-widest font-display">
                        Message Details
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="How can we help your program generate evidence or design indicator tracking systems?"
                        className={`w-full py-3 px-4 rounded-xl bg-white border font-sans text-sm outline-none transition-all resize-none ${
                          errors.message
                            ? "border-red-400 focus:border-red-500"
                            : "border-slate-200 focus:border-brand-sky focus:ring-1 focus:ring-brand-sky"
                        }`}
                      />
                      {errors.message && <span className="text-xs font-bold text-red-500 mt-1 font-sans">{errors.message}</span>}
                    </div>

                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={isSubmitting ? {} : { scale: 1.02 }}
                      whileTap={isSubmitting ? {} : { scale: 0.98 }}
                      className={`btn-premium w-full py-4 px-6 font-extrabold rounded-xl text-xs sm:text-sm uppercase tracking-widest text-white shadow-md transition-all flex items-center justify-center space-x-2 ${
                        isSubmitting
                          ? "bg-slate-400 shadow-none cursor-not-allowed"
                          : "bg-brand-navy hover:bg-brand-navy/95 cursor-pointer shadow-brand-navy/20"
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <svg
                            className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <span>Send Message</span>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
