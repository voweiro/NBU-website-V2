"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { useGetFacultiesQuery } from "@/store/services/academicsService";
import { Loader2, GraduationCap } from "lucide-react";
import { resolveImageUrl } from "@/lib/utils";

const DegreePrograms = () => {
  const { data: faculties, isLoading } = useGetFacultiesQuery();

  if (isLoading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center gap-4 bg-white">
        <Loader2 className="w-10 h-10 animate-spin text-green-700" />
        <p className="text-xs font-black uppercase tracking-widest text-slate-400">Loading Academic Catalog...</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1280px] mx-auto py-16 px-4 mt-2 sm:px-8 lg:px-16 bg-white">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-green-700">
        Available Degree Courses
      </h2>
      <p className="text-center text-gray-600 mb-10 max-w-3xl mx-auto font-medium">
        We offer a diverse range of degree programmes tailored to empower
        students with the knowledge, skills, and practical experience needed to
        excel in their chosen fields.
      </p>

      {!faculties?.length ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
              <GraduationCap className="w-12 h-12 text-slate-100 mb-4" />
              <p className="text-slate-300 font-bold uppercase tracking-widest text-[10px]">The academic catalog is being updated...</p>
          </div>
      ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {faculties.map((faculty, index) => (
            <motion.div
                key={faculty.id}
                className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden cursor-pointer flex flex-col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                    y: -5,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.05)",
                }}
            >
                <div className="relative w-full h-64 bg-slate-50">
                {faculty.image ? (
                    <Image
                    src={resolveImageUrl(faculty.image)}
                    alt={faculty.name}
                    fill
                    className="object-cover h-full w-full"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center opacity-10">
                        <GraduationCap className="w-24 h-24" />
                    </div>
                )}
                <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full border border-white/50 shadow-sm">
                    <span className="text-[10px] font-black uppercase text-green-700 tracking-widest">Enrollment Open</span>
                </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-black text-red-800 mb-6 uppercase tracking-tight leading-tight">
                    {faculty.name}
                </h3>
                <div className="space-y-6">
                    {faculty.departments?.map((dept) => (
                        <div key={dept.id} className="space-y-3">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 pb-2">{dept.name}</h4>
                            <ul className="grid grid-cols-1 gap-2">
                                {dept.programs?.map((program) => (
                                    <li key={program.id} className="flex items-center gap-3 text-slate-600 group/item">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-600/20 group-hover/item:bg-red-600 transition-colors" />
                                        <span className="text-sm font-bold">{program.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                </div>
            </motion.div>
            ))}
          </div>
      )}
    </div>
  );
};

export default DegreePrograms;
