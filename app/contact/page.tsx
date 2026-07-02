"use client";

import { useState } from "react";
import { Send, ExternalLink, GitBranch, Mail } from "lucide-react";
import { fetchPageClient, useFields } from '../../lib/vunora'


export default function ContactPage() {
  const { data: cmsPage } = fetchPageClient('contact')
  const f = useFields(cmsPage)
  const topics = [
  (f.data_topics_1 ?? "Collaboration"),
  (f.data_topics_2 ?? "Work opportunity"),
  (f.data_topics_3 ?? "Writing"),
  (f.data_topics_4 ?? "Website"),
  (f.data_topics_5 ?? "Just saying hello"),
];
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name || form.name.length < 2) e.name = "Please enter your name.";
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Please enter a valid email address.";
    if (!form.message || form.message.length < 10)
      e.message = "Message must be at least 10 characters.";
    if (form.message.length > 1200)
      e.message = "Message must be under 1200 characters.";
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("sending");
    // Placeholder — integrate with a form service
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  }

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="doc-line mb-10">
          <span>{f.breadcrumb_1 ?? "Contact"}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          {/* Left — copy */}
          <div>
            <h1
              className="mb-6 leading-tight"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                fontWeight: 400,
                color: "var(--color-ink)",
                letterSpacing: "-0.02em",
                lineHeight: 1.05,
              }}
            >
              {f.heading_1 ?? "Say hello."}
            </h1>

            <p className="text-base text-[var(--color-graphite)] leading-relaxed mb-12 max-w-sm">
              {f.description_1 ?? "If you want to talk about product storytelling, launches, writing, systems, travel, thoughtful internet projects, or something adjacent — I would love to hear from you."}
            </p>

            {/* Direct links */}
            <div className="flex flex-col gap-4">
              <a
                href="mailto:hello@vimanyuaggarwal.com"
                className="group inline-flex items-center gap-4 text-sm text-[var(--color-graphite)] hover:text-[var(--color-ink)] transition-colors"
              >
                <div className="w-9 h-9 rounded-full border border-[var(--color-chalk)] flex items-center justify-center group-hover:border-[var(--color-ink)] transition-colors">
                  <Mail size={15} />
                </div>
                hello@vimanyuaggarwal.com
              </a>
              <a
                href={f.cta_1_href ?? "https://linkedin.com/in/vimanyu-aggarwal"}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 text-sm text-[var(--color-graphite)] hover:text-[var(--color-ink)] transition-colors"
              >
                <div className="w-9 h-9 rounded-full border border-[var(--color-chalk)] flex items-center justify-center group-hover:border-[var(--color-ink)] transition-colors">
                  <ExternalLink size={15} />
                </div>
                {f.linkedin_label_1 ?? "LinkedIn"}
              </a>
              <a
                href={f.cta_2_href ?? "https://github.com/vimanyu"}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 text-sm text-[var(--color-graphite)] hover:text-[var(--color-ink)] transition-colors"
              >
                <div className="w-9 h-9 rounded-full border border-[var(--color-chalk)] flex items-center justify-center group-hover:border-[var(--color-ink)] transition-colors">
                  <GitBranch size={15} />
                </div>
                {f.github_label_1 ?? "GitHub"}
              </a>
            </div>

            {/* Availability note */}
            <div className="mt-12 flex items-start gap-3 p-4 border border-[var(--color-chalk)] rounded-sm">
              <span className="w-2 h-2 rounded-full bg-[var(--color-moss)] flex-shrink-0 mt-1" />
              <p className="text-xs text-[var(--color-graphite)] leading-relaxed">
                {f.availability_note_1 ?? "Open to interesting conversations about product, storytelling, and thoughtful digital work. Response time is usually within a few days."}
              </p>
            </div>
          </div>

          {/* Right — form */}
          <div>
            {status === "sent" ? (
              <div className="flex flex-col items-start gap-4 py-16">
                <div className="w-10 h-10 rounded-full bg-[var(--color-moss)]/10 flex items-center justify-center">
                  <Send size={18} style={{ color: "var(--color-moss)" }} />
                </div>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.8rem",
                    fontWeight: 400,
                    color: "var(--color-ink)",
                  }}
                >
                  {f.success_heading_1 ?? "Message received."}
                </h2>
                <p className="text-sm text-[var(--color-graphite)] leading-relaxed">
                  {f.success_message_1 ?? "I will get back to you as soon as I can. Usually within a few days."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                {/* Honeypot */}
                <input type="text" name="_gotcha" className="hidden" aria-hidden="true" tabIndex={-1} />

                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-[var(--color-ink)] tracking-wide">
                    Name
                    <span className="text-[var(--color-rust)] ml-0.5">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={f.name_placeholder_1 ?? "Your name"}
                    minLength={2}
                    required
                    className={`px-4 py-3 text-sm bg-[var(--color-paper)] border rounded-sm outline-none transition-colors placeholder:text-[var(--color-muted-foreground)] ${
                      errors.name
                        ? "border-[var(--color-rust)]"
                        : "border-[var(--color-chalk)] focus:border-[var(--color-ink)]"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-[var(--color-rust)]">{errors.name}</p>
                  )}
                </div>

                {/* {f.email_label_1 ?? "Email"} */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-[var(--color-ink)] tracking-wide">
                    Email
                    <span className="text-[var(--color-rust)] ml-0.5">*</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder={f.email_placeholder_1 ?? "your@email.com"}
                    required
                    className={`px-4 py-3 text-sm bg-[var(--color-paper)] border rounded-sm outline-none transition-colors placeholder:text-[var(--color-muted-foreground)] ${
                      errors.email
                        ? "border-[var(--color-rust)]"
                        : "border-[var(--color-chalk)] focus:border-[var(--color-ink)]"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-[var(--color-rust)]">{errors.email}</p>
                  )}
                </div>

                {/* {f.topic_label_1 ?? "Topic"} */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-[var(--color-ink)] tracking-wide">
                    Topic
                    <span className="text-[var(--color-muted-foreground)] ml-1">(optional)</span>
                  </label>
                  <select
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="px-4 py-3 text-sm bg-[var(--color-paper)] border border-[var(--color-chalk)] rounded-sm outline-none focus:border-[var(--color-ink)] transition-colors text-[var(--color-graphite)] appearance-none cursor-pointer"
                  >
                    <option value="">{f.topic_placeholder_1 ?? "Select a topic"}</option>
                    {topics.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-[var(--color-ink)] tracking-wide">
                    Message
                    <span className="text-[var(--color-rust)] ml-0.5">*</span>
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={f.message_placeholder_1 ?? "What is on your mind?"}
                    rows={6}
                    maxLength={1200}
                    required
                    className={`px-4 py-3 text-sm bg-[var(--color-paper)] border rounded-sm outline-none transition-colors placeholder:text-[var(--color-muted-foreground)] resize-none ${
                      errors.message
                        ? "border-[var(--color-rust)]"
                        : "border-[var(--color-chalk)] focus:border-[var(--color-ink)]"
                    }`}
                  />
                  <div className="flex items-center justify-between">
                    {errors.message ? (
                      <p className="text-xs text-[var(--color-rust)]">{errors.message}</p>
                    ) : (
                      <span />
                    )}
                    <span className="text-[10px] text-[var(--color-muted-foreground)] font-mono">
                      {form.message.length}/1200
                    </span>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[var(--color-ink)] text-[var(--color-paper)] text-sm font-medium rounded-sm hover:bg-[var(--color-graphite)] disabled:opacity-60 transition-all"
                >
                  {status === "sending" ? (
                    <>
                      <span className="w-3 h-3 border border-[var(--color-paper)]/30 border-t-[var(--color-paper)] rounded-full animate-spin" />
                      Sending
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      {f.submit_button_label_1 ?? "Send message"}
                    </>
                  )}
                </button>

                {status === "error" && (
                  <p className="text-xs text-[var(--color-rust)]">
                    {f.error_message_1 ?? "Something went wrong. Please try emailing directly."}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
