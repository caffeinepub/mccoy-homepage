# McCoy Homepage

## Current State
Fresh project with empty backend and minimal frontend scaffold. No pages or components exist yet.

## Requested Changes (Diff)

### Add
- **Hero Section**: Full-viewport hero with centered headline "Where real work meets real talent.", a supporting subtitle, and a large rounded video composition container with a soft gradient glow behind it. The video shows diverse professionals facing camera, speaking naturally on a clean background.
- **Routing/Split Section**: A two-column section titled "Discover how McCoy works for you." with:
  - Left card (B2B): headline "Recruiters, Hiring Managers, & Agencies", stylized dashboard/portal preview graphic, "Explore McCoy IQ" CTA button, cooler blue/mint gradient background.
  - Right card (B2C): headline "Job Seekers & Professionals", stylized mobile app preview graphic, "Explore McCoy App" CTA button, deeper purple/indigo accent gradient background.
  - Both cards are fully clickable, have large rounded corners (40–48px radius), soft hover lift + gradient shift effect.
  - Subtle animated gradient vertical divider between cards.
- **App shell**: Single-page layout, light overall background, strong typography, minimal UI chrome.

### Modify
- `main.tsx` / App entry: render the McCoy homepage.
- `index.css`: set global light background, font choices.

### Remove
- Nothing existing to remove.

## Implementation Plan
1. Generate images: hero video placeholder composition, B2B dashboard preview graphic, B2C mobile app preview graphic.
2. Scaffold `App.tsx` with two sections: `HeroSection` and `RoutingSection`.
3. `HeroSection`: large centered headline + subtitle, rounded video/image container with gradient glow backdrop.
4. `RoutingSection`: two-column grid of clickable cards with distinct gradient backgrounds, preview visuals, headlines, and CTA buttons. Animated gradient divider between them.
5. Responsive: stack columns on mobile.
6. Add hover micro-interactions (elevation + gradient shift) via Tailwind transitions.
7. Apply deterministic `data-ocid` markers to all interactive surfaces.
