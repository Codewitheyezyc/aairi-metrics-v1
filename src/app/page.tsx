"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Glow from "@/components/ui/Glow";

const stats = [
  { value: "98.5%", label: "Data Quality Rate" },
  { value: "15+", label: "African Countries Covered" },
  { value: "1,200+", label: "Trained Enumerators" },
  { value: "50+", label: "High-Impact Projects" },
];

const expertiseList = [
  {
    title: "MEL System Design",
    desc: "Designing fit-for-purpose MEL frameworks, indicators, and monitoring systems aligned with program and donor requirements.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="currentColor"
        className="w-6 h-6 text-brand-sky"
      >
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <path d="m9 10 2 2 4-4" />
        <path d="M12 17v4M8 21h8" />
      </svg>
    ),
  },
  {
    title: "Research & Data Collection",
    desc: "Conducting high-quality quantitative and qualitative research to generate reliable, context-sensitive evidence.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="currentColor"
        className="w-6 h-6 text-brand-sky"
      >
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 18 0V5" />
        <path d="M3 12a9 3 0 0 0 18 0" />
      </svg>
    ),
  },
  {
    title: "Assessments & Surveys",
    desc: "Implementing baseline, midline, endline, and program assessments that support learning and accountability.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="currentColor"
        className="w-6 h-6 text-brand-sky"
      >
        <path d="M3 3v16a2 2 0 0 0 2 2h16" />
        <path d="M18 17V9M13 17V5M8 17v-3" />
      </svg>
    ),
  },
  {
    title: "Indicator Tracking & Dashboards",
    desc: "Supporting ongoing performance monitoring through structured indicator tracking and data visualization dashboards.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="currentColor"
        className="w-6 h-6 text-brand-sky"
      >
        <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="M12 11h4M12 16h4M8 11h.01M8 16h.01" />
      </svg>
    ),
  },
];

// Fades & slides wrapper presets for futuristic feel
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
} as const;

