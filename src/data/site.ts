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
import adyaDesktop from "../../public/images/adya-desktop.jpg";
import adyaPhone from "../../public/images/adya-phone.jpg";
import adyaPhoneTimes from "../../public/images/adya-phone-times.jpg";
import mergynDesktop from "../../public/images/mergyn-desktop.jpg";
import mergynPhone from "../../public/images/mergyn-phone.jpg";
import mergynPhoneReview from "../../public/images/mergyn-phone-review.jpg";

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

export type Service = {
  /** The client's problem, in their words */
  problem: string;
  name: string;
  answer: string;
  /** Proof: a finished project (`/work/<slug>`) or a working page. Leave out until it is live. */
  link?: { href: string; label: string };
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
  liveUrl: string;
  desktop: Photo;
  phone: Photo;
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

export type Site = {
  /** Where this copy lives, without a slash at the end */
  url: string;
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
    intro: string;
    whatsappCta: string;
    contactCta: string;
    workCta: string;
    hungLabel: string;
  };
  services: { heading: string; intro: string; tryLabel: string; items: Service[] };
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
  work: { heading: string; intro: string; liveLabel: string; caseStudyLabel: string; techLabel: string };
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
  floatingCta: string;
  caseStudyPage: { back: string; closingHeading: string; next: string };
  notFound: { heading: string; text: string; link: string };
  footer: string;
};

export const site: Site = {
  url: forBids ? "https://headscratch-work.vercel.app" : "https://headscratch.vercel.app",
  name: "HeadScratch",
  descriptor: "Websites and simple tools for small businesses",
  description:
    "Websites, online booking, chatbots, GST invoices and custom web apps for small businesses, with clear starting prices. Built by Priyanshu.",
  skipLink: "Skip to content",
  newTab: "(opens in a new tab)",

  nav: forBids
    ? [
        { label: "Work", href: "/#work" },
        { label: "Services", href: "/#services" },
        { label: "Site check", href: "/check", wideOnly: true },
      ]
    : [
        { label: "Work", href: "/#work" },
        { label: "Services", href: "/#services", wideOnly: true },
        { label: "Prices", href: "/#prices" },
        { label: "Free check", href: "/check", wideOnly: true },
        { label: "Contact", href: "/#contact" },
      ],

  contact: {
    whatsapp: forBids ? "" : "+91 95558 95510",
    whatsappMessage: "Hi Priyanshu! Here’s what I need help with:",
    email: forBids ? "" : "headnscratcher@gmail.com",
    emailSubject: "A problem for HeadScratch",
    profiles: [],
  },

  hero: {
    headline: ["Tell me what’s tangled.", "I’ll straighten it out."],
    intro:
      "I’m Priyanshu. I build websites and simple tools for cafés, clinics, shops and other small businesses.",
    whatsappCta: "Message me on WhatsApp",
    contactCta: "Get in touch",
    workCta: "See finished work",
    hungLabel: "Finished work",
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
        link: { href: "/work/kettle-and-crumb", label: "See the café demo" },
      },
      {
        problem: "Our site is slow and falls apart on phones.",
        name: "Website fixes",
        answer: "I find what’s slowing it down or breaking it, put it right, and show you the before and after.",
        link: { href: "/check", label: "Check your site now, free" },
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
        link: { href: "/work/therapy-with-dr-adya", label: "See a real one" },
        tryIt: "booking",
      },
      {
        problem: "I type out the same ten answers every single day.",
        name: "A question-answering chatbot",
        answer: "It replies to the usual questions using your own information, and passes the rest on to you.",
        tryIt: "chat",
      },
      {
        problem: "The app I made with AI almost works.",
        name: "Finishing AI-built apps",
        answer:
          "Stuck on something from Lovable, Bolt or Replit? I sort out the logins, data and errors, then help you put it live.",
        link: { href: "/work/mergyn", label: "See an app I built" },
      },
      {
        problem: "Making GST invoices eats up my evenings.",
        name: "A GST invoice maker",
        answer: "Enter the items once. The tax is worked out and you get a clean invoice to send.",
        link: { href: "/work/laal-bahi", label: "See the full demo" },
        tryIt: "invoice",
      },
      {
        problem: "Our spreadsheet is a mess, and I check rival prices by hand.",
        name: "Spreadsheet clean-up and price tracking",
        answer: "Duplicates and broken rows get fixed, and prices are checked for you on a schedule.",
        tryIt: "cleanup",
      },
      {
        problem: "I copy the same details from one place to another all day.",
        name: "A bot for the busywork",
        answer:
          "Form entries land in your spreadsheet by themselves. Or text a Telegram bot “diesel 800” and it’s recorded and added up.",
        tryIt: "expenses",
      },
      {
        problem: "What we need doesn’t exist yet.",
        name: "A custom web app",
        answer: "Logins, dashboards and AI features, built around the way you already work.",
        link: { href: "/work/mergyn", label: "See one I built" },
      },
    ],
  },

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
    liveLabel: "Open the live site",
    caseStudyLabel: "Read the case study",
    techLabel: "Built with",
  },

  projects: [
    {
      slug: "therapy-with-dr-adya",
      name: "Therapy with Dr. Adya",
      kind: "Website and online booking",
      label: "Real project for a psychologist",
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
      slug: "mergyn",
      name: "Mergyn",
      kind: "Learning platform with AI feedback",
      label: "My own product",
      summary:
        "A place to learn web development by building real projects. Learners send in their code, get it scored with written feedback, and take on real problems from open-source projects. It shows what I can do when a job needs logins, dashboards and AI.",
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
          "This is my own product, not client work. The scores in the pictures are samples, and you need an account to see past the home page.",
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
      slug: "kettle-and-crumb",
      name: "Kettle & Crumb",
      kind: "Café website",
      label: "Demo project for a made-up café",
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

  floatingCta: "WhatsApp me",

  caseStudyPage: {
    back: "Back to all work",
    closingHeading: "Want something like this?",
    next: "Next project",
  },

  notFound: {
    heading: "This page isn’t here",
    text: "The link may be old or mistyped.",
    link: "Go to the home page",
  },

  footer: "Websites and simple tools for small businesses, by Priyanshu.",
};
