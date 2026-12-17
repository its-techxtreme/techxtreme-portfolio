import Elias from "../ui/elias-author-hero";
import { EMAIL, SOCIAL } from "../../lib/constants";

const books = [
  {
    label: "Now live",
    title: "OutreachOS",
    coverLines: ["Outreach", "OS"],
    topics: ["Lead vault", "Next.js", "Live"],
    art: "days" as const,
    colors: { cover: "#d3e6f1", type: "#0e1114", spine: "#0047ab" },
    chapter: "Case study",
    chapterTitle: "One vault for every lead",
    text: "Cold outreach dies in messy sheets. One private vault fixes it: import leads, filter what matters today, and dial with the script still on screen.",
    href: "/work/outreachos",
  },
  {
    label: "Live demo",
    title: "Project AP-I",
    coverLines: ["Project", "AP-I"],
    topics: ["Automation", "Queue", "n8n"],
    art: "path" as const,
    colors: { cover: "#e2daf0", type: "#0e1114", spine: "#2450c4" },
    chapter: "Case study",
    chapterTitle: "Submit, process, publish",
    text: "Manual posting loops forever: download, watermark, caption, upload twice. AP-I turns it into a queue — paste a Reel, pick a niche, and it publishes.",
    href: "/work/project-ap-i",
  },
  {
    label: "Client work",
    title: "London Museums",
    coverLines: ["London", "Museums"],
    topics: ["WordPress", "SEO", "Directory"],
    art: "lamp" as const,
    colors: { cover: "#d3e3d2", type: "#0e1114", spine: "#456ed3" },
    chapter: "Case study",
    chapterTitle: "SEO treated as product work",
    text: "Not a template swap: a bespoke theme, a custom directory plugin, and SEO treated as product work — 100+ listings, 350+ organic visits a month.",
    href: "/work/london-museums",
  },
  {
    label: "R&D",
    title: "Project Aura",
    coverLines: ["Project", "Aura"],
    topics: ["Voice AI", "Memory", "Python"],
    art: "sunrise" as const,
    colors: { cover: "#f8dccb", type: "#0e1114", spine: "#6f94e4" },
    chapter: "Case study",
    chapterTitle: "An assistant that stays home",
    text: "R&D for an assistant that stays on your machine: voice in and out, four-tier memory that compounds across sessions, and approval-gated automation.",
    href: "/work/aura",
  },
];

export function AuthorHero() {
  return (
    <Elias
      brand={{ name: "Atharva Chavan", href: "/" }}
      navLinks={{
        left: [
          { label: "Home", href: "/", active: true },
          { label: "About me", href: "/about" },
        ],
        right: [
          { label: "Books", href: "/work" },
          { label: "Journal", href: "/work" },
        ],
      }}
      navCta={{ label: "Contact", href: "/contact" }}
      navStatus={{ label: "Open to work", detail: "2026" }}
      name={{ first: "Atharva", last: "Chavan" }}
      intro={{
        roles: ["Developer", "Designer", "Problem solver"],
        headline: ["Stories and ideas", "for a more thoughtful", "tomorrow."],
        description:
          "I take ideas from first sketch to shipped software — lead tools, automation, directories — and write about what the work teaches me.",
      }}
      portrait={{
        src: "/assets/atharva-cutout.webp",
        width: 986,
        height: 1731,
        alt: "Atharva Chavan standing with arms crossed in a dark green shirt",
      }}
      books={books}
      bookCard={{ href: "/work", open: "Open", close: "Close and show the next book", folio: "1" }}
      letter={{
        eyebrow: "A letter to tomorrow",
        greeting: "Dear tomorrow,",
        stamp: "Seal & send",
        postmark: "Tomorrow",
        seal: "A",
        sealing: "Sealed for tomorrow",
        messages: [
          "I will send the written update before you have to ask for one.",
          "I will lock scope and success metrics before the build begins.",
          "I will test every deliverable on a real device before it ships.",
          "I will hand over docs you can operate without me in the room.",
        ],
        counter: "Letter",
      }}
      socialLinks={[
        { label: "GitHub", href: SOCIAL.github },
        { label: "Email", href: `mailto:${EMAIL}` },
      ]}
    />
  );
}
