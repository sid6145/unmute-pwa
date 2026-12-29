# 09 — User Experience, Mobile & Accessibility Audit

## 1. First-Time Experience
- **Clarity & Hook:** Opening `/` immediately presents a warm, calm greeting (`"Good afternoon"`), an `"Offline ready"` badge, and a 30-second `"Try one conversation right now"` card (`Aarav`) requiring **0 clicks** to read and **1 interaction** (type + `"Let's see how that lands"`) to experience `LayeredCoachingFeedback`.
- **Visual Identity:** Editorial Newsreader serif quotes paired with Manrope UI, forest-emerald (`#176B52`) and terracotta (`#C26B4A`) accents, generous whitespace, and zero generic gradients or childish gamification.
- **Evidence Screenshots:**
  - ![Mobile Today (390x844)](./evidence/mobile-390-today.png)
  - ![Desktop Mastery Module 02 (1366x768)](./evidence/desktop-1366-mastery-m2.png)

## 2. Mobile & Desktop Viewport Audit (11 Viewports)
Tested `320×568`, `360×800`, `375×812`, `390×844`, `412×915`, `430×932`, `768×1024`, `1024×768`, `1366×768`, `1440×900`, and `1920×1080` across `/`, `/learn`, `/practice`, `/mastery`, and `/progress`:
- **Horizontal Overflow:** **0 routes** had `scrollWidth > innerWidth` at any viewport.
- **Navigation Bug (`UX-001`, P3):** In `AppShell.tsx:53-58`, secondary routes (`/mastery`, `/challenges`, `/reflections`, `/settings`) fall back to `?? '/'`, highlighting `"Today"` in the desktop rail / mobile bottom bar (visible in `desktop-1366-mastery-m2.png`).

## 3. Accessibility (WCAG 2.2 AA Reference)
- **Automated Checks (`390×844` Today):** `0` unlabeled buttons, `0` interactive targets `<36px`, `1` `<h1>` landmark.
- **Keyboard & Focus:** Custom `role="button" tabIndex={0}` cards in `PracticeScreen` and `DepthExplorerView` properly handle `Enter` and `Space`.
- **Gaps / Limitations:**
  - No `aria-live` polite announcement when exercise feedback banners appear (`A11Y-001`, P3).
  - Physical screen-reader (VoiceOver / TalkBack) and physical mobile virtual-keyboard testing were not performed in headless Chromium.
