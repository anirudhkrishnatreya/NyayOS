# NyayOS

NyayOS is a high-fidelity frontend prototype for an AI-native legal operating system built around the needs of Indian law firms. It brings research, matter intelligence, drafting, evidence review, compliance monitoring, and partner analytics into a single workspace designed for fast-moving litigation and advisory teams.

## Live Demo

Open the deployed site here:

[https://anirudhkrishnatreya.github.io/NyayOS/](https://anirudhkrishnatreya.github.io/NyayOS/)

## What NyayOS Shows

This prototype explores what a modern legal command platform could look like for Indian practice workflows:

- A morning command center for partners and matter leads
- AI-assisted legal research over an India-focused corpus
- Matter tracking across hearings, documents, tasks, and internal memos
- Drafting flows for petitions, filings, and working drafts
- Evidence organization with structured review views
- Compliance monitoring for regulations and deadlines
- Analytics for firm performance, activity, and workload visibility

## Product Screens

### Command Center

The dashboard acts as the daily operating layer for a partner or senior associate. It surfaces active matters, research activity, urgent tasks, upcoming hearings, and an AI-generated morning brief in one glance.

![NyayOS Command Center](docs/screenshots/command-center.png)

### Research Engine

The Research Engine is designed as the intelligence core of the product. It supports quick lookups, deeper multi-agent analysis, statute navigation, and case-analysis workflows with confidence-oriented output patterns.

![NyayOS Research Engine](docs/screenshots/research-engine.png)

### GitHub Pages Deployment

The application is published through a GitHub Actions workflow and served via GitHub Pages.

![NyayOS GitHub Actions Deployment](docs/screenshots/deployment-workflow.png)

## Core Modules

### 1. Command Center

The landing workspace gives a firm-wide overview of what matters today:

- Active matters and recent research volume
- Pending tasks and overdue work
- Upcoming hearings with preparation progress
- AI morning brief summarizing new developments
- Priority task tracking for the day

### 2. Matters

The matters area is structured around legal work rather than generic project management:

- Matter lists with status, priority, and ownership
- Document context and activity tracking
- Hearing timelines and task counts
- Quick access to matter-specific workstreams

### 3. Research Engine

This module is tailored to Indian legal research flows:

- Quick lookup for fast propositions of law
- Deep research mode for more exhaustive analysis
- Statute navigation for structured Act exploration
- Case analysis for judgment-centric workflows
- Jurisdiction filters across courts and tribunals

### 4. Draft Studio

Draft Studio is built for assisted legal writing:

- Petition and application drafting workflows
- Editable AI-assisted draft panels
- Suggestion-driven refinement of legal language
- Save-oriented drafting experience inside the same workspace

### 5. Evidence Room

The evidence workflow is modeled as a review and organization surface:

- Grid and visual evidence views
- Structured item-level browsing
- Context around relevance and inspection
- Better fit for litigation prep than generic file storage

### 6. Compliance Layer

The compliance module highlights a broader operating-system vision beyond litigation:

- Regulatory update monitoring
- Deadline and impact visibility
- Multi-framework compliance awareness
- Useful for firms serving companies under evolving Indian regulatory regimes

### 7. Analytics

The analytics layer turns the product from a matter tool into a management system:

- Query and activity visibility
- Matter and workload trends
- Charts for operational insight
- Better partner-level visibility over firm output

## Experience Design

NyayOS is intentionally designed as a premium legal interface rather than a generic SaaS dashboard:

- Dark, focused visual system for long-duration professional use
- Editorial typography for a more authoritative product tone
- Gold-accent hierarchy to signal trust, action, and status
- Dense but readable information layout for expert users
- Clear module separation without breaking the sense of a single operating environment

## Demo Flow

If you are opening the live demo for the first time:

1. Open the live site.
2. Click `Get Early Access` or `Sign In` on the landing screen.
3. Click `Sign In` again on the mock login screen.
4. Explore the left navigation to move between Command Center, Matters, Research Engine, Draft Studio, Evidence Room, Compliance, Analytics, Settings, and Team views.

## Tech Stack

- React 18
- Vite 5
- Lucide React for iconography
- Recharts for analytics visualizations
- Custom in-component styling and motion patterns
- GitHub Actions + GitHub Pages for deployment

## Local Development

### Prerequisites

- Node.js 18+ recommended
- npm

### Install

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Deployment

The repository includes a GitHub Pages workflow at:

[`/.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)

Deployment behavior:

- Pushes to `main` trigger the Pages build
- The site is built with Vite
- The generated `dist/` output is uploaded as the Pages artifact
- GitHub Actions publishes the result to GitHub Pages

Hosted URL:

[https://anirudhkrishnatreya.github.io/NyayOS/](https://anirudhkrishnatreya.github.io/NyayOS/)

## Project Structure

```text
.
├── .github/workflows/deploy-pages.yml
├── docs/screenshots/
├── NyayOS.jsx
├── README.md
├── index.html
├── package.json
├── src/
│   ├── index.css
│   └── main.jsx
└── vite.config.js
```

## Important Note

NyayOS is currently a frontend prototype and product demonstration. The screens are powered by mocked legal data and simulated workflows, which makes the experience ideal for showcasing product direction, UI systems, and interaction design without requiring a backend.

## Why This Project Is Interesting

NyayOS is not just a dashboard clone. It demonstrates a sharper product thesis:

- legal work should be orchestrated around matters, hearings, evidence, and research
- AI should appear as a workflow layer, not as a disconnected chatbot
- partner visibility and execution tooling should live in the same system
- legal software for Indian practice can feel premium, domain-specific, and operationally serious

## Future Expansion Ideas

- Real authentication and role-aware access
- Matter-level collaboration and comments
- Document ingestion and OCR pipelines
- Indian case-law search integrations
- Draft version history and approvals
- Hearing calendars with sync support
- Evidence linking and chronology views
- Notifications and task automation

## License

This repository currently does not include a license file. Add one if you want to define reuse terms explicitly.
