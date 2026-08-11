"use client";

import { useMemo, useState } from "react";
import type { ElementType } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Download, Home, Landmark, WalletCards } from "lucide-react";

type FeeRow = {
  faculty: string;
  tuition: string;
  development: string;
  otherCharges: string;
  accommodation: string;
  total: string;
  bank: "FIDELITY" | "ZENITH";
};

const baseRows = [
  {
    faculty: "Law",
    tuition: "1,303,000.00",
    development: "100,000.00",
    otherCharges: "1,021,400.00",
    bank: "FIDELITY" as const,
  },
  {
    faculty: "Computing and Information Technology",
    tuition: "900,000.00",
    development: "100,000.00",
    otherCharges: "1,004,000.00",
    bank: "FIDELITY" as const,
  },
  {
    faculty: "Management and Social Sciences",
    tuition: "700,000.00",
    development: "100,000.00",
    otherCharges: "944,000.00",
    bank: "ZENITH" as const,
  },
  {
    faculty: "Medicine & Surgery",
    tuition: "2,000,000.00",
    development: "100,000.00",
    otherCharges: "1,328,000.00",
    bank: "ZENITH" as const,
  },
  {
    faculty: "Nursing",
    tuition: "1,400,000.00",
    development: "100,000.00",
    otherCharges: "1,328,000.00",
    bank: "ZENITH" as const,
  },
  {
    faculty: "Medical Laboratory Science",
    tuition: "1,000,000.00",
    development: "100,000.00",
    otherCharges: "1,328,000.00",
    bank: "ZENITH" as const,
  },
  {
    faculty: "Engineering",
    tuition: "1,000,000.00",
    development: "100,000.00",
    otherCharges: "1,328,000.00",
    bank: "ZENITH" as const,
  },
];

const classicRows: FeeRow[] = baseRows.map((row) => {
  const totals: Record<string, string> = {
    Law: "3,074,400.00",
    "Computing and Information Technology": "2,654,000.00",
    "Management and Social Sciences": "2,394,000.00",
    "Medicine & Surgery": "4,078,000.00",
    Nursing: "3,478,000.00",
    "Medical Laboratory Science": "3,078,000.00",
    Engineering: "3,078,000.00",
  };

  return {
    ...row,
    accommodation: "650,000.00",
    total: totals[row.faculty],
  };
});

const deluxeRows: FeeRow[] = baseRows.map((row) => {
  const totals: Record<string, string> = {
    Law: "3,424,400.00",
    "Computing and Information Technology": "3,004,000.00",
    "Management and Social Sciences": "2,744,000.00",
    "Medicine & Surgery": "4,428,000.00",
    Nursing: "3,828,000.00",
    "Medical Laboratory Science": "3,428,000.00",
    Engineering: "3,428,000.00",
  };

  return {
    ...row,
    accommodation: "1,000,000.00",
    total: totals[row.faculty],
  };
});

const tabs = [
  { id: "classic", label: "Classic Accommodation", icon: Home },
  { id: "deluxe", label: "Deluxe Accommodation", icon: Building2 },
] as const;

