#Website Specification
## 1. Project Overview
The purpose of this website is to introduce and showcase A-Spec, a KPI Dashboard developed as part of our Senior Project.

The website is intended for professors, project sponsors, classmates, and anyone interested in learning about the product.

After exploring the website, visitors should understand the purpose of A-Spec, how the system works, how it was developed, and the team's plans for future maintenance and improvements.

## 2. Technical Requirement
Website Type: The website shall be a static, interactive website.

Frontend: The website shall be developed using HTML, CSS, and vanilla JavaScript.

Backend & Database: No backend or database is required. The website shall operate independently from the A-Spec system.

Dependencies: No external JavaScript frameworks or libraries are required. External fonts may be used according to the visual design specifications.

Version Control: The source code shall be managed through Git and GitHub.

Hosting: To be determined (TBD), pending the instructor's hosting specifications.

## 3. Visual Design 
### 3.1 Visual concept 
The website shall follow a galaxy-inspired design with a modern, minimal, and professional appearance.

The main visual element shall be an interactive orbital diagram representing the Software Development Life Cycle (SDLC). A-Spec shall be positioned at the center, surrounded by six circular nodes representing the development phases.

The design shall emphasize continuous improvement by presenting the SDLC as a circular process rather than a linear timeline.

### 3.2 Color Palette
The website shall use a Galaxy Blue color palette, with dark blue as the primary background color and lighter blue tones for interactive elements and highlights.

| Color Name     | HEX Code | Purpose                        |
|----------------|----------|--------------------------------|
| Deep Space     | #050B1E  | Main background                |
| Midnight Blue  | #101E49  | Content panels and cards       |
| Cosmic Blue    | #2563EB  | Primary visual elements        |
| Starlight Blue | #60A5FA  | Active nodes and highlights    |
| Nebula Indigo  | #818CF8  | Accent colors and glow effects |
| Moonlight      | #E2E8F0  | Text and headings              |

### 3.3 Typography
| Font          | Purpose                                        |
|---------------|------------------------------------------------|
| Exo 2         | Main titles, section headings, and node labels |
| Inter         | Body content, descriptions, and navigation     |
| JetBrains Mono| Technical labels and phase numbers             |
- Noto Sans KR shall be used for Korean text
  to ensure proper character rendering and
  readability.

### 3.4 Visual Element
Galaxy Background: A dark blue background with subtle stars and soft gradient effects.

Central Node: A-Spec shall be displayed as the largest circular node at the center of the diagram.

SDLC Nodes: Six circular nodes shall surround A-Spec in clockwise order:

1.Planning

2.Analysis

3.Design

4.Development

5.Testing

6.Maintain & Improve

Orbital Connections: The nodes shall be connected through a circular path, with Maintain & Improve leading back to Planning.

About Us Node: A smaller satellite node shall be positioned outside the main orbit and connected to A-Spec.

Active Node Indicator: A glowing ring shall identify the currently selected node.

Content Panels: Content shall be presented using clean layouts with clear headings, readable paragraphs, and sufficient spacing.

### 3.5 Design & Constraints
Maintain a consistent Galaxy Blue theme throughout the website.

Keep the interface simple, clean, and professional.

Avoid excessive animations, decorative elements, and unnecessary visual effects.

Prioritize readability and usability over visual complexity.

Keep orbital nodes in fixed positions to ensure easy navigation.

Maintain visual consistency across desktop, tablet, and mobile devices.

## 4. Website Structure

### 4.1 Page Structure

The website shall follow a single-page structure, allowing
visitors to explore the project without navigating to
separate web pages.

The website shall consist of three main components:

- Hero Section
- Interactive Galaxy Navigation
- Content Display Area

### 4.2 Hero Section

The Hero Section shall be the first section displayed
when visitors open the website.

It shall include:

- Product name: A-Spec
- Official slogan: "Better Data. Smarter Decisions."
- A brief product introduction
- A visual indicator encouraging visitors to scroll down

The Interactive Galaxy Navigation shall be positioned
below the Hero Section and become visible as visitors
scroll down the page.

### 4.3 Navigation Structure

