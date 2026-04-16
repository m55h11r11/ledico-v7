import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES, WA_LINK } from "@/lib/constants";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "خدماتنا الهندسية",
  description:
    "حلول هندسية متكاملة في منصة بلدي، السلامة، مدن، الهيئة الملكية، الأمن الصناعي، البنية التحتية، والجيوتكنيك.",
};

// Icon map — maps service icon string to inline SVG path
const SERVICE_ICONS: Record<string, React.ReactNode> = {
  building: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 21V7l9-4 9 4v14M3 21h18M9 21v-6h6v6" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l7 3v6c0 5.25-3.5 9.74-7 11-3.5-1.26-7-5.75-7-11V5l7-3z" />
    </svg>
  ),
  factory: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 21V12l5-3v3l5-3v3l5-3v9H3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M7 17h2m4 0h2" />
    </svg>
  ),
  crown: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2 19l2-9 4.5 4L12 4l3.5 10L20 10l2 9H2z" />
    </svg>
  ),
  lock: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  ),
  road: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 21L9 3h6l6 18H3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v4m0 4v2" />
    </svg>
  ),
  mountain: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 21l7-10 4 5 3-4 4 9H3z" />
    </svg>
  ),
};

const PROCESS_STEPS = [
  { number: "01", title: "استشارة", desc: "نحلل متطلباتك ونقدم رؤية هندسية واضحة" },
  { number: "02", title: "تخطيط", desc: "نضع خطة تفصيلية بجداول زمنية دقيقة" },
  { number: "03", title: "تنفيذ", desc: "فريق متخصص يُنفّذ بأعلى معايير الجودة" },
  { number: "04", title: "تسليم", desc: "تسليم كامل مع توثيق وضمان الأعمال" },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-void text-foreground" dir="rtl">

      {/* ─── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-surface border-b border-white/5">
        {/* Ambient gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 110%, rgba(212,180,90,0.12) 0%, transparent 70%)",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/5 px-4 py-1.5 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              <span className="text-sm font-medium text-gold tracking-wide">تخصصات هندسية متكاملة</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
              خدماتنا{" "}
              <span className="text-gold-gradient">الهندسية</span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              سبعة تخصصات هندسية متكاملة تحت سقف واحد — من الترخيص والتصميم إلى الإشراف والتسليم، نكون شريككم في كل مرحلة.
            </p>
          </Reveal>

          {/* Stats strip */}
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              <div className="text-center">
                <p className="font-heading text-3xl font-bold text-gold">7</p>
                <p className="text-sm text-muted-foreground">تخصصات هندسية</p>
              </div>
              <div className="h-8 w-px bg-white/10 hidden sm:block" />
              <div className="text-center">
                <p className="font-heading text-3xl font-bold text-gold">450+</p>
                <p className="text-sm text-muted-foreground">مشروع منجز</p>
              </div>
              <div className="h-8 w-px bg-white/10 hidden sm:block" />
              <div className="text-center">
                <p className="font-heading text-3xl font-bold text-gold">15+</p>
                <p className="text-sm text-muted-foreground">سنة خبرة</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── Services Grid ───────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-6 md:gap-8">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delay={Math.min(index * 0.08, 0.4)}>
              <article
                className="group relative flex flex-col gap-6 rounded-xl border border-white/5 bg-card p-7 md:p-9 overflow-hidden transition-all duration-300 hover:border-gold/20 hover:shadow-[0_0_40px_rgba(212,180,90,0.06)]"
              >
                {/* Gold accent line — RTL: on the right side */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 h-full w-[3px] rounded-r-xl bg-gradient-to-b from-gold via-gold-light to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                />

                {/* Subtle top-right ambient glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gold/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                  {/* Icon badge */}
                  <div className="flex-shrink-0 flex items-center justify-center w-14 h-14 rounded-xl bg-gold/10 text-gold border border-gold/15 group-hover:bg-gold/15 transition-colors duration-300">
                    {SERVICE_ICONS[service.icon] ?? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
                        <circle cx="12" cy="12" r="9" />
                      </svg>
                    )}
                  </div>

                  {/* Title + description */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="font-heading text-xl font-bold text-foreground leading-snug md:text-2xl">
                        {service.title}
                      </h2>
                      <span className="hidden sm:inline-flex items-center rounded-full border border-gold/20 bg-gold/5 px-2.5 py-0.5 text-xs font-medium text-gold/80 shrink-0">
                        {service.titleEn}
                      </span>
                    </div>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-white/5" />

                {/* Items list */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      {/* Gold bullet */}
                      <span
                        aria-hidden="true"
                        className="mt-[7px] flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gold"
                      />
                      <span className="text-sm text-muted-foreground leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Service number — decorative */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-5 left-7 font-heading text-7xl font-bold text-white/[0.03] select-none leading-none"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─── Process Section ─────────────────────────────────────────────── */}
      <section className="relative border-t border-white/5 bg-surface">
        {/* Subtle top gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
        />

        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          {/* Section heading */}
          <div className="mb-14 text-center">
            <Reveal>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold mb-3">
                منهجيتنا
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
                كيف نعمل معك
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                منهجية واضحة وشفافة من أول لقاء حتى التسليم النهائي
              </p>
            </Reveal>
          </div>

          {/* Steps */}
          <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Connector line — desktop only */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-10 right-[12.5%] left-[12.5%] hidden h-px bg-gradient-to-l from-transparent via-gold/25 to-transparent lg:block"
            />

            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.1}>
                <div className="group relative flex flex-col items-center text-center p-6 rounded-xl border border-white/5 bg-card hover:border-gold/15 transition-colors duration-300">
                  {/* Numbered circle */}
                  <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold/30 bg-gold/5 group-hover:border-gold/60 group-hover:bg-gold/10 transition-all duration-300">
                    <span className="font-heading text-lg font-bold text-gold">
                      {step.number}
                    </span>
                    {/* Outer pulse ring */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-gold/10 scale-125 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>

                  <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─────────────────────────────────────────────────── */}
      <section className="relative border-t border-white/5 overflow-hidden">
        {/* Background gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(212,180,90,0.08) 0%, transparent 65%)",
          }}
        />

        <div className="relative mx-auto max-w-3xl px-6 py-24 md:py-32 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/5 px-4 py-1.5 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-sm font-medium text-gold tracking-wide">متاحون للتواصل الآن</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl lg:text-5xl leading-tight">
              هل تحتاج{" "}
              <span className="text-gold-gradient">استشارة هندسية؟</span>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
              تواصل مع فريقنا الهندسي المتخصص الآن وسنرد عليك خلال دقائق. الاستشارة الأولى مجانية.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* WhatsApp CTA */}
              <Link
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-xl bg-gold px-8 py-4 text-void font-bold text-base transition-all duration-300 hover:bg-gold-light hover:shadow-[0_0_32px_rgba(212,180,90,0.35)] hover:-translate-y-0.5 active:translate-y-0"
              >
                {/* WhatsApp icon */}
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:scale-110"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                تواصل عبر واتساب
              </Link>

              {/* Secondary link */}
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-8 py-4 text-foreground font-semibold text-base transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5 active:translate-y-0"
              >
                صفحة التواصل
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="w-4 h-4 rotate-180"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
