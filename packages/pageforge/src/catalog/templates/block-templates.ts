import { brightlineHome } from "./brightline";
import {
  centered,
  copy,
  fixtureId,
  gallery,
  intro,
  link,
  list,
  type Starter,
  starterPage,
} from "./starter-kit";

// Block-based starters modelled on the most used landing-page blocks: hero, logo row,
// feature grid, stats, testimonials, pricing, FAQ, steps and link-in-bio lists.
// All names, numbers and quotes are fictional samples for the owner to replace.

const saasClassic: Starter = {
  category: "Landing pages",
  id: "saas-landing",
  label: "SaaS Landing · Classic",
  pages: [
    starterPage(100, "intro", "Home", "cover", [
      centered(
        "Ship your roadmap, not status updates",
        "Relay turns pull requests, tickets and release notes into one live product timeline your whole team can follow.",
      ),
      list("logos", "Trusted by product teams at", [
        { title: "Northwind" },
        { title: "Lumen Labs" },
        { title: "Paperplane" },
        { title: "Orbit & Co" },
        { title: "Fieldnote" },
      ]),
      list(
        "features",
        "Everything in one timeline",
        [
          {
            body: "Connect your repositories and trackers in two clicks. Relay keeps them in sync.",
            icon: "zap",
            title: "Live sync",
          },
          {
            body: "Draft release notes from merged work and publish them to a public changelog.",
            icon: "sparkles",
            title: "Release notes",
          },
          {
            body: "See what shipped, what slipped and why, with one view per team.",
            icon: "chart",
            title: "Progress insights",
          },
          {
            body: "Role-based access, SSO and audit logs on every plan above Starter.",
            icon: "shield",
            title: "Secure by default",
          },
          {
            body: "Share a read-only timeline with stakeholders without another seat.",
            icon: "users",
            title: "Guest views",
          },
          {
            body: "Weekly digest emails that summarise progress for each project.",
            icon: "clock",
            title: "Digests",
          },
        ],
        { body: "Replace status meetings with a timeline that updates itself." },
      ),
      list(
        "stats",
        undefined,
        [
          { meta: "4.2 h", title: "saved per person each week" },
          { meta: "1,800+", title: "teams shipping with Relay" },
          { meta: "99.95%", title: "uptime over the last year" },
        ],
        { surface: "muted", width: "bleed" },
      ),
      list("testimonials", "Loved by busy teams", [
        {
          body: "We cancelled our Monday status meeting in the first week. Nobody missed it.",
          meta: "Head of Product, Northwind",
          title: "Maya Chen",
        },
        {
          body: "Release notes used to take an afternoon. Now they are ready when we merge.",
          meta: "Engineering Manager, Paperplane",
          title: "Jonas Weber",
        },
        {
          body: "Our clients finally see progress without asking for it.",
          meta: "Founder, Fieldnote",
          title: "Amara Okafor",
        },
      ]),
      list(
        "pricing",
        "Simple pricing",
        [
          {
            body: "Up to 3 projects\nPublic changelog\nCommunity support",
            meta: "€0 / month",
            title: "Starter",
            url: "https://example.com/signup",
          },
          {
            body: "Unlimited projects\nGuest views and digests\nSSO and audit log",
            highlight: true,
            meta: "€12 / seat / month",
            title: "Team",
            url: "https://example.com/signup?plan=team",
          },
          {
            body: "Custom contracts\nDedicated success manager\nData residency",
            meta: "Let's talk",
            title: "Enterprise",
            url: "https://example.com/contact-sales",
          },
        ],
        { body: "Start free. Upgrade when your team grows." },
      ),
      list("faq", "Questions", [
        {
          body: "Yes. Every plan starts with a 14-day trial of Team, no card needed.",
          title: "Is there a free trial?",
        },
        {
          body: "GitHub, GitLab, Linear and Jira today. More connectors are on the roadmap.",
          title: "Which tools can I connect?",
        },
        {
          body: "Export your timeline as CSV or JSON at any time from settings.",
          title: "Can I take my data with me?",
        },
      ]),
      link("Start your free trial", { type: "external", url: "https://example.com/signup" }),
    ]),
  ],
  version: 1,
};

