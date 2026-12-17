export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  htmlUrl: string;
  updatedAt: string | null;
  isFork: boolean;
  relationship: "Flagship" | "Collaborative (Fork)" | "Project";
}

export interface GitHubSnapshot {
  username: string;
  profileUrl: string;
  publicReposCount: number | null;
  repos: GitHubRepoSummary[];
  source: "live" | "curated-fallback";
  statusLabel: string;
}

const CURATED_FALLBACK_REPOS: GitHubRepoSummary[] = [
  {
    name: "yield",
    description:
      "Cost-aware LLM routing with calibrated predictions, atomic spend accounting, React, FastAPI, and reproducible benchmarks.",
    language: "Python",
    htmlUrl: "https://github.com/shriram-sura/yield",
    updatedAt: null,
    isFork: false,
    relationship: "Flagship",
  },
  {
    name: "retainiq",
    description:
      "ML-powered customer churn prediction and retention analytics platform (co-developed with Koushik Reddy).",
    language: "TypeScript",
    htmlUrl: "https://github.com/shriram-sura/retainiq",
    updatedAt: null,
    isFork: false,
    relationship: "Flagship",
  },
  {
    name: "smart-canteen",
    description:
      "Full-stack campus food ordering platform with JWT auth, Kitchen Studio, and 19 automated unit tests.",
    language: "JavaScript",
    htmlUrl: "https://github.com/shriram-sura/smart-canteen",
    updatedAt: null,
    isFork: false,
    relationship: "Flagship",
  },
  {
    name: "nimble-drive-ai",
    description:
      "Fleet operations dashboard prototype with role-separated routes and Supabase integration.",
    language: "TypeScript",
    htmlUrl: "https://github.com/shriram-sura/nimble-drive-ai",
    updatedAt: null,
    isFork: false,
    relationship: "Project",
  },
  {
    name: "Event-Management-System",
    description:
      "Forked collaborative full-stack event and QR ticketing platform.",
    language: "JavaScript",
    htmlUrl: "https://github.com/shriram-sura/Event-Management-System",
    updatedAt: null,
    isFork: true,
    relationship: "Collaborative (Fork)",
  },
];

const REPO_ORDER = new Map<string, number>([
  ["yield", 0],
  ["retainiq", 1],
  ["smart-canteen", 2],
  ["nimble-drive-ai", 3],
  ["Event-Management-System", 4],
]);

interface RawGitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  updated_at: string;
  fork: boolean;
}

interface RawGitHubUser {
  public_repos?: number;
}

function resolveRelationship(
  name: string,
  isFork: boolean,
): GitHubRepoSummary["relationship"] {
  if (name === "yield" || name === "retainiq" || name === "smart-canteen") {
    return "Flagship";
  }
  if (isFork || name === "Event-Management-System") {
    return "Collaborative (Fork)";
  }
  return "Project";
}

export async function getGitHubSnapshot(): Promise<GitHubSnapshot> {
  const username = "shriram-sura";
  const profileUrl = `https://github.com/${username}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);

  try {
    if (process.env.GITHUB_API_FORCE_FALLBACK === "1") {
      throw new Error("Forced fallback mode");
    }

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        next: { revalidate: 3600 },
        signal: controller.signal,
        headers: { Accept: "application/vnd.github+json" },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?per_page=30&sort=updated`,
        {
          next: { revalidate: 3600 },
          signal: controller.signal,
          headers: { Accept: "application/vnd.github+json" },
        },
      ),
    ]);

    if (userRes.status === 403 || userRes.status === 429 || reposRes.status === 403 || reposRes.status === 429) {
      throw new Error("GitHub API rate limit reached");
    }
    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API unavailable (${userRes.status}/${reposRes.status})`);
    }

    const userData = (await userRes.json()) as RawGitHubUser;
    const reposData = (await reposRes.json()) as RawGitHubRepo[];

    const selected = reposData
      .filter((r) => REPO_ORDER.has(r.name))
      .sort((a, b) => (REPO_ORDER.get(a.name) ?? 99) - (REPO_ORDER.get(b.name) ?? 99))
      .map((r) => {
        const curated = CURATED_FALLBACK_REPOS.find((c) => c.name === r.name);
        return {
          name: r.name,
          description: r.description ?? curated?.description ?? null,
          language: r.language ?? curated?.language ?? null,
          htmlUrl: r.html_url,
          updatedAt: r.updated_at ? r.updated_at.slice(0, 10) : null,
          isFork: r.fork,
          relationship: resolveRelationship(r.name, r.fork),
        };
      });

    if (selected.length === 0) {
      throw new Error("Expected repositories missing from GitHub response");
    }

    return {
      username,
      profileUrl,
      publicReposCount:
        typeof userData.public_repos === "number" ? userData.public_repos : null,
      repos: selected,
      source: "live",
      statusLabel: "Live GitHub API metadata",
    };
  } catch {
    return {
      username,
      profileUrl,
      publicReposCount: null,
      repos: CURATED_FALLBACK_REPOS,
      source: "curated-fallback",
      statusLabel: "Curated metadata (offline fallback)",
    };
  } finally {
    clearTimeout(timeout);
  }
}
