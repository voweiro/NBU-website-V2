'use client';

import { useParams } from "next/navigation";
import { useGetNewsBySlugQuery } from "@/store/services/newsService";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User, ArrowLeft, Loader2 } from "lucide-react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import { resolveImageUrl } from "@/lib/utils";
import NewsGallery from "@/components/news/NewsGallery";

export default function SingleNewsPage() {
  const params = useParams();
  const slug = params.slug as string;

  const { data: article, isLoading, isError } = useGetNewsBySlugQuery(slug, {
    skip: !slug,
  });

  if (isLoading) {
    return (
      <main className="min-h-screen bg-slate-50 flex flex-col pt-24">
        <Navbar />
        <div className="flex-1 flex justify-center items-center">
          <Loader2 className="w-12 h-12 animate-spin text-slate-300" />
        </div>
        <Footer />
      </main>
    );
  }

  if (isError || !article) {
    return (
      <main className="min-h-screen bg-slate-50 flex flex-col pt-24">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
          <h1 className="text-4xl font-black text-slate-900 mb-4">Article Not Found</h1>
          <p className="text-slate-500 mb-8 max-w-md">
            The article you are looking for does not exist or has been removed.
          </p>
          <Link href="/news" className="px-6 py-3 bg-[#e62627] text-white font-bold rounded-xl hover:bg-black transition-colors">
            Return to News Archive
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col pt-24">
      <Navbar />

      <article className="flex-1 py-12 lg:py-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Back button */}
          <Link 
            href="/news"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-[#e62627] transition-colors mb-12 font-bold uppercase tracking-wider text-xs"
          >
            <ArrowLeft className="w-4 h-4" /> Back to News
          </Link>

          {/* Header */}
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight mb-8">
              {article.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-slate-500 border-t border-b border-slate-200 py-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#e62627]" />
                {new Date(article.createdAt).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#e62627]" />
                By {article.author}
              </div>
            </div>
          </header>

          {/* Cover Image */}
          {article.coverImage && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative aspect-video w-full rounded-3xl overflow-hidden shadow-2xl shadow-slate-200 mb-12"
            >
              <Image 
                src={resolveImageUrl(article.coverImage)}
                alt={article.title}
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          )}

          {/* Body Content */}
          <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="prose prose-lg prose-slate max-w-none 
              prose-headings:font-black prose-headings:text-slate-900
              prose-a:text-[#e62627] prose-a:no-underline hover:prose-a:underline
              prose-img:rounded-3xl prose-img:shadow-xl
              marker:text-[#e62627]"
             dangerouslySetInnerHTML={{ __html: article.body }}
          />

          {/* Image Gallery */}
          <NewsGallery images={article.gallery} />
        </div>
      </article>

      <Footer />
    </main>
  );
}