const saasMinimal: Starter = {
  category: "Landing pages",
  id: "saas-minimal",
  label: "SaaS Landing · Minimal",
  pages: [
    starterPage(110, "intro", "Home", "flow", [
      centered(
        "Invoices that chase themselves",
        "Ledgerly sends polite reminders, reconciles payments and tells you who to call. Built for freelancers and small studios.",
      ),
      list(
        "steps",
        "How it works",
        [
          { body: "Import clients from a spreadsheet or your bank feed.", title: "Connect" },
          { body: "Pick a reminder rhythm that matches your tone.", title: "Set the rules" },
          { body: "Ledgerly follows up and marks invoices paid.", title: "Get paid" },
        ],
        { surface: "card" },
      ),
      list("features", "Small tool, big relief", [
        {
          body: "Friendly, editable templates in 12 languages.",
          icon: "email",
          title: "Reminders",
        },
        {
          body: "Match bank payments to invoices automatically.",
          icon: "check",
          title: "Matching",
        },
        { body: "See who pays late before it hurts cash flow.", icon: "chart", title: "Forecasts" },
      ]),
      list(
        "pricing",
        "One plan. Everything included.",
        [
          {
            body: "Unlimited invoices\nAutomatic reminders\nBank matching\nEmail support",
            highlight: true,
            meta: "€9 / month",
            title: "Ledgerly",
            url: "https://example.com/start",
          },
        ],
        { surface: "muted", width: "bleed" },
      ),
      link("Try Ledgerly for 30 days", { type: "external", url: "https://example.com/start" }),
    ]),
  ],
  version: 1,
};

const creatorLinks: Starter = {
  category: "Link in bio",
  id: "links-creator",
  label: "Link in Bio · Creator",
  pages: [
    starterPage(120, "intro", "Links", "flow", [
      centered(
        "Luna Vale",
        "Travel, film photography and slow mornings. New videos every Sunday ✦ Add a profile photo from your media library.",
      ),
      list(
        "links",
        undefined,
        [
          { icon: "instagram", title: "Instagram", url: "https://instagram.com/yourname" },
          { icon: "tiktok", title: "TikTok", url: "https://tiktok.com/@yourname" },
          { icon: "youtube", title: "YouTube", url: "https://youtube.com/@yourname" },
          { icon: "onlyfans", title: "OnlyFans", url: "https://onlyfans.com/yourname" },
          {
            highlight: true,
            icon: "whatsapp",
            meta: "Bookings and collaborations",
            title: "Message me on WhatsApp",
            url: "https://wa.me/10000000000",
          },
          { icon: "telegram", title: "Telegram channel", url: "https://t.me/yourname" },
          { icon: "shop", title: "Presets and prints shop", url: "https://example.com/shop" },
        ],
        { width: "reading" },
      ),
      link("See photos", { pageId: fixtureId(121), type: "page" }),
    ]),
    starterPage(121, "photos", "Photos", "flow", [
      gallery("masonry", "Latest photos", {
        body: "Film photography from the road. Tap a photo to see it full screen.",
      }),
    ]),
  ],
  version: 1,
};

const businessLinks: Starter = {
  category: "Link in bio",
  id: "links-business",
  label: "Link in Bio · Business card",
  pages: [
    starterPage(130, "intro", "Links", "flow", [
      centered(
        "Bloom & Brew",
        "Specialty coffee and fresh flowers · Open daily 8:00–18:00 · Add a storefront photo from your media library.",
      ),
      list(
        "links",
        undefined,
        [
          {
            highlight: true,
            icon: "whatsapp",
            meta: "Fastest reply",
            title: "Order on WhatsApp",
            url: "https://wa.me/10000000000",
          },
          { icon: "location", title: "Find us on the map", url: "https://maps.example.com/bloom" },
          { icon: "calendar", title: "Book a workshop", url: "https://example.com/workshops" },
          { icon: "instagram", title: "Instagram", url: "https://instagram.com/yourbusiness" },
          { icon: "email", title: "Email us", url: "https://example.com/contact" },
          { icon: "website", title: "Website", url: "https://example.com" },
        ],
        { width: "reading" },
      ),
      list(
        "stats",
        undefined,
        [
          { meta: "4.9 ★", title: "average review" },
          { meta: "12", title: "seasonal bouquets" },
          { meta: "2019", title: "serving the neighbourhood since" },
        ],
        { surface: "card", width: "reading" },
      ),
    ]),
  ],
  version: 1,
};