The Interactive Galaxy shall serve as the main
navigation system of the website.

It shall consist of eight selectable nodes:

- A-Spec (Central Node)
- Planning
- Analysis
- Design
- Development
- Testing
- Maintain & Improve
- About Us (Satellite Node)

Each node shall provide access to its corresponding
content without navigating away from the current page.

### 4.4 Content Organization

| Node | Content |
|------|---------|
| A-Spec (Home) | Project introduction, overview, objectives, and key features |
| Planning | Problem statement, project scope, and project planning |
| Analysis | Requirements gathering and data understanding |
| Design | System architecture, data model, and UI/UX design |
| Development | Technology stack, implementation, and data pipeline |
| Testing | Testing methods, STP, STR, and testing results |
| Maintain & Improve | Current limitations and future improvements |
| About Us | Team members, roles, and individual contributions |

### 4.5 Content Layout

Each content section shall support a flexible layout
based on the information being presented.

Supported content elements shall include:

- Headings and subheadings
- Paragraphs
- Lists
- Images
- Diagrams
- Tables

Content sections shall not be restricted to a fixed
template or identical length.

The 5W1H framework shall guide content development
but shall not be enforced as a visible content format.

Placeholder content shall be used during initial
website development and replaced with finalized
content later.

## 5. Functional Requirements

- **FR-01 — Initial Page Display:** 
  The website shall display a full-screen Hero Section
  upon initial loading, including the product name,
  slogan, brief introduction, and an indicator
  encouraging visitors to scroll down.

- **FR-02 — Galaxy Discovery:**
  The Interactive Galaxy Navigation shall become
  visible as visitors scroll down from the Hero Section.

- **FR-03 — Node Selection:**
  Visitors shall be able to select any node without
  following a required sequence. Upon selection,
  the Galaxy Navigation shall move upward to allow
  the corresponding content to be displayed below.

- **FR-04 — Content Switching:**
  Visitors shall be able to select another node
  directly from the Galaxy Navigation above the
  content area. The displayed content shall update
  according to the selected node without reloading
  the website.

- **FR-05 — Active Node Indicator:**
  The currently selected node shall be highlighted
  with a glowing ring. The highlight shall remain
  active while visitors scroll and read the content,
  until another node is selected or the visitor
  returns to Home.

- **FR-06 — Home Navigation:**
  The website shall provide a Home button that
  allows visitors to return to the initial Hero
  Section from any content section.

- **FR-07 — Content Maintainability:**
  Developers shall be able to add, update, or remove
  content without modifying the core navigation logic.

- **FR-08 — Language Switching:**
  The website shall support English (EN) and
  Korean (KO) through a language selector.

  English shall be the default language.

  Visitors shall be able to switch languages
  without reloading the website or losing
  their currently selected content section.

  All visible text, including navigation labels,
  headings, buttons, and content, shall update
  according to the selected language.

  ## 6. Interaction & Animation

### 6.1 Background Animation

- The galaxy background shall include subtle star
  movements and soft glow effects.
- Background animations shall not interfere with
  content readability or user interaction.

### 6.2 Node Interaction

Each selectable node shall support the following states:

- Default: The node is displayed in its normal state.
- Hover: The node shall glow and slightly increase
  in size when hovered over.
- Active: The selected node shall display a visible
  glowing ring.

The active state shall remain visible while the
visitor reads or scrolls through the content.

Only one node shall be active at a time.

### 6.3 Navigation Transition

- Upon node selection, the Galaxy Navigation shall
  smoothly move upward and transition from a circular
  orbit into a compact elliptical orbit, providing
  more space for the content below.
- The Galaxy Navigation shall remain accessible
  while visitors scroll through the content.
- Selecting another node shall update the active
  indicator and display the corresponding content.
- Selecting the Home button shall smoothly return
  the visitor to the Hero Section and reset the
  Galaxy Navigation to its initial state.

### 6.4 Content Transition

- Content shall appear using a subtle fade-in effect.
- Switching between content sections shall not
  require a page reload.
- When a different node is selected, the visitor
  shall be positioned at the beginning of the
  newly selected content.

