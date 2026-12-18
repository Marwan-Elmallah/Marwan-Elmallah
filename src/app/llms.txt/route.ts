import { HOME_URL, PUBLIC_GITHUB, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const section = (id: string) => new URL(`#${id}`, HOME_URL).href;
  const text = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "## Portfolio",
    `- [About](${section("about")}): Current role and professional background.`,
    `- [Experience](${section("experience")}): Roles and dates at IPS Energy and previous employers.`,
    `- [Projects](${section("projects")}): Selected backend and software projects.`,
    `- [Public GitHub profile](${PUBLIC_GITHUB}): Public code and profile.`,
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
