import Link from "next/link";
import Image from "next/image";
import { COMPANY, CONTACT, BRANCHES, NAV_LINKS, WA_LINK } from "@/lib/constants";

export default function Footer() {
  return (
    <footer dir="rtl" className="bg-surface text-white">
      {/* CTA Strip */}
      <div className="bg-surface-light border-b border-gold/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-2xl font-bold text-white leading-snug">
              جاهزون لدراسة مشروعك؟
            </p>
            <p className="mt-1 text-sm text-white/60">
              تواصل معنا عبر واتساب وسنرد خلال دقائق
            </p>
          </div>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-black shadow-lg shadow-gold/20 transition hover:bg-gold/90 hover:shadow-gold/30 active:scale-95 shrink-0"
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
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Column 1 — Company */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="inline-block">
              <Image
                src="/logos/ledico-wordmark.svg"
                alt="LEDICO"
                width={140}
                height={40}
                className="h-10 w-auto"
                priority={false}
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/60">
              {COMPANY.name.ar} — نقدم خدمات استشارية هندسية متكاملة تلبي
              احتياجات القطاعين الحكومي والخاص.
            </p>
            <div className="mt-auto pt-2 border-t border-gold/20">
              <p className="text-xs text-white/40">
                رقم الترخيص SCE
              </p>
              <p className="text-sm font-mono text-gold/80 mt-0.5">
                #{COMPANY.license}
              </p>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold mb-5">
              روابط سريعة
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition hover:text-gold flex items-center gap-2 group"
                  >
                    <span className="inline-block h-px w-4 bg-gold/30 transition-all group-hover:w-6 group-hover:bg-gold" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Branches */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold mb-5">
              فروعنا
            </h3>
            <div className="space-y-6">
              {BRANCHES.map((branch) => (
                <div key={branch.nameEn}>
                  <p className="text-sm font-semibold text-white flex items-center gap-2 mb-1">
                    {/* Location pin */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-3.5 w-3.5 text-gold shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-2.007 3.7-4.993 3.7-8.831C20 5.042 16.418 2 12 2S4 5.042 4 10.5c0 3.838 1.756 6.824 3.7 8.831a19.58 19.58 0 002.684 2.282 16.975 16.975 0 001.143.741zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {branch.name}
                  </p>
                  <p className="text-xs text-white/50 leading-relaxed pr-5">
                    {branch.address}
                  </p>
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-block text-xs text-gold/70 hover:text-gold transition pr-5"
                  >
                    عرض على الخريطة ←
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold mb-5">
              تواصل معنا
            </h3>
            <ul className="space-y-4">
              {/* Phone */}
              <li>
                <p className="text-xs text-white/40 mb-0.5">الجوال</p>
                <a
                  href={`tel:${CONTACT.phoneTel}`}
                  className="text-sm text-white/70 hover:text-gold transition font-mono tracking-wide"
                  dir="ltr"
                >
                  {CONTACT.phone}
                </a>
              </li>
              {/* Toll-free */}
              <li>
                <p className="text-xs text-white/40 mb-0.5">الخط المجاني</p>
                <a
                  href={`tel:${CONTACT.tollFree.replace(/\s/g, "")}`}
                  className="text-sm text-white/70 hover:text-gold transition font-mono tracking-wide"
                  dir="ltr"
                >
                  {CONTACT.tollFree}
                </a>
              </li>
              {/* Email */}
              <li>
                <p className="text-xs text-white/40 mb-0.5">البريد الإلكتروني</p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-sm text-white/70 hover:text-gold transition break-all"
                  dir="ltr"
                >
                  {CONTACT.email}
                </a>
              </li>
              {/* WhatsApp */}
              <li className="pt-1">
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-gold/80 hover:text-gold border border-gold/30 hover:border-gold/60 rounded-full px-4 py-2 transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  واتساب مباشر
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Gold Divider */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-gradient-to-l from-transparent via-gold/40 to-transparent" />
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-start">
          <p className="text-xs text-white/40">
            &copy; 2025 LEDICO. جميع الحقوق محفوظة
          </p>
          <p className="text-xs font-medium tracking-[0.2em] text-gold/50 uppercase">
            {COMPANY.tagline.en}
          </p>
        </div>
      </div>
    </footer>
  );
}
