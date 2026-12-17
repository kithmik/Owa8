# OWA8 Sitemap and Wireframe Plan

**Brand:** OWA8  
**Domain:** `owa8.com`  
**Tagline:** Explore. Learn. Build. Think.  
**Planning basis:** Approved PRD and Content Plan, with the latest approved design decisions: Editorial Technical Studio, light theme for initial release, Space Grotesk headings, Inter body/UI, JetBrains Mono code, primary `#1D4ED8`, background `#F8FAFC`, and a wordmark with a separate geometric symbol.

This document defines information architecture and page structures only. It does not authorize implementation.

## 1. Final Sitemap

The sitemap distinguishes evergreen section pages from individual MDX/content entries. The six learning subjects and all eight Journal categories are represented, whether or not each has extensive launch content.

```text
/
├── learn/                                      Learn overview
│   ├── cpp/                                    C++ Programming subject
│   │   └── [resource]/                         Learning resource/article
│   ├── python/                                 Python Programming subject
│   │   └── [resource]/                         Learning resource/article
│   ├── playwright/                             Playwright and QA Automation subject
│   │   └── [resource]/                         Learning resource/article
│   ├── software-testing/                       Software Testing subject
│   │   └── [resource]/                         Learning resource/article
│   ├── cybersecurity/                          Cybersecurity subject
│   │   └── [resource]/                         Learning resource/article
│   └── computer-science/                       Computer Science subject
│       └── [resource]/                         Learning resource/article
├── lab/                                        Interactive Lab overview
│   └── [exercise]/                             Guided exercise
├── tools/                                      Developer Tools overview
│   ├── json-formatter-validator/               JSON Formatter and Validator
│   ├── base64-encoder-decoder/                 Base64 Encoder/Decoder
│   └── uuid-generator/                         UUID Generator
├── challenges/                                 Challenges overview/featured entry
│   ├── archive/                                Previous challenges
│   └── [challenge]/                            Individual multiple-choice challenge
├── search/                                     Search results (query via URL parameter)
├── visual-knowledge/                           Visual explanations index
│   └── [visual]/                               Individual visual explanation
├── journal/                                    Journal index
│   ├── programming-tutorials/                  Programming Tutorials category
│   ├── software-testing-qa/                    Software Testing and QA category
│   ├── cybersecurity/                          Cybersecurity category
│   ├── technology-reviews/                     Technology Reviews category
│   ├── personal-thoughts-opinions/              Personal Thoughts and Opinions category
│   ├── learning-experiences/                   Learning Experiences category
│   ├── technology-discoveries/                  Technology Discoveries category
│   ├── infographics-visual-explanations/        Infographics and Visual Explanations category
│   └── [article]/                              Individual Journal article
├── projects/                                   Projects index
│   └── [project]/                              Individual project/case study
├── about/                                      About OWA8
├── contact/                                    Contact OWA8
├── privacy/                                    Privacy information
└── [not-found]                                 Custom not-found state (required route behavior)
```

### Route and Content Rules

- Each learning resource has one canonical URL at `/learn/[subject]/[resource]/`. Other sections, including Journal, may link to that URL without duplicating the article body or creating competing canonical pages.
- Other content types also use one canonical URL per item; category and subject pages link to the canonical item rather than copying its body.
- The eight Journal category paths are browse/filter views over categorized content, not separate copies of articles.
- Visual Knowledge is independently browsable, while its items also use the Journal category `infographics-visual-explanations` for cross-discovery.
- Search includes articles, learning resources, tools, and challenges as required by the PRD. It may also return Visual Knowledge items when indexed as Journal content; this does not add a new search feature category.
- Challenges have an archive and individual challenge pages. The site does not promise daily publishing.
- `/privacy/` is a static informational page. It does not imply a form, account, analytics, or backend functionality.

## 2. Navigation Structure

### Desktop Header

Keep the global header on a single compact row at wide desktop, with no persistent dashboard sidebar.

- **Left:** geometric symbol + OWA8 wordmark; clicking returns to Home.
- **Primary links:** Learn, Lab, Tools, Challenges, Discover.
- **Discover menu:** Journal, Visual Knowledge, Projects. This groups browsing destinations and prevents an overlong header.
- **Right utility:** search icon/button with accessible name “Search OWA8”; route to `/search/` and focus the query field.
- **About and Contact:** secondary footer links rather than primary header items.
- **Current location:** use a clear active treatment and accessible current-page state; do not rely on color alone.

