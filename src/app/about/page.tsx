import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COMPANY, STATS, WA_LINK } from "@/lib/constants";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "من نحن",
};

const VALUES = [
  {
    title: "الجودة",
    titleEn: "Quality",
    description: "نلتزم بأعلى معايير الجودة في كل مرحلة من مراحل المشروع",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    title: "الابتكار",
    titleEn: "Innovation",
    description: "نواكب أحدث التقنيات الهندسية لتقديم حلول عصرية ومستدامة",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path d="M12 .75a8.25 8.25 0 00-4.135 15.39c.686.398 1.115 1.008 1.134 1.623a.75.75 0 00.577.706c.352.083.71.148 1.074.195.323.041.6-.218.6-.544v-4.661a6.714 6.714 0 01-.937-.171.75.75 0 11.374-1.453 5.261 5.261 0 002.626 0 .75.75 0 11.374 1.452 6.712 6.712 0 01-.937.172v4.66c0 .327.277.586.6.545.364-.047.722-.112 1.074-.195a.75.75 0 00.577-.706c.02-.615.448-1.225 1.134-1.623A8.25 8.25 0 0012 .75z" />
        <path
          fillRule="evenodd"
          d="M9.013 19.9a.75.75 0 01.877-.597 11.319 11.319 0 004.22 0 .75.75 0 11.28 1.473 12.819 12.819 0 01-4.78 0 .75.75 0 01-.597-.876zM9.754 22.344a.75.75 0 01.824-.668 13.682 13.682 0 002.844 0 .75.75 0 11.156 1.492 15.156 15.156 0 01-3.156 0 .75.75 0 01-.668-.824z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    title: "الالتزام",
    titleEn: "Commitment",
    description: "نفي بوعودنا ونُسلّم في الوقت المحدد بدون تنازل عن الجودة",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08zm3.094 8.016a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
] as const;

const CERTIFICATIONS = [
  {
    code: "ISO 9001",
    year: "2015",
    title: "إدارة الجودة",
    description: "نظام إدارة الجودة المعتمد لضمان الاتساق والتميز في جميع الخدمات الهندسية",
  },
  {
    code: "ISO 14001",
    year: "2015",
    title: "الإدارة البيئية",
    description: "إدارة التأثيرات البيئية والالتزام بالاستدامة في جميع عمليات الشركة",
  },
  {
    code: "ISO 45001",
    year: "2018",
    title: "السلامة والصحة المهنية",
    description: "ضمان بيئة عمل آمنة وصحية لجميع منسوبي الشركة والأطراف المعنية",
  },
] as const;

export default function AboutPage() {
  return (
    <div dir="rtl" className="bg-void text-white">

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
        {/* Background gradient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-40 right-1/4 h-[500px] w-[500px] rounded-full bg-gold/5 blur-[120px]" />
          <div className="absolute top-20 left-1/4 h-[400px] w-[400px] rounded-full bg-navy/30 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal delay={0}>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold">
              من نحن
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-4 font-heading text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              شريككم الهندسي{" "}
              <span className="text-gold-gradient">الموثوق</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
              منذ {COMPANY.founded} ونحن نُرسي معايير جديدة للاستشارات الهندسية في المملكة
              العربية السعودية — جودة لا تُساوم، وحلول لا تُنسى.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── About Section (2-column) ──────────────────────────────────── */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">

            {/* Text — right column (RTL: renders first) */}
            <Reveal direction="right" delay={0}>
              <div className="flex flex-col gap-6">
                <div className="section-divider" />
                <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl leading-snug">
                  {COMPANY.name.ar}
                </h2>
                <p className="text-base leading-relaxed text-white/70">
                  شركة هندسية استشارية سعودية مرخصة ومعتمدة من الهيئة السعودية
                  للمهندسين، تأسست عام {COMPANY.founded} برؤية واضحة: أن تكون الاسم
                  الأول الذي يتبادر إلى الذهن عند البحث عن شريك هندسي موثوق في المملكة.
                </p>
                <p className="text-base leading-relaxed text-white/70">
                  نمتلك فريقاً من المهندسين المتخصصين في سبعة تخصصات هندسية
                  رئيسية، ونعمل مع كبرى المشاريع الحكومية والخاصة عبر فرعينا
                  في جدة والرياض، محافظين على أعلى معايير الجودة والسلامة
                  والاستدامة.
                </p>

                {/* License + Founded chips */}
                <div className="flex flex-wrap gap-3 mt-2">
                  <div className="flex items-center gap-2 rounded-lg border border-gold/20 bg-surface px-4 py-2.5">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4 text-gold shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M7.5 5.25a3 3 0 013-3h3a3 3 0 013 3v.205c.933.085 1.857.197 2.774.334 1.454.218 2.476 1.483 2.476 2.917v3.033c0 1.211-.734 2.352-1.936 2.752A24.726 24.726 0 0112 15.75c-2.73 0-5.357-.442-7.814-1.259-1.202-.4-1.936-1.541-1.936-2.752V8.706c0-1.434 1.022-2.7 2.476-2.917A48.814 48.814 0 017.5 5.455V5.25zm7.5 0v.09a49.488 49.488 0 00-6 0v-.09a1.5 1.5 0 011.5-1.5h3a1.5 1.5 0 011.5 1.5zm-3 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z"
                        clipRule="evenodd"
                      />
                      <path d="M3 18.4v-2.796a4.3 4.3 0 00.713.31A26.226 26.226 0 0012 17.25c2.892 0 5.68-.468 8.287-1.335.252-.084.49-.189.713-.311V18.4c0 1.452-1.047 2.728-2.523 2.923-2.12.282-4.282.427-6.477.427a49.19 49.19 0 01-6.477-.427C4.047 21.128 3 19.852 3 18.4z" />
                    </svg>
                    <div>
                      <p className="text-[10px] text-white/40 leading-none">ترخيص SCE</p>
                      <p className="text-xs font-mono text-gold/90 mt-0.5">
                        #{COMPANY.license}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border border-gold/20 bg-surface px-4 py-2.5">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4 text-gold shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M12.75 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM7.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM8.25 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM9.75 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM10.5 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM12.75 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM14.25 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 13.5a.75.75 0 100-1.5.75.75 0 000 1.5z" />
                      <path
                        fillRule="evenodd"
                        d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 3v1.5h.75a3 3 0 013 3v11.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V7.5a3 3 0 013-3H6V3a.75.75 0 01.75-.75zm13.5 9a1.5 1.5 0 00-1.5-1.5H5.25a1.5 1.5 0 00-1.5 1.5v7.5a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-7.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <div>
                      <p className="text-[10px] text-white/40 leading-none">سنة التأسيس</p>
                      <p className="text-xs font-semibold text-gold/90 mt-0.5">
                        {COMPANY.founded}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border border-gold/20 bg-surface px-4 py-2.5">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4 text-gold shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M4.5 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM14.25 8.625a3.375 3.375 0 116.75 0 3.375 3.375 0 01-6.75 0zM1.5 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM17.25 19.128l-.001.144a2.25 2.25 0 01-.233.96 10.088 10.088 0 005.06-1.01.75.75 0 00.42-.643 4.875 4.875 0 00-6.957-4.611 8.586 8.586 0 011.71 5.157v.003z" />
                    </svg>
                    <div>
                      <p className="text-[10px] text-white/40 leading-none">المدير العام</p>
                      <p className="text-xs font-semibold text-white/80 mt-0.5">
                        {COMPANY.manager}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Image — left column (RTL: renders second) */}
            <Reveal direction="left" delay={0.1}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl image-hover">
                <Image
                  src="/projects/villa-aerial.png"
                  alt="مشروع فيلا مع حديقة سطحية — LEDICO"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                {/* Subtle gold frame inset */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gold/20"
                />
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ── Vision & Mission ─────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-14">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-3">
                توجهنا الاستراتيجي
              </p>
              <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                رؤيتنا ورسالتنا
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Vision */}
            <Reveal direction="right" delay={0.1}>
              <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-surface-light p-8 h-full">
                {/* Gold top accent */}
                <div className="absolute top-0 right-0 left-0 h-1 rounded-t-2xl bg-gradient-to-l from-transparent via-gold to-gold-light" />
                <div className="mb-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
                      <path
                        fillRule="evenodd"
                        d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold text-gold mb-4">
                  رؤيتنا
                </h3>
                <p className="text-base leading-relaxed text-white/75">
                  أن نكون الخيار الأول في الاستشارات الهندسية بالمملكة العربية
                  السعودية
                </p>
              </div>
            </Reveal>

            {/* Mission */}
            <Reveal direction="left" delay={0.2}>
              <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-surface-light p-8 h-full">
                {/* Gold top accent */}
                <div className="absolute top-0 right-0 left-0 h-1 rounded-t-2xl bg-gradient-to-l from-transparent via-gold to-gold-light" />
                <div className="mb-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.576 2.576l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.576 2.576l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.576-2.576l-2.846-.813a.75.75 0 010-1.442l2.846-.813A3.75 3.75 0 007.466 7.89l.813-2.846A.75.75 0 019 4.5zM18 1.5a.75.75 0 01.728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 010 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 01-1.456 0l-.258-1.036a2.625 2.625 0 00-1.91-1.91l-1.036-.258a.75.75 0 010-1.456l1.036-.258a2.625 2.625 0 001.91-1.91l.258-1.036A.75.75 0 0118 1.5zM16.5 15a.75.75 0 01.712.513l.394 1.183c.15.447.5.799.948.948l1.183.395a.75.75 0 010 1.422l-1.183.395c-.447.15-.799.5-.948.948l-.395 1.183a.75.75 0 01-1.422 0l-.395-1.183a1.5 1.5 0 00-.948-.948l-1.183-.395a.75.75 0 010-1.422l1.183-.395c.447-.15.799-.5.948-.948l.395-1.183A.75.75 0 0116.5 15z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold text-gold mb-4">
                  رسالتنا
                </h3>
                <p className="text-base leading-relaxed text-white/75">
                  تقديم حلول هندسية متكاملة ترتكز على الجودة والدقة والابتكار
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-14">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-3">
                ما يميزنا
              </p>
              <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                قيمنا الجوهرية
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {VALUES.map((value, i) => (
              <Reveal key={value.titleEn} delay={i * 0.1}>
                <div className="group relative rounded-2xl border border-white/8 bg-surface p-8 transition-all duration-300 hover:border-gold/30 hover:bg-surface-light h-full">
                  {/* Hover gold glow */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 0%, rgba(212,180,90,0.07) 0%, transparent 70%)",
                    }}
                  />
                  <div className="relative">
                    <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold transition-colors group-hover:bg-gold/20">
                      {value.icon}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-white mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/60">
                      {value.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Certifications ───────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-14">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-3">
                الاعتمادات الدولية
              </p>
              <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                شهاداتنا وتصنيفاتنا
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm text-white/50">
                نحمل أبرز الشهادات الدولية في الجودة والبيئة والسلامة المهنية،
                مما يعكس التزامنا بأعلى المعايير العالمية
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {CERTIFICATIONS.map((cert, i) => (
              <Reveal key={cert.code} delay={i * 0.12}>
                <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-surface-light p-8 h-full flex flex-col gap-5">
                  {/* Decorative top-right number */}
                  <span
                    aria-hidden="true"
                    className="absolute top-4 left-4 font-heading text-6xl font-black text-white/[0.03] select-none"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Check badge */}
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-heading text-2xl font-black text-gold tracking-tight">
                        {cert.code}
                      </p>
                      <p className="text-xs text-white/40 mt-0.5">:{cert.year}</p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-5 w-5"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading text-lg font-bold text-white mb-2">
                      {cert.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/55">
                      {cert.description}
                    </p>
                  </div>

                  {/* Bottom gold line */}
                  <div className="mt-auto h-px bg-gradient-to-l from-transparent via-gold/30 to-transparent" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        {/* Project image overlay */}
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/projects/villa-aerial.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void via-void/70 to-void" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-14">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-3">
                بالأرقام
              </p>
              <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                إنجازاتنا تتحدث عنا
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-px rounded-2xl overflow-hidden border border-white/8 lg:grid-cols-4">
            {STATS.map((stat, i) => (
              <Reveal key={stat.labelEn} delay={i * 0.08}>
                <div className="flex flex-col items-center justify-center gap-2 bg-surface/80 backdrop-blur-sm px-6 py-10 text-center transition-colors hover:bg-surface-light/90">
                  <span className="font-heading text-4xl font-black text-gold-gradient sm:text-5xl">
                    {stat.value}
                  </span>
                  <span className="text-sm font-medium text-white/60">
                    {stat.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-24 sm:py-32 bg-surface">
        {/* Background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute top-1/2 right-1/2 h-[400px] w-[400px] -translate-y-1/2 translate-x-1/2 rounded-full bg-gold/8 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold">
              هل أنت مستعد؟
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl leading-snug">
              لنبدأ مشروعك معاً
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-base leading-relaxed text-white/60 sm:text-lg">
              فريقنا من المهندسين المتخصصين جاهز لدراسة احتياجاتك وتقديم
              الحل الأمثل لمشروعك.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-gold px-8 py-4 text-sm font-bold text-black shadow-lg shadow-gold/20 transition hover:bg-gold/90 hover:shadow-gold/30 active:scale-95"
              >
                {/* WhatsApp icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                راسلنا على واتساب
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-8 py-4 text-sm font-semibold text-white/80 transition hover:border-gold/40 hover:text-white"
              >
                تواصل معنا
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
