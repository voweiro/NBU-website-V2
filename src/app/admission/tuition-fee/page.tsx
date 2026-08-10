"use client";
import { useState } from "react";
import TuitionFeesTable from "@/components/admission/TuitionFeesTable";
import ReturningStudentsFees from "@/components/admission/ReturningStudentsFees";
import UndergraduateAdmissionsHero from "@/components/admission/UndergraduateAdmissionsHero";
import { GraduationCap, RotateCcw } from "lucide-react";
import tuition from "@/asserts/nbu-pics.png";

const feeAudiences = [
  {
    id: "new",
    label: "New Students",
    description: "First year students",
    icon: GraduationCap,
  },
  {
    id: "returning",
    label: "Returning Students",
    description: "Continuing students",
    icon: RotateCcw,
  },
] as const;

export default function Tuition() {
  const [activeAudience, setActiveAudience] = useState<(typeof feeAudiences)[number]["id"]>("new");

  return (
    <>
      <main className="w-full ">
        <UndergraduateAdmissionsHero
          backgroundImage={tuition.src}
          mainHeading="Tuition and Other Charges"
          subheading="Begin your academic journey with us"
          primaryButtonText="Apply Now"
          primaryButtonAction={() => (window.location.href = "/apply")}
          secondaryButtonText="View Fees"
          secondaryButtonAction={() => (window.location.href = "#fee-category")}
        />
        <section id="fee-category" className="bg-slate-50 pt-14 md:pt-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mb-8 text-center md:mb-10">
              <p className="mb-3 text-[10px] font-black uppercase tracking-[0.22em] text-[#e62627] md:text-xs md:tracking-[0.3em]">
                Select Fee Schedule
              </p>
              <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl md:text-5xl">
                Choose Your Student Category
              </h2>
            </div>

            <div className="grid gap-3 rounded-3xl border border-slate-100 bg-white p-2 shadow-xl shadow-slate-200/60 sm:p-3 md:grid-cols-2 md:gap-4 md:rounded-[2rem]">
              {feeAudiences.map((audience) => (
                <button
                  key={audience.id}
                  type="button"
                  onClick={() => setActiveAudience(audience.id)}
                  className={`flex min-h-20 w-full items-center gap-3 rounded-2xl px-4 text-left transition-all duration-300 sm:min-h-24 sm:gap-4 sm:rounded-[1.5rem] sm:px-5 ${
                    activeAudience === audience.id
                      ? "bg-[#e62627] text-white shadow-lg shadow-red-600/20"
                      : "bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 ${
                      activeAudience === audience.id ? "bg-white/15 text-white" : "bg-white text-[#e62627]"
                    }`}
                  >
                    <audience.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-black uppercase tracking-[0.14em] sm:text-sm sm:tracking-widest">
                      {audience.label}
                    </span>
                    <span
                      className={`mt-1 block text-xs font-bold ${
                        activeAudience === audience.id ? "text-white/70" : "text-slate-400"
                      }`}
                    >
                      {audience.description}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {activeAudience === "new" ? <TuitionFeesTable /> : <ReturningStudentsFees />}
      </main>
    </>
  );
}
