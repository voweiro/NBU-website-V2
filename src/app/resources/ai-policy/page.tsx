"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  Shield,
  FlaskConical,
  Monitor,
  AlertTriangle,
  ChevronDown,
  CheckCircle2,
  XCircle,
  Info,
  ExternalLink,
} from "lucide-react";
import UndergraduateAdmissionsHero from "@/components/admission/UndergraduateAdmissionsHero";
import heroImg from "@/asserts/nbu-pics.png";

/* ─────────────────────────────────────────────
   Data
───────────────────────────────────────────── */

const sections = [
  {
    id: "coursework",
    icon: GraduationCap,
    color: "blue",
    label: "Students",
    title: "Coursework & Examinations",
    summary:
      "Rules for students using AI tools in assessments, exams and academic submissions.",
    rules: [
      {
        type: "check",
        text: "Check the assessment brief or MyNBU before using any AI tool for coursework.",
      },
      {
        type: "check",
        text: "If the brief is silent, you may use basic spelling, punctuation and grammar correction and approved accessibility tools.",
      },
      {
        type: "check",
        text: "Ask your lecturer before using AI for brainstorming, outlining, writing, coding or analysis in an assessment.",
      },
      {
        type: "cross",
        text: "In exams, use only tools expressly authorised in the exam instructions — nothing else.",
      },
      {
        type: "check",
        text: "Disclose substantive permitted AI help: name the tool, explain what you used it for, and describe how you verified and adapted its output.",
      },
    ],
    lecturerNote:
      "Lecturers must publish AI rules before work begins. If AI is required, NBU must provide an approved tool at no extra cost or an equivalent approved route.",
  },
  {
    id: "everyday",
    icon: Monitor,
    color: "emerald",
    label: "Everyone",
    title: "Everyday Use & Sensitive Information",
    summary:
      "Applies to all staff, students, visitors, contractors and partners using NBU systems or data.",
    rules: [
      {
        type: "check",
        text: "Use only approved tools within their permitted scope.",
      },
      {
        type: "check",
        text: "Verify AI output before relying on it or sharing it.",
      },
      {
        type: "cross",
        text: "Keep student submissions, identifiers, marks, unpublished exam material, restricted data and credentials out of unapproved tools.",
      },
      {
        type: "info",
        text: "Tool approval must cover the specific data and purpose — including when AI is built into existing software.",
      },
      {
        type: "cross",
        text: "Covert surveillance, unauthorized impersonation and fabricated research evidence are prohibited.",
      },
    ],
  },
  {
    id: "research",
    icon: FlaskConical,
    color: "violet",
    label: "Researchers",
    title: "Research Pilots & External Release",
    summary:
      "Requirements for researchers running AI pilots, handling data, and publishing findings.",
    rules: [
      {
        type: "check",
        text: "Record the project and route to approval before collecting data or connecting to live services.",
      },
      {
        type: "check",
        text: "Refer research involving people, vulnerable groups, or identifiable or sensitive data to the appropriate ethics body before recruitment, access or collection.",
      },
      {
        type: "info",
        text: "AIRI can approve eligible low-risk internal pilots under its written mandate.",
      },
      {
        type: "cross",
        text: "Pilots using personal or restricted data, production systems, external users or planned for public release require full university approval.",
      },
      {
        type: "check",
        text: "Document data and model sources, check usage rights and disclose material AI contributions.",
      },
    ],
  },
  {
    id: "systems",
    icon: Shield,
    color: "red",
    label: "Administration",
    title: "Systems & Decisions That Affect People",
    summary:
      "Rules for deploying AI systems and using AI in consequential decisions.",
    rules: [
      {
        type: "check",
        text: "Register institutional AI that uses internal information, interacts with the public or connects to university systems, and obtain approval before deployment.",
      },
      {
        type: "cross",
        text: "High-risk AI needs independent evaluation and approval — it cannot be self-certified.",
      },
      {
        type: "check",
        text: "An authorized person must review the evidence and be able to reject AI advice before consequential decisions such as grades, hiring or admissions.",
      },
      {
        type: "info",
        text: "An AI detector score may prompt a preliminary review only — it carries no independent evidentiary weight.",
      },
      {
        type: "check",
        text: "AI agents need prior human approval for any material actions.",
      },
    ],
  },
];

const colorMap: Record<string, Record<string, string>> = {
  blue: {
    badge: "bg-blue-50 text-blue-700 border border-blue-100",
    icon: "bg-blue-600 text-white",
    dot: "bg-blue-500",
    ring: "ring-blue-200",
    accent: "text-blue-600",
  },
  emerald: {
    badge: "bg-emerald-50 text-emerald-700 border border-emerald-100",
    icon: "bg-emerald-600 text-white",
    dot: "bg-emerald-500",
    ring: "ring-emerald-200",
    accent: "text-emerald-600",
  },
  violet: {
    badge: "bg-violet-50 text-violet-700 border border-violet-100",
    icon: "bg-violet-600 text-white",
    dot: "bg-violet-500",
    ring: "ring-violet-200",
    accent: "text-violet-600",
  },
  red: {
    badge: "bg-red-50 text-red-700 border border-red-100",
    icon: "bg-red-600 text-white",
    dot: "bg-red-500",
    ring: "ring-red-200",
    accent: "text-red-600",
  },
};