At narrower desktop widths, allow navigation spacing to compress before hiding destinations. Collapse to the mobile menu before labels collide or wrap awkwardly.

### Mobile Navigation

Use a compact header with symbol/wordmark, Search action, and a clearly labeled menu toggle. The menu opens as a simple full-width panel or drawer with:

1. Learn
2. Interactive Lab
3. Developer Tools
4. Challenges
5. Discover group: Journal, Visual Knowledge, Projects
6. About and Contact as secondary links

The menu must be keyboard operable, expose expanded/collapsed state, preserve logical focus, close predictably after navigation, and avoid covering the search action. Search remains directly available in the header and within the open menu.

### Footer Navigation

Use a concise multi-column or stacked footer, not a second sitemap dump:

- **Learn:** C++, Python, Playwright/QA Automation, Software Testing, Cybersecurity, Computer Science.
- **Explore:** Lab, Tools, Challenges, Visual Knowledge, Journal, Projects.
- **About:** About and Contact.
- **Brand line:** OWA8 wordmark, tagline, and copyright/attribution as appropriate.
- **Policies:** Privacy (`/privacy/`). Add other policy links only if separately required and approved.

On mobile, stack groups in a clear reading order; expandable groups are optional and should not hide essential destinations without clear affordance.

### Search Access

Provide a visible search affordance in the desktop and mobile global header. Search runs in the browser against the prebuilt static index; there is no external search provider in the initial scope. Submission navigates to `/search/?q=...`, preserving the query in the field so results can be shared or revisited. Query strings may appear in ordinary hosting access logs depending on hosting configuration. Results show content type, category/topic, title, and summary; empty and no-result states offer useful next steps without introducing recommendations outside the approved content set.

### Breadcrumbs

Use semantic breadcrumbs on nested Learn, Journal, Visual Knowledge, Challenges, Tools, Lab, and Projects pages. Examples:

- Home → Learn → C++ Programming → First C++ Program
- Home → Journal → Software Testing and QA → Article title
- Home → Challenges → Archive → Challenge title
- Home → Tools → JSON Formatter and Validator

Do not repeat the current page as a link. On mobile, show a compact path with truncation for long titles while retaining navigable ancestors and an accessible label. The Home page itself has no breadcrumb.

## 3. Homepage Wireframe

The homepage should feel like an editorial technology studio: identity first, then clear ways to learn, use, explore, and think. Avoid an equal-weight dashboard tile grid.

| Order / section | Purpose and content | Layout | Main interactions | Responsive behavior |
| --- | --- | --- | --- | --- |
| 1. Global header | Establish OWA8 identity and primary navigation. | Wordmark/symbol left; primary nav center; search right; restrained divider. | Navigate to sections; open Search or Discover menu. | Compact wordmark and menu toggle; search remains one tap away. |
| 2. Intro feature | State what OWA8 is and invite the visitor into the platform. Show brand name, tagline “Explore. Learn. Build. Think.”, concise purpose statement, and primary paths such as Learn and Tools. | Editorial title and concise copy with a purposeful geometric/technical visual or typographic mark; not a marketing hero card. | Primary Learn action; secondary Tools or Browse content action. | Stack text and visual; keep identity and at least one action in the first viewport without overwhelming the next section. |
| 3. Start learning | Surface the three first-release learning priorities: C++, Python, Playwright/QA Automation; make Software Testing, Cybersecurity, and Computer Science discoverable. | Strong section heading, three primary subject features, compact secondary subject links. | Open subject landing pages. | Stack primary features; show secondary topics as a short link list or wrap-safe grid. |
| 4. Developer tools | Make the three free browser-based utilities immediately discoverable: JSON, Base64, UUID. | A concise tool index with names, one-line use cases, and simple icon/typographic markers. | Open a specific tool; no account or sign-up CTA. | One-column list or compact rows; labels remain fully visible. |
| 5. Featured challenge | Invite practical participation without implying daily publishing. Show challenge title, topic, difficulty, and short prompt teaser. | Unframed editorial feature with a clear action. | Start/open challenge; browse archive. | Stack metadata and action; no small multi-column card. |
| 6. Recent Journal and Visual Knowledge | Demonstrate the breadth of ideas and provide fresh entry points across categories. | One featured Journal item with a short list of recent items; one Visual Knowledge link/preview. Avoid requiring every category to be represented. | Open an article, category, or visual explanation. | Featured item followed by a compact vertical list. |
| 7. Projects / practical work (conditional) | Show one project or educational experiment only when a suitable completed or presentable project is available. Omit the entire section when there is no suitable project; never show an empty placeholder. | Single case-study feature with image/diagram if available, status, and outcome. | Open project. | Image and copy stack; preserve useful caption and alt text. |
| 8. Footer | Provide secondary navigation and brand closure. | Footer groups described above. | Open secondary destinations and approved policies. | Stacked groups with consistent spacing. |

