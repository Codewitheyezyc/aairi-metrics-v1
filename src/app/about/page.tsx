"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Glow from "@/components/ui/Glow";

const values = [
  {
    title: "Integrity",
    text: "Always evidence-first.",
    desc: "We stand firmly by the evidence our data generates, maintaining strict methodological rigor and ethical research standards above all else.",
    icon: (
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
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
  },
  {
    title: "Clarity",
    text: "Data simplified into insights.",
    desc: "We cut through analytical noise, translating complex tables and evaluations into clear, actionable recommendations that direct real-world strategy.",
    icon: (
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
          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    title: "Excellence",
    text: "High-quality analytics, always.",
    desc: "We hold our outputs to the highest standard, matching senior-level attention to detail with standard data cleaning and review protocols.",
    icon: (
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
          d="M11.48 3.499c.172-.34.686-.34.858 0l2.69 5.462 6.028.875c.376.054.526.508.254.774l-4.363 4.254 1.03 6.006c.068.397-.35.699-.706.512l-5.39-2.834-5.39 2.834c-.357.187-.775-.116-.706-.512l1.03-6.006L1.71 10.412c-.272-.266-.122-.72.254-.774l6.028-.875 2.69-5.462z"
        />
      </svg>
    ),
  },
  {
    title: "Innovation",
    text: "Modern tools, smarter approaches.",
    desc: "We leverage cutting-edge mobile data collection systems, AI analytics integrations, and interactive dashboards to deliver speed and clarity.",
    icon: (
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
          d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
        />
      </svg>
    ),
  },
  {
    title: "Impact",
    text: "Results that move systems.",
    desc: "We design frameworks and run surveys not merely for dashboards, but to empower our partners to scale interventions and change lives.",
    icon: (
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
          d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.62 8.4m5.97 3.39a14.9 14.9 0 01-5.97 3.39M9.62 8.4a14.9 14.9 0 00-3.39 5.97m0 0a15 15 0 00-6.16 12.12A14.98 14.98 0 009.62 8.4m-3.39 5.97a14.9 14.9 0 013.39-5.97"
        />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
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

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden min-h-screen bg-brand-gray">
      {/* ================= HEADER HERO ================= */}
      <section className="bg-brand-dark text-white py-20 md:py-28 relative overflow-hidden">
        {/* Cyber grid */}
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
            About Us
          </motion.h1>
          <motion.p
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-slate-300 font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Aairi-Metrics is a professional MERL consulting firm providing monitoring,
            evaluation, research, and learning services across Africa.
          </motion.p>
        </div>
      </section>

      {/* ================= WHO WE ARE ================= */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-4 space-y-4"
            >
              <span className="text-xs font-bold uppercase tracking-widest bg-brand-sky/10 text-brand-navy px-4 py-1.5 rounded-full inline-block">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display leading-[1.2]">
                Empowering Organizations with Sound Evidence
              </h2>
            </motion.div>
            
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-8 space-y-6 text-slate-600 font-sans text-sm sm:text-base leading-relaxed"
            >
              <p>
                Aairi-Metrics is a professional MERL consulting firm providing monitoring,
                evaluation, research, and learning services to development partners,
                governments, non-governmental organizations, and private sector clients
                across Africa. We have extensive experience in the **Health, Agriculture,
                Climate Change, Entrepreneurship, Economic Empowerment, MSME Development,
                and Gender Integration** interventions.
              </p>
              <p>
                Our work focuses on helping organizations generate credible evidence and use it
                meaningfully to strengthen programs, improve accountability, and support
                informed decision-making. We deliver end-to-end MERL support across the full
                program cycle. This includes the design of results frameworks and monitoring
                systems, field data collection, independent evaluations (including Baseline,
                Midline, Annual Survey, and Endline Assessments), learning activities, and
                technical support for adaptive program management.
              </p>
              <p>
                Our research and evaluation work draws on both quantitative and qualitative
                methods, including surveys, key informant interviews, focus group discussions,
                case studies, and mixed-methods assessments. We collect primary data through
                face-to-face and digital approaches, applying appropriate tools and ethical
                standards to ensure accuracy, reliability, and contextual relevance. Beyond data
                collection, Aairi-Metrics supports organizations to make sense of their data.
                We help clients organize, analyze, and interpret information from multiple
                sources, and translate findings into clear insights that can inform strategy,
                implementation decisions, and reporting requirements.
              </p>
              <p>
                Our outputs are designed to be practical and usable, from monitoring reports and
                evaluation findings to learning briefs and management summaries that speak
                directly to program teams and decision-makers. We work closely with our clients
                throughout every assignment, taking time to understand their objectives,
                operating environment, and implementation realities. At Aairi-Metrics, we place
                a strong emphasis on quality, integrity, and learning. We bring senior-level
                experience, careful attention to detail, and a clear focus on use to every
                engagement.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <Glow color="mixed" size="lg" className="top-10 right-10 opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Mission Card */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px -15px rgba(10, 37, 64, 0.08)" }}
              transition={{ type: "spring", stiffness: 80 }}
              className="bg-white p-8 sm:p-12 rounded-[2rem] border border-slate-200 shadow-xl space-y-6 cursor-default"
            >
              <div className="w-12 h-12 bg-brand-sky/10 rounded-2xl flex items-center justify-center border border-brand-sky/10">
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
                    d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-extrabold font-display text-slate-900">Our Mission</h3>
              <p className="text-slate-600 font-sans text-sm sm:text-base leading-relaxed">
                To provide high-quality MEL, research, analytical and strategic consulting
                services that empower organizations to design, implement, and scale
                interventions backed by strong evidence and actionable insights.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px -15px rgba(10, 37, 64, 0.08)" }}
              transition={{ type: "spring", stiffness: 80, delay: 0.1 }}
              className="bg-white p-8 sm:p-12 rounded-[2rem] border border-slate-200 shadow-xl space-y-6 cursor-default"
            >
              <div className="w-12 h-12 bg-brand-sky/10 rounded-2xl flex items-center justify-center border border-brand-sky/10">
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
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-extrabold font-display text-slate-900">Our Vision</h3>
              <p className="text-slate-600 font-sans text-sm sm:text-base leading-relaxed">
                To be your trusted partner for high quality data, evidence-driven
                decision-making, clarity, strategy, and measurable impact across all project life cycles.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= CORE VALUES SECTION ================= */}
      <section className="py-24 bg-brand-dark text-white relative overflow-hidden">
        {/* Cyber grid */}
        <svg
          className="absolute inset-0 w-full h-full stroke-white/5 [mask-image:radial-gradient(100%_100%_at_center,white,transparent)] z-0 pointer-events-none"
          aria-hidden="true"
        >
          <rect width="100%" height="100%" fill="url(#cyber-grid)" />
        </svg>

        <Glow color="sky" size="lg" className="-bottom-20 opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 text-brand-sky rounded-full text-xs font-bold uppercase tracking-widest border border-white/5">
              Core Values
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
              The Principles That Drive Us
            </h2>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 justify-center"
          >
            {values.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, backgroundColor: "rgba(10, 37, 64, 0.9)" }}
                className="glass-panel-dark p-7 sm:p-9 rounded-3xl flex flex-col space-y-4 h-full cursor-default transition-all duration-300"
              >
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/5">
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold font-display text-white">{item.title}</h3>
                  <div className="text-xs sm:text-sm font-semibold text-brand-sky uppercase tracking-widest">
                    {item.text}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed pt-2">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= OUR ADVANTAGE & COMMITMENT ================= */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            
            {/* Advantage */}
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-navy/5 border border-brand-navy/10 text-brand-navy rounded-full text-xs font-bold uppercase tracking-widest">
                Our Advantage
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display leading-tight">
                Why Partners Trust Aairi-Metrics
              </h2>
              <p className="text-base text-slate-600 font-sans leading-relaxed">
                We combine deep technical MERL capabilities with broad field operational capacity,
                positioning us as an agile, highly reliable evidence generation partner.
              </p>
              
              {/* Cards stack with motion spring reveals */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-4 pt-2"
              >
                <motion.div
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 4 }}
                  className="flex gap-4.5 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm"
                >
                  <div className="w-10 h-10 bg-brand-sky/10 rounded-xl flex items-center justify-center shrink-0 border border-brand-sky/10">
                    <span className="text-brand-sky font-bold text-sm">01</span>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-800 font-display">Senior-Level Expertise</h4>
                    <p className="text-xs sm:text-sm text-slate-500 font-sans mt-1 leading-snug">
                      Every project is directly overseen by experienced MERL directors, ensuring meticulous attention to detail.
                    </p>
                  </div>
                </motion.div>
                <motion.div
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 4 }}
                  className="flex gap-4.5 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm"
                >
                  <div className="w-10 h-10 bg-brand-sky/10 rounded-xl flex items-center justify-center shrink-0 border border-brand-sky/10">
                    <span className="text-brand-sky font-bold text-sm">02</span>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-800 font-display">Insight-Driven Approach</h4>
                    <p className="text-xs sm:text-sm text-slate-500 font-sans mt-1 leading-snug">
                      We focus on utility. We translate complex evaluations into clean learning briefs that speak to decision makers.
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Commitment */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 60 }}
              className="bg-brand-navy text-white p-8 sm:p-12 rounded-[2.5rem] shadow-xl space-y-6 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-sky/15 to-transparent pointer-events-none" />
              <h3 className="text-2xl sm:text-3xl font-extrabold font-display">Our Commitment</h3>
              <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                In every evaluation and capacity building project, we hold ourselves accountable to three core operational pillars:
              </p>
              
              <ul className="space-y-4 pt-2 font-sans text-xs sm:text-sm">
                {[
                  { title: "Sound Evidence", desc: "Uncompromising methodological integrity" },
                  { title: "Thoughtful Analysis", desc: "Simplifying details into insights" },
                  { title: "Practical Learning", desc: "Enabling adaptive program management" },
                ].map((item, idx) => (
                  <motion.li
                    key={idx}
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-3 cursor-default"
                  >
                    <span className="w-2 h-2 bg-brand-sky rounded-full shrink-0 animate-pulse" />
                    <span>
                      <strong className="text-white font-bold">{item.title}</strong>: {item.desc}
                    </span>
                  </motion.li>
                ))}
              </ul>
              
              <div className="pt-6">
                <Link href="/contact" className="block w-full">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-premium w-full py-3.5 bg-brand-sky text-brand-navy font-extrabold rounded-full text-xs sm:text-sm uppercase tracking-widest shadow-lg shadow-brand-sky/20"
                  >
                    Start Working With Us
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
