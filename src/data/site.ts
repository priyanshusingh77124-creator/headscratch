/**
 * ALL editable portfolio content lives in this file.
 * Change the name, copy, services, projects or contact details here; components read from it.
 * Any contact or profile left empty ("") is simply not shown on the site.
 */
import type { StaticImageData } from "next/image";
import type { CheckProblem } from "@/app/api/check/route";
import type { CheckId } from "@/lib/check/analyse";
import kettleDesktop from "../../public/images/kettle-desktop.jpg";
import kettlePhone from "../../public/images/kettle-phone.jpg";
import kettlePhoneMenu from "../../public/images/kettle-phone-menu.jpg";
import bahiDesktop from "../../public/images/bahi-desktop.jpg";
import bahiPhone from "../../public/images/bahi-phone.jpg";
import bahiPhoneRemind from "../../public/images/bahi-phone-remind.jpg";
import haldiDesktop from "../../public/images/haldi-desktop.jpg";
import haldiPhone from "../../public/images/haldi-phone.jpg";
import haldiPhoneUnsure from "../../public/images/haldi-phone-unsure.jpg";
import gannaDesktop from "../../public/images/ganna-desktop.jpg";
import gannaPhone from "../../public/images/ganna-phone.jpg";
import gannaPhoneDesk from "../../public/images/ganna-phone-desk.jpg";
import neemDesktop from "../../public/images/neem-desktop.jpg";
import neemPhone from "../../public/images/neem-phone.jpg";
import neemPhoneTimes from "../../public/images/neem-phone-times.jpg";
import butterDesktop from "../../public/images/butter-desktop.jpg";
import butterPhone from "../../public/images/butter-phone.jpg";
import butterPhoneChart from "../../public/images/butter-phone-chart.jpg";
import kahaanDesktop from "../../public/images/kahaan-desktop.jpg";
import kahaanPhone from "../../public/images/kahaan-phone.jpg";
import kahaanPhoneRack from "../../public/images/kahaan-phone-rack.jpg";
import dhobiDesktop from "../../public/images/dhobi-desktop.jpg";
import dhobiPhone from "../../public/images/dhobi-phone.jpg";
import dhobiPhoneClean from "../../public/images/dhobi-phone-clean.jpg";
import adyaDesktop from "../../public/images/adya-desktop.jpg";
import adyaPhone from "../../public/images/adya-phone.jpg";
import adyaPhoneTimes from "../../public/images/adya-phone-times.jpg";
import mergynDesktop from "../../public/images/mergyn-desktop.jpg";
import mergynPhone from "../../public/images/mergyn-phone.jpg";
import mergynPhoneReview from "../../public/images/mergyn-phone-review.jpg";
import pariharakPhone from "../../public/images/pariharak-phone.jpg";
import pariharakPhoneHelp from "../../public/images/pariharak-phone-help.jpg";
import pariharakPhonePractice from "../../public/images/pariharak-phone-practice.jpg";

/**
 * The same site is published twice. The second copy is for links in bids on Upwork, Fiverr and
 * similar, which don't allow contact details before a contract. It has no phone, email or prices.
 */
export const forBids = process.env.NEXT_PUBLIC_FOR_BIDS === "1";

/** Demos hide their own "get in touch" link when opened with ?plain */
const demo = (url: string) => (forBids ? `${url}/?plain` : url);

export type NavLink = {
  label: string;
  href: string;
  /** Left out of the menu on phones, where space is tight */
  wideOnly?: boolean;
};
export type Photo = { src: StaticImageData; alt: string };

export type TextLink = { href: string; label: string };

export type Service = {
  /** The client's problem, in their words */
  problem: string;
  name: string;
  answer: string;
  /** Proof: finished projects (`/work/<slug>`) or a working page. Leave out until they are live. */
  links?: TextLink[];
  /** Small working version shown under the answer. Copy for each is in `tries`. */
  tryIt?: "booking" | "chat" | "invoice" | "cleanup" | "expenses";
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  /** Says plainly whether this is a demo, a real project or my own product */
  label: string;
  summary: string;
  /** What it's built with. Freelance clients often look for this. */
  tech: string;
  /** Where to try it. Leave out until it's released, and say where it stands in `status`. */
  liveUrl?: string;
  /** Hangs from the line at the top of the home page. Four fit. */
  onLine?: boolean;
  /** HeadScratch's own products get their own section. Status says plainly how far along each one is. */
  product?: { status: string };
  /** Leave out for phone apps, and give a second phone picture instead */
  desktop?: Photo;
  phone: Photo;
  phone2?: Photo;
  caseStudy: {
    title: string;
    description: string;
    notice: string;
    intro: string;
    sidePhoto: Photo;
    sections: { heading: string; paragraphs?: string[]; points?: { title: string; text: string }[] }[];
    scores?: {
      heading: string;
      intro: string;
      columns: [string, string, string];
      rows: [string, number, number][];
      note: string;
    };
    closing: string;
  };
};

export type LookName = "quiet" | "loud" | "painted";

/** A page for one kind of business, at `/for/<slug>`. Handy to link to when writing to one. */
export type Audience = {
  slug: string;
  /** Follows "see what suits", so it starts with "a" */
  label: string;
  title: string;
  /** Title in search results. It says plainly what's offered, so the heading on the page can stay playful. */
  seoTitle: string;
  description: string;
  intro: string;
  /** Start of the WhatsApp message */
  message: string;
  needs: { problem: string; answer: string; link?: TextLink }[];
  /** Slugs of projects to show */
  projects: string[];
};

export type Template = {
  /** A demo in `projects`. Its name, demo link and phone picture are used. */
  project: string;
  /** What it becomes for the visitor */
  title: string;
  goodFor: string;
  /** From the case study's "what a real version would add" */
  changes: string[];
  /** A name in `pricing.tiers`. Leave out when the price depends on the job. */
  tier?: string;
  /** For the preview message: "what {pitch} could look like for {name}" */
  pitch: string;
};

export type Site = {
  /** Where this copy lives, without a slash at the end */
  url: string;
  name: string;
  descriptor: string;
  description: string;
  /** For search engines and AI assistants. Not shown on the page. */
  seo: {
    /** The home page's title in search results. Under 60 characters is best. */
    title: string;
    /** The home page's description in search results. Under 160 characters is best. {price} is filled in automatically. */
    description: string;
    /** What Priyanshu does, in the words people search with */
    jobTitle: string;
    /** Where clients can be */
    areaServed: string[];
    /** Skills and topics, so search engines and AI tools connect HeadScratch with them. Only things shown in the work. */
    knowsAbout: string[];
    /** Opening of /llms.txt, the summary written for AI assistants */
    llmsIntro: string;
    /** When the content last changed (YYYY-MM-DD). Goes in the sitemap; update it with real changes only. */
    updated: string;
  };
  skipLink: string;
  newTab: string;
  nav: NavLink[];
  contact: {
    /** Full number with country code, e.g. "+91 …" */
    whatsapp: string;
    whatsappMessage: string;
    email: string;
    emailSubject: string;
    /** Upwork, Fiverr, LinkedIn and so on */
    profiles: NavLink[];
  };
  hero: {
    /** One sentence per line on wider screens */
    headline: string[];
    intro: string;
    whatsappCta: string;
    contactCta: string;
    workCta: string;
    hungLabel: string;
    /** The box for typing a problem. Not on the copy for bids. */
    ask: { label: string; placeholder: string; button: string };
  };
  services: { heading: string; intro: string; tryLabel: string; items: Service[] };
  make: {
    heading: string;
    intro: string;
    items: { name: string; text: string; link?: TextLink }[];
    /** One made-up shop, drawn three ways */
    looks: {
      heading: string;
      intro: string;
      pick: string;
      names: Record<LookName, string>;
      shop: { name: string; line: string; text: string; button: string; prices: [string, string][] };
      note: string;
    };
  };
  night: { heading: string; intro: string; items: { time: string; text: string; link?: TextLink }[] };
  faq: { heading: string; items: { ask: string; answer: string }[] };
  audiencePage: {
    pick: string;
    needsHeading: string;
    workHeading: string;
    /** {price} is the smallest "from" price */
    cost: string;
    costLink: string;
    others: string;
  };
  audiences: Audience[];
  addOns: { heading: string; intro: string; listHeading: string; items: { name: string; text: string }[]; note: string };
  /** The free website check-up at /check */
  check: {
    title: string;
    description: string;
    heading: string;
    intro: string;
    inputLabel: string;
    example: string;
    button: string;
    working: string;
    /** {good} and {total} are filled in automatically */
    score: string;
    allGood: string;
    fixHeading: string;
    goodHeading: string;
    thin: string;
    note: string;
    ctaHeading: string;
    ctaText: string;
    ctaButton: string;
    /** {address} and {list} are filled in automatically */
    message: string;
    copy: string;
    copied: string;
    copyFailed: string;
    /** "ok" and "none" are passes. Anything else is a problem, with advice. {value} is filled in automatically. */
    results: Record<CheckId, Record<string, { title: string; advice?: string }>>;
    problems: Record<CheckProblem, string>;
  };
  /** Copy for the small working versions in the services section */
  tries: {
    booking: {
      intro: string;
      legend: string;
      slots: { time: string; taken?: boolean }[];
      takenLabel: string;
      book: string;
      booked: string;
      again: string;
    };
    chat: { intro: string; greeting: string; pick: string; questions: { ask: string; answer: string }[] };
    invoice: {
      intro: string;
      itemLabel: string;
      item: string;
      amountLabel: string;
      amount: string;
      rateLabel: string;
      rates: number[];
      defaultRate: number;
      before: string;
      cgst: string;
      sgst: string;
      total: string;
      note: string;
    };
    cleanup: {
      intro: string;
      columns: [string, string, string];
      rows: [string, string, string][];
      clean: string;
      reset: string;
      result: string;
    };
    expenses: {
      intro: string;
      inputLabel: string;
      example: string;
      send: string;
      saved: string;
      total: string;
      help: string;
    };
  };
  work: { heading: string; intro: string; templatesLink: string; yours: { heading: string; text: string; link: string }; liveLabel: string; caseStudyLabel: string; techLabel: string };
  products: { heading: string; intro: string; caseStudyLabel: string };
  projects: Project[];
  pricing: {
    heading: string;
    intro: string;
    from: string;
    /** "From" prices in rupees */
    tiers: { name: string; examples: string; price: number }[];
    lists: { heading: string; items: string[] }[];
  };
  process: { heading: string; steps: { title: string; text: string }[] };
  about: { heading: string; paragraphs: string[] };
  contactSection: {
    heading: string;
    intro: string;
    whatsappLabel: string;
    emailLabel: string;
    profilesLabel: string;
    pickLabel: string;
    /** Choices besides the services */
    extraOptions: string[];
    otherLabel: string;
    businessLabel: string;
    businessHint: string;
    previewLabel: string;
    /** {service} and {business} are filled in automatically */
    messageNeed: string;
    messageOther: string;
    messageBusiness: string;
    copyEmail: string;
    copied: string;
  };
  /** Shown instead of the contact section on the copy for bids */
  bidContact: { heading: string; text: string };
  templates: Template[];
  templatesPage: {
    title: string;
    description: string;
    heading: string;
    intro: string;
    nameLabel: string;
    nameHint: string;
    cityLabel: string;
    named: string;
    goodForLabel: string;
    changesLabel: string;
    priceLabel: string;
    priceAsk: string;
    openDemo: string;
    openNamed: string;
    howItWorks: string;
    pickThis: string;
    form: {
      heading: string;
      intro: string;
      pickLabel: string;
      changesLabel: string;
      changeOptions: string[];
      businessLabel: string;
      businessHint: string;
      notesLabel: string;
      notesHint: string;
      messageLabel: string;
      start: string;
      startAny: string;
      business: string;
      change: string;
      notes: string;
      whatsappLabel: string;
      emailLabel: string;
    };
    otherWays: string;
  };
  linkMaker: {
    title: string;
    heading: string;
    intro: string;
    businessLabel: string;
    cityLabel: string;
    pickLabel: string;
    emailLabel: string;
    /** {name} is filled in */
    emailSubject: string;
    phoneLabel: string;
    phoneHint: string;
    linkLabel: string;
    messageLabel: string;
    messageHint: string;
    copyLink: string;
    copyMessage: string;
    copied: string;
    openEmail: string;
    openWhatsapp: string;
    openPreview: string;
    empty: string;
    /** {inCity}, {pitch}, {name} and {link} are filled in */
    message: string;
    inCity: string;
  };
  floatingCta: string;
  caseStudyPage: { back: string; backToProducts: string; closingHeading: string; next: string };
  notFound: { heading: string; text: string; link: string };
  footer: string;
};