**Homepage content order may be adjusted by editorial capacity**, and the Projects feature is conditional as stated above. The first view must signal OWA8 clearly and include an evident route into learning. Do not add a newsletter, account prompt, testimonials, or daily streak feature; these are not part of the approved MVP.

## 4. Page Wireframes and Layout Specifications

### Shared Layout Rules

- **Global header/footer:** Present on every public page, including Search and content pages. Keep the header compact; it may become sticky only if it does not consume excessive mobile viewport or obscure focused content. Footer follows the page content.
- **Wide content container:** Maximum width approximately 1200 px, following the approved Design System.
- **Reading column:** Approximately 700–740 px for article prose.
- **Interactive work area:** Approximately 880–960 px for tool/Lab/challenge tasks, with a centered primary work surface.
- **Mobile:** Single column, 16–20 px page gutters, no horizontal page overflow. Allow contained horizontal scrolling only for code or genuinely wide tables.
- **Sidebar:** Optional and contextual on wide screens only; never essential to complete a task. Convert to an inline table of contents or collapsible section on mobile where needed.

| Page | Structure and content | Width / columns | Sidebar | Mobile changes |
| --- | --- | --- | --- | --- |
| **Learn landing** `/learn/` | Page title and short orientation; priority learning paths; secondary subject links; featured resources and clear level cues. | 1200 px; 3-column subject feature area above a full-width resource list. | None. | Stack features and resources; primary topics first; no dense matrix. |
| **Learning subject** `/learn/[subject]/` | Breadcrumb; subject title/summary; level/prerequisites; recommended sequence; resource list with duration and status; related challenges/articles. | 1200 px; 8/4 split when a useful “Start here” or contents rail exists, otherwise full-width list. | Optional right-side “Start here” or contents, not a second navigation tree. | One column; place start point before resource list; sidebar becomes inline section. |
| **Learning article** `/learn/[subject]/[resource]/` | Breadcrumb; title, summary, level, prerequisites, estimated time; article body; examples; next/previous or related resources. | 700–740 px prose; code/diagram breakout up to 960 px. | Optional contents list on wide, long articles. | Contents becomes compact inline disclosure; body remains one column. |
| **Developer Tools landing** `/tools/` | Short intro emphasizing free/browser-local behavior; three utility entries with purpose and links. | 1200 px; 3 columns at wide desktop or editorial list with consistent rows. | None. | Single-column utility list with full-width action links. |
| **Individual tool** `/tools/[tool]/` | Breadcrumb; title and concise purpose; privacy/process note; labeled input/action/output; validation and copy feedback; concise instructions/caveats. | 880–960 px; tool work area with optional side explanation at wide desktop. | No global sidebar; explanatory notes can sit alongside work area only when space permits. | Input, action, output, notes in a single sequence; buttons full-width only where useful. |
| **Challenges landing** `/challenges/` | Featured challenge; topic/difficulty selection or browse controls; recent/available challenges; archive link; no daily promise. | 1200 px; featured entry plus list; simple filter row only if needed. | None. | Filters wrap or become a compact control; challenge list becomes rows. |
| **Individual challenge** `/challenges/[challenge]/` | Breadcrumb; topic/difficulty; prompt; grouped multiple-choice options; hint disclosure; submit/check; feedback/explanation; related content and next/archive links. | 880–960 px; single central column. | None. | Preserve same sequence; radio options and action targets touch-friendly; feedback directly follows answer area. |
| **Interactive Lab landing** `/lab/` | Intro explaining bounded guided exercises; list of available exercises with skills/level and time if known. | 1200 px; editorial list or restrained repeated exercise entries. | None. | Single-column list; no side panels. |
| **Individual Lab exercise** `/lab/[exercise]/` | Breadcrumb; objective and instructions; mock page/example; constrained response controls; local feedback and explanation; related learning resource. | 880–960 px; two columns at wide desktop only if instructions and exercise remain independently readable. | Optional instructions rail on wide desktop; move instructions above interaction on mobile. | Stack objective, example, controls, feedback; avoid split panes too narrow to use. |
| **Journal landing** `/journal/` | Intro; category navigation for all eight categories; featured/recent content; article list with metadata. | 1200 px; 8-column main list + 4-column feature/filters at wide desktop. | Optional category list or featured item, not both if crowded. | Category navigation becomes horizontally scrollable only if accessible, otherwise wrap into rows; content list single column. |
| **Journal article** `/journal/[article]/` | Breadcrumb; category, title, summary, author, publication/update dates; prose, sources, related content. | 700–740 px prose with wider code/visual breakout. | Optional contents for long articles. | One column, inline metadata, contents disclosure when justified. |
| **Visual Knowledge landing** `/visual-knowledge/` | Intro; browsable visual explanations with title, topic, and short summary; category/topic links where present. | 1200 px; 2–3 columns for visual previews at wide desktop. | None. | One-column or two-column only when thumbnails remain legible; never crop away essential information. |
| **Individual visual explanation** `/visual-knowledge/[visual]/` | Title and context; accessible primary visual; full text equivalent; sources and related reading. | 960–1200 px for visual; text equivalent constrained to reading width. | None. | Scale image to viewport without losing labels; text equivalent follows immediately; provide zoom/openable full-size only when needed. |
| **Projects landing** `/projects/` | Intro; project/experiment list with status, purpose, technologies, and outcome teaser. | 1200 px; editorial list or 2-column features. | None. | Single-column project list; keep status and title together. |
| **Individual project** `/projects/[project]/` | Case-study title, status, context, decisions, outcome, limitations, visuals, public repository/demo links if available. | 960 px; prose 700–740 px with image/diagram breakout. | Optional contents for a long case study. | One column; images stack with captions; external links remain explicit. |
| **About** `/about/` | OWA8 purpose, audience, editorial approach, author/maintainer identity as approved, and connection to tagline. | 900–1000 px; primarily one column, optional brand image/portrait only if supplied and approved. | None. | One column, concise headings and links to key sections. |
| **Contact** `/contact/` | Brief contact guidance and a simple email link. The actual address must be supplied before launch; do not invent or publish a placeholder address as a working link. No server-backed contact form. | 700–800 px; single column. | None. | Single column; email link remains readable and easy to activate with keyboard or touch. |
| **Privacy** `/privacy/` | Static explanation of browser-local developer-tool processing; how site search uses its prebuilt index and query; email contact information handling; and analytics only if analytics are introduced later. State current behavior plainly and do not imply unimplemented tracking or backend services. | 700–800 px; single reading column with clear headings and concise sections. | None. | Single column; short sections and descriptive links, no dense legal layout required by this plan. |
| **Search results** `/search/` | Query field; result count/state; results grouped or labeled by type/topic; no-results guidance. Search covers articles, learning resources, tools, and challenges. | 900–1000 px; single results column; optional lightweight type grouping. | No sidebar in MVP. | Query stays visible; results stack; controls and clear-query action remain touch accessible. |

