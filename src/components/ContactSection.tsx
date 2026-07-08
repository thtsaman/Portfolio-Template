"use client";
import { useState, FormEvent } from "react";
import { Send, Loader2, CheckCircle2, XCircle } from "lucide-react";
import SectionHeading from "./SectionHeading";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type ToastType = "success" | "error" | null;

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<{ type: ToastType; text: string } | null>(null);

  function validate(): boolean {
    const errs: FormErrors = {};
    if (!name.trim()) errs.name = "Name is required.";
    if (!email.trim()) {
      errs.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Please enter a valid email.";
    }
    if (!message.trim()) errs.message = "Message is required.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function showToast(type: "success" | "error", text: string) {
    setToast({ type, text });
    setTimeout(() => setToast(null), 5000);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        showToast("success", "Message sent successfully. I'll get back to you soon!");
        setName("");
        setEmail("");
        setMessage("");
        setErrors({});
      } else {
        showToast("error", data.error || "Something went wrong. Please try again.");
      }
    } catch {
      showToast("error", "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 py-12 md:py-24 relative">
      <SectionHeading>Get in Touch</SectionHeading>

      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[calc(100vw-2rem)] max-w-sm flex items-center gap-3 px-5 py-3 rounded-xl border shadow-lg ${
            toast.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
              : "bg-red-500/10 border-red-500/30 text-red-400"
          }`}
        >
          {toast.type === "success" ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
          <span className="text-sm font-medium">{toast.text}</span>
        </div>
      )}

      <div className="max-w-2xl mx-auto">
        <div
          className="bg-[#f8f1e6]/90 border border-[#d8c4a6] rounded-2xl p-5 sm:p-8 md:p-10"
          style={{ boxShadow: "0 8px 32px rgba(101, 75, 45, 0.14)" }}
        >
          <p className="text-stone-700 text-center mb-8">
            Feel free to reach out for collaborations, opportunities, or just a friendly hello!
          </p>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Name */}
            <div>
              <label htmlFor="contact-name" className="block text-sm text-stone-700 mb-2">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); if (errors.name) setErrors((p) => ({ ...p, name: undefined })); }}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={`w-full px-4 py-3 bg-[#fdf7ee] border rounded-xl text-stone-900 placeholder-[#b69e80] focus:outline-none ${
                  errors.name ? "border-red-500/50" : "border-[#d1b897] focus:border-[#b88953]"
                }`}
                placeholder="Your name"
                disabled={sending}
              />
              {errors.name && (
                <p id="name-error" className="text-red-400 text-xs mt-1.5">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="contact-email" className="block text-sm text-stone-700 mb-2">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors((p) => ({ ...p, email: undefined })); }}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={`w-full px-4 py-3 bg-[#fdf7ee] border rounded-xl text-stone-900 placeholder-[#b69e80] focus:outline-none ${
                  errors.email ? "border-red-500/50" : "border-[#d1b897] focus:border-[#b88953]"
                }`}
                placeholder="your@email.com"
                disabled={sending}
              />
              {errors.email && (
                <p id="email-error" className="text-red-400 text-xs mt-1.5">{errors.email}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="contact-message" className="block text-sm text-stone-700 mb-2">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => { setMessage(e.target.value); if (errors.message) setErrors((p) => ({ ...p, message: undefined })); }}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`w-full px-4 py-3 bg-[#fdf7ee] border rounded-xl text-stone-900 placeholder-[#b69e80] focus:outline-none resize-none ${
                  errors.message ? "border-red-500/50" : "border-[#d1b897] focus:border-[#b88953]"
                }`}
                placeholder="Your message..."
                disabled={sending}
              />
              {errors.message && (
                <p id="message-error" className="text-red-400 text-xs mt-1.5">{errors.message}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={sending}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#b88953] to-[#9d6c3f] text-[#fffaf3] font-semibold rounded-xl disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {sending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </button>
          </form>
          <div>This feature is currently not functional </div>
        </div>
      </div>
    </section>
  );
}
