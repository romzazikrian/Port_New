"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, CalendarDays, ChevronDown, MapPin } from "lucide-react";
import { useState } from "react";

import { experiences } from "@/data/experiences";
import { useLanguage } from "@/context/LanguageContext";

export default function Experience() {
  const [activeId, setActiveId] = useState<number | null>(4);

  const { language } = useLanguage();
  const isEnglish = language === "en";

  const toggleExperience = (id: number) => {
    setActiveId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden border-b border-slate-200 bg-white px-4 py-20 transition-colors duration-500 sm:px-6 sm:py-24 lg:px-8 lg:py-32 dark:border-[#1e334f] dark:bg-[#07101f]"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-[100px] dark:bg-blue-500/[0.10]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 -z-10 h-96 w-96 rounded-full bg-indigo-500/[0.06] blur-[120px] dark:bg-indigo-500/[0.10]" />

      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl dark:text-[#e8f0fa]">
            {isEnglish ? "Experience" : "Pengalaman"}
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:mt-5 sm:text-base sm:leading-8 dark:text-[#94a3b8]">
            {isEnglish
              ? "Experiences that have contributed to the development of my technical, communication, administrative, and teamwork skills."
              : "Beberapa pengalaman yang membentuk kemampuan teknis, komunikasi, administrasi, dan kerja sama saya."}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-10 sm:mt-16">
          {/* Vertical Line */}
          <div className="absolute bottom-8 left-[11px] top-8 hidden w-px bg-gradient-to-b from-blue-500 via-indigo-400/50 to-transparent md:block" />

          <div className="space-y-5 sm:space-y-8">
            {experiences.map((experience, index) => {
              const isActive = activeId === experience.id;

              const period = isEnglish
                ? experience.periodEn
                : experience.periodId;

              const title = isEnglish ? experience.titleEn : experience.titleId;

              const company = isEnglish
                ? experience.companyEn
                : experience.companyId;

              const location = isEnglish
                ? experience.locationEn
                : experience.locationId;

              const description = isEnglish
                ? experience.descriptionEn
                : experience.descriptionId;

              const responsibilities = isEnglish
                ? experience.responsibilitiesEn
                : experience.responsibilitiesId;

              return (
                <motion.div
                  key={experience.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  className="relative min-w-0 md:pl-12"
                >
                  {/* Timeline Dot */}
                  <div
                    className={`absolute left-0 top-7 z-10 hidden h-6 w-6 items-center justify-center rounded-full border transition-all duration-500 md:flex ${
                      isActive
                        ? "scale-110 border-blue-500 bg-white shadow-[0_0_18px_rgba(59,130,246,0.35)] dark:border-blue-400 dark:bg-[#07101f]"
                        : "border-slate-300 bg-slate-100 dark:border-[#1e334f] dark:bg-[#0b1628]"
                    }`}
                  >
                    <div
                      className={`h-2 w-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? "scale-125 bg-blue-500 dark:bg-blue-400"
                          : "bg-slate-400 dark:bg-[#64748b]"
                      }`}
                    />
                  </div>

                  {/* Card */}
                  <div
                    className={`group relative min-w-0 overflow-hidden rounded-2xl border transition-all duration-500 ${
                      isActive
                        ? "border-blue-500/40 bg-slate-50 shadow-lg shadow-blue-500/[0.06] dark:border-blue-400/40 dark:bg-[#0b1628]"
                        : "border-slate-200 bg-slate-50/80 hover:border-blue-300 dark:border-[#1e334f] dark:bg-[#0b1628]/50 dark:hover:border-blue-400/30"
                    }`}
                  >
                    {/* Top Accent */}
                    <div
                      className={`absolute left-0 top-0 h-[2px] bg-gradient-to-r from-blue-500 via-indigo-500 to-transparent transition-all duration-500 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />

                    {/* Card Header */}
                    <button
                      type="button"
                      onClick={() => toggleExperience(experience.id)}
                      aria-expanded={isActive}
                      className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                    >
                      <div className="flex flex-col gap-4 p-4 sm:gap-5 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex min-w-0 gap-3 sm:gap-4">
                          {/* Icon */}
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-500 sm:h-12 sm:w-12 ${
                              isActive
                                ? "border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400"
                                : "border-slate-200 bg-white text-slate-500 dark:border-[#1e334f] dark:bg-[#07101f] dark:text-slate-400"
                            }`}
                          >
                            <Briefcase
                              size={19}
                              className="sm:h-[21px] sm:w-[21px]"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            {/* Period */}
                            <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-500 sm:text-xs dark:text-slate-400">
                              <CalendarDays size={14} className="shrink-0" />
                              <span>{period}</span>
                            </div>

                            {/* Title */}
                            <h3 className="mt-2 break-words text-base font-semibold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-blue-600 sm:text-xl dark:text-[#e8f0fa] dark:group-hover:text-blue-400">
                              {title}
                            </h3>

                            {/* Company */}
                            <p className="mt-1 break-words text-xs leading-6 text-slate-600 sm:text-sm dark:text-[#b6c5d8]">
                              {company}
                            </p>
                          </div>
                        </div>

                        {/* Location + Arrow */}
                        <div className="flex items-center justify-between gap-3 border-t border-slate-200/80 pt-3 sm:justify-end sm:border-0 sm:pt-0 dark:border-[#1e334f]">
                          <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-300">
                            <MapPin
                              size={16}
                              className="shrink-0 text-blue-600 dark:text-blue-400"
                            />
                            <span className="break-words">{location}</span>
                          </div>

                          <div
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-9 sm:w-9 ${
                              isActive
                                ? "rotate-180 border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400"
                                : "border-slate-200 text-slate-500 dark:border-[#1e334f] dark:text-slate-400"
                            }`}
                          >
                            <ChevronDown size={18} />
                          </div>
                        </div>
                      </div>
                    </button>

                    {/* Detail */}
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          key="experience-detail"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: 0.35,
                            ease: "easeInOut",
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-slate-200 dark:border-[#1e334f]">
                            <div className="p-4 sm:p-7">
                              {/* Description */}
                              <p className="max-w-4xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8 dark:text-[#b6c5d8]">
                                {description}
                              </p>

                              {/* Responsibilities */}
                              <div className="mt-6 sm:mt-7">
                                <div className="mb-4 flex items-center gap-3 sm:mb-5">
                                  <span className="h-[2px] w-6 shrink-0 rounded-full bg-blue-500" />

                                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-600 sm:text-xs sm:tracking-[0.18em] dark:text-[#b6c5d8]">
                                    {isEnglish
                                      ? "Responsibilities"
                                      : "Tanggung Jawab"}
                                  </p>
                                </div>

                                <div className="grid grid-cols-1 gap-2.5 sm:gap-3 lg:grid-cols-2">
                                  {responsibilities.map(
                                    (responsibility, responsibilityIndex) => (
                                      <motion.div
                                        key={responsibilityIndex}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                          duration: 0.3,
                                          delay: responsibilityIndex * 0.035,
                                        }}
                                        className="group/item flex min-w-0 gap-3 rounded-xl border border-slate-200 bg-white p-3 transition-all duration-300 hover:border-blue-300 hover:bg-blue-50/40 sm:p-4 dark:border-[#1e334f] dark:bg-[#07101f]/60 dark:hover:border-blue-400/30 dark:hover:bg-blue-500/[0.04]"
                                      >
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.4)] transition-transform duration-300 group-hover/item:scale-125 dark:bg-blue-400" />

                                        <p className="min-w-0 break-words text-[13px] leading-6 text-slate-600 sm:text-sm dark:text-[#b6c5d8]">
                                          {responsibility}
                                        </p>
                                      </motion.div>
                                    ),
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