const musicLinks: Starter = {
  category: "Link in bio",
  id: "links-music",
  label: "Link in Bio · Music and podcast",
  pages: [
    starterPage(140, "intro", "Links", "cover", [
      centered(
        "Neon Harbour",
        "New single “Low Tide” out now. Add cover art from your media library.",
      ),
      list(
        "links",
        "Listen",
        [
          {
            highlight: true,
            icon: "spotify",
            meta: "New single",
            title: "Low Tide on Spotify",
            url: "https://open.spotify.com/artist/example",
          },
          { icon: "music", title: "Apple Music", url: "https://music.apple.com/artist/example" },
          { icon: "youtube", title: "Watch the video", url: "https://youtube.com/@yourband" },
          { icon: "podcast", title: "Our podcast", url: "https://example.com/podcast" },
        ],
        { width: "reading" },
      ),
      list(
        "steps",
        "Tour dates",
        [
          { body: "Paradiso Noord · tickets available", meta: "14 Mar", title: "Amsterdam" },
          { body: "Lido · few tickets left", meta: "16 Mar", title: "Berlin" },
          { body: "Le Trabendo · sold out", meta: "19 Mar", title: "Paris" },
        ],
        { width: "reading" },
      ),
      list(
        "links",
        "Support the band",
        [
          { icon: "patreon", title: "Patreon", url: "https://patreon.com/yourband" },
          { icon: "shop", title: "Merch store", url: "https://example.com/merch" },
          { icon: "tip", title: "Buy us a coffee", url: "https://example.com/tip" },
        ],
        { width: "reading" },
      ),
    ]),
  ],
  version: 1,
};

const agency: Starter = {
  category: "Business",
  id: "agency",
  label: "Agency and Studio",
  pages: [
    starterPage(150, "intro", "Home", "cover", [
      intro(
        "Brand and product design for ambitious teams",
        "Northstar is a twelve-person studio helping startups launch, rebrand and grow.",
      ),
      list("features", "What we do", [
        {
          body: "Positioning, naming and identity systems.",
          icon: "palette",
          title: "Brand strategy",
        },
        {
          body: "Research-led interfaces for web and mobile.",
          icon: "sparkles",
          title: "Product design",
        },
        {
          body: "Fast marketing sites built to convert.",
          icon: "code",
          title: "Web development",
        },
      ]),
      list(
        "stats",
        undefined,
        [
          { meta: "120+", title: "launches" },
          { meta: "9 yrs", title: "in business" },
          { meta: "38%", title: "average conversion lift" },
        ],
        { surface: "muted", width: "bleed" },
      ),
      list(
        "steps",
        "Our process",
        [
          { body: "Workshops with your team to agree goals and audience.", title: "Discover" },
          { body: "Concepts, prototypes and weekly reviews.", title: "Design" },
          { body: "Build, test and launch with a handover kit.", title: "Deliver" },
        ],
        { surface: "card" },
      ),
      list("testimonials", "Clients say", [
        {
          body: "They understood our product better than we did after one workshop.",
          meta: "CEO, Lumen Labs",
          title: "Sara Lindqvist",
        },
        {
          body: "Our new site paid for itself in the first month.",
          meta: "Marketing Lead, Orbit & Co",
          title: "Diego Alvarez",
        },
      ]),
      link("Start a project", { pageId: fixtureId(151), type: "page" }),
    ]),
    starterPage(152, "work", "Work", "flow", [
      gallery("featured", "Selected work", {
        body: "Brand systems, product screens and launch sites from recent projects.",
      }),
      list("testimonials", undefined, [
        {
          body: "Northstar gave us a brand we are proud to put on every screen.",
          meta: "Founder, Fieldnote",
          title: "Amara Okafor",
        },
      ]),
      link("Start a project", { pageId: fixtureId(151), type: "page" }),
    ]),
    starterPage(151, "contact", "Contact", "flow", [
      copy("Tell us about your project", "Share your goals, timeline and budget range."),
      list("links", undefined, [
        { icon: "email", title: "hello@example.com", url: "https://example.com/contact" },
        { icon: "calendar", title: "Book a 20-minute intro call", url: "https://example.com/call" },
        { icon: "linkedin", title: "LinkedIn", url: "https://linkedin.com/company/example" },
      ]),
    ]),
  ],
  version: 1,
};

