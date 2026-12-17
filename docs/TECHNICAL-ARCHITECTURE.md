# OWA8 Technical Architecture

**Status:** Architecture proposal pending final review and approval; documentation only.

**Source of truth:** Approved PRD, Content Plan, Design System, and Sitemap and Wireframe Plan. Where this document makes implementation recommendations beyond those approvals, they are identified as recommendations or open decisions.

## 1. Architecture Overview

OWA8 should launch as one content-led Next.js application. Local MDX files and small static data definitions are the source for public content. During a production build, content is validated, routes and metadata are generated, and a compact search index is produced. Next.js serves pre-rendered pages and server-rendered content where appropriate. Small client-side React islands power only the experiences that need interaction: search, developer tools, multiple-choice challenges, and bounded Lab exercises.

There is no application database, user authentication, separate backend service, or arbitrary code execution in the MVP. Tool inputs and challenge interactions remain in the browser. The production site should not require a runtime third-party search provider or analytics service.

### Major Responsibilities

- **Next.js App Router:** URL routing, shared layouts, static generation/server rendering, metadata, sitemap and robots endpoints, and deployment build.
- **React:** reusable page presentation and the small client-side interactive interfaces.
- **TypeScript:** application, content, and interaction contracts.
- **Tailwind CSS:** utility-based styling from the approved design tokens and responsive system.
- **Local MDX:** authored tutorials, learning resources, Journal items, visual explanations, projects, and authored challenge/exercise explanations.
- **Build-time content pipeline:** parse metadata, validate records and relationships, compile/render MDX, enumerate content routes, and create the static search index.
- **Browser runtime:** local tool transformations, search matching, answer selection/validation, hints, and bounded exercise feedback.
- **GitHub:** source and content history, review workflow, and optional automated checks.
- **Vercel:** preview and production hosting/builds, connected to the approved domain when ready.

### Request and Build Flow

```mermaid
flowchart LR
    A[Author edits MDX and source in GitHub] --> B[Discover local content]
    B --> C[Parse frontmatter and validate with Zod]
    C --> D[Create validated published-content manifest]
    D --> E[Generate static JSON search index]
    D --> F[Next.js production build and static route generation]
    E --> F
    F --> G[Vercel preview or production deployment]
    G --> H[Visitor browser]
    H --> I[Static and server-rendered content]
    H --> J[Client-side search]
    H --> K[Browser-local developer tools]
    H --> L[Challenge and bounded Lab interactions]
```

Build-time processing may read local content files; normal tool inputs are not submitted to an application server. Search queries are represented in the URL as planned and may appear in hosting access logs according to hosting configuration. The Privacy page must describe actual deployment behavior accurately.

## 2. Technology Stack

| Technology | Responsibility and fit for OWA8 | MVP status |
| --- | --- | --- |
| **Next.js App Router** | Single application framework for the approved routes, shared layouts, static generation/server rendering, metadata, and Vercel deployment. Supports content-first pages while allowing small interactive client components. | Required |
| **React** | Page composition and client interaction for search, tools, challenges, and the bounded Lab. Keep most content presentation server-rendered or static. | Required as part of Next.js |
| **TypeScript** | Shared types for content metadata, route resolution, search records, and interaction state. Helps catch mismatched MDX metadata and UI assumptions. | Required |
| **Tailwind CSS** | Implements the approved light Editorial Technical Studio tokens and responsive layouts without requiring a second styling framework. Use centralized theme tokens rather than scattered arbitrary values. | Required |
| **MDX** | Local, version-controlled authoring format for technical and editorial content, allowing Markdown with selected React components where useful. | Required |
| **MDX integration/parser** | Use `next-mdx-remote/rsc` to render local MDX and `gray-matter` to parse frontmatter. Before implementation, run a small compatibility test against the selected Next.js version covering dynamic local-content routing, static generation, frontmatter parsing, GFM tables, and safe component mapping. | Approved for MVP; compatibility test required before implementation |
| **Content schema validation** | Use Zod for build-time metadata and relationship validation, with actionable and descriptive errors. Use Zod schemas as the source for inferred TypeScript types where practical to avoid duplicate contracts. | Approved and required for content validation |
| **shadcn/ui** | Selectively supplies accessible primitives (for example, dialogs, menu/disclosure, radio groups) that can be styled to match OWA8. It is not a site-wide visual template and should not be installed wholesale. | Optional; use only where it reduces implementation/accessibility work |
| **Lucide icons** | Consistent small interface/action icons where they improve recognition; decorative or redundant icons are unnecessary. | Optional but approved design direction |
| **Playwright** | End-to-end tests for navigation, search, tool behavior, challenge flow, responsive layouts, and critical journeys. | Required for E2E coverage |
| **GitHub** | Version control for source and MDX, pull requests/review, issue tracking if desired, and optional CI checks. | Required |
| **Vercel** | Build and host preview/production deployments for the single Next.js app; connect `owa8.com` for production when launch-ready. | Required deployment target |

### Dependency Discipline