### Text Wireframe: Representative Article

```text
[Global header: OWA8 | Learn | Lab | Tools | Challenges | Discover | Search]
[Home > Learn > C++ Programming]

[Category / level]                         [Optional contents]
[Article title]                             [on long desktop article]
[Summary]
[Author | Published | Updated | Estimated time]

[Main reading column]
  Intro and learning outcome
  Section heading + explanation
  Code example / output
  Optional callout or diagram
  Further explanation and references
  Related resources / next step

[Footer navigation]
```

### Text Wireframe: Representative Interactive Tool

```text
[Global header]
[Home > Tools]
[Tool title]
[Purpose + browser-local processing note]

[Input label and field]
[Primary action] [secondary action if required]
[Validation or status message]
[Output label and result]
[Copy action + announced feedback]
[Short usage note / caveat]

[Related learning resource]
[Footer navigation]
```

### Text Wireframe: Privacy and Contact

```text
[Global header]
[Home > Privacy]
[Privacy title + concise scope/current last-updated date]

[Developer tools: inputs are processed in the browser; no server submission]
[Search: matching runs locally against a prebuilt static index; query is in the URL]
[Contact: visitor chooses whether to send email; OWA8 receives only what is in the email]
[Analytics: disclose only if later introduced; otherwise state current analytics practice accurately]

[Footer navigation, including Privacy under Policies]
```

