"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Globe2,
  GraduationCap,
  HandCoins,
  Leaf,
  MapPin,
  Phone,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  Globe,
} from "lucide-react";

const centrePillars = [
  {
    icon: GraduationCap,
    title: "Training and Executive Education",
    description:
      "We equip leaders and learners with the strategic foresight and technical fluency required to lead the transition to a low-carbon, nature-positive economy.",
  },
  {
    icon: Scale,
    title: "Policy Advocacy and Advisory",
    description:
      "We partner with public and corporate institutions to shape resilient, future-fit strategies through evidence-based advisory and policy engagement.",
  },
  {
    icon: Globe2,
    title: "SDGs Education and Localisation",
    description:
      "We translate global imperatives into local action through SDG literacy, grant engineering, and implementation frameworks.",
  },
  {
    icon: HandCoins,
    title: "Research Grant Management",
    description:
      "We identify and steward high-impact funding that connects research, innovation, and measurable societal outcomes.",
  },
];

const objectives = [
  "Advancing sustainability knowledge.",
  "Research excellence and innovation.",
  "Training through workshops, seminars, and public lectures on sustainability topics.",
  "Implementation of the Sustainable Development Goals.",
  "Grants management.",
  "Policy advice and advocacy on sustainability issues.",
  "Fostering community engagement and research.",
  "Nurturing a culture of sustainability within the university community.",
];

const coreValues = [
  "Ethical stewardship",
  "Transdisciplinary collaboration",
  "Equity and social justice",
  "Transparency and accountability",
  "Resilience",
  "Innovation and creativity",
];

const featuredProgrammes = [
  {
    title: "Climate Finance & ESG Investing",
    summary:
      "Bridges climate science, global policy, and financial market strategy to support sustainability-led investment decisions.",
    audience:
      "Investment and portfolio managers, sustainability managers, bankers, risk managers, policy advisors, and development finance professionals.",
  },
  {
    title: "Corporate Sustainability Strategy",
    summary:
      "Focuses on embedding sustainability into the core business model so organizations can create value through resilient operations.",
    audience:
      "Corporate leaders, operations and supply chain managers, strategy consultants, and aspiring sustainability officers.",
  },
  {
    title: "Sustainability Leadership & Policy",
    summary:
      "Builds systems-level leadership capacity for navigating regulation, policy change, and cross-sector sustainability transitions.",
    audience:
      "Policymakers, civil servants, NGO leaders, corporate affairs teams, and executive leaders.",
  },
  {
    title: "Innovation & Sustainable Transformation",
    summary:
      "Explores the twin transition between ecological responsibility and digital advancement to build regenerative business systems.",
    audience:
      "R&D teams, chief innovation officers, sustainability intrapreneurs, and tech entrepreneurs.",
  },
];

const summerCampDetails = [
  { label: "Date", value: "Sunday 16th - Thursday 20th August 2026" },
  { label: "Arrival", value: "Sunday 16th August 2026, 1:00pm - 3:00pm" },
  { label: "Venue", value: "Secure, state-of-the-art NBU Campus" },
  { label: "Departure", value: "Thursday 20th August 2026, 10:30am" },
  { label: "Target Age Group", value: "13 - 18 years" },
  {
    label: "Accommodation",
    value: "Fully supported premium on-campus hostels (segregated by gender)",
  },
  {
    label: "Catering",
    value:
      "Balanced full meals daily with breakfast, lunch, and dinner included",
  },
];

const summerCampLearning = [
  {
    title: "Frontier Tech & AI Literacy",
    description:
      "Master coding fundamentals, Artificial Intelligence tools for learning, and core data analytics.",
  },
  {
    title: "Excellent Communication",
    description:
      "Build public speaking confidence, networking skills, and the art of the perfect pitch.",
  },
  {
    title: "Creative Digital Media",
    description:
      "Learn smartphone and digital photography, creative framing, and strategic LinkedIn and social media positioning.",
  },
  {
    title: "Leadership, Financial & Personal Growth",
    description:
      "Develop leadership competencies, personal finance awareness, time management, and other practical soft skills.",
  },
  {
    title: "Sustainability",
    description:
      "Understand how environmental, social, and economic challenges are addressed in support of the Sustainable Development Goals.",
  },
];