Do not add a CMS, analytics SDK, search service, icon packs beyond Lucide, database client, API framework, or code-execution package for the MVP. GFM table support is approved; if the selected MDX integration requires a plugin such as `remark-gfm`, include it. This is a specific approved requirement, not a general plugin allowance. Defer syntax highlighting and any highlighting package until a demonstrated content or usability need exists. Other MDX plugins require a demonstrated need and approval. Use Vercel’s available deployment checks initially; add GitHub Actions only if Vercel checks do not provide the required lint, type-check, build, and Playwright coverage. Avoid maintaining two CI systems unnecessarily.

## 3. Application Structure

This is a proposed structure, not a request to create empty folders. Add only folders needed by actual content and code. `tests/`, `scripts/`, and `public/` sit alongside `src/` because they are project-level resources.

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── not-found.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── learn/
│   │   ├── page.tsx
│   │   └── [subject]/
│   │       ├── page.tsx
│   │       └── [resource]/page.tsx
│   ├── lab/
│   │   ├── page.tsx
│   │   └── [exercise]/page.tsx
│   ├── tools/
│   │   ├── page.tsx
│   │   ├── json-formatter-validator/page.tsx
│   │   ├── base64-encoder-decoder/page.tsx
│   │   └── uuid-generator/page.tsx
│   ├── challenges/
│   │   ├── page.tsx
│   │   ├── archive/page.tsx
│   │   └── [challenge]/page.tsx
│   ├── search/page.tsx
│   ├── visual-knowledge/
│   │   ├── page.tsx
│   │   └── [visual]/page.tsx
│   ├── journal/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── projects/
│   │   ├── page.tsx
│   │   └── [project]/page.tsx
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   └── privacy/page.tsx
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── content/
│   ├── search/
│   ├── tools/
│   ├── challenges/
│   ├── lab/
│   └── ui/
├── content/
│   ├── learn/
│   │   ├── cpp/
│   │   ├── python/
│   │   ├── playwright/
│   │   ├── software-testing/
│   │   ├── cybersecurity/
│   │   └── computer-science/
│   ├── journal/
│   ├── challenges/
│   ├── lab/
│   ├── visual-knowledge/
│   └── projects/
├── data/
│   ├── site.ts
│   ├── tools.ts
│   └── taxonomy.ts
├── lib/
│   ├── content/
│   ├── search/
│   ├── seo/
│   └── utils/
├── schemas/
├── styles/
├── types/
└── mdx-components.tsx

public/
├── images/
├── icons/
└── search-index.json                 generated before dependent production build steps; do not hand-edit

scripts/
└── build-search-index.mjs            optional dedicated deterministic index-generation step

