# n8n-nodes-cloro

This is an n8n community node for [cloro API](https://cloro.com/docs). It lets you extract structured data from AI responses and search results in your n8n workflows.

cloro is the API for AI answers. cloro is an API that returns the answers of AI answer engines and search engines as structured data: the answer text, its sources and its citations. This node supports ChatGPT, Google Search, Google News, Google AI Mode, Gemini, Bing Search, Bing AI Mode (Copilot Search in Bing) and Meta AI. Google AI Overview is an option of Google Search.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

[Installation](#installation)
[Operations](#operations)
[Credentials](#credentials)
[Compatibility](#compatibility)
[Usage](#usage)
[Resources](#resources)
[Version history](#version-history)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

To install this node, run the following command in your n8n installation directory:

```bash
npm install n8n-nodes-cloro
```

Or use the community nodes installation feature in the n8n UI by searching for `n8n-nodes-cloro`.

## Operations

Since version 0.2.0 each AI engine is its own resource, mapping 1:1 to the matching [cloro monitor endpoint](https://cloro.com/docs/guides/making-requests/sync) (`POST /v1/monitor/<engine>`). Workflows built with earlier versions keep the original provider dropdown and continue to work unchanged.

### Engine resources (Monitor)

Each engine resource supports a **Monitor** operation that extracts structured data from that engine:

- **Bing AI Mode**: The Bing AI Mode answer, with sources and citation pills (`POST /v1/monitor/bing/aimode`)
- **Bing Search**: Bing organic results and ads, with the AI Overview (Bing's AI summary at the top of the results page) as an option (`POST /v1/monitor/bing`)
- **ChatGPT**: OpenAI's ChatGPT with optional raw response and search queries
- **Google AI Mode**: Google's AI-powered search mode
- **Google Gemini**: Google's Gemini AI model
- **Google News**: Google News search results
- **Google Search**: Traditional Google Search with AI Overview support
- **Meta AI**: The Meta AI answer, with sources and citation pills (`POST /v1/monitor/meta-ai`)

**Engine-Specific Options:**
- **Google Search**: Query, country, location or UULE (sub-country targeting), device type (desktop, mobile, iOS or Android), number of pages (1-3, or up to 10 with infinite scroll on a phone), infinite scroll, include HTML, include AI Overview, include markdown. Google asks for sign-in on result pages 4 and later. To get results past page 3, set a phone device and turn on infinite scroll: the node then gets all pages as one page, where every result has page 1 and the position counts on from 1
- **Google News**: Query, country (required), device type (desktop, mobile, iOS or Android), number of pages (1-10), include HTML
- **Other AI Engines**: Prompt, country, include HTML, include markdown
- **ChatGPT (additional)**: Include raw response, include search queries (query fan-out)
- **Bing AI Mode**: The prompt can have a maximum of 3,500 characters after URL encoding (fewer for non-Latin scripts)
- **Meta AI**: The prompt can have a maximum of 10,000 characters. Meta AI is not available in CN and RU. Meta AI gives no answer to some product prompts (for example "best X"). Those requests fail, and a retry does not help
- **Bing Search**: Query, country (required), number of pages (1-10), first result, include HTML, include AI Overview, include markdown. The query can have a maximum of 3,500 characters after URL encoding (fewer for non-Latin scripts). The country sets the Bing market. Bing Search is not available in CN, KR and RU. Include markdown adds the AI Overview markdown when include AI Overview is on

### Country: Get Many
Retrieve a list of supported countries, optionally filtered by model/engine.

### Task: Get Status
Check the status of a task using its task ID.

## Credentials

To use this node, you need a cloro API key.

### Prerequisites
1. Sign up at [cloro.com](https://cloro.com) to get your API key
2. Visit the [cloro documentation](https://cloro.com/docs) for API details

### Authentication
The node uses API Key authentication via Bearer token:
- In n8n, create a new credential for "cloro API"
- Enter your API key in the "API Key" field
- The node automatically includes the key in the Authorization header as `Bearer YOUR_API_KEY`

## Compatibility

- **Minimum n8n version**: Compatible with n8n version 1.0.0 and later
- **Node version**: 1.0.0
- **License**: MIT

## Usage

### Basic Example Workflow

1. Add the **cloro** node to your workflow
2. Select your **Resource** (e.g., ChatGPT, Google Search)
3. Choose the **Operation** (typically "Monitor")
4. Configure your parameters:
   - For **Google Search**: Enter a query, select country, device, and other options
   - For **AI engines**: Enter a prompt and select country
5. Configure optional fields like include HTML, markdown, or other engine-specific options

### Example: Get Google Search results

```
Node: cloro
Resource: Google Search
Operation: Monitor
Query: "best coffee shops in New York"
Country: United States
Device: Desktop
Pages: 2
Include AI Overview: true
Include Markdown: true
```

### Example: Extracting data from ChatGPT

```
Node: cloro
Resource: ChatGPT
Operation: Monitor
Prompt: "What are the top 5 programming languages in 2025?"
Country: United States
Include Raw Response: true
Include Query Fan-Out: true
```

### Using Get Many Countries

```
Node: cloro
Resource: Country
Operation: Get Many
Filter by Model: chatgpt (optional)
```

This returns a list of countries supported by the specified engine.

## Resources

* [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
* [cloro API Documentation](https://cloro.com/docs)
* [cloro Website](https://cloro.com)

## Version History

### 0.9.0
- Google Search has the Infinite Scroll option and the iOS and Android devices. Google News (node version 2) also has the iOS and Android devices. Google asks for sign-in on result pages 4 and later, so Number of Pages is 1 to 3 without Infinite Scroll. With a phone device and Infinite Scroll, Number of Pages can be up to 10.

### 0.8.2
- The codex file now gives the node version 2.0, the latest version of the node.

### 0.8.1
- Links to the website, docs and dashboard now use cloro.com. The API base URL stays api.cloro.dev.

### 0.8.0
- Added the Meta AI resource. Its Monitor operation sends a prompt to `POST /v1/monitor/meta-ai` and returns the answer text, the sources and the citation pills. Options: prompt, country, include HTML, include markdown.
- Added Meta AI (`meta_ai`) to the model filter of Country: Get Many.

### 0.6.0
- Added the Bing Search resource. Its Monitor operation sends a query to `POST /v1/monitor/bing` and returns the organic results and, as an option, the AI Overview. Options: query, country, include HTML, include AI Overview, include markdown.
- Added Bing Search (`bing`) to the model filter of Country: Get Many.

### 0.5.0
- Added the Bing AI Mode resource. Its Monitor operation sends a prompt to `POST /v1/monitor/bing/aimode` and returns the answer text, the sources and the citation pills. Options: prompt, country, include HTML, include markdown.
- Added Bing AI Mode (`bing_aimode`) to the model filter of Country: Get Many.

### 0.4.0
- Removed the Microsoft Copilot and Perplexity resources and provider options. cloro discontinued Perplexity: Perplexity blocks access for logged-out sessions. cloro discontinued Microsoft Copilot: Copilot blocks access for logged-out sessions.
- Workflows that use Microsoft Copilot or Perplexity stop working. Change them to use a different engine.

### 0.3.0
- Removed the Grok resource and the Grok provider option. grok.com now shows a sign-up wall to logged-out visitors, so cloro cannot get Grok answers. The cloro API rejects `/v1/monitor/grok` with a `400` (`MODEL_UNAVAILABLE`).
- Workflows that use Grok stop working. Change them to use a different engine.

### 0.2.0
- Node typeVersion 2: one resource per AI engine (ChatGPT, Google AI Mode, Google Gemini, Google News, Google Search, Grok, Microsoft Copilot, Perplexity), matching the per-engine cloro monitor endpoints
- New Google News resource covering the `/v1/monitor/google/news` endpoint
- Country (Get Many) and Task (Get Status) as dedicated resources
- Existing workflows keep running on typeVersion 1 with the provider dropdown

### 0.1.0
- Initial release
- Support for 7 AI/search providers (ChatGPT, Google Search, Google Gemini, Google AI Mode, Perplexity, Microsoft Copilot, Grok)
- Operations: Monitor, Get Countries, Get Task Status
- Provider-specific options for each service
- Support for HTML, Markdown, AI Overview, raw response, and search queries
- Country/location filtering capabilities
