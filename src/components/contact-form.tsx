"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { SERVICES, CONTACT } from "@/lib/constants";

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

// WhatsApp icon inline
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

function buildWhatsAppUrl(form: FormState): string {
  const serviceLabel =
    form.service
      ? SERVICES.find((s) => s.id === form.service)?.title ?? form.service
      : "غير محدد";

  const lines = [
    "السلام عليكم،",
    "",
    `الاسم: ${form.name}`,
    form.email ? `البريد الإلكتروني: ${form.email}` : null,
    form.phone ? `رقم الجوال: ${form.phone}` : null,
    `نوع الخدمة: ${serviceLabel}`,
    "",
    `الرسالة:\n${form.message}`,
  ]
    .filter((l) => l !== null)
    .join("\n");

  return `https://wa.me/${CONTACT.phoneTel}?text=${encodeURIComponent(lines)}`;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function validate(): boolean {
    const newErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) newErrors.name = "الاسم مطلوب";
    if (!form.email.trim()) {
      newErrors.email = "البريد الإلكتروني مطلوب";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "صيغة البريد غير صحيحة";
    }
    if (!form.message.trim()) newErrors.message = "الرسالة مطلوبة";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    const url = buildWhatsAppUrl(form);
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setForm(INITIAL_STATE);
    setTimeout(() => setSubmitted(false), 6000);
  }

  const inputBase =
    "w-full rounded-xl border border-white/10 bg-surface-light px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-gold/60 focus:ring-2 focus:ring-gold/20";
  const labelBase = "mb-1.5 block text-sm font-medium text-white/70";
  const errorBase = "mt-1 text-xs text-red-400";

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {/* Name */}
      <div>
        <label htmlFor="name" className={labelBase}>
          الاسم <span className="text-gold" aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="محمد العمري"
          value={form.name}
          onChange={handleChange}
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={`${inputBase} ${errors.name ? "border-red-500/50" : ""}`}
        />
        {errors.name && (
          <p id="name-error" className={errorBase} role="alert">
            {errors.name}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelBase}>
          البريد الإلكتروني <span className="text-gold" aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="example@company.com"
          value={form.email}
          onChange={handleChange}
          dir="ltr"
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`${inputBase} text-left ${errors.email ? "border-red-500/50" : ""}`}
        />
        {errors.email && (
          <p id="email-error" className={errorBase} role="alert">
            {errors.email}
          </p>
        )}
      </div>

      {/* Phone + Service — two-column on md+ */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Phone */}
        <div>
          <label htmlFor="phone" className={labelBase}>
            رقم الجوال
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+966 5X XXX XXXX"
            value={form.phone}
            onChange={handleChange}
            dir="ltr"
            className={`${inputBase} text-left`}
          />
        </div>

        {/* Service */}
        <div>
          <label htmlFor="service" className={labelBase}>
            نوع الخدمة
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={handleChange}
            className={`${inputBase} appearance-none cursor-pointer`}
          >
            <option value="">اختر الخدمة…</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelBase}>
          الرسالة <span className="text-gold" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="صف مشروعك أو استفسارك بإيجاز…"
          value={form.message}
          onChange={handleChange}
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${inputBase} resize-none ${errors.message ? "border-red-500/50" : ""}`}
        />
        {errors.message && (
          <p id="message-error" className={errorBase} role="alert">
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="mt-1 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-black shadow-lg shadow-gold/20 transition hover:bg-gold-light hover:shadow-gold/30 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
      >
        <WhatsAppIcon className="h-5 w-5" />
        إرسال عبر واتساب
      </button>

      {/* Success banner */}
      {submitted && (
        <p
          role="status"
          className="rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-center text-sm text-green-400"
        >
          تم فتح واتساب — شكرًا على تواصلك، سنرد قريبًا.
        </p>
      )}
    </form>
  );
}