const summerCampInclusions = [
  "Grand pitch competition and awards",
  "Formal induction into the NBU Sustainability Leaders Club",
  "Certificate of participation",
  "Customized camp T-shirts",
  "Branded notebooks",
  "Networking opportunities",
  "Recognition and awards",
];

const summerCampRequirements = [
  "Tech devices",
  "Sports wears",
  "Other personal effects",
];

const programmeCatalogue = [
  "Climate Finance & ESG Investing",
  "Corporate Sustainability Strategy",
  "Sustainability Leadership & Policy",
  "Innovation & Sustainable Transformation",
  "Sustainability and Climate Change",
  "Doing Business in Alignment with the SDGs",
  "Sustainable Marketing",
  "Sustainable Supply Chain Management",
  "Sustainability and ESG Management",
  "Business Sustainability and Circular Economy",
  "Global Change and Sustainability",
  "Energy Policy and Sustainability",
  "Green Business Management",
  "Media Sustainability and Climate Change Communications",
  "SDGs Reporting for Media Professionals",
  "Green Economy Management",
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function SustainabilityCentrePage() {
  return (
    <section className="relative overflow-hidden">
      {/* Hero Section */}
      <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460]" />
        {/* Using a generic pattern overlay to keep it premium */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-transparent to-transparent" />

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#e62627]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#16a34a]/10 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-[#e62627] font-black text-[10px] md:text-xs uppercase tracking-[0.4em] mb-6">
              Nigerian British University · Asa, Abia State
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-white italic leading-tight mb-4">
              Centre for Sustainability,
              <br />
              Research & Innovation
            </h1>
            <p className="text-lg md:text-xl text-white/70 font-medium max-w-3xl mx-auto leading-relaxed mt-8">
              A central hub connecting sustainability, innovation, and research
              to advance sustainable futures through executive education, policy
              engagement, and grant stewardship.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="https://forms.gle/VrCmZsvdodhr3c5r8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#e62627] text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-[#c51f20] transition-all shadow-lg shadow-[#e62627]/30 hover:-translate-y-0.5"
            >
              Summer Camp 2026
            </a>
            <a
              href="#programmes"
              className="inline-flex items-center gap-3 bg-white/10 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white/20 transition-all backdrop-blur-sm border border-white/10"
            >
              View Programmes
            </a>
          </motion.div>
        </div>
      </div>

      {/* Special Notice: Summer Camp */}
      <div id="summer-camp" className="bg-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-[#e62627] font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">
              Special Notice
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 italic max-w-4xl mx-auto">
              University & Pre-University Students Summer Camp 2026
            </h2>
            <div className="mt-6 inline-flex rounded-full bg-slate-900 px-6 py-2 text-xs font-black uppercase tracking-[0.2em] text-white">
              Theme: Bridging the Gap
            </div>
            <p className="text-slate-500 font-medium text-base mt-6 max-w-3xl mx-auto leading-relaxed">
              Equipping next-gen leaders for university and global success. Gain
              quality camp experience in just 5 days. This premium residential
              summer camp helps students between ages 13 and 18 build
              future-proof tech skills, leadership capacity, and sustainability
              awareness.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8">
            <motion.div
              {...fadeInUp}
              className="bg-slate-50 p-10 md:p-12 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-slate-200 pb-8">
                <div>
                  <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] mb-2">
                    Camp Details
                  </p>
                  <p className="text-2xl font-black text-slate-900 italic">
                    From entry to excellence
                  </p>
                </div>
                <div className="rounded-[2rem] bg-gradient-to-br from-[#e62627] to-[#b91c1c] px-8 py-5 text-center text-white shadow-lg shadow-red-200/50">
                  <p className="text-[10px] font-black uppercase tracking-[0.22em] text-white/70 mb-1">
                    Camp Fee
                  </p>
                  <p className="text-3xl font-black">₦200,000</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/80 mt-1">
                    Per Participant
                  </p>
                </div>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {summerCampDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="rounded-[2rem] bg-white border border-slate-100 p-6 shadow-sm"
                  >
                    <p className="text-[10px] font-black uppercase tracking-[0.28em] text-slate-400 mb-2">
                      {detail.label}
                    </p>
                    <p className="text-sm font-bold leading-relaxed text-slate-700">
                      {detail.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-[2.5rem] bg-slate-900 p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50 mb-3">
                    Registration Lines
                  </p>
                  <p className="text-base font-bold text-white/90">
                    0806 504 6000 / 0814 557 1400
                  </p>
                  <p className="text-sm font-medium text-white/60 mt-1">
                    www.nbu.edu.ng/summercamp2026
                  </p>
                </div>
                <a
                  href="https://www.nbu.edu.ng/summercamp2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-8 py-4 text-sm font-black uppercase tracking-widest text-slate-900 transition-all hover:bg-slate-100 shrink-0"
                >
                  Register Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            <div className="grid gap-8">
              <motion.div
                {...fadeInUp}
                className="rounded-[3rem] bg-slate-900 p-10 md:p-12 text-white shadow-xl shadow-slate-900/10"
              >
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#86efac] mb-8">
                  What Participants Will Learn
                </p>
                <div className="grid gap-5">
                  {summerCampLearning.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[2rem] border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition-colors"
                    >
                      <p className="text-lg font-black text-white mb-2">
                        {item.title}
                      </p>
                      <p className="text-sm font-medium leading-relaxed text-white/60">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div {...fadeInUp} className="grid sm:grid-cols-2 gap-8">
                <div className="rounded-[2.5rem] border border-slate-100 bg-slate-50 p-8">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#e62627] mb-6">
                    Inclusions
                  </p>
                  <div className="space-y-4">
                    {summerCampInclusions.slice(0, 4).map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e62627]/10 text-[#e62627]">
                          <Sparkles className="h-3 w-3" />
                        </div>
                        <p className="text-sm font-bold text-slate-700">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[2.5rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/30 p-8">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6">
                    Requirements
                  </p>
                  <div className="flex flex-col gap-3">
                    {summerCampRequirements.map((item) => (
                      <div
                        key={item}
                        className="rounded-2xl bg-slate-50 px-5 py-3 text-sm font-bold text-slate-700 border border-slate-100"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* What We Do */}
      <div className="bg-slate-900 py-24 md:py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#e62627]/5 rounded-full -mr-48 -mt-48 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#16a34a]/5 rounded-full -ml-36 -mb-36 blur-3xl" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-[#e62627] font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">
              What We Do
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white italic">
              Strategic & Measurable Impact
            </h2>
            <p className="text-slate-400 font-medium text-base mt-6 max-w-2xl mx-auto leading-relaxed">
              We translate global imperatives into local action through
              dedicated pillars of engagement.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {centrePillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-white/5 p-10 rounded-[3rem] border border-white/10 hover:bg-white/10 transition-all duration-500 group"
              >
                <div className="w-16 h-16 bg-[#e62627]/20 rounded-2xl flex items-center justify-center text-[#e62627] mb-8 group-hover:scale-110 transition-transform duration-500">
                  <pillar.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-white mb-4">
                  {pillar.title}
                </h3>
                <p className="text-slate-400 font-medium text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Objectives and Values */}
      <div className="bg-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8">
            <motion.div
              {...fadeInUp}
              className="bg-slate-50 p-10 md:p-16 rounded-[4rem] border border-slate-100 shadow-xl shadow-slate-200/50"
            >
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 italic mb-10">
                Our Objectives
              </h2>
              <div className="space-y-6">
                {objectives.map((objective, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e62627]/10 text-[#e62627]">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                    <p className="text-slate-600 font-bold text-base leading-relaxed">
                      {objective}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="grid gap-8">
              <motion.div
                {...fadeInUp}
                className="bg-[#e62627] p-10 md:p-12 rounded-[3rem] text-white shadow-xl shadow-[#e62627]/20"
              >
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-white">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h2 className="text-3xl font-black italic mb-8">Core Values</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {coreValues.map((value, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/20 bg-white/10 px-6 py-4 text-sm font-black text-white"
                    >
                      {value}
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                {...fadeInUp}
                className="bg-slate-900 p-10 md:p-12 rounded-[3rem] text-white shadow-xl shadow-slate-900/10"
              >
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#16a34a]/20 text-[#86efac]">
                  <Target className="h-8 w-8" />
                </div>
                <h2 className="text-3xl font-black italic mb-4">Vision</h2>
                <p className="text-white/70 font-medium leading-relaxed">
                  To be a topmost centre for accelerating global sustainability
                  solutions through research and innovation.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Programmes */}
      <div id="programmes" className="bg-slate-50 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-[#e62627] font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">
              Featured Programmes
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 italic max-w-3xl mx-auto">
              High-impact certificate programmes
            </h2>
            <p className="text-slate-500 font-medium text-base mt-6 max-w-2xl mx-auto leading-relaxed">
              Each featured programme runs for 8 weeks, costs ₦250,000 per
              participant, and is available online and on-site.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {featuredProgrammes.map((programme, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group bg-white p-10 rounded-[3rem] border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 hover:-translate-y-1"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                  <h3 className="text-2xl font-black text-slate-900 max-w-[250px]">
                    {programme.title}
                  </h3>
                  <span className="shrink-0 rounded-full bg-[#e62627]/10 px-5 py-2 text-[10px] font-black uppercase tracking-[0.24em] text-[#e62627]">
                    8 weeks
                  </span>
                </div>
                <p className="text-slate-500 font-medium text-sm leading-relaxed mb-8">
                  {programme.summary}
                </p>
                <div className="rounded-[2rem] bg-slate-50 p-6 border border-slate-100 group-hover:bg-[#16a34a]/5 group-hover:border-[#16a34a]/10 transition-colors">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-3">
                    Target Audience
                  </p>
                  <p className="text-sm font-bold leading-relaxed text-slate-700">
                    {programme.audience}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeInUp} className="text-center mt-24 mb-12">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 italic">
              Full Catalogue
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {programmeCatalogue.map((programme, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
                className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 bg-[#16a34a]/10 rounded-xl flex items-center justify-center text-[#16a34a] mb-4">
                  <Leaf className="w-5 h-5" />
                </div>
                <p className="text-sm font-bold text-slate-900 leading-snug">
                  {programme}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-white py-24 md:py-32">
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
            className="max-w-4xl mx-auto bg-slate-50 p-10 md:p-16 rounded-[4rem] shadow-xl shadow-slate-200/50 border border-slate-100"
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
                    0806 504 6000
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-[#e62627]/10 rounded-2xl flex items-center justify-center text-[#e62627] shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-black text-slate-900 text-lg mb-1">
                    Address
                  </p>
                  <p className="text-slate-500 font-semibold text-sm max-w-[200px] leading-relaxed">
                    Kilometre 10 Port Harcourt Expressway, Abia State, Nigeria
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

            <div className="mt-12 pt-12 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <p className="text-slate-900 font-black text-xl italic mb-2">
                  Join the next cohort
                </p>
                <p className="text-slate-500 text-sm font-medium">
                  The Centre welcomes professionals, policymakers, and corporate
                  leaders.
                </p>
              </div>
              <a
                href="https://forms.gle/VrCmZsvdodhr3c5r8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#e62627] text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-[#c51f20] transition-all shadow-lg shadow-[#e62627]/20 hover:-translate-y-0.5 shrink-0"
              >
                <GraduationCap className="w-5 h-5" />
                Apply Now
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
