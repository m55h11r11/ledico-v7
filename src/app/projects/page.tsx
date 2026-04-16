"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS, WA_LINK } from "@/lib/constants";

// ─── Extended project list (PROJECTS constant + new entries) ─────────────────

const EXTRA_PROJECTS = [
  {
    id: "interior-modern-02",
    title: "تصميم داخلي",
    category: "سكني",
    categoryEn: "Residential",
    image: "/projects/interior-modern-02.jpg",
  },
  {
    id: "reception-02",
    title: "لوبي فاخر",
    category: "سكني",
    categoryEn: "Residential",
    image: "/projects/reception-02.jpg",
  },
  {
    id: "restaurant-02",
    title: "تصميم مطعم",
    category: "تجاري",
    categoryEn: "Commercial",
    image: "/projects/restaurant-02.png",
  },
  {
    id: "apartment-building-02",
    title: "مبنى تجاري",
    category: "تجاري",
    categoryEn: "Commercial",
    image: "/projects/apartment-building-02.jpg",
  },
] as const;

const ALL_PROJECTS = [
  ...PROJECTS,
  ...EXTRA_PROJECTS,
] as readonly {
  id: string;
  title: string;
  category: string;
  categoryEn: string;
  image: string;
}[];

// ─── Filter categories ────────────────────────────────────────────────────────

const CATEGORIES = ["الكل", "سكني", "تجاري"] as const;
type Category = (typeof CATEGORIES)[number];

// ─── Animation variants ───────────────────────────────────────────────────────

const heroVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" as const },
  }),
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    y: -12,
    transition: { duration: 0.28, ease: "easeIn" as const },
  },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function CategoryFilterBar({
  active,
  onChange,
}: {
  active: Category;
  onChange: (c: Category) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="تصفية المشاريع"
      className="flex items-center justify-center gap-2 flex-wrap"
    >
      {CATEGORIES.map((cat) => {
        const isActive = cat === active;
        return (
          <button
            key={cat}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat)}
            className={`relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b45a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b] ${
              isActive
                ? "text-black shadow-[0_0_24px_rgba(212,180,90,0.4)]"
                : "text-white/70 bg-white/5 border border-white/10 hover:text-white hover:bg-white/10 hover:border-white/20"
            }`}
          >
            {/* Active pill background with layoutId for smooth morph */}
            {isActive && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-[#d4b45a]"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{cat}</span>
          </button>
        );
      })}
    </div>
  );
}

function ProjectCard({
  project,
}: {
  project: (typeof ALL_PROJECTS)[number];
}) {
  return (
    <motion.article
      layout
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="group relative rounded-xl overflow-hidden image-hover cursor-pointer"
    >
      {/* Image container — aspect-[4/3] */}
      <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />

        {/* Dark overlay — visible on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-xl" />

        {/* Hover content */}
        <div className="absolute inset-0 flex flex-col justify-end p-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-out">
          <h3 className="text-white font-semibold text-lg leading-snug mb-2">
            {project.title}
          </h3>
          {/* Category badge */}
          <span className="inline-flex w-fit items-center rounded-full border border-[#d4b45a]/40 bg-black/40 px-3 py-1 text-xs font-semibold text-[#d4b45a] backdrop-blur-sm">
            {project.category}
          </span>
        </div>
      </div>

      {/* Always-visible badge (mobile fallback — hidden when hover overlay is showing) */}
      <div className="absolute top-3 start-3 group-hover:opacity-0 transition-opacity duration-300">
        <span className="inline-flex items-center rounded-full border border-[#d4b45a]/40 bg-black/60 px-2.5 py-0.5 text-[11px] font-semibold text-[#d4b45a] backdrop-blur-sm">
          {project.category}
        </span>
      </div>
    </motion.article>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("الكل");

  const filtered = useMemo(() => {
    if (activeCategory === "الكل") return ALL_PROJECTS;
    return ALL_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-start justify-center"
        >
          <div className="w-[700px] h-[400px] rounded-full bg-[#d4b45a]/6 blur-[120px] translate-y-8" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          {/* Eyebrow */}
          <motion.p
            custom={0}
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d4b45a]/30 bg-[#d4b45a]/8 px-4 py-1.5 text-sm font-medium text-[#d4b45a]"
          >
            معرض الأعمال
          </motion.p>

          {/* Heading */}
          <motion.h1
            custom={1}
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-gold-gradient leading-[1.1] mb-6"
          >
            مشاريعنا
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            custom={2}
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            className="text-white/60 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10"
          >
            نمط من التميز والإبداع — أعمال هندسية ومعمارية تعكس احترافية فريق
            LEDICO في مشاريع سكنية وتجارية راقية
          </motion.p>

          {/* Gold divider */}
          <motion.div
            custom={3}
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            className="section-divider mx-auto"
          />
        </div>
      </section>

      {/* ── Filter Bar ───────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5, ease: "easeOut" }}
          >
            <CategoryFilterBar
              active={activeCategory}
              onChange={setActiveCategory}
            />
          </motion.div>

          {/* Project count */}
          <motion.p
            key={filtered.length}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="mt-4 text-center text-sm text-white/35"
          >
            {filtered.length} مشروع
          </motion.p>
        </div>
      </section>

      {/* ── Project Grid ─────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            layout
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty state */}
          <AnimatePresence>
            {filtered.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="py-24 text-center text-white/40"
              >
                لا توجد مشاريع في هذا التصنيف حالياً
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="relative px-4 sm:px-6 lg:px-8 pb-32 overflow-hidden">
        {/* Background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="w-[600px] h-[300px] rounded-full bg-[#d4b45a]/5 blur-[100px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-3xl rounded-2xl border border-[#d4b45a]/20 bg-[#111113] p-10 sm:p-14 text-center"
        >
          {/* Decorative corner accents */}
          <span
            aria-hidden="true"
            className="absolute top-4 end-4 h-8 w-8 rounded-full border border-[#d4b45a]/25 opacity-60"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-4 start-4 h-5 w-5 rounded-full border border-[#d4b45a]/20 opacity-40"
          />

          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#d4b45a]/25 bg-[#d4b45a]/8 px-4 py-1.5 text-xs font-medium text-[#d4b45a]">
            هل لديك مشروع؟
          </p>

          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gold-gradient mb-4 leading-snug">
            تحدّث معنا عن مشروعك
          </h2>

          <p className="text-white/55 text-base leading-relaxed max-w-xl mx-auto mb-8">
            فريق LEDICO جاهز لتحويل رؤيتك إلى واقع هندسي متكامل — من المخططات
            حتى التسليم النهائي
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#d4b45a] px-8 py-3.5 text-sm font-semibold text-black transition-all duration-200 hover:bg-[#e8cf7a] hover:shadow-[0_0_28px_rgba(212,180,90,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b45a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111113]"
            >
              {/* WhatsApp icon */}
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.564 4.137 1.545 5.875L.057 23.5l5.773-1.515A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.817 9.817 0 01-5.006-1.372l-.36-.214-3.425.898.915-3.34-.234-.375A9.818 9.818 0 012.182 12C2.182 6.577 6.577 2.182 12 2.182c5.424 0 9.818 4.395 9.818 9.818 0 5.424-4.394 9.818-9.818 9.818z" />
              </svg>
              راسلنا على واتساب
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-8 py-3.5 text-sm font-semibold text-white/80 transition-all duration-200 hover:border-white/30 hover:text-white hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111113]"
            >
              صفحة التواصل
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
