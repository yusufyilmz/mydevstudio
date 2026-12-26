import { alexRiveraContact, alexRiveraHome } from "./alex-rivera";
import type { Starter } from "./starter-kit";
import { centered, copy, fixtureId, gallery, intro, link, list, starterPage } from "./starter-kit";

export const portfolioStarter = {
  category: "Personal and creative",
  footer: "Lisbon · Product and web design · hello@example.com",
  id: "portfolio",
  label: "Portfolio",
  look: "mono",
  pages: [
    {
      ...starterPage(10, "intro", "Home", "split-scroll", [
        intro(
          "Alex Rivera",
          "Designer who ships the front end. Sample profile: replace it with your own work.",
        ),
        copy(
          "Selected work",
          "Wayfinder, a walking companion · App. Night Programme · Print. Ledger for small studios · Web. Corner Press · Identity.",
        ),
        copy(
          "About",
          "I design calm interfaces for busy products, then build them in React with the same care.",
        ),
        list("steps", "Experience", [
          { meta: "2023 to present", title: "Design engineer · Plot Labs" },
          { meta: "2020 to 2023", title: "Product designer · Northwind Studio" },
          { meta: "2018 to 2020", title: "Interface designer · Freelance" },
          { meta: "2017", title: "Junior designer · Paper Kite" },
        ]),
        link("Contact Alex", { pageId: fixtureId(11), type: "page" }),
      ]),
      design: alexRiveraHome(),
    },
    {
      ...starterPage(11, "contact", "Contact", "flow", [
        copy(
          "Say hello",
          "Tell me what you are making, who it is for and when you need it. Sample text: replace it with your own availability.",
        ),
        link("Open inquiry form", { type: "external", url: "https://example.com/inquiry" }),
      ]),
      design: alexRiveraContact(),
    },
  ],
  siteName: "Alex Rivera",
  version: 3,
} satisfies Starter;

const workId = fixtureId(231);
const caseStudyId = fixtureId(232);
const aboutId = fixtureId(233);

export const editorialPortfolioStarter = {
  category: "Personal and creative",
  id: "editorial-portfolio",
  label: "Editorial Portfolio",
  pages: [
    starterPage(230, "intro", "Home", "cover", [
      centered(
        "I design and build tools for the way teams work",
        "I'm Mara Solis, a product engineer working across design systems, frontend architecture and accessibility.",
      ),
      list("features", "Selected work", [
        {
          body: "A component library for teams building scheduling and intake tools.",
          icon: "code",
          meta: "Design systems",
          title: "Field Kit",
        },
        {
          body: "A searchable index for a small archive of print and photography.",
          icon: "camera",
          meta: "Digital archive",
          title: "Open Shelf",
        },
      ]),
      link("Explore the work", { pageId: workId, type: "page" }),
      copy(
        "How I work",
        "I bring engineers and designers together early so the patterns we ship fit the people using and maintaining them.",
      ),
      link("More about me", { pageId: aboutId, type: "page" }),
    ]),
    starterPage(231, "work", "Work", "flow", [
      intro("Selected projects", "Product interfaces, design systems and experiments."),
      list("features", "Recent work", [
        {
          body: "Unified interaction and validation patterns across a suite of internal tools.",
          icon: "code",
          meta: "Design systems",
          title: "Field Kit",
        },
        {
          body: "Made a growing collection browsable by subject, maker and publication date.",
          icon: "camera",
          meta: "Digital archive",
          title: "Open Shelf",
        },
      ]),
      link("Read the Field Kit case study", { pageId: caseStudyId, type: "page" }),
    ]),
    starterPage(232, "field-kit", "Field Kit", "cover", [
      centered("A shared language for everyday workflows", "A design system case study"),
      copy(
        "The challenge",
        "Teams were maintaining their own versions of the same forms. People encountered different focus, validation and error behavior depending on which tool they opened.",
      ),
      list("steps", "The approach", [
        {
          body: "Audited forms and documented where the interaction models diverged.",
          title: "Map the patterns",
        },
        {
          body: "Built a shared set of components and paired with two teams on their busiest forms.",
          title: "Pilot real workflows",
        },
        {
          body: "Documented the accessibility checks and migration steps alongside usage examples.",
          title: "Make adoption repeatable",
        },
      ]),
      gallery("featured", "Field Kit in use"),
      copy(
        "What changed",
        "Teams could adopt the same form behavior while keeping control over the content and layout of their workflows.",
      ),
      link("Back to work", { pageId: workId, type: "page" }),
    ]),
    starterPage(233, "about", "About", "split-scroll", [
      intro("Mara Solis", "Product engineer and design systems practitioner."),
      copy(
        "Background",
        "I build web interfaces with people who care about the details. I enjoy turning hard-to-follow workflows into predictable experiences and sharing the patterns that made the work easier.",
      ),
      list("steps", "Experience", [
        {
          body: "Built shared frontend patterns for scheduling and intake tools.",
          meta: "2023 to present",
          title: "Product Engineer · Common Thread",
        },
        {
          body: "Built editorial templates and access tools for an independent digital archive.",
          meta: "2020 to 2023",
          title: "Frontend Engineer · Index House",
        },
      ]),
      list("features", "Focus areas", [
        {
          body: "Reusable primitives and migration guides that teams can maintain.",
          icon: "code",
          title: "Design systems",
        },
        {
          body: "Keyboard navigation, accessible forms and clear recovery states.",
          icon: "check",
          title: "Accessible interfaces",
        },
      ]),
      list(
        "links",
        "Find me",
        [
          { icon: "github", title: "GitHub", url: "https://github.com/" },
          { icon: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
        ],
        { body: "Based in Valencia, Spain", surface: "card" },
      ),
    ]),
    {
      ...starterPage(234, "writing", "Writing", "flow", [
        intro("Notes from the work", "Short essays on frontend engineering and design systems."),
        copy(
          "Start with the difficult state",
          "A form's loading, empty and error states reveal gaps that a successful submission never will. Design and test those states before finalizing the happy path.",
        ),
        copy(
          "Make the upgrade easy to review",
          "A migration guide should show one representative change, explain what to check, and give the team a reliable way to verify the result.",
        ),
      ]),
      optional: true,
    },
    starterPage(235, "gallery", "Gallery", "flow", [
      intro("In the studio", "Prototypes, process sketches and details from recent projects."),
      gallery("masonry", "Process and experiments"),
    ]),
  ],
  version: 1,
} satisfies Starter;
