"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { contact } from "@/content/home";
import { ArrowUpRight } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "sent" | "error";
type FieldName = "name" | "phone" | "email" | "message";
type Errors = Partial<Record<FieldName, string>>;

const validate = (data: FormData): Errors => {
  const errors: Errors = {};
  const value = (k: FieldName) => String(data.get(k) ?? "").trim();
  if (value("name").length < 2) errors.name = "Tell us your name.";
  if (value("phone").replace(/\D/g, "").length < 7) errors.phone = "Enter a phone or WhatsApp number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) errors.email = "Enter a valid email address.";
  if (value("message").length < 10) errors.message = "A sentence or two about your project helps.";
  return errors;
};

const cardClass = "relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-line-dark bg-ink-2/80 p-5 text-white backdrop-blur-md sm:p-7";

/** Quick-brief form: name, phone, email, message. Posts to /api/contact. */
export const BriefForm = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [needs, setNeeds] = useState<string[]>([]);
  const [plan, setPlan] = useState("");
  const [initialMessage, setInitialMessage] = useState("");

  // "Request a Quote" on /pricing links here with ?plan=…&need=…: pre-select the chip and start the message.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromPlan = params.get("plan")?.slice(0, 60) ?? "";
    const need = params.get("need");
    if (need && contact.form.needs.includes(need)) setNeeds([need]);
    if (fromPlan) {
      setPlan(fromPlan);
      setInitialMessage(contact.form.quoteMessage.replace("{plan}", fromPlan));
    }
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), needs, ...(plan ? { plan } : {}) }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
      setNeeds([]);
      setPlan("");
      setInitialMessage("");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className={cn(cardClass, "min-h-[420px] items-center justify-center text-center motion-safe:animate-[fade-in_0.5s_ease-out]")}>
        <span className="flex size-14 items-center justify-center rounded-full bg-gradient-orange text-2xl text-snow">✓</span>
        <p className="mt-5 text-2xl font-semibold">{contact.form.success.title}</p>
        <p className="mt-2 max-w-sm text-sm text-muted-dark">{contact.form.success.text}</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-medium text-orange-400 underline-offset-4 hover:underline">
          {contact.form.success.again}
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-label={contact.form.title} className={cardClass}>
      <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-blue-500/15 blur-[80px]" />

      <div className="relative flex items-center justify-between gap-3">
        <p className="text-sm font-semibold">{contact.form.title}</p>
        <span className="inline-flex items-center gap-2 rounded-full border border-line-dark px-3 py-1 text-[11px] text-muted-dark">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70 motion-reduce:hidden" />
            <span className="relative size-2 rounded-full bg-emerald-400" />
          </span>
          {contact.form.badge}
        </span>
      </div>

      {plan ? (
        <p className="relative mt-5 flex items-center justify-between gap-3 rounded-xl border border-orange-500/30 bg-orange-500/10 px-4 py-2.5 text-xs">
          <span className="text-muted-dark">
            Quote request for <span className="font-semibold text-white">{plan}</span>
          </span>
          <button type="button" onClick={() => setPlan("")} className="font-medium text-orange-400 underline-offset-2 hover:underline">
            Clear
          </button>
        </p>
      ) : null}

      <div className="relative mt-6 flex flex-col gap-4">
        <Field name="name" label="Your name" autoComplete="name" error={errors.name} />
        <Field name="phone" label="Phone / WhatsApp" type="tel" autoComplete="tel" inputMode="tel" error={errors.phone} />
        <Field name="email" label="Email address" type="email" autoComplete="email" error={errors.email} />
        <fieldset className="pt-1">
          <legend className="text-xs font-medium text-muted-dark">
            {contact.form.needsLabel} <span className="text-white/35">(optional)</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {contact.form.needs.map((need) => {
              const checked = needs.includes(need);
              return (
                <label
                  key={need}
                  className={cn(
                    "cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-colors duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-400",
                    checked ? "border-transparent bg-gradient-orange text-snow" : "border-line-dark text-white/75 hover:border-white/30",
                  )}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={checked}
                    onChange={() => setNeeds((prev) => (checked ? prev.filter((n) => n !== need) : [...prev, need]))}
                  />
                  {need}
                </label>
              );
            })}
          </div>
        </fieldset>
        <Field key={initialMessage} name="message" label="Your message" multiline defaultValue={initialMessage} error={errors.message} />
        {/* Honeypot: hidden from people, bots fill it in */}
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      </div>

      <p className="relative mt-4 text-[11px] lg:mt-auto lg:pt-4 leading-relaxed text-muted-dark">
        {contact.form.consent}{" "}
        <Link href="/privacy" className="font-medium text-orange-400 underline-offset-2 hover:underline">
          Privacy Policy
        </Link>
        .
      </p>

      <button
        type="submit"
        disabled={status === "sending"}
        className="submit-sheen group relative mt-4 flex h-14 w-full items-center justify-between overflow-hidden rounded-2xl bg-gradient-orange pl-6 pr-2 text-base font-semibold text-snow shadow-[0_10px_34px_-10px_rgb(253_77_0/0.75)] transition-[transform,opacity] active:scale-[0.98] disabled:opacity-60"
      >
        <span>{status === "sending" ? "Sending..." : contact.form.submit}</span>
        <span className="flex size-10 items-center justify-center rounded-xl bg-snow/15 transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight className="size-4" />
        </span>
      </button>
      {status === "error" ? (
        <p role="alert" className="mt-3 text-center text-sm text-red-400">
          {contact.form.error}
        </p>
      ) : null}
    </form>
  );
};

type FieldProps = {
  name: FieldName;
  label: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "tel" | "email" | "text";
  multiline?: boolean;
  defaultValue?: string;
  error?: string;
};

/** Filled input with a floating label and a brand-gradient focus line. */
const Field = ({ name, label, type = "text", autoComplete, inputMode, multiline, defaultValue, error }: FieldProps) => {
  const id = `brief-${name}`;
  const shared = {
    id,
    name,
    required: true,
    placeholder: " ",
    defaultValue,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-error` : undefined,
    className: cn(
      "peer block w-full rounded-xl border bg-white/[0.04] px-4 pb-3 pt-7 text-[15px] text-white transition-colors placeholder:text-transparent focus:bg-white/[0.06] focus:outline-none",
      error ? "border-red-400/60" : "border-line-dark focus:border-white/25",
      multiline && "h-[120px] min-h-[96px] resize-y",
    ),
  };
  return (
    <div className="relative">
      {multiline ? <textarea {...shared} rows={3} /> : <input {...shared} type={type} autoComplete={autoComplete} inputMode={inputMode} />}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-[1.15rem] origin-left text-[15px] text-muted-dark transition-all duration-200 peer-focus:top-2.5 peer-focus:text-[11px] peer-focus:text-orange-400 peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:text-[11px]"
      >
        {label}
        <span className="text-orange-400">*</span>
      </label>
      <span aria-hidden className="pointer-events-none absolute inset-x-4 bottom-0 h-px origin-left scale-x-0 bg-[linear-gradient(90deg,var(--color-orange-400),var(--color-blue-400))] transition-transform duration-500 peer-focus:scale-x-100" />
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
    </div>
  );
};

const FieldError = ({ id, children }: { id: string; children: ReactNode }) => (
  <p id={id} className="mt-1 pl-1 text-xs text-red-400">
    {children}
  </p>
);
