"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Download,
  FileText,
  Mail,
  Phone,
} from "lucide-react";

const cutoffGroups = [
  {
    score: "160+",
    label: "Minimum UTME score",
    programs: [
      "Data Science",
      "Cyber Security",
      "Computer Science",
      "Software Engineering",
      "Information Technology",
      "Accounting",
      "Business Administration",
      "Economics",
      "Mass Communication",
      "International Relations & Diplomacy",
      "Computer Engineering",
      "Mechatronics Engineering",
      "Electrical and Electronic Engineering",
      "Information and Communication Engineering",
    ],
  },
  {
    score: "180+",
    label: "Minimum UTME score",
    programs: ["Law", "Medical Laboratory Science", "Nursing Science"],
  },
  {
    score: "200+",
    label: "Minimum UTME score",
    programs: ["MBBS"],
  },
];

const eligibilityItems = [
  "Application has commenced and closes on Friday, 30th November 2026.",
  "Candidates must be at least 16 years old by 30th September 2026.",
  "Candidates must score a minimum of 160 in UTME to apply.",
  "JAMB subject combination must match the programme applied for.",
  "Candidates who did not choose NBU as first choice must change to NBU on JAMB CAPS on or before 30th November 2026.",
  "Candidates must have at least five O'Level credit passes including English and Mathematics, plus three relevant subjects, in not more than two sittings.",
];

const importantNotices = [
  "Ensure your details on JAMB CAPS match your admission application details.",
  "Only candidates whose programme of choice on JAMB CAPS matches their application portal programme will be considered.",
  "Only candidates who successfully upload all required documents on the application portal will be considered.",
];

export default function AdmissionNotice2026() {
  return (
    <section id="admission-notice" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-[#e62627]">
              <FileText className="h-3.5 w-3.5" />
              Office of the Registrar
            </span>
            <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl">
              2026/2027 Admission Notice
            </h2>
            <p className="mt-6 text-base font-medium leading-8 text-slate-500">
              Applications are open for candidates seeking admission into Nigerian British University undergraduate programmes.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="https://application.nbu.edu.ng"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#e62627] px-6 text-xs font-black uppercase tracking-widest text-white shadow-lg shadow-red-600/20 transition hover:bg-slate-950"
              >
                Apply Now
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/documents/nbu-2026-2027-admissions.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 text-xs font-black uppercase tracking-widest text-slate-700 transition hover:border-[#e62627] hover:text-[#e62627]"
              >
                Download Notice
                <Download className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 rounded-2xl border border-red-100 bg-white p-5">
              <div className="flex items-start gap-3">
                <CalendarDays className="mt-1 h-5 w-5 text-[#e62627]" />
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Application deadline</p>
                  <p className="mt-1 text-xl font-black text-slate-950">Friday, 30th November 2026</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/50 md:p-8">
              <h3 className="mb-6 text-sm font-black uppercase tracking-widest text-slate-950">
                Eligibility Requirements
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                {eligibilityItems.map((item) => (
                  <div key={item} className="flex gap-3 rounded-2xl bg-slate-50 p-4">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e62627]" />
                    <p className="text-sm font-bold leading-6 text-slate-600">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {cutoffGroups.map((group) => (
            <motion.div
              key={group.score}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm"
            >
              <div className="mb-6 flex items-end justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{group.label}</p>
                  <h3 className="mt-1 text-5xl font-black tracking-tight text-[#e62627]">{group.score}</h3>
                </div>
                <span className="rounded-full bg-slate-950 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-white">
                  {group.programs.length} {group.programs.length === 1 ? "Programme" : "Programmes"}
                </span>
              </div>
              <ul className="space-y-3">
                {group.programs.map((program) => (
                  <li key={program} className="flex items-center gap-3 text-sm font-bold text-slate-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e62627]" />
                    {program}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm"
          >
            <h3 className="text-xl font-black text-slate-950">Direct Entry Candidates</h3>
            <p className="mt-4 text-sm font-bold leading-7 text-slate-500">
              Direct Entry candidates must hold an A-Level certificate in relevant subjects, OND, HND, or a first degree.
            </p>
            <div className="mt-6 rounded-2xl bg-red-50 p-5">
              <p className="text-sm font-bold leading-7 text-[#e62627]">
                Academic transcripts should reach The Registrar, Nigerian British University, KM 10 Aba Port Harcourt Expressway,
                Abia State, Nigeria not later than 1st September 2026.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[2rem] border border-slate-100 bg-slate-950 p-8 text-white shadow-sm"
          >
            <h3 className="text-xl font-black">Important Notice</h3>
            <ul className="mt-5 space-y-4">
              {importantNotices.map((notice) => (
                <li key={notice} className="flex gap-3 text-sm font-bold leading-7 text-white/70">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#e62627]" />
                  {notice}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="mb-4 text-[10px] font-black uppercase tracking-widest text-white/40">Admissions Support</p>
              <div className="space-y-3">
                <a href="mailto:admissions@nbu.edu.ng" className="flex items-center gap-3 text-sm font-bold text-white hover:text-[#e62627]">
                  <Mail className="h-4 w-4" />
                  admissions@nbu.edu.ng
                </a>
                <a href="tel:07032565918" className="flex items-center gap-3 text-sm font-bold text-white hover:text-[#e62627]">
                  <Phone className="h-4 w-4" />
                  07032565918
                </a>
                <a href="tel:07060750979" className="flex items-center gap-3 text-sm font-bold text-white hover:text-[#e62627]">
                  <Phone className="h-4 w-4" />
                  07060750979
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
