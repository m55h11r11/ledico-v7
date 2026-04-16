import Image from "next/image";
import Link from "next/link";
import { STATS, SERVICES, CLIENTS, PROJECTS, WA_LINK, ACCREDITATIONS } from "@/lib/constants";
import { Reveal, StaggerChildren } from "@/components/reveal";

export default function HomePage() {
  const featuredServices = SERVICES.slice(0, 3);
  const featuredProjects = PROJECTS.slice(0, 4);
  const topAccreditations = ACCREDITATIONS.slice(0, 5);

  return (
    <main>
      {/* ─── 1. HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="/projects/villa-exterior.png"
          alt=""
          fill
          priority
          className="object-cover opacity-[0.15]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/60 via-void/80 to-void" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <span className="inline-block rounded-full border border-gold/30 bg-gold/5 px-5 py-2 text-xs font-medium tracking-widest text-gold uppercase">
              شركة هندسية سعودية معتمدة
            </span>
          </Reveal>

          <Reveal delay={0.15}>
            <h1 className="mt-8 font-heading text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
              هندسة{" "}
              <span className="text-gold-gradient">السلامة</span>
              {" "}والتميز
            </h1>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              حلول هندسية متكاملة ترتكز على الجودة والدقة والابتكار، مع الالتزام
              الكامل بالمعايير الوطنية والدولية
            </p>
          </Reveal>

          <Reveal delay={0.45}>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-base font-bold text-void transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20"
            >
              تواصل عبر واتساب ←
            </a>
          </Reveal>
        </div>
      </section>

      {/* ─── 2. STATS BAR ─── */}
      <section className="border-t border-gold/20 bg-surface-light">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 sm:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.labelEn} delay={i * 0.1}>
              <div className="text-center">
                <span className="block font-heading text-4xl font-bold text-gold sm:text-5xl">
                  {stat.value}
                </span>
                <span className="mt-2 block text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─── 3. SERVICES PREVIEW ─── */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <Reveal>
              <span className="text-sm font-medium tracking-widest text-gold uppercase">
                خدماتنا الهندسية
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-4 font-heading text-3xl font-bold sm:text-4xl md:text-5xl">
                حلول هندسية شاملة
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="section-divider mx-auto mt-4" />
            </Reveal>
          </div>

          <StaggerChildren
            className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            staggerDelay={0.15}
          >
            {featuredServices.map((service) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group flex flex-col rounded-xl border border-white/5 bg-card p-8 transition-all duration-300 hover:border-gold/30 hover:shadow-lg hover:shadow-gold/5"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg border border-gold/30 text-gold">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    {service.icon === "building" && (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21"
                      />
                    )}
                    {service.icon === "shield" && (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                      />
                    )}
                    {service.icon === "factory" && (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
                      />
                    )}
                  </svg>
                </div>
                <h3 className="font-heading text-xl font-bold">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-gold transition-transform group-hover:-translate-x-1">
                  اكتشف المزيد ←
                </span>
              </Link>
            ))}
          </StaggerChildren>

          <Reveal delay={0.3}>
            <div className="mt-12 text-center">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold-light"
              >
                عرض جميع الخدمات ←
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── 4. ACCREDITATIONS ─── */}
      <section className="border-y border-white/5 bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <h2 className="text-center font-heading text-3xl font-bold sm:text-4xl">
              اعتمادات رسمية
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="section-divider mx-auto mt-4" />
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              {topAccreditations.map((body) => (
                <span
                  key={body}
                  className="rounded-full border border-gold/20 bg-gold/5 px-6 py-3 text-sm font-medium text-foreground/90 transition-colors hover:border-gold/40 hover:bg-gold/10"
                >
                  {body}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── 5. FEATURED PROJECTS ─── */}
      <section className="relative py-24 sm:py-32">
        <Image
          src="/projects/reception-01.jpg"
          alt=""
          fill
          className="object-cover opacity-[0.08]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-void/90 to-void" />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="text-center">
            <Reveal>
              <span className="text-sm font-medium tracking-widest text-gold uppercase">
                أعمالنا
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-4 font-heading text-3xl font-bold sm:text-4xl md:text-5xl">
                مشاريعنا
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                نماذج من مشاريعنا في التصميم المعماري والداخلي والإشراف الهندسي
              </p>
            </Reveal>
          </div>

          <StaggerChildren
            className="mt-16 grid gap-6 sm:grid-cols-2"
            staggerDelay={0.12}
          >
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="image-hover group relative overflow-hidden rounded-xl"
              >
                <div className="aspect-[4/3] relative w-full">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/30 to-transparent" />
                <div className="absolute bottom-0 w-full p-6">
                  <span className="inline-block rounded-full bg-gold/20 px-3 py-1 text-xs font-medium text-gold">
                    {project.category}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-bold">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </StaggerChildren>

          <Reveal delay={0.3}>
            <div className="mt-12 text-center">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-8 py-3 text-sm font-medium text-gold transition-all hover:bg-gold/10"
              >
                عرض جميع المشاريع ←
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── 6. CLIENTS MARQUEE ─── */}
      <section className="overflow-hidden border-y border-white/5 bg-surface py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <h2 className="text-center font-heading text-3xl font-bold sm:text-4xl">
              عملاؤنا وشركاؤنا
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="section-divider mx-auto mt-4" />
          </Reveal>
        </div>

        <div className="relative mt-14">
          <div className="absolute inset-y-0 start-0 z-10 w-24 bg-gradient-to-l from-transparent to-surface" />
          <div className="absolute inset-y-0 end-0 z-10 w-24 bg-gradient-to-r from-transparent to-surface" />

          <div className="animate-marquee flex w-max items-center gap-0 whitespace-nowrap">
            {[...CLIENTS, ...CLIENTS].map((client, i) => (
              <span key={`${client}-${i}`} className="flex items-center gap-6 px-6">
                <span className="text-lg font-medium text-foreground/70">
                  {client}
                </span>
                <span className="text-xs text-gold/50">◆</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 7. FINAL CTA ─── */}
      <section className="bg-gold py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-void sm:text-4xl md:text-5xl">
            جاهزون لدراسة مشروعك؟
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-void/70">
            تواصل معنا اليوم لنناقش متطلبات مشروعك ونقدم لك أفضل الحلول الهندسية
          </p>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-void px-8 py-4 text-base font-bold text-foreground transition-all hover:bg-void/90 hover:shadow-lg"
          >
            تواصل عبر واتساب ←
          </a>
        </div>
      </section>
    </main>
  );
}
