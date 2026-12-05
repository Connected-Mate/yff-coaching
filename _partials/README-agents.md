# AI assistants and agents

What makes the site readable by AI assistants (ChatGPT, Gemini, Claude, Perplexity, Copilot) and by browser
agents. Everything here is static, read-only and safe to leave on if nothing ever reads it.

## What is in place

| File | What it does | Who reads it |
|---|---|---|
| `/llms.txt` | Short fact sheet plus the list of pages (llmstxt.org format) | Assistants and tools that look for it. Few crawlers fetch it on their own (Ahrefs, 2026: most files get no request). Cheap to keep, no ranking effect. |
| `/llms-full.txt` | Every public fact and the FAQ answers in one file | Same; also handy to paste into an assistant |
| `/js/webmcp.js` | Registers four read-only WebMCP tools when the browser has the API | Chrome with WebMCP on (see below). Does nothing elsewhere. |
| JSON-LD on each page | Person, LocalBusiness, Service, FAQPage… (owned by the page builders) | Google, Bing and every assistant. This is the part that counts most today. |
| `robots.txt` | Lets the AI crawlers in (owned by Agent G) | GPTBot, ClaudeBot, PerplexityBot, Google-Extended… |

## The script line (every indexable page, last line of the head block)

```html
<script defer src="/js/webmcp.js?v=20261205"></script>
```

Not on `/go/*`, the old-path redirect stubs or `_partials/*`. Bump `?v=` when the file changes.

## WebMCP: state on 5 December 2026

- WebMCP lets a page hand tools to the browser's AI agent. It is a Draft Community Group Report of the W3C Web
  Machine Learning Community Group (editors from Google and Microsoft), not a standard.
- Only Chrome implements it: origin trial since Chrome 149, or locally with `chrome://flags/#enable-webmcp-testing`.
  No shipping date announced for Firefox, Safari or Edge.
- The entry point moved: `navigator.modelContext` was deprecated in Chrome 150 and removed in Chrome 152; it is
  now `document.modelContext`. `js/webmcp.js` checks `document.modelContext` first, then `navigator.modelContext`.
- `registerTool()` returns a Promise since Chrome 151; `provideContext()` and `unregisterTool()` are gone. The file
  uses `registerTool()` only.
- Source to re-check when Chrome changes: https://developer.chrome.com/docs/ai/webmcp/updates

So today a normal visitor's browser exposes nothing. The tools appear for people who switched the flag on, and
for everyone on Chrome if an origin-trial token is added (optional; see the TODO-ALEX in `js/webmcp.js`: register
`https://www.yffcoaching.com` on the WebMCP origin trial page and paste the token in `ORIGIN_TRIAL_TOKEN`).

## The four tools

All carry `readOnlyHint: true`, take an optional `lang` (`fr` / `en`, default = language of the page) and return
a plain JSON object.

| Tool | Returns |
|---|---|
| `get_coach_info` | Name, role, Toulouse 31400, areas served, qualifications, "20+ courses HYROX avec ses athlètes", the F45 studio as workplace with the independence line, languages, links |
| `get_services_and_prices` | The services with their page and price, as published on the pages: online programme 250 € / 3 months and 485 € / 6 months; online HYROX coaching 110 € trial month, 315 € / 3 months, 595 € / 6 months; "on request" otherwise. Plus the HYROX Toulouse 2027 dates |
| `get_running_club` | Every Monday, Toulouse Est / Balma, how to join. Time, place and price say "shared over WhatsApp or Instagram" until Q2 is answered |
| `get_contact_link` | A `wa.me` link with a pre-filled line (`subject`: general, hyrox, running_club, personal_training, online_coaching; optional `message`, cut at 300 characters), phone, Instagram, `sent: false` |

No tool sends, books, stores or fetches anything. `get_contact_link` only builds a link; the visitor opens it and
presses Send.

## Rules when editing

- The `_partials/head.html` block already carries the line, so a new page built from it gets the tools.
- One fact sheet, three copies: `FACTS` in `js/webmcp.js`, `/llms.txt`, `/llms-full.txt`. Change all three together.
- Only facts that are visible on the site. Never the home street address, never an invented time, price, result
  or review. Unknown = "on request" / "shared over WhatsApp".
- When Q2 (Running Club time, place, price) is answered: update `running` in `js/webmcp.js` (FR and EN), the
  Running Club lines of both llms files, and the Running Club pages.
- Keep the tools read-only. A tool that books or sends would need `consequentialHint` and a user confirmation.

## Test

Local server from the repo root, then open any page in Chrome with `chrome://flags/#enable-webmcp-testing` on;
the tools show in DevTools. Without Chrome: mock `document.modelContext.registerTool`, load the page and call
each tool's `execute({})`.

## Looked at and left out

- **`/.well-known/` files:** none added. The MCP discovery file (`/.well-known/mcp-server`) is an individual IETF
  draft and announces a real MCP server, which a static site does not have. Publishing one would be a false claim.
- **NLWeb (Microsoft):** needs a server answering `/ask` and `/mcp`. Not possible on GitHub Pages. Its input is
  schema.org data, which the pages already carry, so nothing is lost.
- **WebMCP declarative forms** (`toolname` attributes on a `<form>`): the site has no form.
- **schema.org actions:** a `potentialAction` on the business node is real and harmless, and belongs to the
  master JSON-LD of the home page (Agent B):
  `"potentialAction": {"@type": "CommunicateAction", "name": "Écrire sur WhatsApp", "target": {"@type": "EntryPoint", "urlTemplate": "https://wa.me/33750355310", "actionPlatform": ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"]}}`.
  Google shows no rich result for it; it only helps agents find the contact route.
