# Portfolio CMS UI revamp

## Design direction

A light, calm portfolio workspace with white surfaces, evergreen actions, mint accents, fine borders, and a consistent geometric leaf mark. The dashboard, login, project editor, career timeline, skills, testimonials, profile, contact, and media library share the same component system.

Design references generated with the built-in imagegen tool:

- [Dashboard concept](dashboard-concept.png)
- [Login concept](login-concept.png)

Final prompt briefs: a complete Portfolio CMS dashboard preserving all eight existing navigation destinations, existing content metrics and Recent Projects, adding direct shortcuts to existing editors; a coordinated 52/48 mint-and-white login with the existing email/password authentication contract and abstract overlapping paper shapes. Palette: canvas #f7f9f8, surface #ffffff, mint #e6f2ec, evergreen #216450. No fake analytics, extra auth providers, or unrelated product features.

## Implemented system

- Named Tailwind color tokens in src/index.css; reusable button, field, badge, tab, modal, panel, and content-state families.
- A 248 px sidebar, 72 px breadcrumb header, flexible main content, and quiet footer.
- Dashboard: welcome band, four real API content counts, Recent Projects table ordered by creation date, profile/skills/media shortcuts.
- Projects: search over title/category/stack, completed/development filter, deep links for new and existing projects, bilingual editor.
- Dedicated career timeline, expertise categories, and testimonial surfaces.
- Profile and contact forms with clear grouping, pending state, success/error feedback, and saved-response form reset.
- Media: drag-and-drop upload, search, persistent accessible copy/delete controls, copy feedback, explicit load/upload errors.
- Mobile navigation, visible keyboard focus, associated input labels, password visibility, tab arrow navigation, dialog focus containment/restoration, Escape close, reduced-motion support.

## Visual verification

Browser/IAB was attempted first. Inventory returned: "The browser access host is unavailable". The fallback was installed Playwright Chromium, headless, with isolated browser contexts. Browser launch and Vite required sandbox escalation because Windows returned spawn EPERM.

The concept files and final rendered screenshots were opened with view_image. Native desktop viewport: **1536 × 1024**. Responsive checks: widths **768, 390, 320 px**, at 844 px height. Screenshots are full-page captures.

| Comparison point | Concept evidence | Render evidence / action |
| --- | --- | --- |
| Information architecture | Existing eight destinations, sidebar and breadcrumb | All destinations retained; active item, breadcrumb, mobile drawer checked |
| Page hierarchy | Dashboard heading, mint welcome panel, four metrics, two-column lower area | Same primary sequence and table-first composition |
| Typography | Strong sans headings, readable labels and controls | Initial render was too small; heading, navigation, metrics, login fields and secondary text enlarged; computed login subtitle font audited |
| Palette | White surfaces, cool light canvas, pale mint, evergreen | Explicit shared palette applied, no dark-theme leftovers or photographic overlays |
| Geometry and spacing | Fine borders, modest rounded corners, airy panels | Shared 7–11 px component radii, consistent panels and gaps; empty-state padding corrected to keep desktop rhythm |
| Icon family | Simple fine outline icons | Consistent Lucide outline icons and geometric leaf mark; arrows remain SVG |
| Empty and filled states | Readable table and clear first-project action | Empty dashboard and populated recent-project row checked; editor and category/quote content checked |
| Responsive continuation | Same visual language adapted to smaller screens | Sidebar drawer, two-column metrics, stacked lower panels, reachable form controls; no horizontal overflow at tested widths |

### Copy audit and intentional adaptations

Dashboard and login main headings, subtitles, navigation names, primary actions, quick actions, and welcome copy match their references. Intentional additions: Workspace/Portfolio navigation group labels, full admin name and role, and a sidebar portfolio shortcut. These improve navigation and account context.

API-loaded metrics show actual counts (including zero), instead of the concept's em dashes. Em dashes remain the unavailable-data state. Existing inDevelopment is described as "Completed" / "In development", without implying a publication state.

A single geometric leaf mark is reused across the app and login instead of the login reference's different organic leaf. Paper artwork uses simple code-native shapes, crisp at every size. System sans fallbacks avoid introducing a network font dependency. Mobile simplifies the login illustration and stacks workspace content.

The implemented design was visually verified against the selected concepts with these documented adaptations. It preserves the concept's layout, palette, component geometry, content hierarchy, and overall direction; it is not a claim of pixel-identical raster reproduction.

## Functional checks

Passed in isolated browser contexts with intercepted API responses:

- Login validation, password visibility, sign-in state and navigation.
- New Project dashboard deep link; edit deep link and loaded data.
- English/Indonesian editor state retained when changing tabs.
- Modal Escape close; existing career/skill/testimonial editors open.
- Project text search and status filtering; reset filters.
- Profile and contact saves update the mocked endpoint and reset form state.
- API failure renders retry; retry recovers the project list.
- Empty media state and responsive upload surface.
- Filled project, career, skills, and testimonial content at mobile/tablet widths.
- Mobile navigation closes after selecting a destination.
- Logout clears the auth session and returns to login.
- All eight workspace routes have no horizontal overflow at 320, 390, 768 px.
- No uncaught browser exceptions.

TypeScript + production Vite build: passed.
ESLint: passed.

Real backend login, database writes, Cloudinary upload/delete, and clipboard permissions were not exercised against live services. Fixtures exist only in the temporary QA harness, which was removed; no demo records or auth bypass were added to the app. Existing API endpoints and protected routes are preserved.

## Rendered deliverables

- [Dashboard](dashboard-preview.png)
- [Login](login-preview.png)
- [Mobile dashboard](mobile-preview.png)
- [Mobile login](login-mobile-preview.png)
- [Project editor](project-editor-preview.png)
- [Media library](media-preview.png)

Run npm run dev and open http://localhost:5173. The frontend defaults to http://localhost:3001/api unless VITE_API_URL is configured.

