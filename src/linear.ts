import { LinearClient, Issue } from "@linear/sdk";

export interface LinearIssueItem {
  id: string;
  identifier: string;
  title: string;
  description: string | undefined;
  url: string;
  stateName: string;
  updatedAt: Date;
  createdAt: Date;
  priority: number;
}

export async function fetchActiveIssues(
  token: string,
  username: string
): Promise<LinearIssueItem[]> {
  const client = new LinearClient({ apiKey: token });

  const issueConnection = await client.issues({
    filter: {
      assignee: { displayName: { eqIgnoreCase: username } },
      state: { type: { in: ["started", "unstarted"] } },
    },
    first: 50,
  });

  const items: LinearIssueItem[] = [];

  for (const issue of issueConnection.nodes) {
    const state = await issue.state;

    items.push({
      id: issue.id,
      identifier: issue.identifier,
      title: issue.title,
      description: issue.description,
      url: issue.url,
      stateName: state?.name ?? "Unknown",
      updatedAt: issue.updatedAt,
      createdAt: issue.createdAt,
      priority: issue.priority,
    });
  }

  return items;
}