const course: Starter = {
  category: "Business",
  id: "course",
  label: "Online Course and Coaching",
  pages: [
    starterPage(160, "intro", "Home", "cover", [
      centered(
        "Learn UX writing in six weeks",
        "A practical cohort course with live feedback from working product writers.",
      ),
      list("features", "What you will learn", [
        {
          body: "Voice and tone guides teams actually use.",
          icon: "check",
          title: "Voice and tone",
        },
        {
          body: "Microcopy for forms, errors and empty states.",
          icon: "check",
          title: "Microcopy",
        },
        { body: "Testing words with real users.", icon: "check", title: "Content testing" },
        {
          body: "A portfolio case study to show employers.",
          icon: "check",
          title: "Portfolio piece",
        },
      ]),
      list(
        "steps",
        "Curriculum",
        [
          {
            body: "Foundations and the writer's role in a product team.",
            meta: "Week 1–2",
            title: "Basics",
          },
          {
            body: "Patterns for onboarding, forms and errors.",
            meta: "Week 3–4",
            title: "Patterns",
          },
          { body: "Research, testing and your case study.", meta: "Week 5–6", title: "Practice" },
        ],
        { surface: "card" },
      ),
      list("testimonials", "From past students", [
        {
          body: "I landed my first content design role two months after finishing.",
          meta: "Content Designer",
          title: "Priya Nair",
        },
        {
          body: "The live reviews were worth the price on their own.",
          meta: "Product Designer",
          title: "Tom Becker",
        },
      ]),
      list("pricing", "Join the next cohort", [
        {
          body: "Recorded lessons\nCommunity access\nTemplates library",
          meta: "€149",
          title: "Self-paced",
          url: "https://example.com/enrol?plan=self",
        },
        {
          body: "Everything in Self-paced\n6 live sessions\nPersonal feedback",
          highlight: true,
          meta: "€390",
          title: "Cohort",
          url: "https://example.com/enrol?plan=cohort",
        },
      ]),
      list("faq", "FAQ", [
        {
          body: "About 4 hours per week, including live sessions.",
          title: "How much time do I need?",
        },
        { body: "Yes, within 14 days of the start date.", title: "Can I get a refund?" },
      ]),
    ]),
  ],
  version: 1,
};

const conference: Starter = {
  category: "Business",
  id: "conference",
  label: "Event and Conference",
  pages: [
    starterPage(170, "intro", "Home", "cover", [
      centered("Frontend North 2027", "Two days of talks and workshops · 12–13 May · Edinburgh"),
      list(
        "stats",
        undefined,
        [
          { meta: "24", title: "speakers" },
          { meta: "8", title: "workshops" },
          { meta: "600", title: "attendees" },
        ],
        { surface: "muted", width: "bleed" },
      ),
      list("testimonials", "Speakers", [
        { body: "The future of CSS layout", meta: "Browser engineer", title: "Ines Moreau" },
        {
          body: "Accessible design systems at scale",
          meta: "Design systems lead",
          title: "Kwame Mensah",
        },
        { body: "Shipping fast without breaking trust", meta: "CTO", title: "Hana Sato" },
      ]),
      list(
        "steps",
        "Schedule",
        [
          {
            body: "Registration, coffee and opening keynote.",
            meta: "Day 1 · 09:00",
            title: "Opening",
          },
          {
            body: "Three tracks of talks and lightning sessions.",
            meta: "Day 1 · 11:00",
            title: "Talks",
          },
          {
            body: "Hands-on workshops in small groups.",
            meta: "Day 2 · 09:30",
            title: "Workshops",
          },
        ],
        { surface: "card" },
      ),
      list("pricing", "Tickets", [
        {
          body: "Both days of talks\nLunch included",
          meta: "€249",
          title: "Conference",
          url: "https://example.com/tickets",
        },
        {
          body: "Talks plus one workshop\nSpeaker dinner",
          highlight: true,
          meta: "€399",
          title: "Conference + Workshop",
          url: "https://example.com/tickets?type=workshop",
        },
      ]),
      list("faq", "Good to know", [
        {
          body: "Yes, the venue is step-free with live captions in every room.",
          title: "Is the venue accessible?",
        },
        {
          body: "Talks are recorded and shared with attendees after the event.",
          title: "Will talks be recorded?",
        },
      ]),
    ]),
  ],
  version: 1,
};

