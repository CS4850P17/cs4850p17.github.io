# A-Spec Website Implementation Plan

The plan is to build one page with three parts: the opening introduction, the galaxy menu, and the selected content. It will use HTML, CSS, and plain JavaScript, with text kept separate so the team can update it easily.

This document records the approved plan. Saving it does not begin implementation.

## 1. Proposed file structure

```text
web/
├── SPEC.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── content.js
│   └── app.js
└── assets/
    ├── images/
    └── diagrams/
```

| File or folder | Responsibility |
|---|---|
| `SPEC.md` | The approved requirements. Implementation will not change it. |
| `index.html` | The page structure: introduction, language selector, Home button, galaxy navigation, and content area. |
| `css/styles.css` | Colors, fonts, spacing, circular and elliptical layouts, screen-size adjustments, and animations. |
| `js/content.js` | English and Korean text, organized by section. Supports headings, paragraphs, lists, images, diagrams, and tables. |
| `js/app.js` | Handles node selection, content display, language changes, active highlighting, and returning Home. |
| `assets/images/` | Approved, anonymized images. |
| `assets/diagrams/` | Approved, anonymized diagrams. |

Asset folders only need to be created when assets are available. This structure requires no framework, database, backend, or build system.

## 2. Implementation stages

### Stage 1 — Establish the page structure

Build the full-screen introduction, followed by the expanded galaxy menu and a content area. Include all eight nodes, Home, and the language selector.

Use real buttons for selectable controls so mouse, touch, and keyboard interaction share the same foundation.

**Depends on:** Approval of this plan.

**Verify:**

- The introduction contains A-Spec, the exact slogan, a brief introduction, and a scroll indicator.
- The galaxy appears below the introduction.
- All eight nodes are present in the correct arrangement and order.
- The page has clear headings and keyboard-accessible controls.

### Stage 2 — Establish the galaxy layout on different screens

Apply the specified colors and fonts. Build both navigation shapes:

- An expanded circular orbit before selection.
- A compact, horizontally stretched oval above the content after selection.

Use a navigation area that stays visible while reading. Keep About Us outside the main orbit.

Test the compact layout early because fitting every node into a small screen is the hardest layout requirement.

**Depends on:** Stage 1.

**Verify:**

- Desktop, tablet, and phone layouts remain readable.
- Nodes do not overlap or become clipped.
- The six development phases keep their clockwise order.
- Reading-mode navigation targets 25% of viewport height, leaving approximately 75% for content.
- On smaller or shorter screens, navigation may exceed 25% when needed to keep all nodes readable and selectable.
- Content space is prioritized while preserving readable and selectable navigation nodes.
- There is no page-level horizontal scrolling.

### Stage 3 — Organize the content separately

Create English and Korean content entries for the introduction, controls, and eight sections. Use clearly identified placeholders where final information is unavailable.

Keep content flexible: a section can contain several paragraphs, a table, or a diagram without forcing every section into the same shape.

**Depends on:** Stage 1. Can be prepared alongside Stage 2.

**Verify:**

- Every required section has a content entry in both languages.
- All required content types can be displayed.
- Content can be edited without changing navigation logic.
- Placeholders do not invent project facts, results, team details, or company information.

### Stage 4 — Connect navigation and content

Add the behavior for selecting nodes:

1. Mark the chosen node with a glowing ring.
2. Change the galaxy to its compact layout.
3. Display the matching content below it.
4. Move the reader to the beginning of that content.

Allow another node to be selected at any time. Make Home return to the introduction and restore the expanded galaxy.

Only a small amount of information needs to be tracked: the selected section and the selected language.

**Depends on:** Stages 2 and 3.

**Verify:**

- Every node opens the correct content without reloading.
- Exactly one node is active while reading.
- Switching sections starts the new content at its beginning.
- Navigation remains accessible through long sections.
- Home clears the active selection and restores the opening view.
- A-Spec’s overview node and the Home button have their separate specified behaviors.

### Stage 5 — Connect language switching

Make English the initial language. Switching to Korean or back updates all visible text while keeping the same selected section.

Update the page’s language information so browsers and assistive tools know which language is displayed.

**Depends on:** Stages 3 and 4.

**Verify:**

- Labels, headings, buttons, introduction, and content all change language.
- The page does not reload.
- The selected section and glowing ring remain correct.
- Longer English or Korean text does not overlap or get cut off.
- Korean characters display correctly.

### Stage 6 — Add subtle movement and interaction feedback

Add gentle star movement, soft glows, hover feedback, the orbit transition, and content fade-in.

Provide visible keyboard focus. Respect reduced-motion preferences by removing or reducing movement and smooth scrolling.

**Depends on:** Stages 4 and 5.

**Verify:**

- Nodes stay fixed rather than continuously rotating.
- Animations do not delay selection or block controls.
- Touch users can navigate without hover.
- Keyboard users can see which control has focus.
- Reduced-motion mode remains fully usable.
- Background effects do not make text harder to read.

### Stage 7 — Complete content and review the whole website

Replace placeholders with finalized English content and reviewed Korean translations. Add only approved, anonymized visuals.

Run a complete visitor walkthrough in both languages, using mouse, keyboard, and touch-sized screens.

**Depends on:** Stages 1–6 and availability of approved content.

**Verify:**

- All eight functional requirements, FR-01 through FR-08, work.
- Long content, tables, images, and diagrams fit correctly.
- The company is referred to only as “the company.”
- No company identifiers, restricted business information, real datasets, or secrets are included.
- The website makes no connection to A-Spec databases or internal systems.
- No existing A-Spec files outside `web/` were changed.

Use focused browser checks at each stage and a final checklist against the specification. A large testing framework is unnecessary for this small static website.

### Stage 8 — Prepare for publication

Once the instructor provides hosting requirements, prepare only the approved website files for that destination. Keep source changes under Git and GitHub.

**Depends on:** Stage 7, instructor hosting requirements, team review, and approval from the company before public access.

**Verify:**

- The deployment contains only approved website files.
- The complete A-Spec repository is excluded.
- Asset paths, fonts, navigation, and language switching work on the chosen host.
- Required publication approvals have been obtained.

## 3. Points that remain unresolved

- **Very small screens — resolved design decision:** The 25/75 navigation-to-content ratio is a design target, not a strict constraint. On smaller or shorter screens, navigation may exceed 25% to preserve readable and selectable nodes. Stage 2 must verify that content space is prioritized without overlapping or clipped nodes.
- **Final content:** Detailed project descriptions, results, team information, reviewed translations, and approved visuals still need to be supplied.
- **Language persistence:** Remembering a language after a refresh is not specified, so this plan does not add that feature.
- **Company wording in Korean:** The specification requires Korean translations while also requiring the exact reference “the company.” It does not clarify whether that reference should remain in English or use an approved Korean equivalent.
- **Hosting:** The publication method remains undecided until the instructor provides requirements.
