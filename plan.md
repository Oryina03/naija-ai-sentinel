# Implementation Plan - NaijaVerify

NaijaVerify is an AI-powered scam detection and verification platform designed for the Nigerian market. It helps users verify the authenticity of jobs, scholarships, grants, and more to prevent fraud.

## Scope Summary
- **Frontend:** Responsive React web application using Tailwind CSS and Shadcn UI.
- **AI Integration:** Simulated AI engine using OpenAI (via client-side fetch or mock) for scanning text, websites, and images.
- **Features:** 
  - Onboarding & Authentication (Mocked/Local)
  - Home Dashboard with Scam Alerts
  - AI Verification (Text analysis, URL scan, Image/Screenshot upload)
  - Community Reporting & Reviews
  - Searchable Database of verified/scam organizations
  - Admin Dashboard (Mocked)
- **Design System:** Professional Blue, White, and Green theme (Nigerian-centric).

## Assumptions & Open Questions
- **Persistence:** Since Supabase/Database is out of scope for this session, data will be persisted via `localStorage` or managed in-memory with initial seed data.
- **AI Engine:** Real OpenAI integration requires an API key. For this build, we will implement the logic and UI, providing a "demo mode" with mock responses if no key is provided.
- **Mobile vs Web:** The user requested "mobile screens" and "website pages". We will build a mobile-first responsive web app that satisfies both.

## Affected Areas
- **UI Components:** New components for Verification cards, Trust Score gauges, and Scam Alert feeds.
- **Pages:** Home, Verify, Report, Database, Profile, Admin.
- **State Management:** React Context/Hooks for managing local "scam reports" and user session.

## Ordered Phases

### Phase 1: Foundation & Theme (quick_fix_engineer)
- Configure Tailwind colors (Naija Green, Professional Blue).
- Set up basic routing (React Router).
- Create layout wrapper (Navbar/Bottom Nav for mobile feel).

### Phase 2: Core UI Components (frontend_engineer)
- Build reusable UI components: TrustScoreGauge, VerificationResultCard, ScamAlertItem.
- Setup forms for "Report Scam" and "Submit for Verification".

### Phase 3: AI Verification Logic & UI (frontend_engineer)
- Implement "Verify" page with tabs for Text, URL, and File Upload.
- Create the "AI Scoring" simulation (Algorithm that checks for common scam patterns).
- Integrate OpenAI-ready fetch utility (using env variables).

### Phase 4: Data & Search (frontend_engineer)
- Create a searchable directory of "Verified" vs "Scam" entities using mock data.
- Implement the "Community Reviews" section.

### Phase 5: Dashboard & Admin (frontend_engineer)
- Build the User Home Dashboard with recent activity and alerts.
- Build the Admin Dashboard for "reviewing" reports.

### Phase 6: Final Polish & Demo Prep (quick_fix_engineer)
- Add animations/transitions.
- Ensure responsive design works perfectly on mobile viewports.
- Final copy edits for the "Judges Pitch" context.

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. quick_fix_engineer — Initialize theme and routing.
2. frontend_engineer — Build core features and AI simulation.
3. quick_fix_engineer — Final UI polishing.

**Per-agent instructions:**

### 1. quick_fix_engineer
- **Phases:** Phase 1
- **Scope:** Update `src/index.css` with NaijaVerify theme (Green: #008751, Blue: #003366). Set up `react-router-dom` and basic layout in `App.tsx`.
- **Files:** `src/index.css`, `src/App.tsx`, `package.json` (add dependencies if missing).
- **Depends on:** none
- **Acceptance criteria:** App loads with a branded Navbar and empty routes for Home, Verify, Report.

### 2. frontend_engineer
- **Phases:** Phase 2, 3, 4, 5
- **Scope:** 
    - Create pages: `Home.tsx`, `Verify.tsx`, `Report.tsx`, `Directory.tsx`, `Admin.tsx`.
    - Implement AI scanning simulation: A function that takes input and returns a "Trust Score" and "Risk Analysis" based on keywords (e.g., "WhatsApp", "Urgent", "Giveaway").
    - Use `localStorage` to save user reports so they persist during the session.
    - Build a professional "Verification Result" screen with clear Red/Green/Yellow indicators.
- **Files:** `src/pages/*`, `src/components/*`, `src/lib/ai-engine.ts`.
- **Depends on:** Phase 1
- **Acceptance criteria:** Users can type a message, see a simulated AI analysis, view a list of scam alerts, and submit a report.

### 3. quick_fix_engineer
- **Phases:** Phase 6
- **Scope:** Clean up styling, add "Demo Script" information in a hidden or "About" section for the judges. Ensure mobile responsiveness.
- **Files:** `src/components/ui/*`, `src/pages/*`.
- **Depends on:** Phase 5
- **Acceptance criteria:** UI looks production-ready and matches the "NaijaVerify" high-stakes innovation competition brief.
