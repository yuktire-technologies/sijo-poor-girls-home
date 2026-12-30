"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { siteConfig } from "@/data/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const buildMailtoUrl = () => {
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      "",
      message,
    ].filter(Boolean);

    const params = new URLSearchParams({
      subject: `[Sijo Poor Girls Development Association] ${subject} — ${name}`,
      body: bodyLines.join("\n"),
    });

    return `${siteConfig.contact.emailHref}?${params.toString()}`;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="rounded-3xl border border-soft-green-deep bg-white p-6 shadow-sm sm:p-8">
      <h2 className="font-heading text-2xl font-semibold text-forest">
        Send a Message
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
        Whether you wish to visit the home, support a student&apos;s education,
        or ask a question, please share your message below.
      </p>

      <div aria-live="polite" className="mt-4">
        {error && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
          >
            {error}
          </p>
        )}
        {submitted && (
          <div className="rounded-2xl border border-soft-green-deep bg-soft-green/70 p-5 text-forest">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-forest"
                aria-hidden="true"
              />
              <div className="space-y-2 text-sm">
                <p className="font-semibold">
                  Thank you, {name}! Your message is ready to send.
                </p>
                <p className="text-charcoal-muted">
                  Click the button below to open your email app with your
                  details pre-filled to{" "}
                  <span className="font-medium text-forest">
                    {siteConfig.contact.email}
                  </span>
                  .
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={buildMailtoUrl()}
                    className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-forest-light"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Open in Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setPhone("");
                      setMessage("");
                    }}
                    className="rounded-full border border-forest/25 px-5 py-2.5 text-sm font-medium text-forest transition-colors hover:bg-ivory"
                  >
                    Write Another Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {!submitted && (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-sm font-medium text-charcoal"
              >
                Full Name <span className="text-gold-dark">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-soft-green-deep bg-ivory/60 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/70 focus:border-forest focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-sm font-medium text-charcoal"
              >
                Email Address <span className="text-gold-dark">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-soft-green-deep bg-ivory/60 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/70 focus:border-forest focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-phone"
                className="mb-1.5 block text-sm font-medium text-charcoal"
              >
                Phone Number (optional)
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="+91 98765 43210"
                className="w-full rounded-xl border border-soft-green-deep bg-ivory/60 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/70 focus:border-forest focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-sm font-medium text-charcoal"
              >
                Subject
              </label>
              <select
                id="contact-subject"
                name="subject"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                className="w-full rounded-xl border border-soft-green-deep bg-ivory/60 px-4 py-3 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Visit the Home">Visit the Home</option>
                <option value="Support & Donations">Support &amp; Donations</option>
                <option value="Volunteer / Collaboration">
                  Volunteer / Collaboration
                </option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-sm font-medium text-charcoal"
            >
              Message <span className="text-gold-dark">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Write your message here..."
              className="w-full rounded-xl border border-soft-green-deep bg-ivory/60 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/70 focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-ivory shadow-sm transition-all duration-200 hover:bg-forest-light hover:shadow-md active:scale-[0.98] sm:w-auto"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            Prepare Email Message
          </button>
        </form>
      )}
    </div>
  );
}
