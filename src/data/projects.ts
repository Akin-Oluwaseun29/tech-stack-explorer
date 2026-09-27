import projectNectarEmail from "@/assets/project-nectar-email.jpg";
import projectCourseEmail from "@/assets/project-course-email.jpg";
import projectAdesaAds from "@/assets/project-adesa-ads.jpg";
import projectAdesaMediaAds from "@/assets/project-adesa-media-ads.jpg";
import projectFabtopsAds from "@/assets/project-fabtops-ads.jpg";
import projectAdesaStrategy from "@/assets/project-adesa-strategy.jpg";
import projectFabtopsStrategy from "@/assets/project-fabtops-strategy.jpg";
import projectHeelEmail from "@/assets/project-heel-email.jpg";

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
  /** Longer paragraphs for the detail page. */
  body: string[];
  outcomes: string[];
};

/**
 * Case studies, in the order they appear in the Selected Work gallery.
 * Client names and services are real; the narrative text, years and
 * outcome metrics are DRAFTS — replace with real details.
 */
export const projects: Project[] = [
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
    body: [
      "Draft case study text. Explain the starting point: audiences, budget, and what the campaigns had to deliver for the business.",
      "Describe the build: campaign structure, audience testing, creative angles, and how spend was reallocated as results came in.",
      "Close with performance over time and what the next test would be.",
    ],
    outcomes: ["Draft metric", "Draft metric", "Draft metric"],
  },
  {
    slug: "adesa-media-meta-ads",
    title: "Adesa Media — Meta Ads",
    summary:
      "Direct-response paid social built on the brand's creative strategy — hooks, formats and offers tested until the winners earned the budget.",
    year: "2025",
    role: "Media buying, Meta Ads",
    client: "Adesa Media",
    tags: ["Meta Ads", "Media & entertainment"],
    image: projectAdesaMediaAds,
    imageAlt: "Smartphone showing an Instagram ad for a media brand beside printed ad creative cards",
    body: [
      "Draft case study text. Set out what Adesa Media was promoting, who the ads targeted and what a result was worth to the business.",
      "Describe the campaign structure and the testing loop: hooks, formats and placements, and how spend followed performance.",
      "Close with what the ads delivered and what the next round of testing would explore.",
    ],
    outcomes: ["Draft metric", "Draft metric", "Draft metric"],
  },
  {
    slug: "luxebyfabtops-meta-ads",
    title: "Luxebyfabtops — Meta Ads",
    summary:
      "Direct-response ads built to sell product on sight — tested, iterated and scaled across placements.",
    year: "2025",
    role: "Media buying, creative testing",
    client: "Luxebyfabtops",
    tags: ["Meta Ads", "E-commerce"],
    image: projectFabtopsAds,
    imageAlt: "Smartphone showing a product ad beside printed ad concept cards and textiles",
    body: [
      "Draft case study text. Set out what Luxebyfabtops was selling, who the ads were for, and the target return on spend.",
      "Show how the ads were tested: hooks, formats and offers, and which combinations earned budget.",
    ],
    outcomes: ["Draft metric", "Draft metric"],
  },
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
    body: [
      "Draft case study text. Set up the brief: what Nectar Beauty Hub's email programme looked like before, and what the business needed it to do.",
      "Describe the work: the campaigns and automated flows you built, the segments you introduced, and how the copy and offers were shaped.",
      "Close with how the numbers moved and what you would push further next time.",
    ],
    outcomes: ["Draft metric", "Draft metric", "Draft metric"],
  },
  {
    slug: "coursesthattransform-email-marketing",
    title: "Coursesthattransform — Email Marketing",
    summary:
      "A launch sequence and nurture emails that moved subscribers from free content to enrolled students.",
    year: "2025",
    role: "Email marketing, launches",
    client: "Coursesthattransform",
    tags: ["Email marketing", "Launch"],
    image: projectCourseEmail,
    imageAlt: "Laptop showing a course welcome email beside a notebook with launch plans",
    body: [
      "Draft case study text. Introduce Coursesthattransform, the course, and the audience they were trying to convert.",
      "Walk through the sequence: how the launch was paced, what each email had to earn, and where the copy carried the sale.",
    ],
    outcomes: ["Draft metric", "Draft metric"],
  },
  {
    slug: "themostcomfortableheel-email-marketing",
    title: "Themostcomfortableheel.com — Email Marketing",
    summary:
      "Email campaigns and flows for a footwear brand — from welcome series to repeat-purchase campaigns that kept customers coming back.",
    year: "2025",
    role: "Email marketing, lifecycle",
    client: "Themostcomfortableheel.com",
    tags: ["Email marketing", "E-commerce"],
    image: projectHeelEmail,
    imageAlt: "Smartphone showing an elegant email for a luxury heel brand beside a heeled shoe",
    body: [
      "Draft case study text. Describe the brand's starting point: list health, what the emails looked like, and what the business needed from the channel.",
      "Explain the flows and campaigns built — welcome, browse and cart recovery, and the promotional calendar — and how the copy matched the brand.",
      "Close with how revenue from email moved and what would be tested next.",
    ],
    outcomes: ["Draft metric", "Draft metric", "Draft metric"],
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
    body: [
      "Draft case study text. Start with the strategic problem: how the brand was being read, and the gap between that and how it wanted to be read.",
      "Explain the thinking: the positioning chosen, the angles explored and discarded, and the message hierarchy that came out of it.",
      "Close with how the strategy showed up across channels and what it unlocked for the paid and email work.",
    ],
    outcomes: ["Draft metric", "Draft metric"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