export const site: Site = {
  url: forBids ? "https://work.headscratch.in" : "https://headscratch.in",
  name: "HeadScratch",
  descriptor: "Custom websites, apps and tools for small businesses",
  description: `HeadScratch makes custom websites, web and mobile apps, online booking, chatbots and GST tools for small businesses${forBids ? "" : ", with clear starting prices"}.`,
  seo: {
    title: "Websites and apps for small businesses in India",
    description: forBids
      ? "Freelance web developer building fast websites, online booking, AI chatbots, GST invoice tools and custom apps for small businesses."
      : "Freelance web developer in India. Fast websites, online booking, WhatsApp ordering, AI chatbots and GST invoice tools for small businesses, from {price}.",
    jobTitle: "Freelance web and app developer",
    areaServed: ["India", "Worldwide"],
    knowsAbout: [
      "Small business websites",
      "Online booking systems",
      "Online payments with Razorpay",
      "AI chatbots",
      "GST invoicing",
      "WhatsApp ordering",
      "Search engine optimisation",
      "Website speed and accessibility",
      "Finishing apps built with Lovable, Bolt or Replit",
      "Next.js",
      "React",
      "TypeScript",
      "Flutter",
      "Supabase",
    ],
    llmsIntro:
      "HeadScratch is the name Priyanshu, a freelance web and app developer in India, works under. Priyanshu builds custom websites, online booking, AI chatbots, GST invoice tools, small automations and custom web and phone apps for small businesses such as clinics, cafés, guesthouses, shops, tutors and people with an app idea. The person who replies to a message is the person who builds the project.",
    updated: "2026-12-19",
  },
  skipLink: "Skip to content",
  newTab: "(opens in a new tab)",

  nav: forBids
    ? [
        { label: "Work", href: "/#work" },
        { label: "Services", href: "/#services" },
        { label: "Products", href: "/#products", wideOnly: true },
        { label: "Site check", href: "/check", wideOnly: true },
      ]
    : [
        { label: "Work", href: "/#work" },
        { label: "Services", href: "/#services", wideOnly: true },
        { label: "Products", href: "/#products", wideOnly: true },
        { label: "Prices", href: "/#prices" },
        { label: "Free check", href: "/check", wideOnly: true },
        { label: "Contact", href: "/#contact" },
      ],

  contact: {
    whatsapp: forBids ? "" : "+91 95558 95510",
    whatsappMessage: "Hi Priyanshu! Here’s what I need help with:",
    email: forBids ? "" : "headnscratcher@gmail.com",
    emailSubject: "A problem for HeadScratch",
    profiles: forBids ? [] : [{ label: "HeadScratch on LinkedIn", href: "https://www.linkedin.com/company/headscratch-in" }],
  },

  hero: {
    headline: ["Tell me what’s tangled.", "I’ll straighten it out."],
    intro: "HeadScratch makes custom websites, apps and tools for small businesses. I’m Priyanshu, and I build them.",
    whatsappCta: "Message me on WhatsApp",
    contactCta: "Get in touch",
    workCta: "See finished work",
    hungLabel: "Finished work",
    ask: { label: "What’s the headache?", placeholder: "People ring all day to book", button: "Send it on WhatsApp" },
  },

  services: {
    heading: "Which one sounds like you?",
    intro: "Problems small businesses run into, and what I’d build for each. Try the small versions right here.",
    tryLabel: "Try a small version",
    items: [
      {
        problem: "People look us up and find nothing but an old Facebook page.",
        name: "A website",
        answer: "A fast page with your prices, hours, directions and a WhatsApp button, made for phones first.",
        links: [{ href: "/work/kettle-and-crumb", label: "See the café demo" }],
      },
      {
        problem: "Our site is slow and falls apart on phones.",
        name: "Website fixes",
        answer: "I find what’s slowing it down or breaking it, put it right, and show you the before and after.",
        links: [{ href: "/check", label: "Check your site now, free" }],
      },
      {
        problem: "We don’t show up when people search.",
        name: "Getting found on Google",
        answer:
          "Clear page titles, proper business details and fast pages, so Google and AI search understand what you do. Nobody can promise you first place, and I won’t.",
      },
      {
        problem: "The phone rings all day with people asking for a slot.",
        name: "Online booking",
        answer: "Customers see which times are free and book one themselves, even after you’ve closed.",
        links: [{ href: "/work/ganna-dental", label: "See the dentist demo" }, { href: "/work/therapy-with-dr-adya", label: "See a real one" }],
        tryIt: "booking",
      },
      {
        problem: "I type out the same ten answers every single day.",
        name: "A question-answering chatbot",
        answer: "It replies to the usual questions using your own information, and passes the rest on to you.",
        links: [{ href: "/work/haldi-house", label: "See the guesthouse demo" }],
        tryIt: "chat",
      },
      {
        problem: "The app I made with AI almost works.",
        name: "Finishing AI-built apps",
        answer:
          "Stuck on something from Lovable, Bolt or Replit? I sort out the logins, data and errors, then help you put it live.",
        links: [{ href: "/work/mergyn", label: "See an app I built" }],
      },
      {
        problem: "Making GST invoices eats up my evenings.",
        name: "A GST invoice maker",
        answer: "Enter the items once. The tax is worked out and you get a clean invoice to send.",
        links: [{ href: "/work/laal-bahi", label: "See the full demo" }],
        tryIt: "invoice",
      },
      {
        problem: "Our customer spreadsheet is a mess.",
        name: "Spreadsheet clean-up",
        answer: "Repeats are merged, names, numbers and dates get one style, and anything doubtful is marked for you.",
        links: [{ href: "/work/dhobi-list", label: "See the full tool" }],
        tryIt: "cleanup",
      },
      {
        problem: "I check rival prices by hand, when I remember.",
        name: "Price tracking",
        answer: "Your suppliers’ or competitors’ prices, read for you every morning. You hear about it when something changes.",
        links: [{ href: "/work/butter-watch", label: "See the price tracker" }],
      },
      {
        problem: "I copy the same details from one place to another all day.",
        name: "A bot for the busywork",
        answer:
          "Form entries land in your spreadsheet by themselves. Or text a Telegram bot “diesel 800” and it’s recorded and added up.",
        links: [{ href: "/work/kahaan-gaya", label: "See the expense bot" }],
        tryIt: "expenses",
      },
      {
        problem: "What we need doesn’t exist yet.",
        name: "A custom app",
        answer: "For the web, for phones or both. Logins, dashboards and AI features, built around the way you already work.",
        links: [{ href: "/work/mergyn", label: "See a web app" }, { href: "/work/pariharak", label: "See a phone app" }],
      },
    ],
  },

  make: {
    heading: "What HeadScratch makes",
    intro: "Custom websites, apps and tools, each designed from a blank page for the business that asked.",
    items: [
      { name: "Custom websites", text: "Built around your photos, your prices and your customers, never a bought theme.", link: { href: "/work/kettle-and-crumb", label: "See a café’s" } },
      { name: "Web apps", text: "Booking systems, dashboards, staff portals. They open in a browser, so there’s nothing to install.", link: { href: "/work/mergyn", label: "See Mergyn" } },
      { name: "Mobile apps", text: "Phone apps made with Flutter, which covers both Android and iPhone.", link: { href: "/work/pariharak", label: "See Pariharak" } },
      { name: "Online shops", text: "A catalogue, a basket, and payment by UPI or card. Or simply orders on WhatsApp." },
      { name: "AI chatbots", text: "They answer from your own information and pass the rest to you.", link: { href: "/work/haldi-house", label: "See a guesthouse’s" } },
      { name: "Bots and automation", text: "Records, reminders, reports and price checks that look after themselves.", link: { href: "/work/kahaan-gaya", label: "See an expense bot" } },
      { name: "Paperwork tools", text: "GST invoices, quotations, job cards and clean customer lists.", link: { href: "/work/laal-bahi", label: "See an invoice book" } },
    ],
    looks: {
      heading: "One tailor, three ways",
      intro: "Same shop, same words. You choose how it feels.",
      pick: "Choose a look",
      names: { quiet: "Quiet", loud: "Loud", painted: "Painted sign" },
      shop: {
        name: "Teen Button",
        line: "Clothes that fit, by Friday",
        text: "Blouses, kurtas and alterations, cut and stitched in Nagpur.",
        button: "Book a fitting",
        prices: [
          ["Blouse", "₹450"],
          ["Kurta", "₹700"],
          ["Alterations", "₹80"],
        ],
      },
      note: "Teen Button is made up.",
    },
  },

  night: {
    heading: "While the shop was shut",
    intro: "What one night could look like with a few of these working for you. The night is made up. The demos are there to try.",
    items: [
      { time: "9:12 pm", text: "A patient with a sore tooth picks a free slot and books it.", link: { href: "/work/ganna-dental", label: "Ganna Dental" } },
      { time: "11:40 pm", text: "A guest asks about bringing a dog, and gets the answer from the owner’s notes.", link: { href: "/work/haldi-house", label: "Haldi House" } },
      { time: "6:00 am", text: "Three suppliers’ prices are read. Butter is cheapest at Morning Cart.", link: { href: "/work/butter-watch", label: "Butter Watch" } },
      { time: "8:30 am", text: "A polite reminder is written for the invoice that’s late.", link: { href: "/work/laal-bahi", label: "Laal Bahi" } },
      { time: "8:45 am", text: "You finish your chai, read it over and press send." },
    ],
  },

  faq: {
    heading: "Fair questions",
    items: [
      { ask: "I don’t know what I need. Is that a problem?", answer: "No. Tell me what goes wrong in a normal week, and I’ll suggest the smallest thing that would fix it." },
      { ask: "Have you done this for real businesses?", answer: "One so far: a psychologist’s site that takes bookings and payments. Two more are HeadScratch’s own products. The rest are demos for made-up businesses, and you can try every one of them." },
      { ask: "How long will it take?", answer: "It depends on what you need. You’ll get a date along with the price, before any work starts." },
      { ask: "Is it mine afterwards?", answer: "Yes, code included." },
      { ask: "Can I change things myself?", answer: "The everyday things, yes: prices, hours, photos and words. I’ll show you how." },
      { ask: "Do you work with businesses outside India?", answer: "Yes. Everything happens online." },
    ],
  },

  audiencePage: { pick: "Or see what suits", needsHeading: "What usually goes wrong", workHeading: "Try it yourself", cost: "Small jobs start at {price}. Tell me what you need and you’ll have an exact price before any work starts.", costLink: "See all prices", others: "Not you? See what suits" },

  audiences: [
    {
      slug: "clinics",
      label: "a clinic",
      title: "Fewer phone calls for your clinic",
      seoTitle: "Websites and online booking for clinics",
      description: "Online booking, reminders, payments and a clear website for clinics, dentists, physios and therapists.",
      intro: "Patients remember their appointment at eleven at night. Let them book, move and cancel by themselves, while you look after the one in the chair.",
      message: "Hi Priyanshu! I run a clinic and I’d like to talk about: ",
      needs: [
        { problem: "The phone rings while you’re with a patient.", answer: "Online booking that only offers times long enough for the treatment. It works after hours too.", link: { href: "/work/ganna-dental", label: "See the dentist demo" } },
        { problem: "People forget, and the chair stays empty.", answer: "A reminder the evening before, with a link to move the time instead of just not coming." },
        { problem: "You’d like to be paid before they arrive.", answer: "Payment online as the last step of booking.", link: { href: "/work/therapy-with-dr-adya", label: "See a real one" } },
        { problem: "Patients can’t find your timings or fees.", answer: "A fast website with your treatments, fees, hours and directions. It asks for as little private information as it can." },
      ],
      projects: ["ganna-dental", "therapy-with-dr-adya", "neem-room"],
    },
    {
      slug: "cafes",
      label: "a café or bakery",
      title: "More orders for your café, less typing",
      seoTitle: "Websites and WhatsApp ordering for cafés and bakeries",
      description: "Websites, WhatsApp ordering, price tracking and expense bots for cafés, bakeries and small restaurants.",
      intro: "Someone nearby is hungry and looking at their phone. Show them the menu, tell them you’re open, and make ordering one tap.",
      message: "Hi Priyanshu! I run a café or bakery and I’d like to talk about: ",
      needs: [
        { problem: "Your menu online is a photo from two years ago.", answer: "A one-page site with today’s menu and prices. It says whether you’re open right now.", link: { href: "/work/kettle-and-crumb", label: "See the café demo" } },
        { problem: "Delivery apps take a cut of every order.", answer: "An order button that opens WhatsApp with the message already started. No commission on those." },
        { problem: "Butter went up, and you noticed a month later.", answer: "Your suppliers’ prices checked for you, with a note when one drops.", link: { href: "/work/butter-watch", label: "See the price tracker" } },
        { problem: "The cash box never quite matches.", answer: "Text a bot what you spent. It keeps the list and adds it up.", link: { href: "/work/kahaan-gaya", label: "See the expense bot" } },
      ],
      projects: ["kettle-and-crumb", "butter-watch", "kahaan-gaya"],
    },
    {
      slug: "guesthouses",
      label: "a guesthouse",
      title: "Answer your guests while you sleep",
      seoTitle: "Chatbots and booking pages for guesthouses and homestays",
      description: "Chatbots, direct enquiries and booking pages for guesthouses, homestays and small hotels.",
      intro: "Guests write at midnight and book whoever replies first. That can be you, without staying up.",
      message: "Hi Priyanshu! I run a guesthouse and I’d like to talk about: ",
      needs: [
        { problem: "It’s the same ten questions, at all hours.", answer: "A chatbot that answers from your own notes and leaves the rest for you. It won’t invent a swimming pool.", link: { href: "/work/haldi-house", label: "See the guesthouse demo" } },
        { problem: "Enquiries arrive without dates or numbers.", answer: "A short form that asks for both, then opens WhatsApp with everything filled in." },
        { problem: "Booking sites keep a share of every stay.", answer: "Your own page where people can book directly and pay an advance.", link: { href: "/work/therapy-with-dr-adya", label: "See booking with payment" } },
        { problem: "Your photos are lovely, and nobody sees them.", answer: "A fast website with your rooms, prices, house rules and how to find you, set up so Google can read it." },
      ],
      projects: ["haldi-house", "therapy-with-dr-adya"],
    },
    {
      slug: "shops",
      label: "a shop or trade",
      title: "Get your evenings back from paperwork",
      seoTitle: "GST invoices and payment reminders for small shops",
      description: "GST invoices, payment reminders, clean customer lists and supplier price tracking for shops and traders.",
      intro: "You sell all day and do the paperwork at night. Most of it is the same few jobs again and again, and those can mostly do themselves.",
      message: "Hi Priyanshu! I run a shop and I’d like to talk about: ",
      needs: [
        { problem: "Every GST invoice means doing the sums again.", answer: "Enter the items once. The tax is worked out and the next number is ready.", link: { href: "/work/laal-bahi", label: "See the invoice book" } },
        { problem: "Asking for money is awkward.", answer: "It shows who’s late and writes a polite reminder. You read it and press send." },
        { problem: "Your customer list is really four lists.", answer: "One clean list, with nobody in it twice.", link: { href: "/work/dhobi-list", label: "Clean one now, free" } },
        { problem: "Suppliers change their prices without telling you.", answer: "The prices you buy at, checked every morning.", link: { href: "/work/butter-watch", label: "See the price tracker" } },
      ],
      projects: ["laal-bahi", "dhobi-list", "butter-watch"],
    },
    {
      slug: "classes",
      label: "a class or practice",
      title: "Fill your calendar, not your inbox",
      seoTitle: "Booking and course sites for tutors, coaches and trainers",
      description: "Booking, payments, course sites and chatbots for tutors, coaches, trainers and therapists.",
      intro: "You’re good at teaching, coaching or listening. Fixing times and chasing fees is the part you’d rather skip.",
      message: "Hi Priyanshu! I run classes or a practice and I’d like to talk about: ",
      needs: [
        { problem: "Fixing one session takes ten messages.", answer: "People see your free times, choose one and pay. You get breathing space between sessions.", link: { href: "/work/therapy-with-dr-adya", label: "See a real one" } },
        { problem: "Your course lives in a WhatsApp group.", answer: "A members’ area with lessons in order, work to hand in, and feedback.", link: { href: "/work/mergyn", label: "See Mergyn" } },
        { problem: "New students all ask the same things.", answer: "A chatbot that knows your fees, batches and rules, and passes the rest to you.", link: { href: "/work/haldi-house", label: "See the chatbot" } },
        { problem: "People can’t tell what makes you different.", answer: "A website in your own words, with who you help, what it costs and how to start." },
      ],
      projects: ["therapy-with-dr-adya", "neem-room", "mergyn"],
    },
    {
      slug: "app-ideas",
      label: "an app idea",
      title: "Take your app from almost to live",
      seoTitle: "Finish your Lovable, Bolt or Replit app",
      description: "Finishing apps built with Lovable, Bolt or Replit, and building custom web and mobile apps from scratch.",
      intro: "Maybe it’s a sketch, or maybe an AI tool built most of it and then got stuck. Either way, tell me what it should do.",
      message: "Hi Priyanshu! I have an app I’d like help with: ",
      needs: [
        { problem: "You built it with AI, and it nearly works.", answer: "I find out why, in plain words, and fix the logins, data and errors." },
        { problem: "It works on your laptop and nowhere else.", answer: "A real address, a database, and a way to put out changes without breaking it.", link: { href: "/work/mergyn", label: "See one that’s live" } },
        { problem: "You need it on people’s phones.", answer: "An app made with Flutter for Android and iPhone, and help with getting it into the stores.", link: { href: "/work/pariharak", label: "See one being built" } },
        { problem: "You want AI in it, without a surprise bill.", answer: "Answers drawn from your own information, a spending limit, and something sensible to show when the AI is down.", link: { href: "/work/haldi-house", label: "See how that works" } },
      ],
      projects: ["mergyn", "pariharak"],
    },
  ],

  addOns: {
    heading: "Already have a website? Keep it.",
    intro: "Type its address to see what’s working and what isn’t. It’s free and takes a few seconds.",
    listHeading: "Useful things I can add to it",
    items: [
      { name: "WhatsApp button or enquiry form", text: "Visitors reach you in one tap." },
      { name: "WhatsApp ordering", text: "Customers fill a basket and the order arrives as a message." },
      { name: "Booking page or chatbot", text: "Made to match the site you have." },
      { name: "Online payments", text: "Take UPI and cards on your site." },
      { name: "Google Business Profile", text: "Your hours, photos and directions set up on Google Maps." },
      { name: "Monthly care", text: "Updates, backups and small changes, so it doesn’t go stale." },
    ],
    note: forBids
      ? "What’s possible depends on how your site was made."
      : "What’s possible depends on how your site was made. Send me the link and I’ll tell you.",
  },

  check: {
    title: "Free website check-up",
    description: "Type in a web address and see 12 things that help or hurt it on Google and on phones, in plain words.",
    heading: "How’s your website doing?",
    intro: "Type in its address. I’ll mark 12 things that affect how people find it and whether they get in touch.",
    inputLabel: "Web address",
    example: "yourshop.com",
    button: "Check it",
    working: "Opening the page…",
    score: "{good} out of {total}",
    allGood: "Nothing to fix here. That’s rare.",
    fixHeading: "Worth fixing",
    goodHeading: "Already right",
    thin: "This page has very little text in its code. It may be filled in later by JavaScript, so some of these could be wrong.",
    note: "This reads one page’s code and times how fast its server answers. It can’t judge how the page looks, and it isn’t a full audit.",
    ctaHeading: "Want a hand with that?",
    ctaText: forBids
      ? "Tell me on the site where you found this link, and I’ll say which ones matter most for you."
      : "Send me the list and I’ll say which ones matter most for you, and what they’d cost.",
    ctaButton: "Send me the list on WhatsApp",
    message: "Hi Priyanshu! I checked {address} on your site. It says these are worth fixing:\n{list}\nCan you help?",
    copy: "Copy the list",
    copied: "Copied",
    copyFailed: "Couldn’t copy",
    results: {
      indexable: {
        ok: { title: "Google is allowed to show it" },
        missing: {
          title: "It tells Google to stay away",
          advice: "A “noindex” setting keeps this page out of search results. It’s often left on by accident after a site is built.",
        },
        blocked: {
          title: "Search engines are shut out",
          advice: "The site’s robots.txt file tells them not to read any page.",
        },
      },
      title: {
        ok: { title: "It has a title for search results: “{value}”" },
        missing: { title: "It has no page title", advice: "The title is the blue link people see on Google. Say what you do and where." },
      },
      description: {
        ok: { title: "It has a short description" },
        missing: {
          title: "It has no description",
          advice: "Google can show one or two lines under your link. Without your own, it picks some text from the page.",
        },
      },
      heading: {
        ok: { title: "It has a main heading" },
        missing: { title: "It has no main heading", advice: "One clear heading tells visitors and Google what the page is about." },
      },
      structured: {
        ok: { title: "It has details written for search engines" },
        missing: {
          title: "Its business details aren’t labelled for Google",
          advice: "A hidden block of code can state your name, hours, address or prices, so search engines don’t have to guess.",
        },
      },
      sitemap: {
        ok: { title: "It has a list of its pages for search engines" },
        missing: {
          title: "I couldn’t find a list of its pages",
          advice: "A sitemap helps Google find every page. It matters less on a very small site.",
        },
      },
      secure: {
        ok: { title: "It opens securely" },
        missing: { title: "It isn’t secure", advice: "Browsers label it “Not secure”, which puts people off. The certificate that fixes this is usually free." },
      },
      viewport: {
        ok: { title: "It’s set up for phones" },
        missing: { title: "It isn’t set up for phones", advice: "Phones will show a shrunken version of the desktop page, so people have to pinch and zoom." },
      },
      speed: {
        ok: { title: "Its server answers quickly ({value})" },
        slow: { title: "Its server is slow to answer ({value})", advice: "That’s the wait before anything can appear. Under one second is a good target." },
      },
      images: {
        ok: { title: "Its pictures have descriptions" },
        none: { title: "It has no pictures that need describing" },
        missing: {
          title: "{value} pictures have no description",
          advice: "Visitors using a screen reader aren’t told what these show, and Google has to guess.",
        },
      },
      contact: {
        ok: { title: "People can get in touch from this page" },
        missing: {
          title: "I couldn’t find a quick way to get in touch",
          advice: "There’s no call, WhatsApp or email link, and no form, on this page. On a phone, one tap should be enough.",
        },
      },
      share: {
        ok: { title: "It shows a preview when shared" },
        missing: {
          title: "It may look bare when shared",
          advice: "Links sent on WhatsApp or Facebook should show a picture and a title. This page is missing one or both.",
        },
      },
    },
    problems: {
      invalid: "That doesn’t look like a web address. Try something like yourshop.com.",
      notfound: "There’s no website at that address. Check the spelling.",
      timeout: "The site took more than ten seconds, so I stopped waiting. That’s worth fixing on its own.",
      certificate: "The site’s security certificate has a problem, so browsers will warn people away. That’s the first thing to fix.",
      refused: "The site didn’t answer. It may be down at the moment.",
      private: "That address isn’t on the public internet, so I can’t open it.",
      redirects: "The site keeps sending visitors in circles, so the page never opens.",
      blocked: "The site turns automatic checks away, so I can’t mark it from here. That doesn’t mean anything’s wrong.",
      broken: "That page gives an error. Check the address, or try the home page.",
      notpage: "That address is a file, not a web page. Try the home page.",
      busy: "That’s a lot of checks in one go. Wait a minute, then try again.",
    },
  },

  tries: {
    booking: {
      intro: "A pretend clinic, tomorrow morning. Pick a time.",
      legend: "Times tomorrow",
      slots: [
        { time: "10:00" },
        { time: "10:30", taken: true },
        { time: "11:00" },
        { time: "11:30" },
        { time: "12:00", taken: true },
        { time: "12:30" },
      ],
      takenLabel: "taken",
      book: "Book this time",
      booked: "Booked for {time} tomorrow. In a real one, you’d both get a message and nobody else could take this slot.",
      again: "Start again",
    },
    chat: {
      intro: "A pretend salon’s chatbot. Ask it something.",
      greeting: "Hi! What would you like to know?",
      pick: "Questions to ask",
      questions: [
        { ask: "Are you open on Sunday?", answer: "Yes, 10 am to 6 pm on Sundays. We’re closed on Tuesdays." },
        { ask: "How much is a haircut?", answer: "Haircuts start at ₹250. Adding a wash is ₹100 more." },
        {
          ask: "Can you do bridal make-up in Nashik?",
          answer: "I’m not sure about that one, so I’ve passed it to the owner. They’ll reply to you here.",
        },
      ],
    },
    invoice: {
      intro: "Change the amount and the tax works itself out.",
      itemLabel: "Item",
      item: "Cotton kurta",
      amountLabel: "Price before tax (₹)",
      amount: "1200",
      rateLabel: "GST rate",
      rates: [5, 18, 40],
      defaultRate: 5,
      before: "Before tax",
      cgst: "CGST",
      sgst: "SGST",
      total: "Total",
      note: "Shown for a sale within one state. The full demo handles other states too.",
    },
    cleanup: {
      intro: "Five untidy rows, with repeats. Press the button.",
      columns: ["Customer", "City", "Amount"],
      rows: [
        ["ravi traders", "PUNE", "1200"],
        ["Ravi Traders ", "pune", "₹1,200"],
        ["MEENA STORES", " mumbai", "Rs 850"],
        ["Meena stores", "Mumbai", "850/-"],
        ["shah & sons", "nashik ", "2,400"],
      ],
      clean: "Clean it up",
      reset: "Make it messy again",
      result: "{before} rows became {after}. Repeats are gone and everything is written the same way.",
    },
    expenses: {
      intro: "Type what you spent, like you would in a chat.",
      inputLabel: "Your message",
      example: "diesel 800",
      send: "Send",
      saved: "Saved: {item}, {amount}",
      total: "Total so far: {amount}",
      help: "Add a number so I know how much, like “diesel 800”.",
    },
  },

  work: {
    heading: "Finished work to try",
    intro: "Open them on your phone. That’s where most of your customers will be.",
    templatesLink: "Start from one of these demos",
    liveLabel: "Open the live site",
    caseStudyLabel: "Read the case study",
    techLabel: "Built with",
    yours: {
      heading: "This space is yours",
      text: forBids ? "Tell me what’s tangled, on the site where you found this link." : "Tell me what’s tangled and I’ll tell you what I’d make.",
      link: forBids ? "See what I can make" : "Start a message",
    },
  },

  products: {
    heading: "HeadScratch makes its own products too",
    intro: "Alongside client work, I build my own. What they teach me goes into what I build for you.",
    caseStudyLabel: "More about {name}",
  },

  projects: [
    {
      slug: "therapy-with-dr-adya",
      name: "Therapy with Dr. Adya",
      kind: "Website and online booking",
      label: "Real project for a psychologist",
      onLine: true,
      summary:
        "A site for a psychologist’s practice, with booking built in. Clients pick a type of session, choose a free day and time, and pay online. The practice can change its own words, prices and photos without calling me.",
      tech: "Next.js and Razorpay",
      liveUrl: "https://www.therapywithdradya.com",
      desktop: {
        src: adyaDesktop,
        alt: "The booking page on a laptop: four steps across the top, and session types with their length and price",
      },
      phone: {
        src: adyaPhone,
        alt: "The sessions page on a phone, showing a 30-minute session for ₹1,000 with a button to book it",
      },
      caseStudy: {
        title: "Online booking for a psychologist",
        description: "How a psychologist’s website lets clients choose a session, pick a time and pay online.",
        notice: "This is a real practice. Therapy is private, so everything shown here comes from the site’s public pages.",
        intro:
          "Someone looking for a therapist may have taken weeks to get this far. The site has to feel calm, answer their questions, and let them book without having to phone anyone.",
        sidePhoto: {
          src: adyaPhoneTimes,
          alt: "Choosing a day and a start time on a phone, with days in a row and half-hour times below",
        },
        sections: [
          {
            heading: "Booking in four steps",
            paragraphs: [
              "Choose a session, choose a time, add your details, confirm and pay. The price and length of each session are shown at the first step, so nothing comes as a surprise.",
            ],
          },
          {
            heading: "What it does for the practice",
            points: [
              {
                title: "One client per slot",
                text: "A time is held while someone pays, and the system is built to refuse a second booking for it. If they give up, the time becomes free again.",
              },
              {
                title: "Breathing space between sessions",
                text: "Fifteen minutes are kept clear after every appointment. Times outside working hours aren’t offered.",
              },
              {
                title: "Payment with the booking",
                text: "The fee is paid online through Razorpay as the last step, so there’s no chasing afterwards.",
              },
              {
                title: "Changes without a developer",
                text: "A private admin page covers the words, prices, photos, events and reviews.",
              },
            ],
          },
          {
            heading: "Care with a sensitive subject",
            paragraphs: [
              "The booking page says clearly that the practice doesn’t handle emergencies, and gives the numbers that do. Privacy and cancellation terms are in plain language and easy to find.",
            ],
          },
        ],
        scores: {
          heading: "Quick to load",
          intro: "Scores out of 100 from Lighthouse, Google’s free website test.",
          columns: ["Test", "Phone", "Laptop"],
          rows: [
            ["Speed", 98, 100],
            ["Accessibility", 100, 100],
            ["Best practices", 100, 100],
            ["Search engine basics", 100, 100],
          ],
          note: "Home page, measured on 16 December 2026. Phone speed is the middle of five runs, which ranged from 72 to 99.",
        },
        closing:
          "The same kind of booking works for a clinic, salon, tutor, consultant or anyone who sells their time.",
      },
    },
    {
      slug: "haldi-house",
      name: "Haldi House",
      kind: "A chatbot for a guesthouse",
      label: "Demo project for a made-up guesthouse",
      onLine: true,
      summary:
        "Guests ask about the dog, the train and the cold at midnight. It answers from the owner’s own notes and says which note it used. If the notes don’t cover it, it says so and leaves the question for the owner.",
      tech: "Next.js and Claude",
      liveUrl: demo("https://haldi-house.vercel.app"),
      desktop: {
        src: haldiDesktop,
        alt: "Haldi House on a laptop: a yellow wall with a purple window holding the chat, beside the owner’s notes",
      },
      phone: { src: haldiPhone, alt: "The chatbot on a phone, answering a question about bringing a dog" },
      caseStudy: {
        title: "A chatbot that knows when to say “I’m not sure”",
        description: "A guesthouse chatbot that answers from the owner’s notes and passes on what it doesn’t know.",
        notice:
          "This is a demo project. Haldi House, its owner Meera and its prices are made up. The AI part is built and tested but switched off on the public demo for now, so it picks the closest note by matching words, and says so.",
        intro:
          "Guests ask a guesthouse the same ten questions, often at midnight, and book whoever replies first. Most chatbots answer fast but make things up, and then the owner has to honour a promise nobody made.",
        sidePhoto: {
          src: haldiPhoneUnsure,
          alt: "Asked about a swimming pool, the chatbot says it isn’t sure and has left the question for Meera",
        },
        sections: [
          {
            heading: "What it does for the owner",
            points: [
              { title: "Answers from your notes only", text: "The notes are plain sentences on one page. Change a price there and the next guest gets the new one." },
              { title: "Shows where an answer came from", text: "Each reply names the note it used, so it’s easy to check." },
              { title: "Admits when it doesn’t know", text: "Ask about a swimming pool and it won’t guess. The question waits for Meera." },
              { title: "Learns from one reply", text: "Meera’s answer becomes a note, so nobody has to ask twice." },
              { title: "Keeps going without AI", text: "If the AI service is down, it finds the closest note and shows that instead." },
            ],
          },
          {
            heading: "Why it looks this way",
            paragraphs: [
              "The page is the house’s yellow wall and the chat is its window, with shutters that open when you arrive. Guests leave a question on the sill, the way they might call up to a neighbour.",
            ],
          },
          {
            heading: "What a real version would add",
            paragraphs: [
              "Your own notes, your look, and a message to your phone when a question is waiting. It can sit on your website or answer on WhatsApp, with a monthly spending limit so the AI bill can’t surprise you.",
            ],
          },
        ],
        closing: "The same chatbot suits a clinic, a school, a shop or anyone who types the same answers every day.",
      },
    },
    {
      slug: "ganna-dental",
      name: "Ganna Dental",
      kind: "Online booking for a clinic",
      label: "Demo project for a made-up dentist",
      summary:
        "Patients book by picking a tooth. Upper teeth are mornings, lower teeth are evenings, gaps are taken, and your choice turns gold. The front desk sees the same day from the other side.",
      tech: "Next.js, TypeScript and Tailwind CSS",
      liveUrl: demo("https://ganna-dental.vercel.app"),
      desktop: {
        src: gannaDesktop,
        alt: "Ganna Dental on a laptop: choose a treatment and a day, then a free tooth in a drawing of a mouth",
      },
      phone: { src: gannaPhone, alt: "Booking on a phone, with three gold teeth marking a 45-minute filling at 7:45 in the evening" },
      caseStudy: {
        title: "Booking a dentist by picking a tooth",
        description: "Online booking for a small clinic, with a front desk view and reminders ready to send.",
        notice: "This is a demo project. The clinic, its dentist and its patients are made up. What you type stays in your own browser.",
        intro:
          "A small clinic runs on one phone and one paper diary. Calls come in while the dentist is working, and nobody answers at night, when most people remember their tooth.",
        sidePhoto: { src: gannaPhoneDesk, alt: "The front desk view on a phone, with booked times shown as green teeth" },
        sections: [
          {
            heading: "What it does for the clinic",
            points: [
              { title: "Patients book by themselves", text: "They choose what they need, a day and a free time, at any hour." },
              { title: "Only times that fit", text: "A filling needs three slots in a row, so it won’t offer a gap that’s too short." },
              { title: "Plans can change", text: "Patients can move or cancel on their own, and the old time opens up for someone else." },
              { title: "The desk sees the whole day", text: "Who’s coming, who’s waiting and who didn’t turn up. Staff can add people who phoned and keep time free for lunch." },
              { title: "Reminders ready to send", text: "One tap opens WhatsApp with the message written." },
            ],
          },
          {
            heading: "Why it looks this way",
            paragraphs: [
              "An adult has sixteen upper teeth and sixteen lower ones. The clinic has sixteen slots in the morning and sixteen in the evening. People remember it, and it still reads as a plain list of times for anyone using a screen reader.",
            ],
          },
          {
            heading: "What a real version would add",
            paragraphs: [
              "One shared diary for every device, a login for staff, and reminders that go out by themselves the evening before. It could also take a small deposit.",
            ],
          },
        ],
        closing: "The same system suits salons, tutors, physios, photographers and anyone else who sells their time.",
      },
    },
    {
      slug: "neem-room",
      name: "Neem Room",
      kind: "Paid online booking for a practice",
      label: "Demo project for a made-up counsellor",
      summary:
        "A website for a one-person practice where clients book and pay in one go. They pick a session, a free day and a time, then add their details. Try it right up to the payment step: in this demo nothing is charged.",
      tech: "Next.js, Clerk, Supabase and Razorpay",
      liveUrl: demo("https://neem-room.vercel.app"),
      desktop: {
        src: neemDesktop,
        alt: "Neem Room on a laptop: four booking steps across the top, two sessions with their prices, and a summary of the booking on the right",
      },
      phone: { src: neemPhone, alt: "The Neem Room home page on a phone, with a neem branch behind the heading and a button to book a session" },
      caseStudy: {
        title: "Paid booking for a counsellor",
        description: "A booking site for a one-person practice: clients choose a session and a time, and pay when they book.",
        notice: "This is a demo project. Neem Room and its counsellor are made up, and bookings and payments are switched off.",
        intro:
          "A counsellor, coach or tutor sells an hour at a time. Every booking by phone means a call missed during a session, and every unpaid booking is an hour that may go empty.",
        sidePhoto: { src: neemPhoneTimes, alt: "Choosing a time on a phone: a row of days, then half-hour start times, with 11 am picked" },
        sections: [
          {
            heading: "What it does for the practice",
            points: [
              { title: "Clients book and pay together", text: "The fee is paid online as the last step, so a booked hour is a paid hour." },
              { title: "One client per slot", text: "A time is held while someone pays. If they give up, it becomes free again." },
              { title: "Only times that fit", text: "Working hours, breaks and a gap between sessions are kept. With Google Calendar connected, anything already in the diary is skipped too." },
              { title: "Clients see their own bookings", text: "They sign in to see what’s coming up, and the practice sees every booking on a private page." },
              { title: "Changes without a developer", text: "Words, prices, photos, events and reviews are edited from that private page." },
            ],
          },
          {
            heading: "Where it comes from",
            paragraphs: [
              "It runs on the same booking system as the psychologist’s site in my work, with a new look and every detail of that practice taken out. So it’s been used for real, not just built for show.",
            ],
          },
          {
            heading: "What your version would have",
            paragraphs: [
              "Your sessions, prices, photos and words. Payments into your own Razorpay account, your Google Calendar kept in step, and an email to you and your client for every booking.",
            ],
          },
        ],
        closing: "The same booking suits counsellors, coaches, tutors, consultants and anyone who sells an hour of their time.",
      },
    },
    {
      slug: "laal-bahi",
      name: "Laal Bahi",
      kind: "GST invoices and payment reminders",
      label: "Demo project for a made-up shop",
      summary:
        "An invoice book for a small handloom shop. It opens on who owes money, works out the GST, and writes the WhatsApp reminder for you. Try it: make an invoice, mark one as paid, or download the month for an accountant.",
      tech: "Next.js, TypeScript and Tailwind CSS",
      liveUrl: demo("https://laal-bahi.vercel.app"),
      desktop: {
        src: bahiDesktop,
        alt: "Laal Bahi on a laptop: ₹76,839 to collect, above a list of unpaid invoices with red stubs for late ones and yellow for the rest",
      },
      phone: {
        src: bahiPhone,
        alt: "The same list of unpaid invoices on a phone, each with a button to send a reminder",
      },
      caseStudy: {
        title: "GST invoices without the evening paperwork",
        description: "How a small shop can make GST invoices, see who owes money and send reminders on WhatsApp.",
        notice:
          "This is a demo project. The shop, Mithu & Daughters, and all its customers are made up. Anything you type stays in your own browser.",
        intro:
          "A small shop sells all day and does its paperwork at night. Each invoice means working out the tax, finding the next number and typing the same details again. Then someone has to remember who hasn’t paid, and find a polite way to ask.",
        sidePhoto: {
          src: bahiPhoneRemind,
          alt: "Writing a reminder on a phone, with a choice of friendly, firm or Hindi and a button to open WhatsApp",
        },
        sections: [
          {
            heading: "It opens on who owes you money",
            paragraphs: [
              "The first screen shows the total to collect, how much of it is late, and the oldest unpaid bill first.",
            ],
          },
          {
            heading: "What it does for the shop",
            points: [
              {
                title: "Tax that works itself out",
                text: "Pick the customer’s state and it chooses between CGST and SGST, or IGST. One invoice can mix rates, and prices can already include GST.",
              },
              {
                title: "Reminders already written",
                text: "Choose friendly, firm or Hindi and change the words if you like. It opens in WhatsApp, and nothing goes out until you press send.",
              },
              {
                title: "Mistakes caught early",
                text: "It spots a mistyped GSTIN, a repeated invoice number, or an address missing from a large sale.",
              },
              {
                title: "One file for the accountant",
                text: "Pick a month and download the figures for Excel.",
              },
            ],
          },
          {
            heading: "Why it looks this way",
            paragraphs: [
              "Many Indian shops kept their accounts in a bahi, a red cloth book with white stitching, beside a bill book with coloured copies. The app borrows both. Late bills have red stubs, waiting ones are yellow, and paid invoices get a rubber stamp.",
            ],
          },
          {
            heading: "What a real version would add",
            paragraphs: [
              "A login, a shared database so several people can use it, backups, and whatever your accountant needs, such as credit notes or part payments. Your accountant should check the tax settings before the first real invoice.",
            ],
          },
        ],
        scores: {
          heading: "Quick to load",
          intro: "Scores out of 100 from Lighthouse, Google’s free website test.",
          columns: ["Test", "Phone", "Laptop"],
          rows: [
            ["Speed", 93, 100],
            ["Accessibility", 100, 100],
            ["Best practices", 100, 100],
            ["Search engine basics", 100, 100],
          ],
          note: "First screen, measured on 16 December 2026. Phone speed is the middle of five runs, which ranged from 82 to 96.",
        },
        closing: "The same idea works for quotations, delivery notes, job cards or any paperwork you fill in again and again.",
      },
    },
    {
      slug: "butter-watch",
      name: "Butter Watch",
      kind: "A price tracker",
      label: "Demo project for a made-up bakery",
      onLine: true,
      summary:
        "It reads the price of butter, flour and eggs off three shops’ pages and says who’s cheapest today. Each price is a stick of butter, and the slice cut off the end is what you’d save. Paste a link to a real product and it tries that too.",
      tech: "Next.js, TypeScript and htmlparser2",
      liveUrl: demo("https://butter-watch.vercel.app"),
      desktop: {
        src: butterDesktop,
        alt: "Butter Watch on a laptop: three shops’ butter prices drawn as sticks of butter, cheapest first",
      },
      phone: { src: butterPhone, alt: "The same three prices on a phone, with the cheapest shop marked" },
      caseStudy: {
        title: "Buy on the right day, from the right shop",
        description: "A price tracker that reads shop pages, shows how prices moved and says when to buy.",
        notice: "This is a demo project. The bakery, the three shops and their prices are made up. The price reading is real.",
        intro:
          "A bakery buys butter every week. The price moves, the shops take turns being cheapest, and nobody has time to open three websites each morning. So they order from the usual place and find out at the end of the month.",
        sidePhoto: { src: butterPhoneChart, alt: "Ninety days of butter prices at three shops on a phone, with the baker’s target price as a dashed line" },
        sections: [
          {
            heading: "What it does for the baker",
            points: [
              { title: "One look says where to buy", text: "Pick an item and the three shops line up, cheapest first." },
              { title: "It shows what that’s worth", text: "Type in how much you buy and it works out the saving for a month." },
              { title: "It waits for your price", text: "Say “tell me at ₹270” and it tells you when a shop gets there." },
              { title: "It remembers", text: "Ninety days of prices show whether today’s offer is really one." },
            ],
          },
          {
            heading: "Reading prices politely",
            paragraphs: [
              "Every shop writes its prices differently, so the tracker looks in the most dependable places first and says when it isn’t sure. It follows each shop’s rules for robots. Where a shop has an official price feed, a real tracker would use that.",
            ],
          },
          {
            heading: "What a real version would add",
            paragraphs: ["A check every morning, a message when something hits your price, and a history that keeps growing."],
          },
        ],
        closing: "It can watch what you buy, what your competitors charge, or whether your own products are priced right on a marketplace.",
      },
    },
    {
      slug: "kettle-and-crumb",
      name: "Kettle & Crumb",
      kind: "Café website",
      label: "Demo project for a made-up café",
      onLine: true,
      summary:
        "A one-page site for an Irani-style café in Pune. The menu reads like a painted price board, the page knows whether the café is open right now, and ordering starts with one tap on WhatsApp.",
      tech: "Next.js, TypeScript and Tailwind CSS",
      liveUrl: demo("https://kettle-and-crumb-fawn.vercel.app"),
      desktop: {
        src: kettleDesktop,
        alt: "Kettle & Crumb home page on a laptop, with the headline “The kettle’s on, the bun maska’s warm” beside a photo of chai being poured",
      },
      phone: {
        src: kettlePhone,
        alt: "The same Kettle & Crumb home page on a phone",
      },
      caseStudy: {
        title: "A website for Kettle & Crumb",
        description: "How a one-page café website answers customers’ questions and takes orders on WhatsApp.",
        notice:
          "This is a demo project. Kettle & Crumb is a made-up café, and its menu, prices, phone number and address are placeholders.",
        intro:
          "I built it to show what a site for a small café, bakery or shop can look like and do. Customers of a place like this arrive from Instagram, a friend’s WhatsApp message or Google Maps, usually on a phone and already nearby.",
        sidePhoto: {
          src: kettlePhoneMenu,
          alt: "Kettle & Crumb’s menu on a phone, styled as a teal price board with yellow rupee prices and tabs for each section",
        },
        sections: [
          {
            heading: "Four questions to answer fast",
            paragraphs: [
              "What do they serve, and what does it cost? Are they open right now? Where are they? How do I order? Everything on the page is there to answer one of those.",
            ],
          },
          {
            heading: "What it does for the café",
            points: [
              {
                title: "Orders start with one tap",
                text: "Every order button opens WhatsApp with the message already started. There’s no app to download and no commission to a delivery platform.",
              },
              {
                title: "Open now, in plain words",
                text: "The page says “Open now, until 10:00 pm” or tells you when it next opens. It uses Pune time, so it’s right from any city.",
              },
              {
                title: "A menu made for phones",
                text: "Three tabs instead of one long scroll, prices in rupees, and the familiar green or brown mark on every item.",
              },
              {
                title: "Directions in one tap",
                text: "The address and opening hours sit next to a button that opens Google Maps.",
              },
            ],
          },
          {
            heading: "Why it looks this way",
            paragraphs: [
              "Pune’s old Irani cafés have a look people recognise: checkered floors, arched windows and hand-painted price boards. The site borrows from those, so it feels like a particular place and not a template.",
            ],
          },
          {
            heading: "Easy to keep up to date",
            paragraphs: [
              "Every word, price, opening time and photo lives in one file. Changing the price of a bun maska is a small edit, not a redesign.",
            ],
          },
        ],
        scores: {
          heading: "Quick to load",
          intro: "Scores out of 100 from Lighthouse, Google’s free website test.",
          columns: ["Test", "Phone", "Laptop"],
          rows: [
            ["Speed", 98, 100],
            ["Accessibility", 100, 100],
            ["Best practices", 100, 100],
            ["Search engine basics", 100, 100],
          ],
          note: "Measured on 7 December 2026. Scores vary a little from run to run.",
        },
        closing:
          "The same approach works for a bakery, salon, clinic or any local business whose customers find it on their phones.",
      },
    },
    {
      slug: "kahaan-gaya",
      name: "Kahaan Gaya",
      kind: "An expense bot for Telegram",
      label: "Demo project for a made-up home baker",
      summary:
        "The name means “where did it go?” Text it “450 petrol” or “chai 20, samosa 30” and it’s written down, sorted and added up. Ask “how much on travel?” and it tells you. Accountants get a spreadsheet.",
      tech: "Next.js, TypeScript and the Telegram Bot API",
      liveUrl: demo("https://kahaan-gaya.vercel.app"),
      desktop: {
        src: kahaanDesktop,
        alt: "Kahaan Gaya on a laptop: a chat beside a metal rack of coloured tickets, one pad for each kind of spending",
      },
      phone: { src: kahaanPhone, alt: "The chat on a phone: “450 petrol” answered with “Got it: Petrol, ₹450 (Travel)”" },
      caseStudy: {
        title: "An expense book you text",
        description: "A Telegram bot that writes down what a small business spends and answers questions about it.",
        notice:
          "This is a demo project. The home baker and the spending are made up. The web page runs the same code as the Telegram bot, which isn’t open to the public yet.",
        intro:
          "A home baker buys flour, pays the helper, takes an auto, and means to write it all down later. Later never comes. At the end of the month there’s less money than there should be.",
        sidePhoto: { src: kahaanPhoneRack, alt: "The ticket rack on a phone, with the month’s spending in six coloured pads" },
        sections: [
          {
            heading: "What it does",
            points: [
              { title: "You text it like a friend", text: "It works out the amount, the day and the kind of spending, even from “kal 500 sabzi”." },
              { title: "It answers questions", text: "“How much on travel?” or just “month”." },
              { title: "Mistakes are easy to fix", text: "Send “undo”." },
              { title: "The accountant gets a spreadsheet", text: "Send “export”." },
            ],
          },
          {
            heading: "Why a chat and not an app",
            paragraphs: [
              "People already have a chat open. An accounts app has to be found, opened, signed into and filled in, and that’s why it gets skipped. Here the list lives in a pinned message in the person’s own chat, so there’s nothing to sign up for.",
            ],
          },
          {
            heading: "What a real version would add",
            paragraphs: ["Several people on one list, photos of bills, months of history and a link to your accounting software."],
          },
        ],
        closing: "The same idea works for daily sales from each branch, staff attendance, stock counts or orders.",
      },
    },
    {
      slug: "dhobi-list",
      name: "Dhobi List",
      kind: "A spreadsheet cleaner, free to use",
      label: "Demo project, and a free tool",
      summary:
        "Paste a messy customer list. It comes back with one style of name, phone number and date, and nobody in it twice. You see every change, and it never leaves your browser.",
      tech: "Next.js, TypeScript and Tailwind CSS",
      liveUrl: demo("https://dhobi-list.vercel.app"),
      desktop: {
        src: dhobiDesktop,
        alt: "Dhobi List on a laptop: a cleaned customer list with the old values crossed out and doubtful cells in yellow",
      },
      phone: { src: dhobiPhone, alt: "Dhobi List on a phone, with the headline “Put your list in the wash”" },
      caseStudy: {
        title: "A messy spreadsheet, washed",
        description: "A free tool that tidies customer lists, finds people entered twice and shows every change.",
        notice: "This is a demo project that’s also a free tool. The sample shop and its customers are made up, but it works on a real list.",
        intro:
          "Every small business has the spreadsheet. Three people typed into it over four years. Meera is in it twice, once in capitals. You can’t send one message to everybody until someone spends a weekend fixing it.",
        sidePhoto: { src: dhobiPhoneClean, alt: "The cleaned list on a phone, with one row marked as merged into another" },
        sections: [
          {
            heading: "What it does",
            points: [
              { title: "Paste it and it’s done", text: "A list of 20,000 rows took under a second in testing." },
              { title: "It finds people entered twice", text: "“M. Chauhan” and “MEERA CHAUHAN” with the same number become one row. Two people who share a family phone don’t." },
              { title: "It doesn’t guess", text: "30 February isn’t a date, so it’s marked for you to check." },
              { title: "Your list stays with you", text: "It’s cleaned inside your own browser and never uploaded." },
            ],
          },
          {
            heading: "Why it looks this way",
            paragraphs: [
              "A dhobi washes clothes for a living, and a dhobi list is the note that goes with the bundle. The settings are a care label, and turning one off crosses out its symbol, the way “do not iron” looks on a shirt.",
            ],
          },
          {
            heading: "What a paid job would add",
            paragraphs: [
              "Your own rules, such as sizes or product codes. Files that arrive every week and clean themselves. Or a list reshaped into exactly what your new software accepts.",
            ],
          },
        ],
        closing: "If the same file needs fixing every week, it can fix itself.",
      },
    },
    {
      slug: "mergyn",
      name: "Mergyn",
      kind: "For people learning to code",
      label: "A HeadScratch product",
      product: { status: "Live" },
      summary:
        "Learn by building, not by watching. Pick a track, build the project, send in your code and get it scored with written feedback. Then take on real problems from open-source projects, and share a profile that shows your work.",
      tech: "Next.js, Express, MongoDB, Postgres and Redis",
      liveUrl: "https://mergyn.vercel.app",
      desktop: {
        src: mergynDesktop,
        alt: "Mergyn’s home page on a laptop, with the headline “Build Real Skills. Prove Them Publicly.” above a sample code review",
      },
      phone: {
        src: mergynPhone,
        alt: "The same Mergyn home page on a phone",
      },
      caseStudy: {
        title: "Mergyn, a place to learn by building",
        description: "A learning platform with scored projects, AI feedback and a guide to any GitHub project.",
        notice:
          "This is HeadScratch’s own product, not client work. The scores in the pictures are samples, and you need an account to see past the home page.",
        intro:
          "Watching tutorials feels like progress until you have to build something. Mergyn gives learners projects to build, then tells them what’s good and what to fix.",
        sidePhoto: {
          src: mergynPhoneReview,
          alt: "A sample review on a phone, with scores for code quality, architecture, readability, requirements and originality",
        },
        sections: [
          {
            heading: "What’s inside",
            points: [
              {
                title: "Projects in order",
                text: "Learning tracks go from easy to hard, with the resources needed for each step.",
              },
              {
                title: "Feedback on every project",
                text: "Automatic checks measure the code itself, then AI reviews it. Learners get five scores and a written explanation.",
              },
              {
                title: "Real problems to solve",
                text: "Contests use open issues from real open-source projects, with a leaderboard.",
              },
              {
                title: "A guide to any GitHub project",
                text: "Load a project, browse its files and ask an AI guide what the code does.",
              },
              {
                title: "A page to show employers",
                text: "Each learner gets a public profile backed by the work they’ve had scored.",
              },
            ],
          },
          {
            heading: "Why it matters for your business",
            paragraphs: [
              "You probably don’t need a coding school. But the same parts sit behind a staff portal, a members’ area, a course site or a tool that reads documents and answers questions about them.",
            ],
          },
          {
            heading: "For the technically curious",
            paragraphs: [
              "The site is built with Next.js and the server with Express. MongoDB and Postgres hold the data, and a Redis queue handles scoring in the background. If no AI service is available, a review says so instead of inventing a score.",
            ],
          },
        ],
        closing: "If you need logins, a dashboard or AI that works with your own information, tell me what it should do.",
      },
    },
    {
      slug: "pariharak",
      name: "Pariharak",
      kind: "An Android app for thinking things through",
      label: "A HeadScratch product",
      product: { status: "Being built, not on Google Play yet" },
      summary:
        "Write down what’s troubling you, and one calm teacher answers in plain words. It draws on the Gita, the Buddha, the Stoics and other old traditions, and leaves you with something small to do today.",
      tech: "Flutter and Supabase",
      phone: {
        src: pariharakPhone,
        alt: "Pariharak on a phone: someone says they feel left behind by Instagram, and the answer begins with the Gita, the Buddha and Marcus Aurelius",
      },
      phone2: {
        src: pariharakPhonePractice,
        alt: "The end of the same answer, with a five-minute practice for today and buttons to copy or save it",
      },
      caseStudy: {
        title: "Pariharak, old wisdom for today’s problems",
        description: "An Android app where one calm teacher answers life’s problems using the Gita, the Buddha, the Stoics and more.",
        notice:
          "This is HeadScratch’s own product and it’s still being built, so you can’t download it yet. It’s for reflection. It isn’t therapy or medical advice. The answer in the pictures is a real one, from one of its test questions.",
        intro:
          "When something’s bothering you, the advice online is either a slogan or a three-hour lecture. People have been thinking about the same troubles for thousands of years. Pariharak makes that easy to reach at eleven at night.",
        sidePhoto: {
          src: pariharakPhoneHelp,
          alt: "The screen headed “You are not alone”, with the free Tele-MANAS helpline number for India and a link for other countries",
        },
        sections: [
          {
            heading: "What makes it different",
            points: [
              {
                title: "One voice, many traditions",
                text: "You don’t get a panel of characters. One teacher brings together the Gita, the Buddha, the Stoics, Western philosophy and psychology, and says whose idea is whose.",
              },
              {
                title: "It never plays God",
                text: "It won’t pretend to be Krishna, the Buddha or anyone else. It explains their ideas in its own words.",
              },
              {
                title: "It ends with something to do",
                text: "The aim is one small practice for today, so you leave with more than a nice thought.",
              },
              {
                title: "Save what helps",
                text: "Keep an answer on your phone and come back to it.",
              },
            ],
          },
          {
            heading: "Safety comes first",
            paragraphs: [
              "If someone writes that they might be in danger, the app doesn’t answer with philosophy. It shows free helplines instead. That check runs on the phone before anything is sent, and again on the server.",
            ],
          },
          {
            heading: "A library it’s allowed to use",
            paragraphs: [
              "Its library holds 15 older works whose copyright has ended, checked for both India and the US and split into 4,880 short passages. For thinkers still in copyright, it uses notes written specially for the app.",
            ],
          },
          {
            heading: "Where it stands",
            paragraphs: [
              "Asking, answering, saving and the safety check work today. Next come linking the library to every answer, a daily reflection, and testing before it goes on Google Play.",
            ],
          },
        ],
        closing:
          "The same parts suit an app that answers from your own handbook, course or product guide. Tell me what it should know.",
      },
    },
  ],

  pricing: {
    heading: "What it costs",
    intro: "These are starting prices. Tell me what you need and you’ll have an exact price before any work starts.",
    from: "from",
    tiers: [
      { name: "Small", examples: "A one-page site, or a small add-on like a WhatsApp button or a speed fix", price: 5000 },
      { name: "Medium", examples: "A site with several pages, online booking, or an invoice tool", price: 15000 },
      { name: "Large", examples: "An AI chatbot, or a custom app with logins", price: 40000 },
    ],
    lists: [
      {
        heading: "What makes it cost more",
        items: ["Logins for staff or customers", "Online payments", "AI features", "Moving old records across"],
      },
      {
        heading: "What you pay separately",
        items: ["Your domain name", "Hosting, if the site outgrows a free plan", "Payment, message or AI fees charged by those services"],
      },
    ],
  },

  process: {
    heading: "How it goes",
    steps: [
      { title: "You message me", text: forBids ? "Describe the problem in your own words. No technical terms needed." : "Describe the problem in your own words. A voice note is fine." },
      {
        title: "We agree a plan",
        text: "I tell you what I’d build, what it costs and how long it takes, before any work starts.",
      },
      { title: "I build it", text: "You get a private link to try on your own phone, and we fix what isn’t right." },
      { title: "It’s yours", text: "I put it live and show you how to change the things you’ll want to change." },
    ],
  },

  about: {
    heading: "Who you’ll be talking to",
    paragraphs: [
      "Me, Priyanshu. HeadScratch is the name I work under, so the person who replies to your message is the person who builds your project.",
      "Some of the work here is real and some is a demo for a made-up business. Each one says which.",
    ],
  },

  contactSection: {
    heading: "So, what’s the head-scratcher?",
    intro: "Pick what’s closest and I’ll start the message for you. You can change it before you send it.",
    whatsappLabel: "Message me on WhatsApp",
    emailLabel: "Email me",
    profilesLabel: "Find me elsewhere",
    pickLabel: "What do you need help with?",
    extraOptions: ["Something for the website I have"],
    otherLabel: "Something else",
    businessLabel: "What’s your business?",
    businessHint: "Optional, for example: a bakery in Thane",
    previewLabel: "Your message",
    messageNeed: "Hi Priyanshu! I’d like to talk about: {service}.",
    messageOther: "Hi Priyanshu! I have a problem I’d like help with.",
    messageBusiness: " My business: {business}.",
    copyEmail: "Copy email address",
    copied: "Copied",
  },

  bidContact: {
    heading: "So, what’s the head-scratcher?",
    text: "Message me on the site where you found this link. Tell me what’s tangled and I’ll reply there with a plan and a price.",
  },

  templates: [
    {
      project: "kettle-and-crumb",
      title: "A café, bakery or sweet shop website",
      goodFor: "Cafés, bakeries, sweet shops, cloud kitchens and small restaurants",
      changes: ["Your menu and prices", "Your photos and colours", "Your opening hours and address", "Orders that come to your own WhatsApp"],
      tier: "Small",
      pitch: "a website with WhatsApp ordering",
    },
    {
      project: "ganna-dental",
      title: "Online booking for a clinic",
      goodFor: "Dentists, doctors, physios, salons and anyone who works by the appointment",
      changes: ["Your treatments, prices and how long each takes", "Your working hours and breaks", "Reminders that go out by themselves", "A small deposit, if you want one"],
      tier: "Medium",
      pitch: "online booking",
    },
    {
      project: "neem-room",
      title: "Paid online booking for a practice",
      goodFor: "Counsellors, coaches, tutors, consultants and anyone who sells an hour of their time",
      changes: ["Your sessions, prices and photos", "Payments into your own Razorpay account", "Your Google Calendar kept in step", "Emails to you and your client for every booking"],
      tier: "Large",
      pitch: "a booking site that takes payment",
    },
    {
      project: "haldi-house",
      title: "A chatbot that answers from your own notes",
      goodFor: "Guesthouses, homestays, hotels, coaching classes and shops that hear the same questions every day",
      changes: ["Your notes, in your own words", "Your look", "Answers on your website or on WhatsApp", "A monthly limit, so the AI bill can’t surprise you"],
      tier: "Large",
      pitch: "a chatbot that answers your guests",
    },
    {
      project: "laal-bahi",
      title: "GST invoices and payment reminders",
      goodFor: "Shops, wholesalers, workshops and anyone who sends GST bills",
      changes: ["Your GST details and invoice numbers", "Your products and rates", "Reminders in your words, in English or Hindi", "Logins, so your staff can use it too"],
      tier: "Medium",
      pitch: "a GST invoice book",
    },
    {
      project: "butter-watch",
      title: "A price tracker for your suppliers",
      goodFor: "Bakeries, restaurants and shops that buy the same things every week",
      changes: ["Your items and your suppliers", "A check every morning", "A message when something reaches your price"],
      pitch: "a supplier price tracker",
    },
    {
      project: "kahaan-gaya",
      title: "An expense bot on Telegram",
      goodFor: "Home businesses, shopkeepers and anyone who means to write it all down later",
      changes: ["Your own kinds of spending", "Several people on one list", "Photos of bills", "A link to your accounting software"],
      pitch: "an expense bot",
    },
    {
      project: "dhobi-list",
      title: "A clean-up for messy customer lists",
      goodFor: "Any business with a spreadsheet that several people have typed into",
      changes: ["Your own rules, such as sizes or product codes", "Files that arrive every week and clean themselves", "A list reshaped for the software you’re moving to"],
      pitch: "a tool that cleans your customer list",
    },
  ],

  templatesPage: {
    title: "Website and app templates for small businesses",
    description:
      "Working demos for cafés, clinics, guesthouses and shops. See one with your business name on it, then have it rebuilt with your own menu, prices and photos.",
    heading: "Start from a demo that already works",
    intro:
      "Each of these is a working demo for a made-up business. Pick the one closest to yours and tell me what to change. I rebuild it with your name, prices, photos and contact details, so you start from something tested and still end up with your own.",
    nameLabel: "Your business name",
    nameHint: "Type it to see every demo with your name on it.",
    cityLabel: "City (optional)",
    named: "Every demo below now opens with {name} on it.",
    goodForLabel: "Good for",
    changesLabel: "What becomes yours",
    priceLabel: "Price",
    priceAsk: "Depends on the job. You’ll have an exact price before any work starts.",
    openDemo: "Open the demo",
    openNamed: "Open it with {name} on it",
    howItWorks: "How it works",
    pickThis: "Make this one mine",
    form: {
      heading: "Make it yours",
      intro: "Pick a demo and tick what should change. I’ll start the message for you, and you can edit it before you send it.",
      pickLabel: "Which demo?",
      changesLabel: "What should be yours?",
      changeOptions: [
        "My business name and logo",
        "My menu, services or prices",
        "My photos",
        "My colours",
        "My phone number and address",
        "Online payments",
        "A Hindi version",
        "My own web address",
      ],
      businessLabel: "Your business and city",
      businessHint: "Optional, for example: a bakery in Thane",
      notesLabel: "Anything else?",
      notesHint: "Optional, for example: we also take catering orders",
      messageLabel: "Your message",
      start: "Hi Priyanshu! I’d like {template} made for my business.",
      startAny: "Hi Priyanshu! I’d like one of your demos made for my business.",
      business: "Business: {business}",
      change: "Make these mine: {changes}",
      notes: "Also: {notes}",
      whatsappLabel: "Send it on WhatsApp",
      emailLabel: "Email it instead",
    },
    otherWays: "None of these close? Most work starts from a blank page.",
  },

  linkMaker: {
    title: "Preview link maker",
    heading: "Make a preview link",
    intro:
      "Private: nothing links here and search engines are told to skip it. Send the link by email, through their contact form or in person. WhatsApp only once they’ve said yes to hearing from you.",
    businessLabel: "Business name",
    cityLabel: "City (optional)",
    pickLabel: "Demo",
    emailLabel: "Their email (optional)",
    emailSubject: "A quick preview I made for {name}",
    phoneLabel: "Their WhatsApp number, only if they’ve said yes",
    phoneHint: "Cold WhatsApp messages can get your number blocked. Leave it empty until they agree.",
    linkLabel: "Preview link",
    messageLabel: "Message",
    messageHint: "Change anything before you send it.",
    copyLink: "Copy link",
    copyMessage: "Copy message",
    copied: "Copied",
    openEmail: "Open in email",
    openWhatsapp: "Open in WhatsApp",
    openPreview: "Open the preview",
    empty: "Type a business name to make the link.",
    message:
      "Hi! I’m Priyanshu from HeadScratch. I build websites and small tools for businesses{inCity}.\n\nI made a quick preview of what {pitch} could look like for {name}:\n{link}\n\nThe details in it are made up. If you like it, I can make it real with yours. More of my work: https://headscratch.in\n\nIf you’d rather not hear from me, just say so and I won’t write again.",
    inCity: " in {city}",
  },

  floatingCta: "WhatsApp me",

  caseStudyPage: {
    back: "Back to all work",
    backToProducts: "Back to products",
    closingHeading: "Want something like this?",
    next: "Next project",
  },

  notFound: {
    heading: "This page isn’t here",
    text: "The link may be old or mistyped.",
    link: "Go to the home page",
  },

  footer: "Custom websites, apps and tools for small businesses, by Priyanshu.",
};
