import { DATA } from "@/data/portfolio-data";
import { HOME_URL, PUBLIC_GITHUB, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const section = (id: string) => new URL(`#${id}`, HOME_URL).href;
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "## Key facts",
    `- Current role: ${DATA.title} at IPS Energy, Dubai, United Arab Emirates (since September 2026).`,
    "- Also: Backend Engineer and founder/developer of Kasbio (https://kasbio.com/), Arabic-first ERP and point-of-sale software for small shops.",
    "- Background: enterprise IT support, networking, IoT integration, Moodle LMS, and multi-tenant SaaS backends for healthcare and finance.",
    "- Languages: Arabic (native), English (proficient).",
    `- Contact: ${DATA.email} · ${DATA.linkedin} · ${PUBLIC_GITHUB}`,
    "",
    "## Services",
    ...DATA.services.map((service) => `- ${service.title}: ${service.description}`),
    "",
    "## Skills",
    ...DATA.skills.map((group) => `- ${group.category}: ${group.items.join(", ")}`),
    "",
    "## Selected projects",
    ...DATA.projects.map((project) => `- ${project.title}: ${project.description}`),
    "",
    "## Portfolio sections",
    `- [About](${section("about")}): Current role and professional background.`,
    `- [Services](${section("services")}): Customer delivery, backend SaaS, and IT/LMS/IoT integration.`,
    `- [Skills](${section("skills")}): Technical skills by category.`,
    `- [Experience](${section("experience")}): Roles and dates at IPS Energy and previous employers.`,
    `- [Projects](${section("projects")}): Selected SaaS and software projects, led by Kasbio.`,
    `- [Education](${section("education")}): Degree, GRA accreditation, and networking.`,
    `- [Contact](${section("contact")}): Email, phone, LinkedIn, GitHub, WhatsApp, and CV download.`,
    `- [Public GitHub profile](${PUBLIC_GITHUB}): Public code and profile.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
