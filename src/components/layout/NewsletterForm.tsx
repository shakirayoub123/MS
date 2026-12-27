"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";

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
    <form onSubmit={onSubmit} className="mt-5 flex max-w-[400px] items-center gap-2">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="Your email"
        className="h-12 min-w-0 flex-1 rounded-full border border-border bg-card px-4 text-[15px] text-foreground outline-none placeholder:text-muted focus:border-[#4f46e5]"
      />
      <Button type="submit">Subscribe</Button>
    </form>
  );
}
