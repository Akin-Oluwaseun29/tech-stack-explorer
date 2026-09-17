import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";

export type Project = {
  slug: string;
  title: string;
  /** Short line shown in listings. */
  summary: string;
  year: string;
  role: string;
  client: string;
  tags: string[];
  image: string;
  imageAlt: string;
  featured: boolean;
  /** Longer paragraphs for the detail page. */
  body: string[];
  outcomes: string[];
};

/**
 * SAMPLE CONTENT — replace with real projects.
 * Everything below is placeholder text.
 */
export const projects: Project[] = [
  {
    slug: "orbit-banking",
    title: "Orbit Banking",
    summary: "A dark-first mobile banking app rebuilt around one-tap transfers.",
    year: "2026",
    role: "Product design, prototyping",
    client: "Sample client",
    tags: ["Product", "Mobile", "Design system"],
    image: project1,
    imageAlt: "Dark mobile banking app screens with amber accents beside two cards",
    featured: true,
    body: [
      "Sample case study text. Describe the problem you were handed: what was broken, who it affected, and what the business needed from a fix.",
      "Then describe the work. Research, the ideas you tried, what you threw away, and the reasoning behind the direction you shipped.",
      "Close with how it landed and what you would do differently next time.",
    ],
    outcomes: ["Sample metric", "Sample metric", "Sample metric"],
  },
  {
    slug: "halfmoon-identity",
    title: "Halfmoon Identity",
    summary: "Geometric brand identity and print system for a design studio.",
    year: "2025",
    role: "Identity, art direction",
    client: "Sample client",
    tags: ["Branding", "Print"],
    image: project2,
    imageAlt: "Cream stationery set with charcoal and amber geometric marks",
    featured: true,
    body: [
      "Sample case study text. Explain the brief and the constraints you designed inside.",
      "Show how the mark, palette and typography were built, and how they hold together across print and screen.",
    ],
    outcomes: ["Sample metric", "Sample metric"],
  },
  {
    slug: "signal-analytics",
    title: "Signal Analytics",
    summary: "A calm analytics dashboard for teams who hate dashboards.",
    year: "2025",
    role: "UX, interface design",
    client: "Sample client",
    tags: ["Web app", "Data"],
    image: project3,
    imageAlt: "Dark analytics dashboard with amber charts on a laptop in a dim room",
    featured: true,
    body: [
      "Sample case study text. Set out what people were trying to answer and why the old tool got in the way.",
      "Describe the information hierarchy you settled on and how you tested it.",
    ],
    outcomes: ["Sample metric", "Sample metric"],
  },
  {
    slug: "matte-packaging",
    title: "Matte Packaging",
    summary: "Unboxing system for a small-batch homeware label.",
    year: "2024",
    role: "Packaging, photography direction",
    client: "Sample client",
    tags: ["Packaging", "Art direction"],
    image: project4,
    imageAlt: "Three matte charcoal boxes with amber tape under dramatic light",
    featured: false,
    body: [
      "Sample case study text. Cover the material choices, the cost limits, and how the system scales across product sizes.",
    ],
    outcomes: ["Sample metric"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
