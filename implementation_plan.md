# Implementation Plan: NOIR Luxury Salon V1

## Goal Description
Convert the existing base into a production-ready V1 business website with a scalable, config-driven architecture. Establish a robust configuration layer to ensure UI decoupled from content, implementing a Next.js App Router structure with luxury minimalism styling.

## Proposed Changes

### Configuration Layer
We will create a structured configuration directory `/config/` to hold all business content.
#### [NEW] config/site.ts
#### [NEW] config/contact.ts
#### [NEW] config/services.ts
#### [NEW] config/gallery.ts
#### [NEW] config/reviews.ts
#### [NEW] config/future.ts

### UI Components
We will modularize the UI to support the scalable architecture.
#### [NEW] components/layout/Navbar.tsx
#### [NEW] components/layout/Footer.tsx
#### [NEW] components/ui/ServiceCard.tsx
#### [NEW] components/ui/FeatureCard.tsx

### Page Development
We will build out the core routes of the application.
#### [MODIFY] app/page.tsx
#### [NEW] app/services/page.tsx
#### [NEW] app/gallery/page.tsx
#### [NEW] app/booking/page.tsx

## Verification Plan

### Automated Tests
- TypeScript compilation check
- Next.js build (`npm run build`) to ensure no static generation issues

### Manual Verification
- Verify navigation and mobile menu functionality
- Verify all content is being sourced from the config files
- Simulate a booking flow in the console
- Check responsive behavior and design constraints (luxury minimalist, gold accents) on all generated pages
