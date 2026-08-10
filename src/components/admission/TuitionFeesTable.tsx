"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wallet,
  BookOpen,
  GraduationCap,
  CheckCircle,
  FileText,
  ClipboardList,
  Utensils,
  Building2,
} from "lucide-react";

const TuitionFeesTable = () => {
  const [activeTab, setActiveTab] = useState("classic");

  const tabs = [
    { id: "classic", label: "Classic Accommodation", icon: BookOpen },
    { id: "deluxe", label: "Deluxe Accommodation", icon: GraduationCap },
    { id: "charges", label: "Other Charges", icon: ClipboardList },
  ];

  const classicData = [
    {
      programme: "Law",
      acceptance: "40,000",
      tuition: "1,218,037",
      development: "100,000",
      accommodation: "876,000",
      other: "915,963",
      total: "3,150,000",
    },
    {
      programme: "Computing & Information Technology",
      acceptance: "40,000",
      tuition: "951,540",
      development: "100,000",
      accommodation: "876,000",
      other: "958,460",
      total: "2,926,000",
    },
    {
      programme: "Management & Social Sciences",
      acceptance: "40,000",
      tuition: "—",
      development: "100,000",
      accommodation: "876,000",
      other: "878,963",
      total: "1,894,963",
    },
    {
      programme: "Medicine & Surgery",
      acceptance: "40,000",
      tuition: "2,743,000",
      development: "100,000",
      accommodation: "876,000",
      other: "1,282,963",
      total: "5,041,963",
    },
    {
      programme: "Nursing",
      acceptance: "40,000",
      tuition: "1,270,037",
      development: "100,000",
      accommodation: "876,000",
      other: "1,213,963",
      total: "3,500,000",
    },
    {
      programme: "Medical Laboratory Science",
      acceptance: "40,000",
      tuition: "—",
      development: "100,000",
      accommodation: "876,000",
      other: "1,213,963",
      total: "2,229,963",
    },
    {
      programme: "Engineering",
      acceptance: "40,000",
      tuition: "750,000",
      development: "100,000",
      accommodation: "876,000",
      other: "1,184,000",
      total: "2,950,000",
    },
  ];

  const deluxeData = [
    {
      programme: "Law",
      acceptance: "40,000",
      tuition: "1,218,037",
      development: "100,000",
      accommodation: "1,360,000",
      other: "915,963",
      total: "3,634,000",
    },
    {
      programme: "Computing & Information Technology",
      acceptance: "40,000",
      tuition: "951,540",
      development: "100,000",
      accommodation: "1,360,000",
      other: "958,460",
      total: "3,410,000",
    },
    {
      programme: "Management & Social Sciences",
      acceptance: "40,000",
      tuition: "—",
      development: "100,000",
      accommodation: "1,360,000",
      other: "878,963",
      total: "2,378,963",
    },
    {
      programme: "Medicine & Surgery",
      acceptance: "40,000",
      tuition: "2,743,000",
      development: "100,000",
      accommodation: "1,360,000",
      other: "1,282,963",
      total: "5,525,963",
    },
    {
      programme: "Nursing",
      acceptance: "40,000",
      tuition: "1,270,037",
      development: "100,000",
      accommodation: "1,360,000",
      other: "1,213,963",
      total: "3,984,000",
    },
    {
      programme: "Medical Laboratory Science",
      acceptance: "40,000",
      tuition: "—",
      development: "100,000",
      accommodation: "1,360,000",
      other: "1,213,963",
      total: "2,713,963",
    },
    {
      programme: "Engineering",
      acceptance: "40,000",
      tuition: "750,000",
      development: "100,000",
      accommodation: "1,360,000",
      other: "1,184,000",
      total: "3,434,000",
    },
  ];

  const otherChargesData = [
    {
      item: "Examination Fee",
      law: "60,000",
      computing: "60,000",
      mgt: "60,000",
      medicine: "60,000",
      nursing: "60,000",
      medlab: "60,000",
      engineering: "60,000",
      frequency: "Per session",
    },
    {
      item: "Medical Care",
      law: "154,000",
      computing: "154,000",
      mgt: "154,000",
      medicine: "154,000",
      nursing: "154,000",
      medlab: "154,000",
      engineering: "154,000",
      frequency: "Per session",
    },
    {
      item: "Learning Resource Center",
      law: "94,000",
      computing: "64,000",
      mgt: "64,000",
      medicine: "158,000",
      nursing: "100,000",
      medlab: "100,000",
      engineering: "100,000",
      frequency: "Per session",
    },
    {
      item: "Extracurricular Fee",
      law: "58,000",
      computing: "58,000",
      mgt: "58,000",
      medicine: "58,000",
      nursing: "58,000",
      medlab: "58,000",
      engineering: "58,000",
      frequency: "Per session",
    },
    {
      item: "Caution Fee / Repairs & Maintenance",
      law: "181,963",
      computing: "181,963",
      mgt: "181,963",
      medicine: "181,963",
      nursing: "181,963",
      medlab: "181,963",
      engineering: "181,963",
      frequency: "Per session",
    },
    {
      item: "ICT / Digital Proficiency Training",
      law: "208,000",
      computing: "220,497",
      mgt: "201,000",
      medicine: "211,000",
      nursing: "200,000",
      medlab: "200,000",
      engineering: "170,037",
      frequency: "Per session",
    },
    {
      item: "Result Verification",
      law: "30,000",
      computing: "30,000",
      mgt: "30,000",
      medicine: "30,000",
      nursing: "30,000",
      medlab: "30,000",
      engineering: "30,000",
      frequency: "One-off",
    },
    {
      item: "Student Handbook",
      law: "10,000",
      computing: "10,000",
      mgt: "10,000",
      medicine: "10,000",
      nursing: "10,000",
      medlab: "10,000",
      engineering: "10,000",
      frequency: "One-off",
    },
    {
      item: "Laboratory / Clinical Simulation Fee",
      law: "—",
      computing: "60,000",
      mgt: "—",
      medicine: "300,000",
      nursing: "300,000",
      medlab: "300,000",
      engineering: "300,000",
      frequency: "Per session",
    },
    {
      item: "E-Portal (MYNBU)",
      law: "20,000",
      computing: "20,000",
      mgt: "20,000",
      medicine: "20,000",
      nursing: "20,000",
      medlab: "20,000",
      engineering: "20,000",
      frequency: "Per session",
    },
    {
      item: "Entrepreneurship",
      law: "100,000",
      computing: "100,000",
      mgt: "100,000",
      medicine: "100,000",
      nursing: "100,000",
      medlab: "100,000",
      engineering: "100,000",
      frequency: "Per session",
    },
    {
      item: "TOTAL",
      law: "915,963",
      computing: "958,460",
      mgt: "878,963",
      medicine: "1,282,963",
      nursing: "1,213,963",
      medlab: "1,213,963",
      engineering: "1,184,000",
      frequency: "—",
    },
  ];

  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 text-center md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 block text-[10px] font-black uppercase tracking-[0.22em] text-[#e62627] md:text-xs md:tracking-[0.3em]"
          >
            Financial Information
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 text-3xl font-black text-slate-900 sm:text-4xl md:mb-6 md:text-5xl"
          >
            Tuition & <span className="text-slate-400">Other Charges</span>
          </motion.h2>
          <p className="text-xs font-bold uppercase leading-6 tracking-[0.18em] text-slate-500 sm:text-sm sm:tracking-widest">
            Academic Session 2026 / 2027 — First Year Students
          </p>
        </div>

        {/* Custom Premium Tabs */}
        <div className="mb-8 overflow-x-auto pb-2 md:mb-12">
          <div className="mx-auto inline-flex min-w-max rounded-3xl border border-slate-100 bg-white p-2 shadow-xl shadow-slate-200/50 md:rounded-[2rem]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex h-12 items-center gap-2 overflow-hidden rounded-2xl px-4 text-left transition-all duration-500 sm:gap-3 sm:px-6 md:rounded-[1.5rem] md:px-8 ${
                  activeTab === tab.id
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTabBg"
                    className="absolute inset-0 bg-[#e62627]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <tab.icon className="relative z-10 h-4 w-4 shrink-0" />
                <span className="relative z-10 whitespace-nowrap text-[10px] font-black uppercase tracking-[0.14em] sm:text-xs sm:tracking-widest">
                  {tab.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-2xl shadow-slate-200/60 md:rounded-[3rem]">
          <AnimatePresence mode="wait">
            {(activeTab === "classic" || activeTab === "deluxe") && (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="overflow-x-auto custom-scrollbar"
              >
                <table className="w-full min-w-[940px] border-collapse text-left">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="px-8 py-8 first:rounded-tl-[3rem] font-black uppercase tracking-widest text-[10px]">
                        Faculty / Course
                      </th>
                      <th className="px-4 py-8 font-black uppercase tracking-widest text-[10px] text-center">
                        Acceptance
                      </th>
                      <th className="px-4 py-8 font-black uppercase tracking-widest text-[10px] text-center">
                        Tuition
                      </th>
                      <th className="px-4 py-8 font-black uppercase tracking-widest text-[10px] text-center">
                        Development
                      </th>
                      <th className="px-4 py-8 font-black uppercase tracking-widest text-[10px] text-center">
                        Accommodation
                      </th>
                      <th className="px-4 py-8 font-black uppercase tracking-widest text-[10px] text-center">
                        Other Charges
                      </th>
                      <th className="px-8 py-8 last:rounded-tr-[3rem] font-black uppercase tracking-widest text-[10px] text-center bg-[#e62627]">
                        Total (New Students)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(activeTab === "classic" ? classicData : deluxeData).map(
                      (row, i) => (
                        <motion.tr
                          key={i}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="group hover:bg-slate-50 transition-colors"
                        >
                          <td className="px-8 py-6 text-sm font-black text-slate-800">
                            {row.programme}
                          </td>
                          <td className="px-4 py-6 text-xs font-bold text-slate-500 text-center">
                            ₦{row.acceptance}
                          </td>
                          <td className="px-4 py-6 text-xs font-bold text-slate-500 text-center">
                            {row.tuition === "—" ? "—" : `₦${row.tuition}`}
                          </td>
                          <td className="px-4 py-6 text-xs font-bold text-slate-500 text-center">
                            ₦{row.development}
                          </td>
                          <td className="px-4 py-6 text-xs font-bold text-slate-500 text-center">
                            ₦{row.accommodation}
                          </td>
                          <td className="px-4 py-6 text-xs font-bold text-slate-500 text-center">
                            ₦{row.other}
                          </td>
                          <td className="px-8 py-6 text-sm font-black text-slate-900 text-center bg-[#e62627]/5 group-hover:bg-[#e62627]/10 transition-colors">
                            ₦{row.total}
                          </td>
                        </motion.tr>
                      ),
                    )}
                  </tbody>
                </table>
              </motion.div>
            )}

            {activeTab === "charges" && (
              <motion.div
                key="charges"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="overflow-x-auto custom-scrollbar"
              >
                <table className="w-full min-w-[980px] border-collapse text-left">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="px-6 py-8 first:rounded-tl-[3rem] font-black uppercase tracking-widest text-[10px]">
                        Item
                      </th>
                      <th className="px-3 py-8 font-black uppercase tracking-widest text-[10px] text-center">
                        Law
                      </th>
                      <th className="px-3 py-8 font-black uppercase tracking-widest text-[10px] text-center">
                        Computing
                      </th>
                      <th className="px-3 py-8 font-black uppercase tracking-widest text-[10px] text-center">
                        Mgt & SS
                      </th>
                      <th className="px-3 py-8 font-black uppercase tracking-widest text-[10px] text-center">
                        Medicine
                      </th>
                      <th className="px-3 py-8 font-black uppercase tracking-widest text-[10px] text-center">
                        Nursing
                      </th>
                      <th className="px-3 py-8 font-black uppercase tracking-widest text-[10px] text-center">
                        Med Lab
                      </th>
                      <th className="px-3 py-8 font-black uppercase tracking-widest text-[10px] text-center">
                        Engineering
                      </th>
                      <th className="px-4 py-8 last:rounded-tr-[3rem] font-black uppercase tracking-widest text-[10px] text-center bg-[#e62627]">
                        Frequency
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {otherChargesData.map((row, i) => (
                      <motion.tr
                        key={i}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={`group hover:bg-slate-50 transition-colors ${row.item === "TOTAL" ? "bg-slate-50 font-black" : ""}`}
                      >
                        <td
                          className={`px-6 py-5 text-xs font-black ${row.item === "TOTAL" ? "text-slate-900" : "text-slate-700"}`}
                        >
                          {row.item}
                        </td>
                        <td className="px-3 py-5 text-xs font-bold text-slate-500 text-center">
                          {row.law === "—" ? "—" : `₦${row.law}`}
                        </td>
                        <td className="px-3 py-5 text-xs font-bold text-slate-500 text-center">
                          {row.computing === "—" ? "—" : `₦${row.computing}`}
                        </td>
                        <td className="px-3 py-5 text-xs font-bold text-slate-500 text-center">
                          {row.mgt === "—" ? "—" : `₦${row.mgt}`}
                        </td>
                        <td className="px-3 py-5 text-xs font-bold text-slate-500 text-center">
                          {row.medicine === "—" ? "—" : `₦${row.medicine}`}
                        </td>
                        <td className="px-3 py-5 text-xs font-bold text-slate-500 text-center">
                          {row.nursing === "—" ? "—" : `₦${row.nursing}`}
                        </td>
                        <td className="px-3 py-5 text-xs font-bold text-slate-500 text-center">
                          {row.medlab === "—" ? "—" : `₦${row.medlab}`}
                        </td>
                        <td className="px-3 py-5 text-xs font-bold text-slate-500 text-center">
                          {row.engineering === "—"
                            ? "—"
                            : `₦${row.engineering}`}
                        </td>
                        <td className="px-4 py-5 text-[10px] font-black text-center bg-[#e62627]/5 uppercase tracking-wider text-slate-600">
                          {row.frequency}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Additional Financial Details */}
        <div className="mt-16 space-y-10 md:mt-32 md:space-y-20">
          {/* Top Row: Payment Structure & Terms */}
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Payment Structure */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-l-4 border-slate-100 border-l-[#e62627] bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8 md:rounded-[3.5rem] md:border-l-8 md:p-12"
            >
              <div className="flex items-center gap-6 mb-8">
                <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center text-[#e62627]">
                  <Wallet className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-black text-slate-900">
                  Payment Structure
                </h3>
              </div>
              <p className="text-slate-600 font-bold text-sm leading-relaxed mb-8">
                The University encourages full payment of fees on or before
                first-semester resumption. However, parents &amp; sponsors have
                the opportunity to pay fees in two installments:
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-4 text-xs font-black text-slate-700">
                  <div className="w-5 h-5 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                    <CheckCircle className="w-3 h-3" />
                  </div>
                  Minimum of 50% of all fees due at the commencement of the
                  session
                </li>
                <li className="flex items-center gap-4 text-xs font-black text-slate-700">
                  <div className="w-5 h-5 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                    <CheckCircle className="w-3 h-3" />
                  </div>
                  Balance before the commencement of the second semester
                </li>
              </ul>
            </motion.div>

            {/* Terms & Conditions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-3xl border border-l-4 border-slate-100 border-l-slate-700 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8 md:rounded-[3.5rem] md:border-l-8 md:p-12"
            >
              <div className="flex items-center gap-6 mb-8">
                <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600">
                  <FileText className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-black text-slate-900">
                  Terms & Conditions
                </h3>
              </div>
              <ul className="space-y-6">
                {[
                  "The university will not entertain any refund of fees after payment has been effected for whatever reason.",
                  "Overpayment of fees will be credited into students' accounts and sorted out at graduation if it has not been fully utilized by then.",
                  "All students are required to register for their semester courses within the first three weeks of resumption. Registration is contingent on payment of all prescribed fees.",
                  "A Late Registration Fee of ₦200,000.00 (Two Hundred Thousand naira) will be charged after the 3rd week of the semester.",
                  "All outstanding fees must be paid before the beginning of a new session if any.",
                ].map((term, idx) => (
                  <li
                    key={idx}
                    className="flex gap-4 text-xs md:text-sm font-bold text-slate-500 leading-relaxed"
                  >
                    <span className="shrink-0 w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-xs font-black text-slate-400">
                      {String.fromCharCode(97 + idx)}
                    </span>
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Middle Row: Notes & Feeding */}
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Note Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border-l-4 border-l-[#e62627] bg-slate-900 p-6 text-white shadow-2xl shadow-slate-900/10 sm:p-8 md:rounded-[3.5rem] md:border-l-8 md:p-12"
            >
              <div className="flex items-center gap-6 mb-8">
                <div className="w-14 h-14 bg-[#e62627]/10 rounded-2xl flex items-center justify-center text-[#e62627]">
                  <ClipboardList className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-black italic">Programme Notes</h3>
              </div>
              <p className="text-slate-300 text-xs md:text-sm font-bold uppercase tracking-widest mb-8">
                Programme-specific charges not captured in school fees:
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Matriculation / Orientation Pack \u2014 For all programmes",
                  "Laboratory Manuals \u2014 Science Related Programmes",
                  "Laboratory Coats \u2014 Science Related Programmes",
                  "Scrubs \u2014 Nursing",
                  "Drawing Kits & Tools \u2014 Engineering",
                  "Code of Conduct Handbook \u2014 For all Programmes",
                ].map((note, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-xs md:text-sm font-semibold text-slate-200"
                  >
                    <div className="w-1.5 h-1.5 bg-[#e62627] rounded-full mt-2 shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Feeding Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col justify-center rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8 md:rounded-[3.5rem] md:p-12"
            >
              <div className="flex items-center gap-6 mb-6">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
                  <Utensils className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-black text-slate-900">
                  Feeding Notice
                </h3>
              </div>
              <p className="text-slate-500 font-bold text-sm leading-relaxed">
                The University shall not be responsible for students&apos;
                feeding. Meals are available at the Restaurant on Campus where
                students are expected to pay for their meals.
              </p>
            </motion.div>
          </div>

          {/* Bottom Row: Application Portal Instructions */}
          <div className="relative mb-8 overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8 md:rounded-[4rem] md:p-16">
            <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full -mr-20 -mt-20 blur-3xl" />
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-10">
                <div>
                  <motion.span className="text-[#e62627] font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">
                    Official Transactions
                  </motion.span>
                  <h3 className="text-3xl font-black italic text-slate-900 md:text-4xl">
                    My-NBU Portal
                  </h3>
                </div>
                <Building2 className="w-12 h-12 text-slate-200" />
              </div>

              <p className="text-slate-600 font-bold text-sm leading-relaxed mb-8">
                Please note that{" "}
                <strong className="text-slate-900">Acceptance</strong> and{" "}
                <strong className="text-slate-900">
                  Result Verification fees
                </strong>{" "}
                must be paid via the{" "}
                <strong className="text-slate-900">My-NBU Portal</strong>.
                Kindly log in to your dashboard and complete these payments from
                the applicant <em>My Fees</em> page.
              </p>
              <a
                href="https://application.nbu.edu.ng/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-[#e62627] px-6 py-4 text-center text-xs font-black uppercase tracking-widest text-white shadow-lg shadow-[#e62627]/20 transition-colors hover:bg-[#c51f20] sm:w-auto sm:px-10 sm:py-5 sm:text-sm"
              >
                <Wallet className="w-5 h-5" />
                Go to My-NBU Portal
              </a>
            </div>
          </div>

          {/* Payment Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-[#e62627] p-6 text-white shadow-2xl shadow-[#e62627]/20 sm:p-8 md:rounded-[4rem] md:p-16"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-10">
                <div>
                  <motion.span className="text-white/80 font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">
                    Important Notice
                  </motion.span>
                  <h3 className="mb-3 text-3xl font-black italic md:text-4xl">
                    Payment Information
                  </h3>
                  <p className="text-white/90 font-medium text-sm md:text-base max-w-xl leading-relaxed">
                    Tuition fees and Other Charges for the following programmes should be paid to the respective account information below:
                  </p>
                </div>
                <Wallet className="w-12 h-12 text-white/50" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="bg-white/10 p-6 md:p-8 rounded-3xl backdrop-blur-sm border border-white/20">
                  <h4 className="font-bold text-sm md:text-lg mb-2 text-white/90">Basic Medical, Mgt & Social Sciences and Engineering</h4>
                  <p className="font-black text-2xl md:text-3xl">Zenith Bank</p>
                  <p className="mt-3 break-all font-mono text-2xl font-black tracking-wider md:text-4xl">1228497953</p>
                </div>
                <div className="bg-white/10 p-6 md:p-8 rounded-3xl backdrop-blur-sm border border-white/20">
                  <h4 className="font-bold text-sm md:text-lg mb-2 text-white/90">Law and CIT</h4>
                  <p className="font-black text-2xl md:text-3xl">Fidelity Bank</p>
                  <p className="mt-3 break-all font-mono text-2xl font-black tracking-wider md:text-4xl">5601459692</p>
                </div>
              </div>

              <div className="bg-white/10 p-6 md:p-8 rounded-3xl backdrop-blur-sm border border-white/20">
                <p className="font-black text-xl mb-2">Evidence of Payment</p>
                <p className="text-white/90 text-sm md:text-base leading-relaxed">
                  Kindly send evidence of payment to the Bursary contacts below: <strong className="text-lg">0803 733 4477</strong> or <strong className="text-lg">07066944981</strong>
                  <br className="hidden md:block" />
                  <span className="inline-block mt-2">
                    Please ensure you include your <strong className="text-white">Student Name, Department, and Email Address</strong> with the payment evidence.
                  </span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Global Disclaimer */}
        <div className="mt-20 text-center">
          <p className="text-[#e62627] text-xs md:text-sm font-black leading-relaxed italic uppercase max-w-3xl mx-auto">
            * All fees are subject to change by the university management
            without prior notification. Please ensure all payments are verified
            through official channels.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TuitionFeesTable;