export default function HomePage() {
  return (
    <div className="relative overflow-hidden min-h-screen bg-brand-gray">
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[95vh] flex items-center justify-center py-20 overflow-hidden bg-brand-dark">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/about-image.png"
            alt="Aairi Metrics Abstract High Tech Background"
            fill
            sizes="100vw"
            priority
            quality={95}
            className="object-cover opacity-35 filter scale-105"
          />
          {/* Overlay mask */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/90 to-brand-dark/70" />
        </div>

        {/* FUTURISTIC CYBER GRID OVERLAY */}
        <svg
          className="absolute inset-0 w-full h-full stroke-white/5 [mask-image:radial-gradient(100%_100%_at_center,white,transparent)] z-10 pointer-events-none"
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

        {/* Ambient Pulsing Glow bubbles */}
        <Glow color="sky" size="xl" className="top-[-10%] left-[5%] opacity-35" />
        <Glow color="cyan" size="lg" className="bottom-[5%] right-[10%] opacity-25" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8 max-w-4xl mx-auto"
          >
            {/* Header Badge */}
            <motion.span
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4.5 py-1.5 border border-brand-sky/30 bg-brand-sky/10 text-brand-sky rounded-full text-xs sm:text-sm font-bold tracking-widest uppercase font-sans shadow-lg shadow-brand-sky/5"
            >
              <span className="w-2 h-2 bg-brand-sky rounded-full animate-ping shrink-0" />
              Gateway to Insight
            </motion.span>

            {/* Cinematic Animate Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-display leading-[1.08]"
            >
              Quality Data for <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-brand-sky to-cyan-300 bg-clip-text text-transparent filter drop-shadow-sm">
                Insightful Decision-Making
              </span> <br />
              Across Africa
            </motion.h1>

            {/* Subparagraph */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto font-sans leading-relaxed"
            >
              Aairi-Metrics Consulting delivers professional Monitoring, Evaluation,
              Research, and Learning (MERL) services that help organizations generate
              credible evidence, strengthen accountability, and improve outcomes.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Link href="/contact" className="w-full sm:w-auto">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03, boxShadow: "0 10px 25px -5px rgba(56, 189, 248, 0.4)" }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-premium w-full py-4 px-9 bg-brand-sky text-brand-navy font-extrabold rounded-full transition-all text-xs sm:text-sm uppercase tracking-widest shadow-lg shadow-brand-sky/20"
                >
                  Talk to an Expert
                </motion.button>
              </Link>
              <Link href="/services" className="w-full sm:w-auto">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03, backgroundColor: "rgba(255, 255, 255, 0.18)" }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-premium w-full py-4 px-9 bg-white/10 text-white font-extrabold rounded-full border border-white/20 backdrop-blur-md transition-all text-xs sm:text-sm uppercase tracking-widest"
                >
                  Explore Our Services
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats Bar (Slide In) */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, type: "spring", stiffness: 80 }}
            className="mt-20 max-w-5xl mx-auto bg-brand-navy/60 backdrop-blur-lg rounded-[2rem] p-8 border border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8 shadow-2xl relative overflow-hidden"
          >
            {/* Subtle inner grid lines */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

            {stats.map((stat, i) => (
              <div key={i} className="text-center relative z-10">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.8 + i * 0.1, type: "spring" }}
                  className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent"
                >
                  {stat.value}
                </motion.div>
                <div className="text-xs sm:text-sm font-semibold tracking-wider text-brand-sky uppercase mt-1.5 font-sans">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= ABOUT US PREVIEW SECTION ================= */}
      <section className="py-24 lg:py-36 bg-slate-50 relative overflow-hidden">
        {/* Abstract Glow bubble */}
        <Glow color="mixed" size="lg" className="-top-20 -left-20 opacity-15" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-16 lg:gap-20">
            {/* Left Image Column */}
            <motion.div
              initial={{ x: -60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 60, damping: 15 }}
              className="lg:col-span-5 relative group justify-self-center lg:justify-self-start"
            >
              <div className="absolute inset-0 bg-brand-sky rounded-[2.5rem] rotate-3 scale-95 opacity-20 blur-xl group-hover:rotate-6 transition-transform duration-500" />
              <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl border-4 border-white aspect-square max-w-[450px]">
                <Image
                  src="/about-company.png"
                  alt="Aairi Metrics Data Analysis Office"
                  width={450}
                  height={450}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Right Content Column */}
            <motion.div
              initial={{ x: 60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 60, damping: 15 }}
              className="lg:col-span-7 space-y-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-navy/5 border border-brand-navy/10 text-brand-navy rounded-full text-xs font-bold uppercase tracking-widest">
                <span className="w-1.5 h-1.5 bg-brand-sky rounded-full shrink-0" />
                About Us
              </span>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-display leading-[1.12]">
                Driving Evidence-Based Impact
              </h2>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans">
                We support governments, development partners, NGOs, and private sector
                organizations with high-quality data and evaluations that strengthen
                programs and inform sustainable decisions.
              </p>

              {/* Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {[
                  "End-to-end MERL support",
                  "Research and evaluation Services",
                  "Field data collection",
                  "Learning for better decisions",
                ].map((pillar, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02, x: 4 }}
                    className="flex items-center gap-3 bg-white p-4.5 rounded-2xl border border-slate-200 shadow-sm"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-5.5 h-5.5 text-brand-sky shrink-0"
                    >
                      <path
                        fillRule="evenodd"
                        d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-sm font-bold text-slate-800 leading-snug">
                      {pillar}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="pt-6">
                <Link href="/about">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-premium py-3.5 px-7 bg-brand-navy hover:bg-brand-navy/95 text-white font-extrabold rounded-full shadow-lg shadow-brand-navy/10 text-xs sm:text-sm uppercase tracking-widest"
                  >
                    Learn More About Us
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= AREAS OF EXPERTISE SECTION ================= */}
      <section className="py-24 lg:py-36 bg-brand-dark text-white relative overflow-hidden">
        {/* Dotted grid behind cards */}
        <svg
          className="absolute inset-0 w-full h-full stroke-white/5 [mask-image:radial-gradient(100%_100%_at_bottom,white,transparent)] z-0 pointer-events-none"
          aria-hidden="true"
        >
          <rect width="100%" height="100%" fill="url(#cyber-grid)" />
        </svg>

        {/* Abstract lights */}
        <Glow color="sky" size="lg" className="-bottom-20 -right-20 opacity-20" />
        <Glow color="cyan" size="md" className="-top-20 -left-20 opacity-15" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 text-brand-sky rounded-full text-xs font-bold uppercase tracking-widest border border-white/5">
              <span className="w-1.5 h-1.5 bg-brand-sky rounded-full" />
              Services
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-white leading-none">
              Our Areas of Expertise
            </h2>
            <p className="text-base text-slate-300 font-sans leading-relaxed">
              We support organizations to design and strengthen practical,
              fit-for-purpose MEL systems. Our work includes frameworks, logic models, surveys, and DQAs.
            </p>
          </div>

          {/* Cards Grid with Framer Motion Stagger */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          >
            {expertiseList.map((item, index) => (
              <motion.div key={index} variants={itemVariants} className="h-full">
                <Link href="/services">
                  <motion.div
                    whileHover={{
                      y: -10,
                      backgroundColor: "rgba(10, 37, 64, 0.95)",
                      boxShadow: "0 25px 50px -12px rgba(56, 189, 248, 0.15)",
                    }}
                    className="glow-card glass-panel-dark p-7 rounded-3xl h-full flex flex-col justify-between cursor-pointer group transition-all duration-300"
                  >
                    <div className="space-y-4">
                      <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:border-brand-sky/40 transition-all duration-300">
                        {item.icon}
                      </div>
                      <h3 className="text-lg font-bold font-display text-white group-hover:text-brand-sky transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <div className="pt-6 flex items-center gap-2 text-brand-sky text-xs font-bold uppercase tracking-widest group-hover:translate-x-1.5 transition-transform duration-300">
                      <span>Learn More</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2.5"
                        stroke="currentColor"
                        className="w-3.5 h-3.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                        />
                      </svg>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= WORKS / CASE STUDIES SECTION ================= */}
      <section className="py-24 lg:py-36 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-sky/10 text-brand-navy rounded-full text-xs font-bold uppercase tracking-widest">
              <span className="w-1.5 h-1.5 bg-brand-sky rounded-full animate-pulse" />
              Projects
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-display">
              Our Works & Case Studies
            </h2>
          </div>

          <div className="space-y-20 lg:space-y-28">
            {/* Project 1 */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-16 bg-brand-sky p-6 sm:p-12 rounded-[2.5rem] shadow-xl relative overflow-hidden group"
            >
              {/* Background gradient decorative element */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/25 to-transparent pointer-events-none z-0" />

              <div className="relative h-[250px] sm:h-[350px] md:h-[400px] w-full rounded-3xl overflow-hidden shadow-lg border-2 border-white/20 lg:col-span-6 z-10">
                <Image
                  src="/project2.png"
                  alt="Climate Resilience and Agricultural Systems Assessment in Plateau State"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="lg:col-span-6 space-y-6 text-brand-navy relative z-10">
                <div className="space-y-4">
                  <span className="text-xs font-extrabold uppercase tracking-widest bg-brand-navy/15 px-4 py-1.5 rounded-full inline-block">
                    Independent Research & Data Collection
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight">
                    Climate Resilience & Agricultural Systems Assessment — Plateau State, Nigeria
                  </h3>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-sans">
                    Aairi-Metrics supported a climate resilience and agricultural systems
                    assessment in semi-arid communities in Plateau State, focusing on how
                    climate change affects agricultural productivity, access to inputs, and
                    adaptation practices among smallholder farmers.
                  </p>
                </div>
                <div className="pt-2">
                  <Link href="/projects">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="btn-premium flex items-center space-x-2 py-3.5 px-7 bg-brand-navy text-white font-extrabold rounded-full shadow-lg shadow-brand-navy/20 text-xs sm:text-sm uppercase tracking-widest"
                    >
                      See Project Details
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-16 bg-brand-dark text-slate-200 p-6 sm:p-12 rounded-[2.5rem] shadow-xl relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/60 to-transparent pointer-events-none z-0" />

              {/* Image in right column on desktop */}
              <div className="relative h-[250px] sm:h-[350px] md:h-[400px] w-full rounded-3xl overflow-hidden shadow-lg border-2 border-slate-800 lg:col-span-6 lg:order-last z-10">
                <Image
                  src="/project-image1.png"
                  alt="Maternal and Child Health Service Delivery Monitoring in Akwa Ibom State"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="lg:col-span-6 space-y-6 relative z-10">
                <div className="space-y-4">
                  <span className="text-xs font-extrabold uppercase tracking-widest bg-white/10 text-brand-sky px-4 py-1.5 rounded-full inline-block border border-white/5">
                    Independent Monitoring & Field Coordination
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight text-white">
                    Maternal & Child Health Service Delivery Monitoring — Akwa Ibom State, Nigeria
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
                    Aairi-Metrics provided field monitoring and coordination support for a
                    maternal and child health service delivery initiative focused on Vitamin A
                    supplementation and nutrition services for women and children under five.
                  </p>
                </div>
                <div className="pt-2">
                  <Link href="/projects">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="btn-premium flex items-center space-x-2 py-3.5 px-7 bg-white text-brand-dark font-extrabold rounded-full shadow-lg shadow-white/5 text-xs sm:text-sm uppercase tracking-widest"
                    >
                      See Project Details
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= WORK WITH US CTA ================= */}
      <section className="py-28 bg-brand-dark relative overflow-hidden flex items-center justify-center">
        {/* Dotted grid */}
        <svg
          className="absolute inset-0 w-full h-full stroke-white/5 [mask-image:radial-gradient(100%_100%_at_center,white,transparent)] z-0 pointer-events-none"
          aria-hidden="true"
        >
          <rect width="100%" height="100%" fill="url(#cyber-grid)" />
        </svg>

        {/* Glow */}
        <Glow color="sky" size="lg" className="-bottom-20 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-8"
          >
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#d7f2fe] font-display leading-tight">
              Ready to generate credible evidence & enhance your impact?
            </h3>
            <p className="text-slate-300 font-sans text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Our expert MERL consultants are here to help you structure indicators, conduct field surveys, and design robust evaluation models.
            </p>
            <div>
              <Link href="/contact">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-premium inline-flex items-center space-x-2.5 py-4 px-9 bg-white text-brand-dark font-extrabold rounded-full shadow-xl text-xs sm:text-sm uppercase tracking-widest"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                    stroke="currentColor"
                    className="w-4 h-4 animate-bounce text-brand-dark"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a.75.75 0 0 1-1.074-.765 5.99 5.99 0 0 0 1.123-2.994A10.08 10.08 0 0 1 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z"
                    />
                  </svg>
                  <span>Talk to an Expert</span>
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