### 6.5 Animation Constraints

- Animations shall remain simple, smooth, and subtle.
- Orbital nodes shall remain in fixed positions
  rather than continuously rotating.
- Animations shall not block navigation or delay
  access to content.
- The website shall respect the user's reduced
  motion preferences.

## 7. Responsive Design

### 7.1 Device Compatibility

- The website shall support desktop, tablet, and
mobile devices while maintaining consistent
functionality and visual design.
- The layout shall accommodate differences in
  text length between English and Korean
  without clipping or overlapping elements.

### 7.2 Responsive Layout

- The Hero Section shall adapt to the viewport size.
- The Galaxy Navigation shall adjust its size and
  spacing according to the available screen space.
- All navigation nodes shall remain visible,
  readable, and selectable.
- Content layouts shall adapt to different screen
  sizes without requiring page-level horizontal scrolling.
- Multi-column layouts shall adapt to smaller screens.
- Images, diagrams, and tables shall fit within
  the available content area.

### 7.3 Reading Mode

- Before a node is selected, the Galaxy Navigation
  shall be displayed in its expanded layout.
- Upon node selection, the Galaxy Navigation shall
  transition into a compact layout above the content.
- In Reading Mode, the navigation area shall occupy
  no more than 25% of the available viewport height.
- The content area shall occupy at least 75% of
  the available viewport height.
- Content shall remain scrollable without a fixed
  length restriction.
- The selected node shall remain highlighted
  throughout the reading experience.
  - In Expanded Mode, the Galaxy Navigation shall
  use a circular orbital layout.

- In Reading Mode, the navigation area should
  occupy approximately 25% of the viewport height,
  leaving approximately 75% for the content area.

- On smaller or shorter screens, the navigation
  area may exceed the 25% target when necessary
  to maintain readability and usability.

- The navigation area shall remain as compact
  as reasonably possible while preserving
  all navigation functionality.
### 7.4 Device Interaction

- Support mouse, touch, and keyboard navigation.
- Navigation shall not depend on hover effects.
- Maintain consistent active node indicators
  across all supported devices.

### 7.5 Responsive Constraints

- Prevent overlapping or clipped navigation nodes.
- Maintain readable typography and spacing.
- Prioritize content readability over decorative
  elements and animations.
- Preserve all core navigation functionality
  regardless of screen size.

## 8. Content & Security Constraints

### 8.1 Content Requirements

- All website content shall be available in
  English and Korean.
- English shall serve as the primary content
  language.
- Korean content shall be translated and
  reviewed before publication.
- Translated content shall be stored locally.
- No external translation API shall be required.

### 8.2 Confidentiality and NDA Compliance
- The sponsor shall be referred to only as
  "the company."
- The company's name, logo, industry, products,
  internal operations, and other identifying
  information shall not be disclosed.
- Sponsor-specific products, manufacturing
  processes, and internal business information
  shall not be disclosed.
- Actual sponsor-provided datasets shall not
  be included in the website.
- Any sample data shall be synthetic and
  generated by the project team.
- Screenshots, diagrams, and technical
  documentation shall be anonymized and
  approved before public use.

### 8.3 System Isolation

- The website shall operate independently
  from the actual A-Spec system.
- The website shall not connect to any
  production database or internal system.
- No API integration, user authentication,
  or backend service is required.
- Credentials, API keys, connection strings,
  and other sensitive information shall not
  be included in the website source code.

### 8.4 Development Scope

- All website-related files shall be contained
  within the web/ directory.
- Existing A-Spec source code, datasets,
  database files, and configurations shall
  not be modified during website development.
- Website content shall be maintained
  separately from the core navigation logic.
- Features outside this specification shall
  not be implemented without team approval.

### 8.5 Publication and Deployment

- Only approved website files shall be
  included in the public deployment.
- The complete A-Spec project repository
  shall not be publicly deployed.
- The website shall be reviewed by the
  project team before publication.
- Sponsor approval shall be obtained
  before the website is made publicly accessible.
- Hosting and deployment shall follow
  the instructor's requirements.