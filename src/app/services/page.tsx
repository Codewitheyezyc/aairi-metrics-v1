"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Glow from "@/components/ui/Glow";

const services = [
  {
    id: "system-design",
    title: "MEL System Design",
    desc: "We support organizations to design and strengthen practical, fit-for-purpose MEL systems. Our work includes the development of MEL frameworks and plans, theories of change, logic models, indicator matrices, data collection plans, and data quality assurance processes (DQAs). These systems are designed to align with program objectives, donor requirements, and implementation realities.",
    features: [
      "MEL Frameworks & Plans",
      "Theories of Change & Logic Models",
      "Indicator Matrices & DQA Protocols",
    ],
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
        <path d="m9 10 2 2 4-4M12 17v4M8 21h8" />
      </svg>
    ),
  },
  {
    id: "research-collection",
    title: "Research & Data Collection",
    desc: "We conduct primary research using mixed methods, combining quantitative and qualitative approaches to generate reliable and context-sensitive evidence. Our work includes participatory monitoring and evaluation approaches that engage stakeholders and ensure findings reflect lived experiences and implementation contexts.",
    features: [
      "Mixed-Methods Primary Research",
      "Qualitative Focus Groups & KIIs",
      "Participatory M&E Stakeholder Audits",
    ],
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
        <path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0" />
      </svg>
    ),
  },
  {
    id: "assessments-surveys",
    title: "Assessments & Surveys",
    desc: "We design and implement baseline, midline, and endline studies, as well as other program assessments. This includes questionnaire development, sampling design, training of field teams, field data collection, data cleaning, analysis, and comprehensive reporting. Our assessments are structured to uncover insights, support learning, strengthen accountability, and inform program decisions.",
    features: [
      "Baseline, Midline & Endline Studies",
      "Advanced Sampling & Survey Design",
      "Rigorous Data Cleaning & Reporting",
    ],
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
    id: "enumerator-training",
    title: "Enumerator Recruitment & Training",
    desc: "We recruit, train, certify, and deploy enumerators and field supervisors for research and monitoring activities. Our field management approach includes daily supervision, quality control checks, and continuous support to ensure data accuracy, consistency, and adherence to ethical standards.",
    features: [
      "Rigorous Local Enumerator Sourcing",
      "Digital Tool & Protocol Certification",
      "Real-time Quality & Ethics Supervision",
    ],
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="currentColor"
        className="w-6 h-6 text-brand-sky"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: "dashboards",
    title: "Indicator Tracking & Dashboards",
    desc: "We support ongoing performance monitoring through structured indicator tracking and data visualization. This includes the development of dashboards, regular data updates, indicator analysis, and clear visual outputs that help program teams understand trends and use data effectively.",
    features: [
      "Real-time Performance Visualizations",
      "Tailored Digital Analytics Dashboards",
      "Ongoing Trend & Progress Reports",
    ],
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
  {
    id: "capacity-building",
    title: "Training & Capacity Building",
    desc: "We provide tailored training and capacity-building support to strengthen MERL skills across project teams and partner organizations. Our trainings combine practical tools, real-world examples, and hands-on coaching to improve data quality, reporting, and the use of evidence for learning and decision-making.",
    features: [
      "Custom Project Team Workshops",
      "Hands-on Data Literacy Coaching",
      "Evidence-Based Strategy Support",
    ],
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="currentColor"
        className="w-6 h-6 text-brand-sky"
      >
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
        <path d="M6 6h10M6 10h10" />
      </svg>
    ),
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "System Design",
    desc: "We align frameworks and indicators directly with your program objectives and donor requirements.",
  },
  {
    step: "02",
    title: "Field Deployment",
    desc: "We train local enumerators, distribute digital surveys, and capture high-fidelity primary data.",
  },
  {
    step: "03",
    title: "Rigorous Analysis",
    desc: "We clean, synthesize, and run mixed-methods evaluations to discover context-sensitive truths.",
  },
  {
    step: "04",
    title: "Practical Learning",
    desc: "We build intuitive dashboards and write summaries enabling strategic adaptive management.",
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
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 85, damping: 15 },
  },
} as const;

