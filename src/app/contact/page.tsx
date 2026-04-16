import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT, BRANCHES, WA_LINK } from "@/lib/constants";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description:
    "تواصل مع فريق LEDICO عبر واتساب أو البريد الإلكتروني أو الهاتف. مقرنا الرئيسي في جدة وفرعنا في الرياض.",
};

// ─── Icon helpers ────────────────────────────────────────────────────────────

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function HeadsetIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.375 4.5C2.339 4.5 1.5 5.34 1.5 6.375V13.5h12V6.375c0-1.036-.84-1.875-1.875-1.875h-8.25zM13.5 15h-12v2.625c0 1.035.84 1.875 1.875 1.875h.375a3 3 0 116 0h3a.75.75 0 00.75-.75V15z" />
      <path d="M8.25 19.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0zM15.75 6.75a.75.75 0 00-.75.75v11.25c0 .087.015.17.042.248a3 3 0 015.958.464c.853-.175 1.522-.935 1.464-1.883a18.659 18.659 0 00-3.732-10.104 1.837 1.837 0 00-1.47-.725H15.75z" />
      <path d="M19.5 19.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z" />
    </svg>
  );
}

function EnvelopeIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
      <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-2.007 3.7-4.993 3.7-8.831C20 5.042 16.418 2 12 2S4 5.042 4 10.5c0 3.838 1.756 6.824 3.7 8.831a19.58 19.58 0 002.684 2.282 16.975 16.975 0 001.143.741zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
        clipRule="evenodd"
      />
    </svg>
  );
}

// ─── Contact Info Cards ───────────────────────────────────────────────────────

function InfoCard({
  icon,
  label,
  value,
  href,
  hrefDir = "ltr",
  accent = "gold",
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  hrefDir?: "ltr" | "rtl";
  accent?: "gold" | "green";
}) {
  const accentClasses =
    accent === "green"
      ? "bg-green-500/10 text-green-400 border-green-500/20"
      : "bg-gold/10 text-gold border-gold/20";

  const content = (
    <div
      className={`flex items-start gap-4 rounded-xl border bg-card p-5 transition hover:border-gold/30 ${
        accent === "green" ? "border-green-500/20" : "border-white/8"
      }`}
    >
      <span
        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${accentClasses}`}
      >
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium text-white/40">{label}</p>
        <p
          dir={hrefDir}
          className={`mt-0.5 break-all text-sm font-semibold ${
            accent === "green" ? "text-green-300" : "text-white"
          }`}
        >
          {value}
        </p>
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="block"
    >
      {content}
    </a>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-void">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden pb-10 pt-32">
        {/* Ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-gold/5 blur-[120px]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-white/40">
            <Link href="/" className="transition hover:text-gold">
              الرئيسية
            </Link>
            <span>/</span>
            <span className="text-white/60">تواصل معنا</span>
          </nav>

          {/* Heading */}
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gold">
              تواصل معنا
            </p>
            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
              نحن هنا لخدمتك
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/60 sm:text-lg">
              تواصل مع فريقنا الهندسي المتخصص. سنرد على استفساراتك ونقدم لك
              الحلول المناسبة لمشروعك.
            </p>
          </div>
        </div>
      </section>

      {/* ── Main: Form + Info Cards ── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">

          {/* ── Contact Info (right in RTL = col-2 visually) ── */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-widest text-gold">
              وسائل التواصل
            </p>
            <h2 className="text-xl font-bold text-white">تحدث معنا مباشرة</h2>
            <p className="mb-2 text-sm leading-relaxed text-white/50">
              اختر الوسيلة الأنسب لك — فريقنا متاح للإجابة على استفساراتك
              في أقرب وقت.
            </p>

            {/* WhatsApp — prominent */}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border border-green-500/30 bg-green-500/10 p-5 transition hover:border-green-500/50 hover:bg-green-500/15"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-green-500/30 bg-green-500/20 text-green-400">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-medium text-white/40">واتساب</p>
                <p className="mt-0.5 text-base font-bold text-green-300 transition group-hover:text-green-200">
                  ابدأ المحادثة الآن
                </p>
                <p className="mt-0.5 text-xs text-white/40" dir="ltr">
                  {CONTACT.phone}
                </p>
              </div>
            </a>

            {/* Phone */}
            <InfoCard
              icon={<PhoneIcon className="h-5 w-5" />}
              label="الجوال"
              value={CONTACT.phone}
              href={`tel:${CONTACT.phoneTel}`}
              hrefDir="ltr"
            />

            {/* Toll-free */}
            <InfoCard
              icon={<HeadsetIcon className="h-5 w-5" />}
              label="الخط المجاني"
              value={CONTACT.tollFree}
              href={`tel:${CONTACT.tollFree.replace(/\s/g, "")}`}
              hrefDir="ltr"
            />

            {/* Email */}
            <InfoCard
              icon={<EnvelopeIcon className="h-5 w-5" />}
              label="البريد الإلكتروني"
              value={CONTACT.email}
              href={`mailto:${CONTACT.email}`}
              hrefDir="ltr"
            />
          </div>

          {/* ── Form (left in RTL = col-3 visually) ── */}
          <div className="rounded-2xl border border-white/8 bg-card p-6 sm:p-8 lg:col-span-3">
            <h2 className="mb-1 text-xl font-bold text-white">أرسل رسالتك</h2>
            <p className="mb-6 text-sm text-white/50">
              املأ النموذج وسيُفتح واتساب تلقائيًا برسالتك جاهزة للإرسال.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ── Gold Divider ── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-gradient-to-l from-transparent via-gold/30 to-transparent" />
      </div>

      {/* ── Branches ── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gold">
            فروعنا
          </p>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            مواقعنا
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/50">
            مقرنا الرئيسي في جدة وفرع في الرياض لخدمة جميع مناطق المملكة.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {BRANCHES.map((branch) => (
            <div
              key={branch.nameEn}
              className="overflow-hidden rounded-2xl border border-white/8 bg-card"
            >
              {/* Map embed */}
              <div className="relative h-52 w-full">
                <iframe
                  src={branch.mapEmbed}
                  title={`خريطة ${branch.name}`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full grayscale"
                />
              </div>

              {/* Branch info */}
              <div className="flex items-start gap-3 p-5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gold/10 text-gold">
                  <MapPinIcon className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-white">{branch.name}</p>
                  <p className="mt-0.5 text-sm text-white/50">
                    {branch.address}
                  </p>
                  <p className="mt-0.5 text-xs text-white/30">
                    {branch.country}
                  </p>
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs text-gold/70 transition hover:text-gold"
                  >
                    فتح في خرائط Google ←
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
