// Journal posts. Placeholder articles written for launch — edit or replace with real posts.
export type BlogPost = {
  slug: string;
  tag: string;
  date: string; // short, for cards
  dateLong: string; // for the article header
  read: string;
  title: string;
  excerpt: string;
  image: string;
  /** Large opening line under the hero image. */
  lead: string;
  sections: { heading?: string; paragraphs: string[] }[];
  /** Closing pull-quote. */
  quote: string;
};

export const posts: BlogPost[] = [
  {
    slug: "a-brand-is-more-than-a-first-impression",
    tag: "Brand Strategy",
    date: "Oct 2, 2026",
    dateLong: "October 2, 2026",
    read: "5 min read",
    title: "A Brand Is More Than a First Impression",
    excerpt: "Why consistency and clarity matter long after launch.",
    image: "/images/blog/brand.jpg",
    lead: "A first impression can earn attention. A consistent brand experience earns trust, and trust is what turns visitors into clients.",
    sections: [
      {
        paragraphs: [
          "Your brand lives in the small details people meet every day: the words on a page, how fast a site loads, the clarity of an offer and how it feels to get in touch. When those details point in different directions, even good work can feel uncertain.",
        ],
      },
      {
        heading: "Define the idea worth remembering",
        paragraphs: [
          "Start with the one idea you want people to remember. Make it specific enough to guide decisions, but flexible enough to work across your website, social channels and sales conversations.",
          "Consistency does not mean repeating the same layout everywhere. It means a recognisable logic that people can follow, from the first ad they see to the invoice they receive.",
        ],
      },
      {
        heading: "Keep listening",
        paragraphs: [
          "A brand is never finished. It grows stronger when the experience stays useful, honest and relevant, so review what customers ask, where they hesitate and what they praise, then refine.",
        ],
      },
    ],
    quote: "The strongest brands make every interaction feel like part of the same conversation.",
  },
  {
    slug: "designing-websites-that-feel-effortless",
    tag: "Digital",
    date: "Sep 18, 2026",
    dateLong: "September 18, 2026",
    read: "6 min read",
    title: "Designing Websites That Feel Effortless",
    excerpt: "A few principles for making complex journeys feel simple.",
    image: "/images/blog/digital.jpg",
    lead: "The best websites do not feel designed at all. They feel obvious: you arrive, you understand, and you know exactly what to do next.",
    sections: [
      {
        paragraphs: [
          "Behind that simplicity is a lot of careful decision-making. Every page needs a clear job, every section needs to earn its place, and every click should move a visitor closer to what they came for.",
        ],
      },
      {
        heading: "One page, one job",
        paragraphs: [
          "Decide what each page is for before you design it. A service page should explain, reassure and invite action. If it tries to do five other things, it does none of them well.",
          "Use headings that say something. A visitor skimming only your headings should still understand your offer.",
        ],
      },
      {
        heading: "Speed is part of the design",
        paragraphs: [
          "A beautiful page that loads slowly loses people before they see it. Optimised images, clean code and fewer scripts are design decisions just as much as colour and type.",
        ],
      },
    ],
    quote: "Effortless for the visitor usually means deliberate for the team that built it.",
  },
  {
    slug: "the-value-of-a-clear-creative-direction",
    tag: "Design",
    date: "Aug 27, 2026",
    dateLong: "August 27, 2026",
    read: "4 min read",
    title: "The Value of a Clear Creative Direction",
    excerpt: "How a strong idea helps every decision move forward.",
    image: "/images/blog/design.jpg",
    lead: "Projects rarely stall because of a lack of ideas. They stall because there are too many, and nothing to choose between them.",
    sections: [
      {
        paragraphs: [
          "A clear creative direction gives a project a north star. It turns endless options into a short list of choices that fit, and it lets everyone, from designer to client, judge work against the same goal.",
        ],
      },
      {
        heading: "Write it down",
        paragraphs: [
          "Capture the direction in a few sentences and a small set of references: the feeling you want, the audience you serve and what you want them to do. Keep it somewhere everyone can see.",
        ],
      },
      {
        heading: "Use it to say no",
        paragraphs: [
          "The real value of a direction is the permission it gives to say no. When a new idea does not fit, you can set it aside without debate and keep the project moving.",
        ],
      },
    ],
    quote: "A good direction does not limit creativity. It points it somewhere useful.",
  },
  {
    slug: "where-ai-automation-saves-small-teams-time",
    tag: "AI & Automation",
    date: "Aug 5, 2026",
    dateLong: "August 5, 2026",
    read: "7 min read",
    title: "Where AI Automation Saves Small Teams Time",
    excerpt: "The repetitive tasks worth handing to software first.",
    image: "/images/testimonials/forma.jpg",
    lead: "Automation is not about replacing people. It is about giving them back the hours they lose to copying, chasing and re-typing.",
    sections: [
      {
        paragraphs: [
          "Most small teams repeat the same handful of tasks every week: answering the same questions, moving leads between tools and sending follow-ups. These are perfect candidates for automation.",
        ],
      },
      {
        heading: "Start with your inbox",
        paragraphs: [
          "An AI assistant trained on your services can answer common questions instantly, qualify enquiries and book calls, so your team only steps in when it matters.",
        ],
      },
      {
        heading: "Connect the tools you already use",
        paragraphs: [
          "Workflows that link your website forms, CRM and email mean a new lead is captured, tagged and followed up without anyone lifting a finger.",
        ],
      },
    ],
    quote: "The best automation is invisible: things simply get done on time.",
  },
  {
    slug: "seo-aeo-and-geo-explained",
    tag: "Search",
    date: "Jul 14, 2026",
    dateLong: "July 14, 2026",
    read: "6 min read",
    title: "SEO, AEO and GEO, Explained Simply",
    excerpt: "How to be found on Google and in AI answers.",
    image: "/images/testimonials/halcyon.jpg",
    lead: "People no longer only search on Google. They ask AI assistants, and those answers cite the websites they trust.",
    sections: [
      {
        paragraphs: [
          "SEO helps you rank in search results. AEO (answer engine optimisation) helps your content become the direct answer. GEO (generative engine optimisation) helps AI tools mention and cite your brand.",
        ],
      },
      {
        heading: "Answer real questions clearly",
        paragraphs: [
          "Write pages that answer the questions your customers actually ask, in plain language, with clear headings. That structure helps search engines and AI models understand you.",
        ],
      },
      {
        heading: "Build trust signals",
        paragraphs: [
          "Reviews, case studies, consistent business details and links from respected sites all tell search and AI systems that you are a reliable source.",
        ],
      },
    ],
    quote: "Be the clearest answer, and the search engines will find you.",
  },
  {
    slug: "when-to-build-custom-software",
    tag: "Custom Software",
    date: "Jun 22, 2026",
    dateLong: "June 22, 2026",
    read: "5 min read",
    title: "When to Build Custom Software",
    excerpt: "Signs your business has outgrown spreadsheets.",
    image: "/images/testimonials/juniper.jpg",
    lead: "Off-the-shelf tools are a great start. But there comes a point where your business works around the software, instead of the other way round.",
    sections: [
      {
        paragraphs: [
          "If your team juggles several spreadsheets, copies data between apps or relies on one person who knows how everything fits together, a custom system could save hours every week.",
        ],
      },
      {
        heading: "Look for the bottleneck",
        paragraphs: [
          "Find the process that slows everyone down: approvals, bookings, reporting. A focused tool built around that one process often pays for itself fastest.",
        ],
      },
      {
        heading: "Start small, then grow",
        paragraphs: [
          "Build the essential version first, put it in front of your team and improve it based on real use. Good software grows with your business.",
        ],
      },
    ],
    quote: "The right software should fit the way you work, not force you to change it.",
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