export default function ReturningStudentsFees() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["id"]>("classic");
  const rows = activeTab === "classic" ? classicRows : deluxeRows;
  const activeTotalLabel = activeTab === "classic" ? "Classic Accommodation" : "Deluxe Accommodation";

  const bankCounts = useMemo(
    () =>
      rows.reduce(
        (counts, row) => ({
          ...counts,
          [row.bank]: counts[row.bank] + 1,
        }),
        { FIDELITY: 0, ZENITH: 0 }
      ),
    [rows]
  );

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-6 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 block text-[10px] font-black uppercase tracking-[0.22em] text-[#e62627] md:text-xs md:tracking-[0.3em]"
            >
              2026 / 2027 Academic Session
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-black leading-tight text-slate-900 sm:text-4xl md:text-5xl"
            >
              Returning Students <span className="text-slate-400">School Fees</span>
            </motion.h2>
            <p className="mt-5 max-w-2xl text-sm font-bold leading-7 text-slate-500">
              Approved school fees for returning students only, grouped by hall of residence accommodation type.
            </p>
          </div>

          <Link
            href="/documents/returning-students-fees-2026-2027.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-6 text-xs font-black uppercase tracking-widest text-slate-700 transition hover:border-[#e62627] hover:bg-red-50 hover:text-[#e62627] sm:w-auto"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </Link>
        </div>

        <div className="mb-8 grid gap-3 sm:gap-4 md:mb-10 md:grid-cols-3">
          <SummaryTile label="Active View" value={activeTotalLabel} icon={WalletCards} />
          <SummaryTile label="Fidelity Bank Faculties" value={String(bankCounts.FIDELITY)} icon={Landmark} />
          <SummaryTile label="Zenith Bank Faculties" value={String(bankCounts.ZENITH)} icon={Landmark} />
        </div>

        <div className="mb-8 overflow-x-auto pb-2">
          <div className="inline-flex min-w-max rounded-3xl border border-slate-100 bg-slate-50 p-2 md:rounded-[2rem]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex h-12 items-center gap-2 rounded-2xl px-4 text-[10px] font-black uppercase tracking-[0.14em] transition sm:gap-3 sm:px-6 sm:text-xs sm:tracking-widest md:rounded-[1.5rem] ${
                  activeTab === tab.id ? "text-white" : "text-slate-400 hover:text-slate-700"
                }`}
              >
                {activeTab === tab.id && (
                  <motion.span
                    layoutId="returningFeeTab"
                    className="absolute inset-0 rounded-[1.5rem] bg-slate-950"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.55 }}
                  />
                )}
                <tab.icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl shadow-slate-200/50 md:rounded-[2rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              className="overflow-x-auto custom-scrollbar"
            >
              <table className="w-full min-w-[960px] border-collapse text-left">
                <thead>
                  <tr className="bg-slate-950 text-white">
                    <th className="px-6 py-7 text-[10px] font-black uppercase tracking-widest">Faculty / Course</th>
                    <th className="px-4 py-7 text-center text-[10px] font-black uppercase tracking-widest">Tuition</th>
                    <th className="px-4 py-7 text-center text-[10px] font-black uppercase tracking-widest">Development</th>
                    <th className="px-4 py-7 text-center text-[10px] font-black uppercase tracking-widest">Other Charges</th>
                    <th className="px-4 py-7 text-center text-[10px] font-black uppercase tracking-widest">Accommodation</th>
                    <th className="px-4 py-7 text-center text-[10px] font-black uppercase tracking-widest">Bank</th>
                    <th className="bg-[#e62627] px-6 py-7 text-center text-[10px] font-black uppercase tracking-widest">Total Fees</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((row, index) => (
                    <motion.tr
                      key={row.faculty}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.04 }}
                      className="group transition-colors hover:bg-slate-50"
                    >
                      <td className="px-6 py-6 text-sm font-black text-slate-800">{row.faculty}</td>
                      <MoneyCell value={row.tuition} />
                      <MoneyCell value={row.development} />
                      <MoneyCell value={row.otherCharges} />
                      <MoneyCell value={row.accommodation} />
                      <td className="px-4 py-6 text-center">
                        <span className={`rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-widest ${
                          row.bank === "FIDELITY"
                            ? "bg-indigo-50 text-indigo-700"
                            : "bg-emerald-50 text-emerald-700"
                        }`}>
                          {row.bank}
                        </span>
                      </td>
                      <td className="bg-red-50/60 px-6 py-6 text-center text-sm font-black text-slate-950 transition-colors group-hover:bg-red-100">
                        NGN {row.total}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm font-semibold leading-7 text-slate-600 md:text-base">
          These fees apply to returning students only. New students should use the first-year fee schedule above.
        </p>
      </div>
    </section>
  );
}

function MoneyCell({ value }: { value: string }) {
  return (
    <td className="px-4 py-6 text-center text-xs font-bold text-slate-500">
      NGN {value}
    </td>
  );
}

function SummaryTile({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: ElementType;
}) {
  return (
    <div className="flex min-h-28 items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#e62627] shadow-sm">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</p>
        <p className="mt-1 text-lg font-black leading-tight text-slate-900">{value}</p>
      </div>
    </div>
  );
}
