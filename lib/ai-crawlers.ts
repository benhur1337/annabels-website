// Product tokens advertised by crawlers, AI search and on-demand fetching agents.
export const aiCrawlers = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "Claude-Agent",
  "PerplexityBot", "Perplexity-User", "CCBot",
  "meta-externalagent", "meta-externalfetcher", "Amazonbot", "Amzn-SearchBot", "Amzn-User",
];

const crawlerToken = new RegExp(`(?:^|[^a-z0-9_-])(?:${aiCrawlers.join("|")})(?=$|[^a-z0-9_-])`, "i");

export function isAiCrawler(userAgent: string | null) {
  return userAgent !== null && crawlerToken.test(userAgent);
}
