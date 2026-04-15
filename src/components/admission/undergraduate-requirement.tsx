"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  Cpu,
  Briefcase,
  Stethoscope,
  Scale
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SchoolsRequirements = () => {
  const [openSection, setOpenSection] = useState<string | null>("engineering");

  const schools = [
    {
      id: "law",
      title: "Faculty of Law",
      icon: Scale,
      degree: "LL.B",
      requirements: [
        "Five O/Level credit passes to include English Language, Literature in English and two other Arts or Social Science subjects, with at least a pass in Mathematics."
      ],
      utme: "UTME subjects to include Literature in English and two other Arts or Social Science subjects."
    },
    {
      id: "computing",
      title: "Faculty of Computing and Information Technology",
      icon: Cpu,
      degree: "B.SC",
      programs: [
        "Data Science",
        "Information Technology",
        "Computer Science",
        "Software Engineering",
        "Cyber Security"
      ],
      requirements: [
        "Five O/Level credit passes to include English Language, Mathematics, Physics and two other Science subjects."
      ],
      utme: "UTME subjects to include Mathematics, Physics and one other Science subject."
    },
    {
      id: "health",
      title: "College of Health Sciences",
      icon: Stethoscope,
      degree: "B.SC",
      programs: [
        "MBBS Medicine & Surgery",
        "B.NSc Nursing Science",
        "B.MLS Medical Laboratory Science"
      ],
      requirements: [
        "Five O/Level credit passes to include English Language, Mathematics, Physics, Chemistry, and Biology."
      ],
      utme: "The NBU prefers Physics/Mathematics, Chemistry and Biology."
    },
    {
      id: "management",
      title: "Faculty of Management and Social Sciences",
      icon: Briefcase,
      degree: "B.SC",
      programs: [
        "Accounting",
        "Marketing",
        "Business Administration",
        "Public Administration",
        "Entrepreneurship Studies",
        "Political Science",
        "Mass Communication",
        "International Relations & Diplomacy",
        "Finance & Banking",
        "Economics"
      ],
      requirements: [
        "Five O/Level credit passes to include English Language, Mathematics, Economics and two other Arts or Social Science subjects; except for Political Science which requires Government or History in place of Economics and Public Administration which requires Government or Civic Education or History in place of Economics."
      ],
      utme: "UTME subjects to include all relevant subjects as specified by JAMB."
    },
    {
      id: "engineering",
      title: "Faculty of Engineering",
      icon: Cpu,
      degree: "B.Eng.",
      programs: [
        "Electrical & Electronics Engineering",
        "Mechatronics Engineering",
        "Computer Engineering",
        "Information & Communication Engineering"
      ],
      requirements: [
        "Five O/Level credit passes to include English Language, Mathematics, Physics, Chemistry, and Biology/Geography/any other Science subject."
      ],
      utme: "The NBU prefers Physics, Mathematics and Chemistry."
    }
  ];

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? null : id);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-16">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-black uppercase tracking-[0.3em] text-[10px] md:text-xs mb-4 block text-[#e62627]"
          >
            Entry Requirements
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-slate-900 leading-tight"
          >
            School Specific <span className="text-slate-400">Admissions</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {schools.map((school, idx) => (
            <motion.div
              key={school.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-[2rem] border transition-all duration-300 ${
                openSection === school.id 
                  ? "bg-slate-50 border-slate-200 shadow-xl shadow-slate-200/50" 
                  : "bg-white border-slate-100 hover:border-slate-300"
              }`}
            >
              <button
                onClick={() => toggleSection(school.id)}
                className="w-full px-8 py-6 flex items-center justify-between group"
              >
                <div className="flex items-center gap-6 text-left">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                    openSection === school.id ? "bg-[#e62627] text-white" : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"
                  }`}>
                    <school.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className={`text-xl font-black transition-colors ${
                      openSection === school.id ? "text-slate-900" : "text-slate-600"
                    }`}>
                      {school.title}
                    </h3>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1">Admission Guide</p>
                  </div>
                </div>
                <ChevronDown className={`w-6 h-6 text-slate-400 transition-transform duration-500 ${
                  openSection === school.id ? "rotate-180 text-[#e62627]" : ""
                }`} />
              </button>

              <AnimatePresence>
                {openSection === school.id && (
                   <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "circOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-8 pt-2 border-t border-slate-50">
                       <div className="grid md:grid-cols-12 gap-10">
                          {/* Programmes Column */}
                          <div className="md:col-span-4">
                            <div className="flex items-center gap-2 mb-6">
                               <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Programmes</h4>
                            </div>
                            <div className="space-y-4">
                              <h5 className="text-2xl font-black text-slate-900 group-hover:text-[#e62627] transition-colors">
                                {school.degree}
                              </h5>
                              {school.programs && (
                                <ul className="space-y-2">
                                  {school.programs.map((prog, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                      <div className="w-1 h-1 rounded-full bg-slate-300" />
                                      <span className="text-sm font-bold text-slate-600">{prog}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                              {school.id === "law" && (
                                <p className="text-xs font-bold text-slate-400 italic leading-relaxed">
                                  Cras faucibus nunc consequat pulvinar vivamus bibendum a sed egestas vestibulum nunc mattis quis velit diam.
                                </p>
                              )}
                            </div>
                          </div>
 
                          {/* Requirements Column */}
                          <div className="md:col-span-8">
                            <div className="flex items-center gap-2 mb-6">
                               <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#e62627]">Specific Entry Requirement</h4>
                            </div>
                            <div className="space-y-6">
                              {school.requirements.map((req, i) => (
                                <p key={i} className="text-slate-600 font-bold text-sm leading-relaxed">
                                  {req}
                                </p>
                              ))}
                              {school.utme && (
                                <div className="p-6 bg-red-50/50 rounded-2xl border border-red-100/50">
                                   <p className="text-xs font-bold text-[#e62627] leading-relaxed">
                                      <span className="uppercase tracking-widest mr-2">UTME Note:</span>
                                      {school.utme}
                                   </p>
                                </div>
                              )}
                            </div>
                          </div>
                       </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Fill the Form CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-20 p-12 bg-slate-50 border border-slate-100 rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left"
        >
          <div>
            <h3 className="text-3xl font-black text-slate-900 mb-2">Click the Link to get Started</h3>
            <p className="text-sm font-bold text-slate-500">Ready to join NBU? Begin your journey today.</p>
          </div>
          <button 
            onClick={() => window.location.href = "https://nbunet.nbu.edu.ng/Account/login"}
            className="px-8 py-5 bg-white text-[#e62627] border border-slate-100 rounded-2xl text-xs font-black uppercase tracking-widest shadow-sm hover:shadow-xl hover:bg-[#e62627] hover:text-white transition-all duration-300"
          >
            Fill the Form
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default SchoolsRequirements;
