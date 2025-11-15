# VyomGarud - Military-Grade UAV Systems Landing Page

## Project Overview
VyomGarud is a premium landing page for a military-grade UAV/drone systems company. Built with React, TypeScript, and Framer Motion, it features distinctive tactical aesthetics, smooth animations, and a comprehensive contact form.

**Current State**: MVP complete with all required sections, military-grade design system, and fully functional contact form with robust validation and user feedback.

## Recent Changes
**November 15, 2025**:
- Implemented complete landing page with 7 sections (Hero, About, Capabilities, Highlights, Contact, Footer)
- Configured military-grade design system: charcoal/jet black backgrounds (#0a0a0a), military orange accents (#ff7b00), Poppins typography
- Enhanced drone silhouette visibility (0.3 opacity) with brighter accent layers
- Strengthened parallax effects (0.4 scroll range, -100px Y, 0.85 scale) for immersive experience
- Fixed RadarAnimation responsive behavior with max-w-lg constraint
- Changed Highlights icons from 360° spin to subtle 1.08 scale spring animation
- Built comprehensive contact form with inline success/error feedback, loading states, and race condition prevention
- Added early return guard in onSubmit to prevent keyboard submissions during banner display
- Implemented proper timeout management with useEffect cleanup to prevent memory leaks
- Fixed form reset timing to occur after 5s success banner timeout for proper user confirmation

## Project Architecture

### Frontend Structure
- **Single-page application** with all sections on `/` route
- **Landing Page Sections**:
  1. **Hero**: VyomGarud branding, tactical tagline "Precision Built for the Skies", CTA button, prominent drone silhouette with HUD overlays
  2. **About**: Mission statement with animated radar visualization (rotating sweeper)
  3. **Capabilities**: 4 interactive cards (Surveillance, Combat, Reconnaissance, Support) with orange glow hover effects
  4. **Highlights**: 3 feature statements with animated icons (Scale, Shield, Zap)
  5. **Contact**: Form with name, email, message fields, inline validation, loading/success/error states
  6. **Footer**: Navigation links and social media icons (LinkedIn, Twitter, GitHub)

### Design System
- **Typography**: Poppins font family (300, 400, 600, 700 weights)
- **Colors**:
  - Background: #0a0a0a (charcoal/jet black)
  - Foreground: #e8e8e8 (light gray text)
  - Primary: #ff7b00 (military orange)
  - Accent: #ff8c1f (lighter orange variant)
  - Card: #111111 (elevated surface)
  - Border: #1f1f1f (subtle separation)
- **Tactical UI Elements**:
  - GridBackground component with subtle dot pattern
  - ScanLine component with horizontal/vertical animations
  - HUD corners with orange accent borders
  - RadarAnimation with rotating sweeper effect
  - Parallax scrolling effects on drone visuals

### Backend Structure
- **API Endpoints**:
  - `POST /api/contact`: Submit contact form with validation
- **Storage**: In-memory storage (MemStorage) for contact submissions
- **Validation**: Zod schemas for type-safe data validation

### Technology Stack
- **Frontend**: React 18, TypeScript, Wouter (routing), TanStack Query (data fetching)
- **Styling**: Tailwind CSS, shadcn/ui components, Framer Motion (animations)
- **Backend**: Express.js, Drizzle ORM, Zod validation
- **Dev Tools**: Vite, tsx, TypeScript

## Key Features

### Contact Form
- **Validation**: Email format, required fields, min/max length constraints
- **User Feedback**:
  - Loading state: Disabled button with "Sending..." text and animated Loader2 spinner
  - Success state: Green inline banner with CheckCircle2 icon, toast notification, 5s auto-dismiss
  - Error state: Red inline banner with XCircle icon, toast notification, 5s auto-dismiss
- **Race Condition Prevention**:
  - Button disabled during mutation (`contactMutation.isPending`)
  - Button disabled during banner display (`submissionStatus !== "idle"`)
  - Early return guard in onSubmit prevents keyboard submissions
  - Timeout ref management prevents overlapping timeouts
  - useEffect cleanup clears pending timeouts on component unmount
- **Form Reset**: Only on success, delayed until after 5s banner timeout for proper confirmation

### Animations
- **Parallax Effects**: Drone visuals scroll at different rates (0.4 scroll range, -100px Y, 0.85 scale)
- **Scan Lines**: Continuous horizontal and vertical scanning animations
- **Radar Sweeper**: Rotating gradient effect with 4s duration
- **InView Triggers**: Fade-in animations for sections as they enter viewport
- **Hover Effects**: Subtle scale (1.02-1.05) and glow effects on interactive elements
- **Icon Animations**: Spring-based scale (1.08) on Highlights icons

### Responsive Design
- Mobile-first approach with Tailwind breakpoints (sm, md, lg, xl)
- Flexible grid layouts that adapt to screen sizes
- RadarAnimation constrained to max-w-lg for proper mobile display
- All interactive elements maintain proper touch targets

## Testing
All interactive elements include `data-testid` attributes for end-to-end testing:
- `button-cta-hero`: Hero section CTA button
- `input-name`, `input-email`, `textarea-message`: Contact form fields
- `button-submit-contact`: Contact form submit button
- `text-success-banner`, `text-error-banner`: Form status banners
- Social media links with appropriate test IDs

## Development Workflow
1. **Start Server**: `npm run dev` (runs Express + Vite on port 5000)
2. **Auto-restart**: Workflow automatically restarts after code changes
3. **Testing**: Use playwright-based e2e tests for comprehensive validation

## User Preferences
- **Design Philosophy**: Military/tactical aesthetic with dark backgrounds, orange accents, futuristic HUD elements
- **Animation Style**: Smooth, professional, not overdone - subtle enough to enhance without distracting
- **UI/UX Priority**: Clear user feedback, inline validation, robust error handling, no race conditions

## Next Steps
1. End-to-end testing of contact form (rapid submissions, success/error flows)
2. Cross-device responsive testing (mobile, tablet, desktop)
3. Animation smoothness verification across different browsers
4. Performance optimization if needed
5. Deployment readiness checklist