export default function ServicesPage() {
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
            Our Services
          </motion.h1>
          <motion.p
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-slate-300 font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Strengthening interventions across Africa with fit-for-purpose evaluation models and credible data.
          </motion.p>
        </div>
      </section>

      {/* ================= SERVICES LIST GRID ================= */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
          >
            {services.map((svc) => (
              <motion.div
                key={svc.id}
                id={svc.id}
                variants={itemVariants}
                whileHover={{
                  y: -8,
                  backgroundColor: "rgba(248, 250, 252, 0.9)",
                  boxShadow: "0 20px 45px -15px rgba(10, 37, 64, 0.06)",
                }}
                className="bg-slate-50 p-8 sm:p-12 rounded-[2.5rem] border border-slate-200/60 shadow-md flex flex-col justify-between transition-all duration-300 cursor-default"
              >
                <div className="space-y-6">
                  {/* Icon & Title */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-brand-navy/5 rounded-2xl flex items-center justify-center border border-brand-navy/10 shrink-0">
                      {svc.icon}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900">
                      {svc.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 font-sans text-sm sm:text-base leading-relaxed">
                    {svc.desc}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 font-display">
                      Key Capabilities
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-sans font-semibold text-slate-700">
                      {svc.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-brand-sky rounded-full shrink-0 animate-pulse" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-200 mt-8 flex justify-end">
                  <Link href="/contact">
                    <motion.button
                      type="button"
                      whileHover={{ x: 4 }}
                      className="text-xs font-extrabold uppercase tracking-widest text-brand-navy hover:text-[#1864ab] transition-all flex items-center gap-1.5"
                    >
                      <span>Inquire about {svc.title.split(" ")[0]}</span>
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
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= WORKFLOW / PROCESS VISUALIZER ================= */}
      <section className="py-24 bg-brand-dark text-white relative overflow-hidden">
        {/* Cyber grid */}
        <svg
          className="absolute inset-0 w-full h-full stroke-white/5 [mask-image:radial-gradient(100%_100%_at_center,white,transparent)] z-0 pointer-events-none"
          aria-hidden="true"
        >
          <rect width="100%" height="100%" fill="url(#cyber-grid)" />
        </svg>

        <Glow color="sky" size="lg" className="-top-20 opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 text-brand-sky rounded-full text-xs font-bold uppercase tracking-widest border border-white/5">
              Our Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
              End-to-End Methodological Quality
            </h2>
            <p className="text-slate-300 font-sans text-xs sm:text-sm">
              We orchestrate every phase of your MERL lifecycle with senior oversight and digital controls.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative"
          >
            {/* Diagonal overlay connecting lines in desktop */}
            <div className="hidden lg:block absolute top-[28px] left-[15%] right-[15%] h-[1.5px] bg-white/10 z-0" />

            {workflowSteps.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                className="relative z-10 flex flex-col space-y-4 group cursor-default"
              >
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 shrink-0 font-display text-lg font-bold text-brand-sky group-hover:scale-105 group-hover:border-brand-sky/40 transition-all duration-300">
                  {item.step}
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold font-display text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="py-24 bg-slate-50 relative overflow-hidden flex items-center justify-center border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display leading-tight">
              Do you have a specific monitoring or assessment need?
            </h3>
            <p className="text-slate-500 font-sans text-sm max-w-xl mx-auto leading-relaxed">
              We design custom baseline/endline studies, deploy localized Abuja-supervised enumerator networks, and build tailored analytical tools.
            </p>
            <div className="pt-4">
              <Link href="/contact">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-premium inline-flex items-center space-x-2.5 py-3.5 px-7 bg-brand-navy hover:bg-brand-navy/95 text-white font-extrabold rounded-full shadow-lg text-xs sm:text-sm uppercase tracking-widest"
                >
                  <span>Request Custom Framework</span>
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
