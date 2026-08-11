"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, BedDouble, AlertCircle } from "lucide-react";
import CampusHero from "@/components/campus/CampusHero";
import heroImg from "@/asserts/nigerian-british-school-2-560x560.png";

const hostelTypes = [
  {
    type: "Classic Accommodation",
    description: "Comfortable shared living spaces designed to foster community and lifelong friendships.",
    capacity: "6 persons per room",
    halls: [
      { name: "Andy Hall", gender: "Male" },
      { name: "Florence Nightingale", gender: "Female" },
    ],
    icon: Users,
    color: "bg-blue-500",
  },
  {
    type: "Deluxe Accommodation",
    description: "Premium suite-based living offering enhanced privacy and additional amenities for students.",
    capacity: "4 persons per room (Suite Base)",
    halls: [
      { name: "St Loe", gender: "Male" },
      { name: "St Remigus", gender: "Female" },
    ],
    icon: BedDouble,
    color: "bg-[#e62627]",
  },
];

export default function HostelsPage() {
  return (
    <main className="w-full">
      <CampusHero
        backgroundImage={heroImg.src}
        title={"NBU Halls\nof Residence"}
        subtitle="Experience comfortable, secure, and vibrant community living right at the heart of our campus."
        altText="NBU Campus Hostels"
      />

      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-white -z-10 -skew-y-3 origin-top-right" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-black uppercase tracking-[0.3em] text-[10px] md:text-xs text-[#e62627] mb-4 block"
            >
              Accommodation Options
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-slate-900 mb-6"
            >
              Find Your <span className="text-slate-400">Home at NBU</span>
            </motion.h2>
            <p className="text-slate-500 font-bold text-sm md:text-base leading-relaxed">
              We offer different tiers of on-campus housing to suit your preferences. Both our Classic and Deluxe accommodations are fully furnished and provide a secure, comfortable environment.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
            {hostelTypes.map((hostel, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 md:p-12 bg-white rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-slate-50 rounded-full -mr-24 -mt-24 group-hover:scale-[2] transition-transform duration-700" />
                
                <div className={`w-16 h-16 ${hostel.color} rounded-2xl flex items-center justify-center text-white mb-8 relative z-10 shadow-lg`}>
                  <hostel.icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-black text-slate-900 mb-4 relative z-10">{hostel.type}</h3>
                <p className="text-slate-500 text-sm font-semibold leading-relaxed mb-8 relative z-10">
                  {hostel.description}
                </p>

                <div className="space-y-6 relative z-10">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Room Capacity</span>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 text-sm font-bold text-slate-700">
                      <Users className="w-4 h-4 text-[#e62627]" />
                      {hostel.capacity}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-3">Available Halls</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {hostel.halls.map((hall, j) => (
                        <div key={j} className="flex flex-col gap-1 p-4 rounded-2xl bg-slate-50 border border-slate-100 transition-colors group-hover:bg-white group-hover:shadow-sm">
                          <span className="text-base font-black text-slate-900">{hall.name}</span>
                          <span className="text-[10px] font-black uppercase tracking-widest text-[#e62627]">
                            {hall.gender} Hostel
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 bg-red-50 rounded-[3rem] border border-red-100 flex flex-col md:flex-row items-center gap-8"
          >
            <div className="w-16 h-16 shrink-0 bg-white rounded-2xl flex items-center justify-center shadow-sm">
              <AlertCircle className="w-8 h-8 text-[#e62627]" />
            </div>
            <div>
              <h4 className="text-xl font-black text-slate-900 mb-2">Important Campus Rule</h4>
              <p className="text-slate-600 font-medium">
                For the safety, hygiene, and comfort of all residents, <strong className="text-slate-900">no cooking is allowed</strong> in any of the NBU hostels. We provide world-class dining halls and cafeterias with nutritious and diverse meal options across the campus.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
