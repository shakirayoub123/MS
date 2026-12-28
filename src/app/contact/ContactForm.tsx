"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";
import s from "./contact.module.css";

const needs = ["A new website", "An online store", "Custom software", "AI & automation", "SEO, AEO & GEO", "Not sure yet"];
const budgets = ["Under $2,000", "$2,000 – $5,000", "$5,000 – $10,000", "$10,000+", "Not sure yet"];

/** Project enquiry form. TODO: connect to an email service / CRM (currently shows a thank-you message only). */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent)
    return (
      <div className={s.form}>
        <div className="grid min-h-[480px] place-items-center text-center">
          <div>
            <span className={s.check} aria-hidden>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </span>
            <p className="mt-5 text-[24px] font-medium tracking-[-0.02em] text-foreground">Thanks, message received!</p>
            <p className="mt-2 text-[15px] text-muted">We&rsquo;ll be in touch shortly with a few questions or a time to talk.</p>
          </div>
        </div>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className={s.form}>
      <div className="grid gap-x-3.5 gap-y-4 sm:grid-cols-2">
        <label className={s.field}>
          <span className={s.label}>Name</span>
          <input name="name" required autoComplete="name" placeholder="Jane Smith" className={s.input} />
        </label>
        <label className={s.field}>
          <span className={s.label}>Work email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={s.input} />
        </label>
        <label className={s.field}>
          <span className={s.label}>Company</span>
          <input name="company" autoComplete="organization" placeholder="Company name" className={s.input} />
        </label>
        <label className={s.field}>
          <span className={s.label}>Current website (optional)</span>
          <input name="website" type="url" placeholder="https://" className={s.input} />
        </label>
        <label className={s.field}>
          <span className={s.label}>What do you need?</span>
          <span className={s.selectWrap}>
            <select name="need" className={s.select} defaultValue={needs[0]}>
              {needs.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </span>
        </label>
        <label className={s.field}>
          <span className={s.label}>Budget</span>
          <span className={s.selectWrap}>
            <select name="budget" className={s.select} defaultValue={budgets[0]}>
              {budgets.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </span>
        </label>
        <label className={`${s.field} sm:col-span-2`}>
          <span className={s.label}>Tell us about your project</span>
          <textarea
            name="message"
            required
            rows={5}
            placeholder="Your business, your customers and what you want the site to do"
            className={`${s.input} ${s.textarea}`}
          />
        </label>
      </div>
      <Button type="submit" className="mt-4 w-full">
        Send message
      </Button>
      <p className="mt-4 text-[15px] leading-[21px] text-muted">We usually reply within an hour. No newsletters unless you ask.</p>
    </form>
  );
}