const appLaunch: Starter = {
  category: "Landing pages",
  id: "app-launch",
  label: "Mobile App Launch",
  pages: [
    starterPage(180, "intro", "Home", "cover", [
      intro(
        "Your habits, finally on autopilot",
        "Tally is a calm habit tracker with smart reminders and weekly reflections. Add an app screenshot from your media library.",
      ),
      list("features", undefined, [
        { body: "Reminders that adapt to your day.", icon: "clock", title: "Smart nudges" },
        { body: "See streaks and trends at a glance.", icon: "chart", title: "Clear progress" },
        { body: "Your data stays on your phone.", icon: "shield", title: "Private" },
      ]),
      list(
        "stats",
        undefined,
        [
          { meta: "4.8 ★", title: "App Store rating" },
          { meta: "250k", title: "downloads" },
          { meta: "21 days", title: "average streak" },
        ],
        { surface: "card" },
      ),
      list("testimonials", "Reviews", [
        {
          body: "The first habit app I've kept for more than a week.",
          meta: "App Store review",
          title: "Lea",
        },
        {
          body: "Gentle, beautiful and it actually works.",
          meta: "Google Play review",
          title: "Marcus",
        },
      ]),
      list("links", "Download", [
        {
          icon: "phone",
          title: "Download on the App Store",
          url: "https://apps.apple.com/app/example",
        },
        {
          icon: "phone",
          title: "Get it on Google Play",
          url: "https://play.google.com/store/apps/example",
        },
      ]),
    ]),
  ],
  version: 1,
};

const waitlist: Starter = {
  category: "Landing pages",
  id: "coming-soon",
  label: "Coming Soon and Waitlist",
  pages: [
    starterPage(190, "intro", "Home", "cover", [
      centered(
        "Something new for home cooks is coming",
        "Pantry plans a week of meals from what is already in your kitchen. Launching this spring.",
      ),
      list("features", undefined, [
        { body: "Scan receipts to stock your pantry.", icon: "camera", title: "Snap" },
        { body: "Get a week of meals in one tap.", icon: "sparkles", title: "Plan" },
        { body: "Waste less and save on groceries.", icon: "heart", title: "Save" },
      ]),
      link("Join the waitlist", { type: "external", url: "https://example.com/waitlist" }),
    ]),
  ],
  version: 1,
};

const repairs: Starter = {
  category: "Business",
  footer: "Riverside and nearby streets · Monday to Saturday, 08:00 – 18:00",
  id: "local-service",
  label: "Local Service",
  look: "calm",
  pages: [
    {
      ...starterPage(200, "intro", "Home", "flow", [
        intro(
          "Small repairs, done properly and on time.",
          "Brightline Repairs · Plumbing, shelves, doors and the list on your fridge.",
        ),
        list("features", "What we fix", [
          { body: "Drips, traps, toilet cisterns.", meta: "from €45", title: "Taps and leaks" },
          { body: "Sticking, drafts, locks.", meta: "from €40", title: "Doors and windows" },
          { body: "Walls checked first.", meta: "from €35", title: "Shelves and mounting" },
          { body: "Wardrobes, kitchens, desks.", meta: "from €50", title: "Flat-pack assembly" },
          { body: "Patches, one room, trim.", meta: "Price on request", title: "Small painting" },
          { body: "Five small jobs, one visit.", meta: "from €90", title: "The fridge list" },
        ]),
        list("steps", "Three steps, no surprises", [
          { body: "A photo helps more than words.", title: "Describe it" },
          { body: "Fixed before work starts.", title: "Agree a price" },
          { body: "Pay after you have checked it.", title: "Done and tidied" },
        ]),
        link("Request a visit", { type: "external", url: "https://example.com/visit" }),
      ]),
      design: brightlineHome(),
    },
  ],
  siteName: "Brightline Repairs",
  version: 2,
};