tests/
└── e2e/
```

### Folder Responsibilities

- **`src/app/`:** Route entry points, layouts, metadata, static parameter generation, and page composition. Route files orchestrate presentation and content lookup; they do not contain the content corpus.
- **`src/components/layout/` and `navigation/`:** Shared shell, header, footer, breadcrumbs, menus, and content-width wrappers.
- **`src/components/content/`:** MDX rendering primitives, article metadata, code blocks, GFM tables, callouts, related-content links, and visual content framing.
- **`src/components/tools/`, `challenges/`, `lab/`, and `search/`:** Focused interaction components with small client boundaries.
- **`src/components/ui/`:** Shared primitives and selectively used shadcn/ui components, customized to OWA8 tokens.
- **`src/content/`:** Local MDX authored under Git, organized by content type and learning subject.
- **`src/data/`:** Stable non-long-form records such as tool definitions, site configuration, and taxonomy constants.
- **`src/lib/content/`:** MDX loading/rendering, `gray-matter` frontmatter parsing, slug/route mapping, relationship lookup, Zod validation, and creation of the validated published-content manifest.
- **`src/lib/search/`:** Deterministic search-index construction from the validated published-content manifest, plus query normalization/matching for browser search.
- **`src/lib/seo/`:** Reusable metadata and structured-data helpers.
- **`src/lib/utils/`:** Small pure helpers only; avoid a miscellaneous dumping ground.
- **`src/schemas/` and `src/types/`:** Zod content/input schemas and shared TypeScript contracts. Infer types from schemas where practical.
- **`src/styles/`:** Global styles and Tailwind token integration for the approved light theme.
- **`src/mdx-components.tsx`:** Mapping from MDX elements to accessible, design-system-consistent components.
- **`public/`:** Static brand/content assets and the generated search index. The generated JSON is a build artifact, never manually edited.
- **`scripts/`:** A small build-time script may generate the index before a production build depends on it. It must use the same validated published-content manifest and metadata rules as route generation.
- **`tests/e2e/`:** Playwright tests grouped by critical user journey or feature, not by component implementation detail.

## 4. Routing Architecture

### Route Mapping

| `/` | `app/page.tsx` | Homepage, with Projects feature omitted when no suitable project is presentable. |
| `/learn/` | `app/learn/page.tsx` | Learn overview and all six subject destinations. |
| `/learn/[subject]/` | `app/learn/[subject]/page.tsx` | Subject overview, ordered learning resources, levels and prerequisites. |
| `/learn/[subject]/[resource]/` | `app/learn/[subject]/[resource]/page.tsx` | Canonical learning-resource URL. Every learning resource has exactly one canonical URL here; Journal and other sections link to it without duplicating its body. |
| `/lab/`, `/lab/[exercise]/` | `app/lab/page.tsx`, `app/lab/[exercise]/page.tsx` | Lab index and bounded local exercise definition/interaction. |
| `/tools/` | `app/tools/page.tsx` | Directory of the three approved utilities. |
| `/tools/json-formatter-validator/` | `app/tools/json-formatter-validator/page.tsx` | Browser-only JSON format/validation interface. |
| `/tools/base64-encoder-decoder/` | `app/tools/base64-encoder-decoder/page.tsx` | Browser-only UTF-8 Base64 encode/decode interface. |
| `/tools/uuid-generator/` | `app/tools/uuid-generator/page.tsx` | Browser-only UUID generation interface. |
| `/challenges/` | `app/challenges/page.tsx` | Featured challenge and available challenge list; no daily-publication promise. |
| `/challenges/archive/` | `app/challenges/archive/page.tsx` | Previous challenge archive. Static `archive` route takes precedence over `[challenge]`. |
| `/challenges/[challenge]/` | `app/challenges/[challenge]/page.tsx` | One multiple-choice challenge, including hints and explanation. |
| `/search/` | `app/search/page.tsx` | Query-driven result page; query may be carried in `?q=`. |
| `/visual-knowledge/`, `/visual-knowledge/[visual]/` | Matching `app/visual-knowledge/` files | Visual index and canonical visual explanation with text equivalent. |
| `/journal/` | `app/journal/page.tsx` | Journal index across the approved taxonomy. |
| `/journal/[category-or-article]/` | `app/journal/[slug]/page.tsx` | Resolve a reserved category slug to its category listing; otherwise resolve to a Journal article. Reserve the eight approved category slugs so an article cannot collide with them. This preserves the sitemap’s category and article URLs without competing dynamic route definitions. |
| `/projects/`, `/projects/[project]/` | Matching `app/projects/` files | Project index and case-study pages; index may be empty only as a section page, but homepage feature is omitted without a suitable project. |
| `/about/` | `app/about/page.tsx` | Purpose, editorial approach, and author/maintainer details as approved. |
| `/contact/` | `app/contact/page.tsx` | Simple email link only. The address must be supplied before launch; no server-backed form. |
| `/privacy/` | `app/privacy/page.tsx` | Static explanation of actual tool, search, contact, hosting-log, and later analytics behavior. |
| Unknown URL | `app/not-found.tsx` | Accessible not-found message and links back to Learn, Tools, and Search. |

### Routing Constraints

- Public routes use trailing slashes consistently. Internal links, generated routes, sitemap entries, and canonical URLs must use the same convention; production redirects/canonical behavior must enforce it consistently.
- A learning resource’s `subject` and `slug` metadata determine its canonical route. Search results, Journal category listings, and related-content links point to that route.
- For Journal categories and articles, a single dynamic `[slug]` route must distinguish the reserved category values from article slugs. Build-time validation rejects article slugs that collide with category routes.
- The Privacy page is an approved static page in the Sitemap and Wireframe Plan, even though it was added after the initial PRD sitemap draft.
- `/contact/` does not use a form endpoint or API route. The public email address is a launch input, not a secret environment variable.

## 5. Content Management Architecture

### Storage and Rendering

Store content as local MDX in `src/content/`, grouped by content type and subject. Keep route templates in `src/app/` and content files outside the route tree. A build-time content loader enumerates MDX, parses frontmatter, validates metadata and links, and returns a typed manifest. Pages render MDX on the server/build path; only interactive controls hydrate in the browser.

Use the approved `next-mdx-remote/rsc` integration for local MDX rendering and `gray-matter` for YAML frontmatter. Before implementation, complete a small compatibility test against the selected Next.js version covering dynamic local-content routing, static generation, frontmatter parsing, GFM tables, and safe component mapping. This is a compatibility verification task, not a package-selection decision. Support GFM tables; defer syntax highlighting and avoid additional MDX plugins unless a demonstrated need arises.

### Content Types and Taxonomy

Support the approved types:

- Learning resources for C++, Python, Playwright, Software Testing, Cybersecurity, and Computer Science.
- Journal articles using the eight approved categories: Programming Tutorials; Software Testing and QA; Cybersecurity; Technology Reviews; Personal Thoughts and Opinions; Learning Experiences; Technology Discoveries; Infographics and Visual Explanations.
- Visual Knowledge explanations, also categorized as `infographics-visual-explanations` for cross-discovery.
- Challenges with difficulty, question/options, hints, answer, and explanation.
- Lab exercises with task, constrained choices/inputs, expected response, feedback, and related resource.
- Projects with status, technologies, outcomes, limitations, and public links where available.

Do not make every content item a Journal article. A learning resource may be discoverable from Journal or other sections by relationship/category metadata but remains one content item and one canonical URL.

### Metadata and Validation

Use the approved Content Plan’s common metadata as the baseline: title, slug, summary, content type, author, publication date, optional meaningful last-updated date, category where applicable, tags, subjects, level, reading time, related IDs/slugs, sources, and publication status. Add type-specific fields for prerequisites/outcomes, version details, review disclosures, challenge difficulty/options/hints/explanation, visual alt text/text equivalent, or project status/links.

Build validation should fail with actionable errors for:

- Missing required metadata or invalid date/enum values.
- Duplicate slugs within a route namespace.
- Journal article slug collision with a reserved category slug.
- Unknown subject/category or invalid category spelling.
- Broken `related` references and missing visual assets.
- Published content with no title, summary, canonical URL, or required accessible text equivalent.
- Unpublished content accidentally included in route params, sitemap, or search index.

Use Zod schemas for build-time metadata and relationship validation, and infer TypeScript types from those schemas where practical. Errors must identify the content file and field/relationship at fault and explain how to correct it. No database or CMS is needed.

### Draft and Published Content

Keep drafts in Git but exclude them from production route generation, sitemap, and search index. Use `status: draft | published` from the Content Plan and validate that only published records enter the production manifest. Do not rely on an environment secret to hide draft content in a public static build. Preview deployment behavior must be decided and configured so unpublished content is not accidentally exposed. A Vercel Preview deployment is not automatically private or secure; do not include drafts in preview builds unless access controls and exposure risks have been explicitly reviewed.

### Relationships and Canonical URLs

Use stable slugs/IDs in `related` fields rather than duplicating content. Each learning resource’s canonical URL is `/learn/[subject]/[resource]/`. Journal category pages and search index entries may surface that resource, but link to the canonical Learn URL. Journal articles, Visual Knowledge items, projects, challenges, and exercises each have one canonical URL in their approved route families. Use relationships to connect a tutorial to a challenge or Lab without copying the tutorial body into another route.

Challenge answers are educational content and may be present in client-delivered static data. They are not secret or protected from inspection; the architecture does not provide anti-cheat guarantees.

## 6. Search Architecture

### Index Generation

Create a compact, deterministic static JSON index from the same Zod-validated published-content manifest used by route generation. Generate it before any production build step that imports or otherwise depends on the file. The index is generated output, not authored content, and must never be hand-edited. The build pipeline includes:

- Published Journal article title, summary, category, tags, and selected plain text.
- Published learning resource title, summary, subject, level, tags, and selected plain text.
- Tool name, purpose, and keywords from the small static tool catalog.
- Challenge title, topic, difficulty, and prompt summary; exclude answer keys and hidden feedback from the search index.

Serve the generated JSON index as a static asset. Keep excerpts and fields lean to reduce transfer size. No search service, API route, external provider, or database.

### Query Handling and Results

- Normalize query text (case and whitespace; optionally basic punctuation/diacritics normalization) and tokenize simply.
- Match title and subject/category terms more strongly than body excerpts; use a straightforward deterministic relevance ordering suitable for a small corpus.
- Preserve the query in `/search/?q=...` so results can be shared/revisited. Provide a clear-query action.
- Render result title, content type, category/topic, summary/excerpt, and canonical destination link.
- Empty query: explain that a query is needed and present direct section links, not fabricated recommendations.
- No matches: say no results were found and offer spelling/topic adjustments or direct Learn/Journal/Tools links.
- Loading/error state: announce loading and index failures accessibly; allow section navigation if the index cannot load.

### Performance and Privacy

Load or hydrate the index only on Search pages or when search is actively opened, not on every route if avoidable. Keep it small and avoid indexing full long-form bodies if metadata and excerpts provide adequate results. Search runs locally in the browser against the static index; the query may still be visible in the URL and in hosting access logs. The Privacy page must not claim that URL queries are absent from all logs. Do not store queries or tool input in local storage unless a separately approved need emerges.

## 7. Developer Tools Architecture

All three tools are client-side interfaces in the single Next.js application. They have no account, upload, API call, or server-side processing path. Keep values in component state only unless the user explicitly copies them; avoid local/session storage. Explain browser-local processing on each tool page.

### JSON Formatter and Validator

- Accept a text input and preserve it on errors.
- Parse with the browser’s native `JSON.parse`; catch syntax errors and present a concise, useful message. If the browser error includes a position, report it only when the mapping to user-visible line/column is reliable.
- On valid JSON, format with `JSON.stringify` and a user-friendly indentation default; do not claim schema validation, since this tool validates JSON syntax only.
- Keep input and formatted output distinct, with labeled regions and a copy action for output.
- Use a live status or alert pattern appropriately; avoid announcing every keystroke as an error. Validate on explicit action or with a deliberate, debounced feedback pattern.

### Base64 Encoder/Decoder

- Encode UTF-8 text and decode valid Base64 as UTF-8 text, matching the PRD. Browser `btoa`/`atob` operate on byte-oriented/binary strings, so convert text using `TextEncoder` before encoding and `TextDecoder` after decoding.
- Validate alphabet/padding and catch decode failures; distinguish malformed Base64 from bytes that are not valid UTF-8 where the chosen decoder supports fatal decoding.
- Clearly state: **Base64 is an encoding, not encryption.** Do not imply it protects data.
- Label operation mode and input/output; preserve input after errors and provide copyable output.

### UUID Generator

- Prefer `crypto.randomUUID()` where available for standards-compliant UUID v4 generation in secure contexts.
- If that API is unavailable but `crypto.getRandomValues()` exists, a correct UUID v4 fallback may be considered and must be tested; do not use `Math.random()` for UUID generation. If a secure source is unavailable, show an unsupported-state message rather than generating weak values.
- Provide an explicit Generate action and copy action with accessible confirmation. Do not imply that a generated identifier has been persisted or reserved.

### Shared Accessibility and Error Handling

Use programmatically associated labels, keyboard-operable controls, visible focus, sufficient contrast, and a minimum 44 px target where practical. Announce success/error status without moving focus unexpectedly. Ensure clipboard failures are handled: show a useful message and leave the output selectable for manual copying. Clipboard APIs may require a secure context and user gesture.

## 8. Interactive Lab and Challenges

### Data-Driven Definitions

Represent authored challenges and exercises as local content records (MDX or a small typed data record where interaction data is easier to validate). Each record includes stable ID/slug, title, subject/topic, difficulty or level, prompt/task, options or constrained response controls, hints, expected answer, explanation/feedback, related resource, and publication status. Keep presentation components generic and content records specific.

The initial Lab prioritizes the approved bounded Playwright locator/assertion exercise: a static mock page, constrained answer choices, local validation, explanation, and link to a Playwright resource. It does not evaluate arbitrary JavaScript or execute user code.

### Challenge Flow

1. Render prompt, topic, and difficulty.
2. Present answer options as an accessible grouped choice control.
3. Allow the user to request a hint; show it inline and preserve the selected answer.
4. On explicit submission, compare selection with the authored answer locally.
5. Present textual correct/incorrect feedback and a detailed explanation; optionally explain distractors.
6. Link to a related learning resource or archive item.

No login or server submission. The answer can be inspected in static client-delivered content; it is not a security boundary. Do not add a daily schedule, streak, leaderboard, or cross-device progress feature.

### Safety and Accessibility

- No `eval`, `Function` constructor, remote execution, shell access, or arbitrary user-code service.
- Lab input is limited to declared controls and predefined examples. Treat any user-entered text as data, not code.
- Do not use the correct answer as a hidden secret; no anti-cheat guarantee is intended.
- Use semantic forms, fieldsets/legends for choices, keyboard access, textual feedback, screen-reader announcements, and visible focus.
- Respect reduced motion and do not use animation as the only feedback.

## 9. UI and Design Architecture

### Global Shell and Navigation

Use one shared root layout with the approved wordmark and separate geometric symbol, compact responsive header, direct search access, grouped Discover navigation (Journal, Visual Knowledge, Projects), and a concise footer. About and Contact remain secondary destinations. Include Privacy under footer Policies. Use breadcrumbs on nested routes and preserve the approved sitemap labels.

Homepage Projects content is conditional: render it only when a suitable completed or presentable project exists; omit the section entirely otherwise. Do not show an empty placeholder.

### Design Tokens and Components

Use the approved **Editorial Technical Studio** light theme for the MVP:

- Space Grotesk headings, Inter body/navigation/UI, JetBrains Mono code/technical identifiers.
- Primary `#1D4ED8` and page background `#F8FAFC`, with the supporting palette and state tokens from the approved Design System.
- Content max-width approximately 1200 px, approximately 760 px article reading measure, and 880–960 px interactive work area as planned in the approved OWA8 design guidance.
- Shared spacing, typography, focus, border, surface, and semantic-status tokens. Do not introduce dark mode in the initial release unless separately approved.

