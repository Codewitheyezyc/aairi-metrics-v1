"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Glow from "@/components/ui/Glow";

const projects = [
  {
    title: "Climate Resilience & Agricultural Systems Assessment",
    location: "Plateau State, Nigeria",
    assignment: "Independent Research & Data Collection Assignment",
    desc: "Aairi-Metrics supported a climate resilience and agricultural systems assessment in semi-arid communities in Plateau State, focusing on how climate change affects agricultural productivity, access to inputs, and adaptation practices among smallholder farmers.",
    image: "/project2.png",
    accentBg: "bg-brand-sky",
    lightTheme: true,
    highlights: [
      "Assessed climate risks on smallholder crop yields",
      "Mapped access to high-resilience input seeds",
      "Interviewed 450+ farming households in Plateau State",
    ],
  },
  {
    title: "Maternal & Child Health Service Delivery Monitoring",
    location: "Akwa Ibom State, Nigeria",
    assignment: "Independent Monitoring & Field Coordination Assignment",
    desc: "Aairi-Metrics provided field monitoring and coordination support for a maternal and child health service delivery initiative focused on Vitamin A supplementation and nutrition services for women and children under five.",
    image: "/project-image1.png",
    accentBg: "bg-brand-dark",
    lightTheme: false,
    highlights: [
      "Monitored distribution of Vitamin A supplementation",
      "Conducted on-site surveys in rural maternal care clinics",
      "Deployed digital supervisors to ensure data integrity",
    ],
  },
];

const galleryImages = [
  {
    src: "/gallery1.png",
    alt: "Field Enumerators Training Workshop in Abuja",
    title: "Enumerator Training",
    category: "Abuja Workshop",
  },
  {
    src: "/gallery2.png",
    alt: "Digital Survey Mobile App in Rural Market",
    title: "Field Data Collection",
    category: "Community Survey",
  },
  {
    src: "/project2.png",
    alt: "Agricultural Field Systems Evaluation",
    title: "Agricultural Systems Evaluation",
    category: "Plateau State",
  },
  {
    src: "/project-image1.png",
    alt: "Maternal Nutrition Clinic Operations Review",
    title: "Nutrition Delivery Review",
    category: "Akwa Ibom",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 90, damping: 15 },
  },
} as const;

export default function ProjectsPage() {
  const [activeImage, setActiveImage] = useState<typeof galleryImages[number] | null>(null);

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
            Our Projects
          </motion.h1>
          <motion.p
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-slate-300 font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Discover how we design indicators, conduct quantitative surveys, and monitor health & climate resilience initiatives across Nigeria.
          </motion.p>
        </div>
      </section>

      {/* ================= PROJECTS LIST ================= */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20 lg:space-y-28">
            {projects.map((proj, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={idx}
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-16 p-6 sm:p-12 rounded-[2.5rem] shadow-xl relative overflow-hidden group ${
                    proj.lightTheme
                      ? "bg-brand-sky text-brand-navy"
                      : "bg-brand-dark text-slate-200"
                  }`}
                >
                  {/* Decorative Glow */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br pointer-events-none ${
                      proj.lightTheme
                        ? "from-cyan-400/25 to-transparent"
                        : "from-brand-navy/60 to-transparent"
                    }`}
                  />

                  {/* Image Column */}
                  <div
                    className={`relative h-[250px] sm:h-[350px] md:h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border-2 lg:col-span-6 z-10 ${
                      proj.lightTheme ? "border-white/20" : "border-slate-800"
                    } ${!isEven && "lg:order-last"}`}
                  >
                    <Image
                      src={proj.image}
                      alt={proj.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  {/* Content Column */}
                  <div className="lg:col-span-6 space-y-6 relative z-10">
                    <div className="space-y-4">
                      <span
                        className={`text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full inline-block ${
                          proj.lightTheme
                            ? "bg-brand-navy/10 text-brand-navy"
                            : "bg-white/10 text-brand-sky border border-white/5"
                        }`}
                      >
                        {proj.assignment}
                      </span>
                      
                      <div
                        className={`text-xs font-bold font-sans tracking-widest uppercase flex items-center gap-2 ${
                          proj.lightTheme ? "text-brand-navy/80" : "text-slate-400"
                        }`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-4 h-4 text-brand-sky animate-bounce"
                        >
                          <path
                            fillRule="evenodd"
                            d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>{proj.location}</span>
                      </div>
                      
                      <h3
                        className={`text-2xl sm:text-3xl font-extrabold font-display leading-tight ${
                          proj.lightTheme ? "text-brand-navy" : "text-white"
                        }`}
                      >
                        {proj.title}
                      </h3>
                      <p
                        className={`text-sm sm:text-base leading-relaxed font-sans ${
                          proj.lightTheme ? "text-slate-800" : "text-slate-300"
                        }`}
                      >
                        {proj.desc}
                      </p>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-3 pt-2">
                      <h4
                        className={`text-xs font-bold uppercase tracking-widest font-display ${
                          proj.lightTheme ? "text-brand-navy/85" : "text-slate-400"
                        }`}
                      >
                        Assignment Highlights
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm font-sans font-semibold">
                        {proj.highlights.map((highlight, index) => (
                          <motion.li
                            key={index}
                            whileHover={{ x: 4 }}
                            className="flex items-start gap-2.5 cursor-default"
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full shrink-0 mt-2 ${
                                proj.lightTheme ? "bg-brand-navy" : "bg-brand-sky"
                              }`}
                            />
                            <span className="leading-snug">{highlight}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= INTERACTIVE PHOTO GALLERY ================= */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <Glow color="mixed" size="lg" className="-bottom-20 -left-20 opacity-15" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
            <span className="text-xs font-bold uppercase tracking-widest bg-brand-navy/5 text-brand-navy px-4 py-1.5 rounded-full inline-block">
              Gallery
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              Field Operations & Impact
            </h2>
            <p className="text-slate-500 font-sans text-sm">
              An inside look at our workshops, surveys, and research interventions across Africa. Click any image to view full scale.
            </p>
          </div>

          {/* Gallery Grid with Framer Motion Stagger */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {galleryImages.map((img, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                  boxShadow: "0 20px 30px -10px rgba(10, 37, 64, 0.12)",
                }}
                className="group relative overflow-hidden rounded-3xl aspect-[4/3] cursor-pointer bg-slate-800 border-4 border-white hover:border-brand-sky/40 transition-all duration-300 shadow-md"
                onClick={() => setActiveImage(img)}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-sky leading-none">
                    {img.category}
                  </span>
                  <h4 className="text-sm font-bold font-display leading-tight mt-1.5">
                    {img.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= ANIMATED LIGHTBOX MODAL ================= */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-md p-4"
            onClick={() => setActiveImage(null)}
          >
            {/* Close button */}
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-6 right-6 text-white hover:text-brand-sky p-2.5 rounded-full hover:bg-white/10 transition-colors focus:outline-none z-50"
              aria-label="Close Lightbox"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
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
            </button>

            {/* Lightbox panel */}
            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
              className="relative w-full max-w-4xl max-h-[85vh] flex flex-col justify-center items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] w-full max-h-[70vh] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/10 bg-slate-900">
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 80vw"
                  className="object-contain"
                />
              </div>
              <div className="text-center text-white mt-5 space-y-1.5 select-none">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
                  {activeImage.category}
                </span>
                <h3 className="text-xl font-extrabold font-display">{activeImage.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 font-sans max-w-xl mx-auto px-4 leading-relaxed">
                  {activeImage.alt}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
