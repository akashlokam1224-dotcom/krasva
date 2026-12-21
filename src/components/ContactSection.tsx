import { useEffect, useRef, useState } from "react";
import { BRAND_NAME, STUDIO_CONTACT, TURNSTILE_SITE_KEY } from "../config/brand";
import { enquirySchema, fieldErrors, type EnquiryField, type FieldErrors } from "../lib/enquiry";

interface ContactSectionProps {
  prefilledScope: string;
  prefillVersion: number;
}

type Status = "idle" | "sending" | "sent" | "failed";

const EMPTY = { name: "", contact: "", scope: "", message: "" };
const INPUT =
  "mt-2 w-full rounded-xl bg-[#07080A] border border-white/[0.14] px-4 py-3 text-[16px] sm:text-[15px] text-[#F4F2ED] placeholder:text-[#8F8D88] focus:border-[#D8C39E]/70 aria-invalid:border-[#E69F45]/70 transition-colors";

export function ContactSection({ prefilledScope, prefillVersion }: ContactSectionProps) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (prefillVersion > 0) {
      setValues((v) => ({ ...v, scope: prefilledScope }));
      setStatus((s) => (s === "sent" ? "idle" : s));
    }
  }, [prefilledScope, prefillVersion]);

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    document.head.appendChild(script);
    return () => script.remove();
  }, []);

  const set =
    (field: EnquiryField) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = e.target;
      setValues((v) => ({ ...v, [field]: value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const showErrors = (next: FieldErrors) => {
    setErrors(next);
    const first = (["name", "contact", "scope", "message"] as const).find((f) => next[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`#enquiry-${first}`)?.focus();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) return showErrors(fieldErrors(parsed.error));

    const extra = new FormData(formRef.current!);
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          website: extra.get("website") ?? "",
          turnstileToken: extra.get("cf-turnstile-response") ?? "",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fields?: FieldErrors;
      };
      // Only claim success when the server confirms the message was saved.
      if (res.ok && data.ok) return setStatus("sent");
      setStatus("failed");
      setFailure(data.error ?? "Your message was not sent.");
      if (data.fields) showErrors(data.fields);
    } catch {
      setStatus("failed");
      setFailure("Your message was not sent. Check your connection and try again.");
    }
  };

  const errorProps = (field: EnquiryField) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `enquiry-${field}-error` : undefined,
  });
  const errorText = (field: EnquiryField) =>
    errors[field] && (
      <p id={`enquiry-${field}-error`} className="mt-1.5 text-[13px] text-[#EDB266]">
        {errors[field]}
      </p>
    );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#07080A] py-24 sm:py-32 border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 text-[12.5px] text-[#9A9893]">
              <span className="font-mono text-[#D8C39E]">05.</span>
              <span>Contact</span>
            </div>
            <h2
              id="contact-heading"
              className="mt-3 font-serif font-light text-[clamp(2.2rem,4.4vw,3.45rem)] leading-[1.06] text-[#F4F2ED]"
            >
              Tell us what you are building.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#B8B4AC] text-pretty">
              A few lines is enough. Your message goes to a private, password-protected inbox.
            </p>

            <dl className="mt-8 border-t border-white/[0.08] text-[14px]">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-white/[0.06] py-3.5">
                <dt className="text-[#9A9893]">Email</dt>
                <dd>
                  <a
                    href={`mailto:${STUDIO_CONTACT.email}`}
                    className="text-[#F4F2ED] underline decoration-white/25 underline-offset-4 hover:text-[#D8C39E] transition-colors"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-white/[0.06] py-3.5">
                <dt className="text-[#9A9893]">Based in</dt>
                <dd className="text-[#F4F2ED]">{STUDIO_CONTACT.basedIn}</dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-white/[0.06] py-3.5">
                <dt className="text-[#9A9893]">Works with</dt>
                <dd className="text-[#F4F2ED]">{STUDIO_CONTACT.worksWith}</dd>
              </div>
            </dl>

            <p className="mt-6 text-[14px] leading-[1.7] text-[#9A9893] text-pretty">
              {BRAND_NAME} is two people. Akash Lokam designs and builds the websites and films. The 3D
              walkthroughs are joint work.
            </p>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-[#0E1014] border border-white/[0.08] p-6 sm:p-8">
            {status === "sent" ? (
              <div className="py-6">
                <h3
                  ref={doneRef}
                  tabIndex={-1}
                  className="scroll-mt-32 font-serif text-[2.1rem] font-light leading-[1.1] text-[#F4F2ED] outline-none break-words"
                >
                  Thank you, {values.name.trim()}. We have your message.
                </h3>
                <p className="mt-3 text-[15px] leading-[1.68] text-[#B8B4AC] break-words">
                  We will reply to <span className="text-[#F4F2ED]">{values.contact.trim()}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setValues(EMPTY);
                    setStatus("idle");
                  }}
                  className="mt-6 rounded-full border border-white/[0.14] px-5 py-2.5 text-[13.5px] font-medium text-[#F4F2ED] hover:border-[#D8C39E]/55 transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={submit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="enquiry-name" className="block text-[13.5px] font-medium">
                      Name
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      autoComplete="name"
                      value={values.name}
                      onChange={set("name")}
                      className={INPUT}
                      {...errorProps("name")}
                    />
                    {errorText("name")}
                  </div>
                  <div>
                    <label htmlFor="enquiry-contact" className="block text-[13.5px] font-medium">
                      Email or phone
                    </label>
                    <input
                      id="enquiry-contact"
                      name="contact"
                      autoComplete="email"
                      value={values.contact}
                      onChange={set("contact")}
                      className={INPUT}
                      {...errorProps("contact")}
                    />
                    {errorText("contact")}
                  </div>
                </div>

                <div>
                  <label htmlFor="enquiry-scope" className="block text-[13.5px] font-medium">
                    What you need <span className="font-normal text-[#9A9893]">(optional)</span>
                  </label>
                  <input
                    id="enquiry-scope"
                    name="scope"
                    value={values.scope}
                    onChange={set("scope")}
                    placeholder="A website, a launch film…"
                    className={INPUT}
                    {...errorProps("scope")}
                  />
                  {errorText("scope")}
                </div>

                <div>
                  <label htmlFor="enquiry-message" className="block text-[13.5px] font-medium">
                    Your message
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={set("message")}
                    placeholder="What does your business do, and what should the site help people do?"
                    className={`${INPUT} resize-y`}
                    {...errorProps("message")}
                  />
                  {errorText("message")}
                </div>

                {/* Trap for bots: people never see or reach this field. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>
                    Leave this empty
                    <input name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                {TURNSTILE_SITE_KEY && (
                  <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="dark" />
                )}

                <div role="alert">
                  {status === "failed" && (
                    <p className="rounded-xl border border-[#E69F45]/40 bg-[#E69F45]/10 px-4 py-3 text-[14px] leading-[1.6] text-[#F4F2ED]">
                      {failure} You can also email{" "}
                      <a className="underline underline-offset-4" href={`mailto:${STUDIO_CONTACT.email}`}>
                        {STUDIO_CONTACT.email}
                      </a>
                      .
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="max-w-[40ch] text-[13px] leading-[1.55] text-[#9A9893]">
                    We keep your message for up to 12 months so we can reply. Ask us to delete it at any
                    time.
                  </p>
                  <button
                    type="submit"
                    aria-disabled={status === "sending"}
                    className="inline-flex items-center justify-center rounded-full bg-[#D8C39E] px-7 py-3.5 text-[14px] font-medium text-[#07080A] hover:bg-[#E7D8BC] active:scale-[0.98] transition-[background-color,transform] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {status === "sending" ? "Sending…" : "Send message"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