const resume: Starter = {
  category: "Personal and creative",
  id: "personal-resume",
  label: "Personal Resume",
  pages: [
    starterPage(210, "intro", "Home", "split-scroll", [
      intro(
        "Sam Okoro",
        "Product engineer who likes small teams, clear docs and fast feedback loops.",
      ),
      list("steps", "Experience", [
        {
          body: "Led the checkout rebuild; cut drop-off by 18%.",
          meta: "2023 – now",
          title: "Senior Engineer · Paperplane",
        },
        {
          body: "Built the design system used by 6 product teams.",
          meta: "2020 – 2023",
          title: "Frontend Engineer · Lumen Labs",
        },
        {
          body: "Shipped client sites for retail and hospitality.",
          meta: "2018 – 2020",
          title: "Developer · Studio North",
        },
      ]),
      list("features", "Skills", [
        { body: "TypeScript, React, Next.js, Node.", icon: "code", title: "Engineering" },
        { body: "Prototyping, accessibility, design systems.", icon: "palette", title: "Design" },
        { body: "Mentoring, writing, planning.", icon: "users", title: "Team" },
      ]),
      list("links", "Find me", [
        { icon: "github", title: "GitHub", url: "https://github.com/yourname" },
        { icon: "linkedin", title: "LinkedIn", url: "https://linkedin.com/in/yourname" },
        { icon: "email", title: "Email", url: "https://example.com/contact" },
      ]),
    ]),
  ],
  version: 1,
};

const photographer: Starter = {
  category: "Personal and creative",
  id: "photographer",
  label: "Photographer and Gallery",
  pages: [
    starterPage(220, "intro", "Home", "cover", [
      centered(
        "Mira Solberg Photography",
        "Weddings, portraits and quiet travel stories · Based in Oslo, available worldwide",
      ),
      gallery("featured", "Selected work"),
      list(
        "pricing",
        "Sessions",
        [
          {
            body: "1 hour on location\n25 edited photos\nOnline gallery",
            meta: "€250",
            title: "Portrait",
            url: "https://example.com/book?session=portrait",
          },
          {
            body: "Full day coverage\n400+ edited photos\nPrinted album",
            highlight: true,
            meta: "€2,400",
            title: "Wedding",
            url: "https://example.com/book?session=wedding",
          },
          {
            body: "Half day for brands\nUsage rights included\nSame-week delivery",
            meta: "€900",
            title: "Brand",
            url: "https://example.com/book?session=brand",
          },
        ],
        { surface: "muted", width: "bleed" },
      ),
      list("testimonials", "Kind words", [
        {
          body: "Every photo feels like the day felt. We cried looking through the gallery.",
          meta: "Wedding, Bergen",
          title: "Ingrid & Tom",
        },
        {
          body: "Relaxed, fun and the portraits are the best we have ever had.",
          meta: "Family portraits",
          title: "Lena Park",
        },
      ]),
      link("See the full portfolio", { pageId: fixtureId(221), type: "page" }),
    ]),
    starterPage(221, "portfolio", "Portfolio", "flow", [
      gallery("grid", "Weddings"),
      gallery("masonry", "Portraits"),
      gallery("grid", "Travel"),
      list("links", "Book a session", [
        {
          highlight: true,
          icon: "calendar",
          title: "Check availability",
          url: "https://example.com/book",
        },
        { icon: "instagram", title: "Instagram", url: "https://instagram.com/yourname" },
        { icon: "email", title: "Email", url: "https://example.com/contact" },
      ]),
    ]),
  ],
  version: 1,
};

export const pageForgeBlockStarters: readonly Starter[] = [
  saasClassic,
  saasMinimal,
  appLaunch,
  waitlist,
  creatorLinks,
  businessLinks,
  musicLinks,
  agency,
  course,
  conference,
  repairs,
  photographer,
  resume,
];
