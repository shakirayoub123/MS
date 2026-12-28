import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import ContactForm from "./ContactForm";
import s from "./contact.module.css";
import Page from "@/components/layout/Page";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about your website, app or project and we'll get back to you within the hour.",
};

const details = [
  { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
  { label: "Studio", value: siteConfig.address },
  // TODO: confirm working hours
  { label: "Hours", value: "Monday to Saturday, 10am to 7pm IST" },
];

export default function ContactPage() {
  return (
    <Page className="page-hero">
      <div className="site-container grid gap-12 lg:grid-cols-[480px_1fr] lg:gap-[72px]">
        {/* left: intro + details */}
        <div>
          <h1 className="heading-page max-w-[480px]" data-size="compact">Tell us about your website</h1>
          <p className="text-intro mt-5 max-w-[480px]">
            Fill in the form and we&rsquo;ll reply with a few questions, or a time for a free 20-minute call.
          </p>
          <p className={s.note}>we reply within an hour</p>

          <dl className={s.details}>
            {details.map((d) => (
              <div key={d.label} className={s.row}>
                <dt className={s.dt}>{d.label}</dt>
                <dd className={s.dd}>
                  {d.href ? (
                    <a href={d.href} className={s.link}>
                      {d.value}
                    </a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className={s.person}>
            <Image src="/images/team/founder.jpg" alt="" width={96} height={96} className={s.avatar} />
            <div>
              {/* TODO: add the founder's name */}
              <p className="text-[15px] font-medium leading-[20px] text-foreground">Your first call is with our founder</p>
              <p className="text-[15px] leading-[22.5px] text-muted">Founder, {siteConfig.name}</p>
            </div>
          </div>
        </div>

        {/* right: form */}
        <div className={s.formShell}>
          <ContactForm />
        </div>
      </div>
    </Page>
  );
}
