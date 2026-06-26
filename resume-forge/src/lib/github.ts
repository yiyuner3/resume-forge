import { Octokit } from "@octokit/rest";
import { ResumeData } from "./types";

export async function importFromGitHub(username: string): Promise<Partial<ResumeData>> {
  const octokit = new Octokit();

  const [userRes, reposRes] = await Promise.all([
    octokit.users.getByUsername({ username }),
    octokit.repos.listForUser({ username, sort: "updated", per_page: 10 }),
  ]);

  const user = userRes.data;
  const repos = reposRes.data.filter((r) => !r.fork && r.description);

  const personal = {
    name: user.name || user.login,
    title: user.bio || "",
    email: user.email || "",
    phone: "",
    location: user.location || "",
    website: user.blog || "",
    github: user.login,
    linkedin: "",
    summary: user.bio || "",
  };

  const projects = repos.slice(0, 6).map((r) => ({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2),
    name: r.name,
    description: r.description || "",
    url: r.html_url,
    tech: (r.topics || []) as string[],
  }));

  return { personal, projects };
}