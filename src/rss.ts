import { Feed } from "feed";
import { LinearIssueItem } from "./linear";

export function buildRssFeed(
  issues: LinearIssueItem[],
  username: string
): string {
  const feed = new Feed({
    title: `Linear Issues — ${username}`,
    description: `Active issues assigned to ${username}`,
    id: `linear-rss-${username}`,
    link: "https://linear.app",
    language: "en",
    updated: issues.length > 0
      ? new Date(Math.max(...issues.map((i) => i.updatedAt.getTime())))
      : new Date(),
    copyright: "",
  });

  for (const issue of issues) {
    feed.addItem({
      title: `${issue.identifier}: ${issue.title}`,
      id: issue.id,
      link: issue.url,
      description: issue.description ?? "",
      date: issue.updatedAt,
      published: issue.createdAt,
      category: [{ name: issue.stateName }],
    });
  }

  return feed.rss2();
}