Reusable components should include shared page title/metadata, breadcrumbs, article body elements, code block, callout, related content, search result row, tool input/output, challenge answer group, and status/feedback presentation. Use shadcn/ui selectively and restyle primitives to the OWA8 system; avoid default dashboard shells and nested cards.

### Responsive and Accessibility Requirements

Use the Design System’s responsive grid and breakpoints as the baseline. Pages reflow to one column on mobile rather than shrinking desktop columns. Sidebars are optional and become inline/disclosed content where appropriate. Keep touch targets approximately 44 by 44 CSS px, support keyboard navigation and visible focus, use WCAG 2.2 AA contrast, semantic headings/forms/tables, text alternatives for visuals, and reduced-motion behavior. Challenge/tool success and error states must not rely on color alone.

## 10. SEO and Metadata

- **Titles/descriptions:** Generate a unique page title and concise description from validated content metadata. Use a consistent site suffix/brand treatment without repetitive or keyword-stuffed titles.
- **Canonical URLs:** Build absolute canonical URLs from the production origin and the approved route mapping. All public canonical URLs follow the approved trailing-slash convention and learning resources canonicalize to `/learn/[subject]/[resource]/`; cross-listing does not create duplicate canonicals. Journal category pages are collection pages; article URLs remain stable.
- **Open Graph/social metadata:** Supply title, description, canonical URL, and an approved default share image or page-specific visual when one exists. Do not create unapproved promotional claims or use an absent image as if it exists.
- **Sitemap:** Generate from published routes only, including static pages, six Learn subjects and published resources, Journal categories/articles, tools, challenges/archive entries, Lab items, Visual Knowledge, Projects, About, Contact, and Privacy. Exclude drafts and not-found routes. All public sitemap URLs use the approved trailing-slash convention.
- **Robots:** Provide a conservative robots configuration that allows public content and points to the sitemap. Do not block assets needed for rendering or accessibility.
- **Structured data:** Use appropriate schema only when the page truly meets it: `Article`/`BlogPosting` for editorial items with accurate author and dates; `BreadcrumbList` for breadcrumbed pages; `WebSite` for the site identity. Do not emit ratings, reviews, author credentials, or organization details that are not supported by real content.
- **Dates:** Use validated ISO dates from content metadata. Emit `datePublished` and `dateModified` only when available and truthful; a cosmetic edit must not change last-updated date.
- **Search results:** Avoid indexing duplicate query variants as separate canonical pages. Decide during implementation whether query URLs are canonicalized to `/search/` and whether search results should be `noindex`; do not exclude the search route from robots without an explicit decision.