```text
[Global header]
[Home > Contact]
[Contact title + suitable enquiry guidance]
[Email OWA8] (mailto destination uses the address supplied before launch)
[Brief note: activating the link opens the visitor's email application; no site contact form]
[Footer navigation]
```

## 5. User Journeys

### Beginner Learning C++

Home → Learn → C++ Programming → subject page explains level, prerequisites, and first outcome → open “A first C++ program” → read compile/run steps and inspect tested output → follow a code example or related beginner resource → try a related challenge or Lab where available.

**Design support:** Put a clear “Start here” marker on the first resource, explain toolchain assumptions before commands, and keep code/output accessible on mobile.

### User Learning Python

Home or Search → Python Programming → select a beginner resource → follow a short example → inspect expected output and common error explanation → continue to the next resource or related challenge.

**Design support:** Keep setup requirements distinct from Python concepts, include level and estimated time, and make error/output blocks readable and copyable where useful.

### QA Engineer Learning Playwright

Home → Learn → Playwright and QA Automation → first Playwright test or locator resource → review version/prerequisites → complete the bounded Playwright locator/assertion Lab → read related Software Testing/QA material.

**Design support:** Use a visible sequence from test intent to locator to assertion, and distinguish recommended practice from tool-specific behavior.

### Developer Using JSON Formatter

Header Search or Tools → Developer Tools → JSON Formatter and Validator → paste JSON into labeled input → format/validate → inspect parse feedback or formatted output → copy result.

**Design support:** Keep input and output visually distinct, preserve the input after invalid JSON, show useful parse feedback, and state that processing is browser-based. No account or server submission.

### Visitor Completing a Challenge

Home featured challenge or Challenges → choose a topic/difficulty → open challenge → inspect prompt and answer options → reveal hint if desired → submit → receive textual correctness and detailed explanation → open related learning resource or return to archive.

**Design support:** Ensure hint and answer states are keyboard-accessible, feedback is announced, and correctness is not communicated by color alone. Do not imply daily renewal.

### Visitor Finding a Journal Article

Search → enter topic → review result type/category and summary → open canonical article → inspect dates and sources → follow related learning or visual content.

Alternative: Journal → choose one of eight categories → browse article list → open article.

**Design support:** Search remains directly accessible in the header; the Journal category taxonomy is browsable without making the homepage navigation unwieldy.

### Visitor Exploring a Project

Home feature or footer Explore group → Projects → scan project purpose/status/outcome → open case study → review scope, decisions, limitations, and public repository/demo if present → follow related learning material.

**Design support:** Status and outcome appear early; external links are clearly identified and no unavailable demo/repository is implied.

## 6. Content Presentation

- **MDX structure:** Render semantic headings, paragraphs, lists, links, code, images, tables, and the approved callout patterns consistently. Content metadata supplies title, summary, type/category, dates, author, tags, level/difficulty, and related links as applicable.
- **Code blocks:** Use JetBrains Mono, visible language labels, readable syntax contrast, contained horizontal scrolling when required, and a copy action with accessible confirmation. Code examples should include tested output or prerequisites where content calls for them.
- **Tables:** Use real headers and semantic tables; keep them readable and allow contained horizontal scrolling on narrow screens when reflow would damage comparison. Avoid color-only meaning.
- **Images:** Use meaningful alt text for informative images and empty alt for purely decorative imagery. Captions carry context/credit where applicable. Scale responsively without cropping essential labels.
- **Diagrams and infographics:** Provide concise alt text and a nearby full text equivalent conveying the relationships and labels. Do not rely on image-only information; use the approved Visual Knowledge presentation.
- **Callouts:** Reserve for prerequisites, notes, warnings, and important outcomes. Use text labels and icons alongside semantic color; keep tone restrained.
- **Related content:** Show a small, relevant set at natural stopping points or article end. Prefer explicit relation (next lesson, related challenge, tool, or visual explanation) over a generic list.
- **Publication dates:** Show publication date on public articles and content items; show last-updated date when meaningful changes have occurred. For version-sensitive tutorials/reviews, include tested version/date in metadata or body.
- **Category and level:** Present category, subject, and difficulty/level as distinct labels; do not make badges visually dominant or ambiguous.

