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
  /** Small working version shown under the answer. Copy for each is in `tries`. */
  tryIt?: "booking" | "chat" | "invoice" | "cleanup" | "expenses";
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
  services: { heading: string; intro: string; demoLabel: string; tryLabel: string; items: Service[] };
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
  work: { heading: string; intro: string; demoLabel: string; liveLabel: string; caseStudyLabel: string };
  projects: Project[];
  process: { heading: string; steps: { title: string; text: string }[] };
  about: { heading: string; paragraphs: string[] };
  contactSection: {
    heading: string;
    intro: string;
    whatsappLabel: string;
    emailLabel: string;
    profilesLabel: string;
    pickLabel: string;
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
  floatingCta: string;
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
    intro: "Problems small businesses run into, and what I’d build for each. Try the small versions right here.",
    demoLabel: "See the demo",
    tryLabel: "Try a small version",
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
        tryIt: "booking",
      },
      {
        problem: "I type out the same ten answers every single day.",
        name: "A question-answering chatbot",
        answer: "It replies to the usual questions using your own information, and passes the rest on to you.",
        tryIt: "chat",
      },
      {
        problem: "Making GST invoices eats up my evenings.",
        name: "A GST invoice maker",
        answer: "Enter the items once. The tax is worked out and you get a clean invoice to send.",
        tryIt: "invoice",
      },
      {
        problem: "Our spreadsheet is a mess, and I check rival prices by hand.",
        name: "Spreadsheet clean-up and price tracking",
        answer: "Duplicates and broken rows get fixed, and prices are checked for you on a schedule.",
        tryIt: "cleanup",
      },
      {
        problem: "I never write expenses down until it’s too late.",
        name: "A Telegram bot",
        answer: "Send a quick message like “diesel 800” and it’s recorded and added up for you.",
        tryIt: "expenses",
      },
    ],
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
      note: "Shown for a sale within one state. The full version would handle other states too.",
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
    intro: "Pick what’s closest and I’ll start the message for you. You can change it before you send it.",
    whatsappLabel: "Message me on WhatsApp",
    emailLabel: "Email me",
    profilesLabel: "Find me elsewhere",
    pickLabel: "What do you need help with?",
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

  floatingCta: "WhatsApp me",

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