## 11. Testing Architecture

### Playwright End-to-End Tests

Organize tests around user journeys in `tests/e2e/`, for example:

- `navigation.spec.ts`: desktop/mobile navigation, breadcrumbs, footer, route and not-found behavior.
- `learning.spec.ts`: C++/Python/Playwright subject entry and canonical resource links.
- `tools.spec.ts`: valid/invalid JSON, Base64 UTF-8 round-trip and invalid input, UUID format and copy feedback.
- `challenges.spec.ts`: difficulty/topic entry, hint, answer submission, explanation, and archive.
- `search.spec.ts`: results across article, learning resource, tool, and challenge records; empty and no-result states.
- `content-pages.spec.ts`: Journal, Visual Knowledge, Projects, About, Contact, Privacy, metadata and related links.
- `responsive.spec.ts`: key journeys at mobile, tablet, and desktop viewport sizes.

Keep selectors resilient: prefer role, label, and accessible name. Test outcomes and user-visible states, not implementation-specific class names.

### Unit/Component and Accessibility Checks

Use Playwright E2E as the required baseline. Add unit/component tests only for meaningful pure logic that is easier to isolate (for example, Base64 conversion edge cases, search ranking/normalization, or route slug validation). Select a test runner only if the project benefits enough to justify another dependency; no unit-test framework is mandated here.