## 7. Design Consistency

Apply the approved Editorial Technical Studio system throughout:

- Light theme for initial release, with `#F8FAFC` main background and `#1D4ED8` as the primary color. Use the approved supporting tokens from the current Design System document, and validate actual text/state combinations for WCAG 2.2 AA before release.
- Space Grotesk for headings, Inter for body and UI, JetBrains Mono for code and technical identifiers.
- OWA8 wordmark plus separate geometric symbol; do not generate or imply that final logo artwork is part of this planning document.
- Use typography, hierarchy, whitespace, restrained geometric graphics, and clear content structure as the identity. Avoid excessive gradients, generic code imagery, decorative animation, and SaaS-dashboard conventions.
- Use cards only for discrete repeated content when they improve scanning. Prefer lists, article columns, and full-width section bands for the main page structure. Do not nest cards.
- Keep shared header, footer, breadcrumbs, title/meta block, focus treatment, input styles, and content typography consistent while allowing tools, challenges, and visual content to use task-appropriate layouts.
- Make mobile layouts reflow rather than shrink desktop columns; preserve reading width and touch target size.

## 8. Review and Decisions

### Potential Missing Pages / Navigation Decisions

- The contact email address must be supplied before launch; this document intentionally does not invent one.
- This plan uses the approved Discover grouping for Journal, Visual Knowledge, and Projects. The exact menu interaction can be finalized during visual design implementation without changing the information architecture.
- Privacy-page wording should be checked against actual hosting behavior before launch, especially query-string logging and any later analytics configuration.
- Search query parameter conventions and result grouping are implementation details; preserve the `/search/` destination and required content coverage.

### PRD Consistency Check

This plan includes every approved section, all six Learn subjects, all three tools, challenges and archive, Search, Visual Knowledge, all eight Journal categories, Projects, About, Contact, and the approved static Privacy page. It preserves the PRD constraints: lightweight search, local/browser-based tools, no registration, no daily challenge promise, bounded Lab tasks, and no new backend or product feature.

The only intentional extension is a custom not-found state, which is standard site navigation behavior rather than a new product capability. The Contact page uses only an email link; its address is a launch input. The Privacy page documents actual browser-local processing and hosting behavior, without implying new backend functionality. The newest user-approved visual decisions supersede older color/font suggestions in earlier drafts; this document uses the light Editorial Technical Studio system.

### Recommended Implementation Order

1. Confirm this information architecture, the single canonical learning-resource URL rule, and privacy-page wording against the hosting configuration.
2. Implement the global shell: approved wordmark/symbol assets when ready, responsive header, search access, footer, breadcrumbs, and shared layout tokens.
3. Build content primitives and MDX page presentation: title/meta, article measure, code, tables, images, diagrams, callouts, and related content.
4. Build Learn overview, subject pages, and learning article templates; populate priority C++, Python, and Playwright/QA Automation destinations.
5. Build Developer Tools overview and the three individual tool flows.
6. Build Challenges overview/archive and challenge page; build Lab overview/exercise using bounded interactions.
7. Build Journal index/category pages/article template, then Visual Knowledge and Projects templates.
8. Build About, email-link Contact, static Privacy, and Search result pages; connect search over required content types.
9. Validate responsive behavior, accessibility, routes, metadata, search coverage, and the principal user journeys with Playwright before launch.

This sequence starts with shared navigation and content structure, then adds focused interactions without treating the homepage as an isolated design exercise.

### Decisions Requiring Approval

1. Supply the email address to use for the Contact page before launch.
2. Verify the Privacy page’s description of query-string logging against the final hosting configuration.

No application code, components, packages, or application files are part of this planning phase.
