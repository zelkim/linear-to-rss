# Linear to RSS

Serves an RSS feed of your active Linear issues (Todo and In Progress). Designed for use with Zen's RSS live folder feature.

## Setup

```bash
npm install
```

## Usage

### Development

```bash
npm run dev
```

### Production

```bash
npm run build
npm start
```

The server starts on port 3000 (override with `PORT` env var).

## Endpoint

```
GET /feed?token=<LINEAR_API_KEY>&username=<DISPLAY_NAME>
```

| Param      | Description                                          |
| ---------- | ---------------------------------------------------- |
| `token`    | Your Linear personal API key                         |
| `username` | Your Linear display name (the name shown on your profile) |

### Example

```
http://localhost:3000/feed?token=lin_api_xxxxx&username=Sean
```

Returns an RSS 2.0 XML feed containing all issues with status **Todo** or **In Progress** assigned to the given user. Each item includes the issue identifier, title, description, status, and a direct link to the issue in Linear.

## Getting a Linear API Key

1. Go to [Linear Settings > API](https://linear.app/settings/api)
2. Create a personal API key
3. Use it as the `token` query parameter