Add automated accessibility checks if a small, maintained integration is approved, but treat automation as a supplement. Manually review keyboard flow, screen-reader labels/status, contrast, zoom/reflow, diagrams/text equivalents, and reduced motion. Do not add an axe package by default without approval.

### Browser and Responsive Coverage

- Run the critical suite in Chromium on pull requests as the minimum practical baseline.
- Before release, verify supported current major browsers (Chromium-based browser, Firefox, and Safari/WebKit) for navigation, content, and browser APIs used by tools.
- Test narrow mobile, tablet, laptop, and wide desktop widths, including long titles, invalid input messages, large code blocks, and empty content states.
- Document unsupported browser APIs or provide secure fallbacks; never weaken UUID randomness to improve superficial compatibility.

## 12. Performance and Security

### Rendering and Performance

- Static-generate content routes and section pages when their content is available at build time; use server rendering only where needed for the same public content. No personalized SSR is required.
- Keep client components limited to tools, search behavior, challenge state, Lab feedback, and navigation controls that need it.
- Lazy-load non-critical interactive code and large below-fold imagery; do not delay primary content or navigation unnecessarily.
- Use Next.js image optimization for raster visuals where appropriate; provide dimensions/aspect ratios and responsive sources. Use optimized SVG only for controlled, trusted design assets where applicable.
- Use locally hosted approved fonts and Next font optimization when licensing/assets permit; avoid layout shift with stable font fallback metrics.
- Keep search index content compact and avoid loading it globally if search is not opened.
- Measure actual production build and Core Web Vitals before making additional optimization dependencies or architecture changes.

### Security and Privacy

- Treat all MDX as trusted source code reviewed in Git. Do not permit untrusted user-authored MDX or runtime MDX compilation from user input.
- Keep tool inputs in browser memory and do not submit them to an app route or third-party service. Do not persist them by default.
- Validate and bound user input sizes to protect browser responsiveness; catch parser and decoder errors and avoid rendering user-provided strings as HTML.
- Keep challenge answers educational, not secret. No arbitrary code execution, `eval`, or backend execution endpoint.
- Use the secure browser crypto APIs for UUIDs; do not use `Math.random()` for security-sensitive randomness.
- Avoid secrets in client bundles, MDX, source control, or public environment variables. MVP should not require secret environment variables; production origin and public contact address are configuration, not secrets.
- Review dependency updates and lockfile diffs; use the smallest package set and remove unused packages.
- Configure suitable security headers through the hosting platform/Next.js configuration when implementation begins. A Content Security Policy must be tested against Next.js, MDX, and any approved inline behavior rather than copied blindly.
- Privacy statements must reflect the actual hosting logs, email-link behavior, and whether analytics are later introduced. Do not claim that search queries never appear in logs.