/* ─────────────────────────────────────────────
   Sub-components
───────────────────────────────────────────── */

function RuleIcon({ type }: { type: string }) {
  if (type === "check")
    return <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />;
  if (type === "cross")
    return <XCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />;
  return <Info className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />;
}

function AccordionSection({
  section,
  isOpen,
  onToggle,
}: {
  section: (typeof sections)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const c = colorMap[section.color];
  const Icon = section.icon;

  return (
    <motion.div
      layout
      className={`bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden transition-shadow duration-300 ${isOpen ? "shadow-lg ring-1 " + c.ring : ""}`}
    >
      {/* Header / trigger */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-5 p-6 md:p-8 text-left"
      >
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${c.icon}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <span className={`text-[10px] font-black uppercase tracking-widest ${c.accent} block mb-1`}>
            {section.label}
          </span>
          <h3 className="text-lg md:text-xl font-black text-slate-900 leading-tight">
            {section.title}
          </h3>
          <p className="text-sm text-slate-500 mt-1 font-medium hidden md:block">
            {section.summary}
          </p>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* Body */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 md:px-8 pb-8 space-y-3 border-t border-slate-100 pt-6">
              {section.rules.map((rule, i) => (
                <div key={i} className="flex items-start gap-3">
                  <RuleIcon type={rule.type} />
                  <p className="text-sm md:text-base font-medium text-slate-700 leading-relaxed">
                    {rule.text}
                  </p>
                </div>
              ))}
              {section.lecturerNote && (
                <div className="mt-5 rounded-2xl bg-blue-50 border border-blue-100 p-4 flex items-start gap-3">
                  <Info className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                  <p className="text-sm font-medium text-blue-800 leading-relaxed">
                    <span className="font-black">For lecturers: </span>
                    {section.lecturerNote}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */

export default function AIPolicyPage() {
  const [openId, setOpenId] = useState<string | null>("coursework");

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <main className="w-full">
      <UndergraduateAdmissionsHero
        backgroundImage={heroImg.src}
        mainHeading={"AI Policy\nRequired Reading"}
        subheading="Everything you need to know about using Artificial Intelligence responsibly at Nigerian British University."
        altText="AI Policy Background"
      />

      {/* ── Scope notice ── */}
      <section className="py-16 bg-slate-50 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white border border-slate-100 shadow-sm p-8 md:p-10 flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-red-600 block mb-2">
                Who This Applies To
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-3">
                Read this guide if you are part of NBU.
              </h2>
              <p className="text-slate-600 font-medium leading-relaxed">
                This guide applies to anyone who <strong>studies, teaches, conducts research or works at NBU</strong>, or acts for NBU as a visitor, contractor or partner. The rules also apply on <strong>personal devices and accounts</strong> when you use NBU systems or data or act for NBU.
              </p>
              <p className="mt-3 text-slate-500 text-sm font-medium">
                The full <em>Artificial Intelligence Policy</em> governs. This guide is a summary to help you comply quickly and confidently.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Accordion sections ── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <span className="text-[10px] font-black uppercase tracking-widest text-red-600 block mb-3">
              Policy Sections
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900">
              Rules by Role
            </h2>
            <p className="text-slate-500 mt-3 font-medium max-w-xl">
              Select a section relevant to your role at NBU to view the specific obligations and guidelines that apply to you.
            </p>
          </motion.div>

          {sections.map((section, i) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <AccordionSection
                section={section}
                isOpen={openId === section.id}
                onToggle={() => toggle(section.id)}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Reporting section ── */}
      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden"
          >
            {/* Alert header */}
            <div className="bg-red-600 px-8 py-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-red-200 block">
                  Mandatory
                </span>
                <h3 className="text-xl font-black text-white">
                  Report Concerns Immediately
                </h3>
              </div>
            </div>

            {/* Body */}
            <div className="p-8 md:p-10 space-y-4">
              {[
                {
                  icon: AlertTriangle,
                  color: "text-red-500",
                  text: "Use NBU's designated reporting channel for suspected harm, security incidents or data exposure.",
                },
                {
                  icon: Shield,
                  color: "text-violet-500",
                  text: "Contact the Data Protection Officer for any privacy concerns.",
                },
                {
                  icon: BookOpen,
                  color: "text-blue-500",
                  text: "Use the applicable appeal process to challenge a decision made using AI.",
                },
              ].map((item, i) => {
                const ItemIcon = item.icon;
                return (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                      <ItemIcon className={`w-4 h-4 ${item.color}`} />
                    </div>
                    <p className="text-slate-700 font-medium leading-relaxed pt-1.5">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Full policy CTA ── */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[10px] font-black uppercase tracking-widest text-red-400 block mb-4">
              Full Documentation
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-5">
              Access the Complete Policy
            </h2>
            <p className="text-slate-400 font-medium max-w-xl mx-auto leading-relaxed mb-8">
              The full policy, approved-tool list and reporting routes are published through <strong className="text-white">MyNBU</strong> or available through the <strong className="text-white">Office of the Registrar</strong>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://vle.nbu.edu.ng/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-black uppercase tracking-widest text-xs px-8 py-4 rounded-2xl transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                MyNBU Portal
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-black uppercase tracking-widest text-xs px-8 py-4 rounded-2xl transition-colors"
              >
                Contact the Registrar
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
