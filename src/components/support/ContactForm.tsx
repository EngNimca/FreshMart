"use client";

import { useState, useRef, type FormEvent } from "react";
import { FiSend, FiCheckCircle } from "react-icons/fi";

const fieldClass =
  "w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (
      name.length < 2 ||
      !email ||
      !subject ||
      message.length < 10
    ) {
      return;
    }

    // Frontend simulation only.
    // No customer information is transmitted or stored.

    setSubmitted(true);
    formRef.current?.reset();
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-xl border border-border bg-white p-8 text-center md:p-12"
      >
        <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-mint text-primary">
          <FiCheckCircle size={32} aria-hidden="true" />
        </div>

        <h2 className="font-heading text-2xl font-bold text-primary-dark">
          Thank you for your message!
        </h2>

        <p className="mt-3 leading-relaxed text-muted">
          Your message has been successfully submitted in this
          demonstration.
        </p>

        <p className="mt-3 text-sm text-muted">
          No actual email was sent and your personal information
          has not been stored.
        </p>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-dark"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-white p-6 md:p-8">
      <h2 className="font-heading text-2xl font-bold text-primary-dark">
        Send us a message
      </h2>

      <p className="mt-2 text-sm leading-relaxed text-muted">
        Have a question or need assistance? Complete the form below.
      </p>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="mt-7 space-y-5"
      >
        {/* Full Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-sm font-medium"
          >
            Full Name
            <span className="ml-1 text-error" aria-hidden="true">
              *
            </span>
          </label>

          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            minLength={2}
            maxLength={80}
            pattern=".*\S.*"
            required
            className={fieldClass}
          />
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-sm font-medium"
          >
            Email Address
            <span className="ml-1 text-error" aria-hidden="true">
              *
            </span>
          </label>

          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email address"
            maxLength={254}
            required
            className={fieldClass}
          />
        </div>

        {/* Subject */}
        <div>
          <label
            htmlFor="contact-subject"
            className="mb-2 block text-sm font-medium"
          >
            Subject
            <span className="ml-1 text-error" aria-hidden="true">
              *
            </span>
          </label>

          <select
            id="contact-subject"
            name="subject"
            defaultValue=""
            required
            className={fieldClass}
          >
            <option value="" disabled>
              Select a subject
            </option>

            <option value="products">Product question</option>
            <option value="delivery">Delivery and pickup</option>
            <option value="order">Order question</option>
            <option value="payment">Payment question</option>
            <option value="general">General inquiry</option>
          </select>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="mb-2 block text-sm font-medium"
          >
            Message
            <span className="ml-1 text-error" aria-hidden="true">
              *
            </span>
          </label>

          <textarea
            id="contact-message"
            name="message"
            rows={6}
            minLength={10}
            maxLength={1000}
            placeholder="How can we help you?"
            required
            className={`${fieldClass} resize-y`}
          />

          <p className="mt-2 text-xs text-muted">
            Minimum 10 characters. Maximum 1,000 characters.
          </p>
        </div>

        {/* Demo Notice */}
        <div className="rounded-lg bg-mint p-4 text-xs leading-relaxed text-primary-dark">
          This is a demonstration contact form. Please use fictional
          information. No messages are sent to a server.
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-dark sm:w-auto"
        >
          Send Message
          <FiSend size={17} aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}