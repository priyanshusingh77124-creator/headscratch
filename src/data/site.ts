/**
 * ALL editable portfolio content lives in this file.
 * Change the name, copy, services, projects or contact details here; components read from it.
 * Any contact or profile left empty ("") is simply not shown on the site.
 */
import type { StaticImageData } from "next/image";
import kettleDesktop from "../../public/images/kettle-desktop.jpg";
import kettlePhone from "../../public/images/kettle-phone.jpg";
import kettlePhoneMenu from "../../public/images/kettle-phone-menu.jpg";

export type NavLink = { label: string; href: string };
export type Photo = { src: StaticImageData; alt: string };

export type Service = {
  /** The client's problem, in their words */
  problem: string;
  name: string;
  answer: string;
  /** Slug of a finished project in `projects`. Leave out until its demo is live. */
  demo?: string;
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  liveUrl: string;
  desktop: Photo;
  phone: Photo;
  caseStudy: {
    title: string;
    description: string;
    demoNotice: string;
    intro: string;
    phoneMenu: Photo;
    sections: { heading: string; paragraphs?: string[]; points?: { title: string; text: string }[] }[];
    scores: {
      heading: string;
      intro: string;
      columns: [string, string, string];
      rows: [string, number, number][];
      note: string;
    };
  };
};

export type Site = {
  name: string;
  descriptor: string;
  description: string;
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
    intro: string; whatsappCta: string; contactCta: string; workCta: string };
  services: { heading: string; intro: string; demoLabel: string; noDemoLabel: string; items: Service[] };
  work: { heading: string; intro: string; demoLabel: string; liveLabel: string; caseStudyLabel: string };
  projects: Project[];
  process: { heading: string; steps: { title: string; text: string }[] };
  about: { heading: string; paragraphs: string[] };
  contactSection: { heading: string; intro: string; whatsappLabel: string; emailLabel: string; profilesLabel: string };
  caseStudyPage: { back: string; closingHeading: string; closingText: string };
  notFound: { heading: string; text: string; link: string };
  footer: string;
};

export const site: Site = {
  name: "HeadScratch",
  descriptor: "Websites and simple tools for small businesses",
  description:
    "Websites, online booking, FAQ chatbots, GST invoices, spreadsheet clean-up and Telegram bots for small businesses, built by Priyanshu.",
  skipLink: "Skip to content",
  newTab: "(opens in a new tab)",

  nav: [
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/#work" },
    { label: "Contact", href: "/#contact" },
  ],

  contact: {
    whatsapp: "+91 95558 95510",
    whatsappMessage: "Hi Priyanshu! Here’s what I need help with:",
    email: "headnscratcher@gmail.com",
    emailSubject: "A problem for HeadScratch",
    profiles: [],
  },

  hero: {
    headline: ["Tell me what’s tangled.", "I’ll straighten it out."],
    intro:
      "I’m Priyanshu. I build websites and simple tools for cafés, clinics, shops and other small businesses.",
    whatsappCta: "Message me on WhatsApp",
    contactCta: "Get in touch",
    workCta: "See a finished site",
  },

  services: {
    heading: "Which one sounds like you?",
    intro: "Problems small businesses run into, and what I’d build for each.",
    demoLabel: "See the demo",
    noDemoLabel: "Demo coming later",
    items: [
      {
        problem: "People look us up and find nothing but an old Facebook page.",
        name: "A website",
        answer: "A fast page with your prices, hours, directions and a WhatsApp button, made for phones first.",
        demo: "kettle-and-crumb",
      },
      {
        problem: "The phone rings all day with people asking for a slot.",
        name: "Online booking",
        answer: "Customers see which times are free and book one themselves, even after you’ve closed.",
      },
      {
        problem: "I type out the same ten answers every single day.",
        name: "A question-answering chatbot",
        answer: "It replies to the usual questions using your own information, and passes the rest on to you.",
      },
      {
        problem: "Making GST invoices eats up my evenings.",
        name: "A GST invoice maker",
        answer: "Enter the items once. The tax is worked out and you get a clean invoice to send.",
      },
      {
        problem: "Our spreadsheet is a mess, and I check rival prices by hand.",
        name: "Spreadsheet clean-up and price tracking",
        answer: "Duplicates and broken rows get fixed, and prices are checked for you on a schedule.",
      },
      {
        problem: "I never write expenses down until it’s too late.",
        name: "A Telegram bot",
        answer: "Send a quick message like “diesel 800” and it’s recorded and added up for you.",
      },
    ],
  },

  work: {
    heading: "A finished one to try",
    intro: "Open it on your phone. That’s where most of your customers will be.",
    demoLabel: "Demo project for a made-up café",
    liveLabel: "Open the live site",
    caseStudyLabel: "Read the case study",
  },

  projects: [
    {
      slug: "kettle-and-crumb",
      name: "Kettle & Crumb",
      kind: "Café website",
      summary:
        "A one-page site for an Irani-style café in Pune. The menu reads like a painted price board, the page knows whether the café is open right now, and ordering starts with one tap on WhatsApp.",
      liveUrl: "https://kettle-and-crumb-fawn.vercel.app",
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
        demoNotice:
          "This is a demo project. Kettle & Crumb is a made-up café, and its menu, prices, phone number and address are placeholders.",
        intro:
          "I built it to show what a site for a small café, bakery or shop can look like and do. Customers of a place like this arrive from Instagram, a friend’s WhatsApp message or Google Maps, usually on a phone and already nearby.",
        phoneMenu: {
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
      },
    },
  ],

  process: {
    heading: "How it goes",
    steps: [
      { title: "You message me", text: "Describe the problem in your own words. A voice note is fine." },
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
      "The work you see here is demo work for made-up businesses, and I always label it that way.",
    ],
  },

  contactSection: {
    heading: "So, what’s the head-scratcher?",
    intro: "You don’t need a brief or the right technical words. Two lines about what’s bothering you is plenty.",
    whatsappLabel: "Message me on WhatsApp",
    emailLabel: "Email me",
    profilesLabel: "Find me elsewhere",
  },

  caseStudyPage: {
    back: "Back to all work",
    closingHeading: "Want something like this?",
    closingText:
      "The same approach works for a bakery, salon, clinic or any local business whose customers find it on their phones.",
  },

  notFound: {
    heading: "This page isn’t here",
    text: "The link may be old or mistyped.",
    link: "Go to the home page",
  },

  footer: "Websites and simple tools for small businesses, by Priyanshu.",
};
