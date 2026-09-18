import projectNectarEmail from "@/assets/project-nectar-email.jpg";
import projectCourseEmail from "@/assets/project-course-email.jpg";
import projectAdesaAds from "@/assets/project-adesa-ads.jpg";
import projectFabtopsAds from "@/assets/project-fabtops-ads.jpg";
import projectAdesaStrategy from "@/assets/project-adesa-strategy.jpg";
import projectFabtopsStrategy from "@/assets/project-fabtops-strategy.jpg";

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
 * Case studies. Client names and services are real; the narrative text,
 * years and outcome metrics are DRAFTS — replace with real details.
 */
export const projects: Project[] = [
  {
    slug: "nectar-beauty-hub-email-marketing",
    title: "Nectar Beauty Hub — Email Marketing",
    summary:
      "Campaigns and automated flows that turned one-time beauty shoppers into repeat customers.",
    year: "2025",
    role: "Email marketing, lifecycle",
    client: "Nectar Beauty Hub",
    tags: ["Email marketing", "E-commerce"],
    image: projectNectarEmail,
    imageAlt:
      "Laptop showing a polished beauty-brand promotional email beside skincare products and flowers",
    featured: true,
    body: [
      "Draft case study text. Set up the brief: what Nectar Beauty Hub's email programme looked like before, and what the business needed it to do.",
      "Describe the work: the campaigns and automated flows you built, the segments you introduced, and how the copy and offers were shaped.",
      "Close with how the numbers moved and what you would push further next time.",
    ],
    outcomes: ["Draft metric", "Draft metric", "Draft metric"],
  },
  {
    slug: "course-creator-email-marketing",
    title: "Course Creator — Email Marketing",
    summary:
      "A launch sequence and nurture emails that moved subscribers from free content to enrolled students.",
    year: "2025",
    role: "Email marketing, launches",
    client: "Course creator",
    tags: ["Email marketing", "Launch"],
    image: projectCourseEmail,
    imageAlt: "Laptop showing a course welcome email beside a notebook with launch plans",
    featured: false,
    body: [
      "Draft case study text. Introduce the creator, the course, and the audience they were trying to convert.",
      "Walk through the sequence: how the launch was paced, what each email had to earn, and where the copy carried the sale.",
    ],
    outcomes: ["Draft metric", "Draft metric"],
  },
  {
    slug: "adesa-energy-meta-ads",
    title: "Adesa Energy — Meta Ads",
    summary:
      "Paid campaigns on Facebook and Instagram that put the brand in front of the right buyers and kept cost per result falling.",
    year: "2025",
    role: "Media buying, Meta Ads",
    client: "Adesa Energy",
    tags: ["Meta Ads", "Performance"],
    image: projectAdesaAds,
    imageAlt: "Laptop showing a Meta Ads Manager dashboard with rising performance charts",
    featured: true,
    body: [
      "Draft case study text. Explain the starting point: audiences, budget, and what the campaigns had to deliver for the business.",
      "Describe the build: campaign structure, audience testing, creative angles, and how spend was reallocated as results came in.",
      "Close with performance over time and what the next test would be.",
    ],
    outcomes: ["Draft metric", "Draft metric", "Draft metric"],
  },
  {
    slug: "fabtops-meta-ads",
    title: "Fabtops — Meta Ads",
    summary:
      "Direct-response ads built to sell product on sight — tested, iterated and scaled across placements.",
    year: "2025",
    role: "Media buying, creative testing",
    client: "Fabtops",
    tags: ["Meta Ads", "E-commerce"],
    image: projectFabtopsAds,
    imageAlt: "Smartphone showing a product ad beside printed ad concept cards and textiles",
    featured: false,
    body: [
      "Draft case study text. Set out what Fabtops was selling, who the ads were for, and the target return on spend.",
      "Show how the ads were tested: hooks, formats and offers, and which combinations earned budget.",
    ],
    outcomes: ["Draft metric", "Draft metric"],
  },
  {
    slug: "adesa-media-creative-strategy",
    title: "Adesa Media — Creative Strategy",
    summary:
      "Positioning, angles and messaging that gave every channel a clear story to tell.",
    year: "2025",
    role: "Creative strategy, messaging",
    client: "Adesa Media",
    tags: ["Creative strategy", "Messaging"],
    image: projectAdesaStrategy,
    imageAlt: "Campaign moodboard wall with concepts, colour swatches and messaging notes",
    featured: true,
    body: [
      "Draft case study text. Start with the strategic problem: how the brand was being read, and the gap between that and how it wanted to be read.",
      "Explain the thinking: the positioning chosen, the angles explored and discarded, and the message hierarchy that came out of it.",
      "Close with how the strategy showed up across channels and what it unlocked for the paid and email work.",
    ],
    outcomes: ["Draft metric", "Draft metric"],
  },
  {
    slug: "fabtops-creative-strategy",
    title: "Fabtops — Creative Strategy",
    summary:
      "The concepts and ad angles behind the campaigns — built to stop the scroll and sell the product.",
    year: "2025",
    role: "Creative strategy, ad concepts",
    client: "Fabtops",
    tags: ["Creative strategy", "Advertising"],
    image: projectFabtopsStrategy,
    imageAlt: "Table covered with printed campaign concepts, ad headlines and audience notes",
    featured: false,
    body: [
      "Draft case study text. Describe the brief and the audience insight the creative was built around.",
      "Show how the concepts were developed and which angles the audience responded to, and how that fed the ads.",
    ],
    outcomes: ["Draft metric", "Draft metric"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
