'use client';

import { useGetNewsQuery } from "@/store/services/newsService";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight, Loader2 } from "lucide-react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import { resolveImageUrl } from "@/lib/utils";

export default function NewsArchivePage() {
  const { data: newsItems, isLoading } = useGetNewsQuery();

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col pt-24">
      <Navbar />

      {/* Header Section */}
      <section className="bg-slate-900 py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#e62627] rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-[#e62627] font-black uppercase tracking-[0.2em] text-sm block mb-4">
              NBU Insights
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6">
              University <span className="text-slate-400">News</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl">
              Stay updated with the latest academic announcements, research breakthroughs, campus life, and more.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Archive Grid */}
      <section className="py-20 flex-1">
        <div className="max-w-7xl mx-auto px-6">
          {isLoading ? (
            <div className="flex justify-center items-center py-32">
              <Loader2 className="w-12 h-12 animate-spin text-slate-300" />
            </div>
          ) : !newsItems || newsItems.length === 0 ? (
            <div className="text-center py-32">
              <h3 className="text-2xl font-black text-slate-900 mb-2">Check back later</h3>
              <p className="text-slate-500">There are currently no published news articles.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {newsItems.map((news, index) => (
                <motion.article
                  key={news.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="group flex flex-col bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] hover:-translate-y-2"
                >
                  <div className="relative h-64 w-full overflow-hidden bg-slate-100">
                    {news.coverImage ? (
                      <Image
                        src={resolveImageUrl(news.coverImage)}
                        alt={news.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "https://images.unsplash.com/photo-1523050853064-95ef13fb1a21?auto=format&fit=crop&q=80&w=800";
                        }}
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-slate-300 font-bold tracking-widest uppercase">NBU News</span>
                      </div>
                    )}
                  </div>

                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                      <Calendar className="w-4 h-4" />
                      <span className="font-semibold">{new Date(news.createdAt).toLocaleDateString()}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-900 mb-4 leading-tight group-hover:text-[#e62627] transition-colors duration-300">
                      {news.title}
                    </h3>
                    
                    <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3">
                      {news.excerpt || news.body.replace(/<[^>]*>?/gm, '').substring(0, 150) + '...'}
                    </p>

                    <div className="mt-auto pt-4 border-t border-slate-100">
                      <Link 
                        href={`/news/${news.slug}`}
                        className="inline-flex items-center justify-between w-full text-slate-900 font-bold uppercase tracking-wider text-xs group/btn"
                      >
                        Read Full Story
                        <span className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center transition-all duration-300 group-hover/btn:bg-[#e62627] group-hover/btn:text-white">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