## 13. Deployment and CI/CD

### GitHub Workflow

- Keep application code, docs, MDX, and lockfile in one GitHub repository unless a later operational need justifies separation.
- Use a stable production branch (commonly `main`) and short-lived branches for changes.
- For meaningful work, open a pull request, review the diff, and run checks before merging. A solo developer can self-review; this still provides a clear checkpoint and Vercel Preview URL.
- Protect the production branch with required checks where the repository plan and solo workflow make that practical.

### Checks

Minimum checks before production: dependency install from lockfile, lint/format check as selected, TypeScript check, generated-search-index step, Next.js production build, Playwright E2E critical journeys, and a manual accessibility/responsive review. The index-generation step must run before any production build step that depends on its output. Vercel Git integration provides the initial preview, production deployment, and available checks. Add GitHub Actions only if Vercel-integrated checks do not provide the required lint, type-check, build, and Playwright coverage.

### Vercel Environments

- **Preview:** Use Vercel Preview deployments initially for route, visual, and journey review. Preview deployments are not automatically private or secure. Exclude draft content by default; do not include drafts until preview access controls and exposure risks have been reviewed.
- **Production:** Deploy only the approved production branch after checks; connect `owa8.com` and verify redirects, canonical origin, sitemap, and robots output.
- **Environment variables:** None are inherently required for the MVP. The production site origin, public contact email, and any public configuration can be non-secret build configuration. If an integration later requires a credential, keep it server-only and do not expose it through `NEXT_PUBLIC_*` variables.
- **Rollback:** Use Vercel’s deployment rollback and Git history to restore a known-good release; do not require a database migration rollback in the MVP.

## 14. Implementation Phases

These are future implementation phases, not authorization to begin implementation. Each phase should be small enough for one developer and follow the approved sitemap and wireframe order.

| Phase | Objective | Main deliverables | Dependencies | Completion criteria |
| --- | --- | --- | --- | --- |
| 0. Architecture verification and launch inputs | Verify approved technical choices and resolve operational blockers before scaffolding. | Run MDX compatibility test for the selected Next.js version (dynamic local routes, static generation, frontmatter parsing, GFM tables, safe component mapping); supply contact email; define preview draft policy; confirm privacy wording. | Approved PRD, Content Plan, Design System, Sitemap/Wireframes; approved package choices. | Compatibility checks pass; operational inputs are recorded; route and content contracts are clear. |
| 1. Project foundation | Establish the single Next.js application and quality baseline. | App Router skeleton, TypeScript/Tailwind, design tokens/fonts, Git workflow, Vercel-first preview/checks, consistent trailing-slash handling, lint/type/build checks. | Phase 0; approved Editorial Technical Studio tokens/assets. | Preview deploys; public route/link/sitemap/canonical slash behavior is consistent; build is deterministic; light theme tokens are applied; no app-specific backend is introduced. |
| 2. Shared shell and static pages | Implement site-wide navigation and essential route structure. | Header/footer, mobile menu, search access, breadcrumbs, not-found, About, email-link Contact, Privacy. | Phase 1; approved contact address and privacy wording for production content. | Routes and keyboard/mobile navigation work; Contact has no form; Privacy accurately describes behavior. |
| 3. MDX and content foundation | Make content-driven routes maintainable. | `next-mdx-remote/rsc` rendering, `gray-matter` frontmatter, Zod metadata/relationship schemas and inferred types, category/subject registry, validated published manifest, static route generation, draft exclusion, GFM table support. | Phase 0 compatibility test; Phase 1 foundation. | Build rejects invalid metadata/duplicate/colliding slugs/broken links with actionable errors; only published content renders statically; GFM tables work; no unnecessary highlighting/plugin dependency. |
| 4. Learn and Journal | Deliver core reading/discovery templates and launch content. | Learn overview/six subject routes and canonical resources; Journal index/eight categories/articles; article metadata, code, GFM tables, callouts, related content. | Phases 2–3; initial content slate from Content Plan. | Canonical trailing-slash URLs hold; priority C++, Python, Playwright content works; all categories resolve without route conflicts. |
| 5. Search and Visual Knowledge | Enable static discovery and accessible visual pages. | Deterministic generated JSON search index from the validated published manifest; generate before dependent production build steps; Search UI/states; Visual Knowledge index/detail and text equivalents. | Phase 3; stable content metadata and slugs. | Index is not hand-edited, contains published records only, is loaded only when Search is opened/used, covers required types and canonical links, and uses no external provider; visuals have accessible text equivalents. |
| 6. Developer Tools | Deliver the three approved browser utilities. | JSON Formatter/Validator, UTF-8 Base64 Encoder/Decoder, UUID Generator, error/copy states. | Phase 1 shared UI; browser support decision. | All tool flows work locally; invalid cases are clear; no tool value is sent to server; Base64 caveat is visible. |
| 7. Challenges and Lab | Deliver bounded interactions. | Challenge index/archive/detail, hints/validation/explanations; first guided Playwright Lab exercise. | Phases 3–4; reviewed challenge/exercise content. | Keyboard and screen-reader flow works; no arbitrary code execution; no daily publishing claim. |
| 8. Projects and homepage | Complete the primary discovery destinations. | Projects index/detail; homepage sections in approved order; conditional project feature. | Phases 2–7; at least one suitable project for feature, otherwise omit feature. | Homepage presents OWA8 and priority paths; no empty project placeholder; all core destinations reachable. |
| 9. Launch readiness | Verify quality and deploy. | Playwright critical journeys, browser/responsive checks, accessibility review, SEO/sitemap/robots, privacy validation, Vercel production deployment/domain. | All prior phases; final launch content and contact email. | Vercel-provided checks cover lint, type-check, build, and Playwright or a justified GitHub Actions workflow fills specific gaps; published routes/index/metadata agree; `owa8.com` production deployment verified. |

