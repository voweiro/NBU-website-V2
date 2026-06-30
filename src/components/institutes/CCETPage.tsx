"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Globe,
  Briefcase,
  BookOpen,
  FlaskConical,
  Handshake,
  Phone,
  Mail,
  CalendarDays,
  CreditCard,
} from "lucide-react";

const hskLevels = [
  { level: "HSK 1", price: "₦40,000" },
  { level: "HSK 2", price: "₦50,000" },
  { level: "HSK 3", price: "₦60,000" },
  { level: "HSK 4", price: "₦70,000" },
  { level: "HSK 5", price: "₦80,000" },
  { level: "HSK 6", price: "₦250,000" },
];

const programmeBenefits = [
  {
    icon: Globe,
    title: "Global Employment",
    description:
      "Opportunities with international organizations, UN agencies, and Chinese companies in Nigeria.",
  },
  {
    icon: GraduationCap,
    title: "Education Pathways",
    description:
      "Direct access to undergraduate and postgraduate scholarships in China.",
  },
  {
    icon: Briefcase,
    title: "Professional Advancement",
    description:
      "High-demand translation, interpretation, and cross-cultural competencies.",
  },
];

const specialisedUnits = [
  {
    icon: BookOpen,
    title: "Chinese Language Training Unit",
  },
  {
    icon: FlaskConical,
    title: "Educational Technology & Language Laboratory Unit",
  },
  {
    icon: Handshake,
    title: "Research, Academic Collaboration & External Partnerships",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const CCETPage = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Hero Section */}
      <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460]" />
        <div className="absolute inset-0 bg-[url('/images/chin.jpg')] bg-cover bg-center opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-transparent to-transparent" />

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#e62627]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-[#e62627] font-black text-[10px] md:text-xs uppercase tracking-[0.4em] mb-6">
              Nigerian British University · Asa, Abia State
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white italic leading-tight mb-4">
              Centre for Chinese
              <br />
              Education & Technology
            </h1>
            <p className="text-2xl md:text-3xl font-bold text-white/60 mb-4">
              (CCET)
            </p>
            <p className="text-xl md:text-2xl font-black text-white/40 mb-8">
              中文教育和科技中心
            </p>
            <p className="text-lg md:text-xl text-white/70 font-medium max-w-3xl mx-auto leading-relaxed">
              The ultimate regional hub for professional Chinese language
              training, cultural diplomacy, and global academic exchange.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="https://application.nbu.edu.ng"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#e62627] text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-[#c51f20] transition-all shadow-lg shadow-[#e62627]/30 hover:-translate-y-0.5"
            >
              Register Now
            </a>
            <a
              href="#hsk-pricing"
              className="inline-flex items-center gap-3 bg-white/10 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white/20 transition-all backdrop-blur-sm border border-white/10"
            >
              View HSK Levels
            </a>
          </motion.div>
        </div>
      </div>

      {/* Programme Benefits */}
      <div className="bg-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-[#e62627] font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">
              Why Choose CCET
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 italic">
              Programme Benefits
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programmeBenefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.5 }}
                className="group bg-slate-50 hover:bg-white p-10 rounded-[2.5rem] border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-[#e62627]/10 rounded-2xl flex items-center justify-center text-[#e62627] mb-8 group-hover:bg-[#e62627] group-hover:text-white transition-all duration-500">
                  <benefit.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-4">
                  {benefit.title}
                </h3>
                <p className="text-slate-500 font-medium text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Specialised Units */}
      <div className="bg-slate-900 py-24 md:py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#e62627]/5 rounded-full -mr-48 -mt-48 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-600/5 rounded-full -ml-36 -mb-36 blur-3xl" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-[#e62627] font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">
              Our Structure
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white italic">
              Specialised Units
            </h2>
            <p className="text-slate-400 font-medium text-base mt-6 max-w-2xl mx-auto leading-relaxed">
              The Centre provides professional training for the public,
              government agencies, and private organizations through:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {specialisedUnits.map((unit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.5 }}
                className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 hover:bg-white/10 transition-all duration-500 group"
              >
                <div className="w-16 h-16 bg-[#e62627]/20 rounded-2xl flex items-center justify-center text-[#e62627] mb-8 group-hover:scale-110 transition-transform duration-500">
                  <unit.icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-black text-white leading-snug">
                  {unit.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* HSK Pricing */}
      <div id="hsk-pricing" className="bg-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-[#e62627] font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">
              Pricing
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 italic">
              HSK Level Fees
            </h2>
            <p className="text-slate-500 font-medium text-base mt-6 max-w-2xl mx-auto leading-relaxed">
              Choose your HSK level to begin your Chinese language proficiency
              journey.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
            {hskLevels.map((hsk, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className={`relative group overflow-hidden rounded-[2rem] transition-all duration-500 hover:-translate-y-2 ${
                  idx === 5
                    ? "bg-gradient-to-br from-[#e62627] to-[#b91c1c] text-white shadow-2xl shadow-[#e62627]/30 ring-2 ring-[#e62627]/50 lg:scale-105"
                    : "bg-white text-slate-900 shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-2xl hover:shadow-slate-300/40"
                }`}
              >
                {idx === 5 && (
                  <div className="absolute top-0 right-0 bg-white/20 text-white text-[9px] font-black uppercase tracking-widest px-4 py-1.5 rounded-bl-2xl">
                    Advanced
                  </div>
                )}
                <div className="p-8 md:p-10">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black mb-6 ${
                      idx === 5
                        ? "bg-white/20 text-white"
                        : "bg-[#e62627]/10 text-[#e62627]"
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <p
                    className={`text-sm font-black uppercase tracking-widest mb-2 ${
                      idx === 5 ? "text-white/70" : "text-slate-400"
                    }`}
                  >
                    {hsk.level}
                  </p>
                  <p
                    className={`text-4xl md:text-5xl font-black mb-4 ${
                      idx === 5 ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {hsk.price}
                  </p>
                  <div
                    className={`h-px w-full my-5 ${
                      idx === 5 ? "bg-white/20" : "bg-slate-100"
                    }`}
                  />
                  <p
                    className={`text-sm font-semibold leading-relaxed ${
                      idx === 5 ? "text-white/80" : "text-slate-400"
                    }`}
                  >
                    {idx === 0 && "Beginner — Basic phrases & vocabulary"}
                    {idx === 1 && "Elementary — Simple daily conversations"}
                    {idx === 2 && "Intermediate — Communicate with confidence"}
                    {idx === 3 && "Upper Intermediate — Discuss complex topics"}
                    {idx === 4 && "Advanced — Fluent communication skills"}
                    {idx === 5 && "Mastery — Near-native proficiency level"}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Registration Fee + Resumption */}
          <motion.div
            {...fadeInUp}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className="bg-slate-900 p-10 md:p-12 rounded-[3rem] text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#e62627]/10 rounded-full -mr-20 -mt-20 blur-2xl" />
              <div className="relative z-10 flex items-center gap-6">
                <div className="w-16 h-16 bg-[#e62627]/20 rounded-2xl flex items-center justify-center shrink-0">
                  <CreditCard className="w-8 h-8 text-[#e62627]" />
                </div>
                <div>
                  <p className="text-white/60 font-bold text-xs uppercase tracking-widest mb-2">
                    Registration Fee
                  </p>
                  <p className="text-4xl font-black">₦45,000</p>
                </div>
              </div>
            </div>

            <div className="bg-[#e62627] p-10 md:p-12 rounded-[3rem] text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 blur-2xl" />
              <div className="relative z-10 flex items-center gap-6">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
                  <CalendarDays className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-white/70 font-bold text-xs uppercase tracking-widest mb-2">
                    Resumption Date
                  </p>
                  <p className="text-4xl font-black">August 1st, 2026</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-slate-50 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-[#e62627] font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 italic">
              Contact Us
            </h2>
          </motion.div>

          <motion.div
            {...fadeInUp}
            className="max-w-4xl mx-auto bg-white p-10 md:p-16 rounded-[4rem] shadow-xl shadow-slate-200/50 border border-slate-100"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-[#e62627]/10 rounded-2xl flex items-center justify-center text-[#e62627] shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-black text-slate-900 text-lg mb-1">
                    Phone
                  </p>
                  <p className="text-slate-500 font-semibold text-sm">
                    +234 803 827 1230
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-[#e62627]/10 rounded-2xl flex items-center justify-center text-[#e62627] shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-black text-slate-900 text-lg mb-1">
                    Email
                  </p>
                  <p className="text-slate-500 font-semibold text-sm break-all">
                    udechukwu.patrick@nbu.edu.ng
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5 md:col-span-2">
                <div className="w-14 h-14 bg-[#e62627]/10 rounded-2xl flex items-center justify-center text-[#e62627] shrink-0">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-black text-slate-900 text-lg mb-1">
                    Website
                  </p>
                  <a
                    href="https://www.nbu.edu.ng"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#e62627] font-semibold text-sm hover:underline"
                  >
                    www.nbu.edu.ng
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-10 border-t border-slate-100 text-center">
              <a
                href="https://application.nbu.edu.ng"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#e62627] text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-[#c51f20] transition-all shadow-lg shadow-[#e62627]/20 hover:-translate-y-0.5"
              >
                <GraduationCap className="w-5 h-5" />
                Register Today
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CCETPage;
