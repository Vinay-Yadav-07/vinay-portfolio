export interface GitHubRepoMetadata {
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
  topics: string[];
}

const GITHUB_OWNER = "Vinay-Yadav-07";

/**
 * Fetches public repository metadata from GitHub with Next.js caching and
 * graceful fallback so the portfolio never fails if GitHub API is rate-limited
 * or unreachable during build or runtime.
 */
export async function fetchRepoMetadata(
  repoName: string
): Promise<GitHubRepoMetadata | null> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_OWNER}/${repoName}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "vinay-yadav-portfolio",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) return null;
    const data = await res.json();

    return {
      stars: typeof data.stargazers_count === "number" ? data.stargazers_count : 0,
      forks: typeof data.forks_count === "number" ? data.forks_count : 0,
      language: typeof data.language === "string" ? data.language : null,
      updatedAt: typeof data.updated_at === "string" ? data.updated_at : "",
      topics: Array.isArray(data.topics) ? data.topics : [],
    };
  } catch {
    return null;
  }
}