## 15. Technical Decisions and Open Questions

### Already Approved

- Single Next.js application using App Router, React, TypeScript, Tailwind CSS, local MDX, selectively used shadcn/ui, Lucide icons, Playwright E2E, GitHub, and Vercel.
- Static generation/server rendering for content pages, with client-side React only where interactive behavior is required.
- No authentication, accounts, PostgreSQL/database, separate backend service, arbitrary code execution, external search provider, or daily challenge publishing commitment in the MVP.
- Browser-local processing for developer tools wherever possible; three specified tools remain free and require no registration.
- Approved sitemap, canonical learning URL `/learn/[subject]/[resource]/`, Journal categories, static `/privacy/`, email-link `/contact/`, and conditional homepage Projects section.
- Approved light Editorial Technical Studio direction, Space Grotesk, Inter, JetBrains Mono, primary `#1D4ED8`, background `#F8FAFC`, and wordmark with separate geometric symbol.
- Render local MDX with `next-mdx-remote/rsc` and parse frontmatter with `gray-matter`. A small compatibility test is required before implementation for the selected Next.js version, dynamic local-content routing, static generation, frontmatter parsing, GFM tables, and safe component mapping.
- Use Zod for build-time content metadata and relationship validation; use Zod schemas as the source for inferred TypeScript types where practical, with actionable and descriptive errors.
- Generate a deterministic static JSON search index from published content only, using the same validated published-content manifest as route generation. Generate it before production build steps that depend on it, do not hand-edit it, and load it only when Search is opened or used.
- Use Vercel initially for preview deployments, production deployments, and available deployment checks. Add GitHub Actions only if Vercel checks do not provide required lint, type-check, build, and Playwright coverage; avoid maintaining duplicate CI systems.
- Support GFM tables in MDX. Defer syntax highlighting and any highlighting package until a demonstrated content or usability need exists. Other MDX plugins require a demonstrated need and approval.
- Use consistent trailing slashes for public routes, internal links, generated routes, sitemap entries, canonical URLs, and production redirect behavior.

### Recommendations Requiring Approval

1. **Search-result indexing policy:** Decide whether query-specific `/search/?q=...` URLs should be `noindex` and/or canonicalized to `/search/`; the route itself retains the approved trailing slash.

### Outstanding Product/Operational Inputs

- Supply the public contact email before launch; no address is assumed here.
- Confirm the Vercel preview deployment policy for draft content. Drafts must remain excluded by default; preview deployments are not automatically private or secure.
- Verify `/privacy/` wording against actual hosting access-log behavior. Analytics are not assumed; if introduced later, document them and obtain any required consent.
- Confirm the supported browser/version baseline for `crypto.randomUUID()`, Clipboard API, and the chosen Next.js version.
- Confirm font asset licensing and whether fonts are self-hosted or loaded through an approved font service.

### Risks and Technical Uncertainties

- **MDX loader compatibility:** The integration and parser are approved; the required pre-implementation compatibility test must verify them together against the selected Next.js version before route/content implementation.
- **Journal route collision:** Category and article slugs share one URL segment. Reserve category slugs and use one explicit resolver; otherwise route generation can be ambiguous.
- **Search index growth:** Keep indexed text limited and measure bundle/transfer size as content grows; the MVP strategy assumes a modest static corpus.
- **Browser API availability:** Clipboard and UUID APIs vary by secure context/browser. Provide graceful failure and tested secure fallbacks, not insecure randomness.
- **Privacy accuracy:** Search query strings may be logged by hosting infrastructure even though matching is client-side. State this accurately and recheck deployment behavior.
- **Individual maintenance capacity:** Limit packages and content workflow complexity; do not add backend, account, CMS, or scheduled-publishing operations without validated need.

No code, project scaffolding, packages, or application files were created for this architecture plan.
