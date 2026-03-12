import express from "express";
import { fetchActiveIssues } from "./linear";
import { buildRssFeed } from "./rss";

const app = express();
const PORT = process.env.PORT ?? 4000;

app.get("/feed", async (req, res) => {
  const token = req.query.token as string | undefined;
  const username = req.query.username as string | undefined;

  if (!token || !username) {
    res.status(400).send("Missing required query params: token, username");
    return;
  }

  try {
    const issues = await fetchActiveIssues(token, username);
    const xml = buildRssFeed(issues, username);
    res.set("Content-Type", "application/rss+xml; charset=utf-8");
    res.send(xml);
  } catch (err) {
    console.error("Failed to fetch issues:", err);
    res.status(500).send("Failed to fetch issues from Linear");
  }
});

app.listen(PORT, () => {
  console.log(`Linear RSS feed server running on http://localhost:${PORT}`);
  console.log(`Usage: http://localhost:${PORT}/feed?token=YOUR_TOKEN&username=YOUR_NAME`);
});
