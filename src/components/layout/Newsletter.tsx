"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { FiMail } from "react-icons/fi";

import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubscribed(true);
    setEmail("");
  }

  return (
    <section className="section-spacing bg-mint">
      <Container className="text-center">
        <FiMail size={32} className="mx-auto mb-4 text-primary" />

        <h2 className="section-title">
          Fresh updates, straight to your inbox.
        </h2>

        <p className="section-description mt-3">
          Discover seasonal picks, new products and special offers.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-6 flex max-w-lg flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            aria-label="Email address for newsletter"
            value={email}
            required
            onChange={(event) => {
              setEmail(event.target.value);
              setSubscribed(false);
            }}
            placeholder="Enter your email address"
            className="min-h-12 min-w-0 flex-1 rounded-lg border border-border bg-white px-4 text-sm"
          />

          <Button type="submit">Subscribe</Button>
        </form>

        <p
          aria-live="polite"
          className="mt-3 text-sm font-medium text-primary"
        >
          {subscribed &&
            "Thanks for subscribing! This is a demo subscription."}
        </p>
      </Container>
    </section>
  );
}