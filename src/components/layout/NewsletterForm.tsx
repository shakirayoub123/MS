"use client";

import { useState, type FormEvent } from "react";
import GlowButton from "@/components/ui/GlowButton";

/** Newsletter signup. TODO: connect to your email provider (Mailchimp, etc.). */
export default function NewsletterForm() {
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDone(true);
  };

  if (done) {
    return <p className="mt-5 text-[16px] text-foreground">Thanks! You’re on the list.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="mt-5 flex max-w-[520px] gap-3">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="Your email"
        className="h-14 min-w-0 flex-1 rounded-full border border-border bg-card px-5 text-[17px] text-foreground outline-none placeholder:text-muted focus:border-[#4f46e5]"
      />
      <GlowButton type="submit">Subscribe</GlowButton>
    </form>
  );
}
