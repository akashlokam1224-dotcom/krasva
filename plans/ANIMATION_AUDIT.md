# Animation audit: Krasva portfolio

Date: 2026-12-15 · Commit: a110dad · Effort: standard (all interactive UI) · Method: Emil Kowalski's `improve-animations` skill. Read-only: no source file was changed. Findings below were checked against the code at the file and line given.

## 1. Recon

- **Stack:** Vite, React 19, Tailwind 4, GSAP 3 + ScrollTrigger, Lenis smooth scroll, a hand-written WebGL fragment shader (hero). No Framer Motion. No `@keyframes` anywhere.
- **Where motion lives:** `HeroScrollStage.tsx` (shader, GSAP reveals, scroll scrub, magnetic buttons), `App.tsx` (Lenis), `SelectedWork.tsx` (reveal, card tilt), `CapabilitiesSection.tsx` (tilt, comparison slider), `Header.tsx` (scroll bar), two drawers, `ConceptMockup.tsx` (videos, lighting stage).
- **Tokens:** none. `src/index.css` defines colours and fonts only. Easing comes from Tailwind's default `ease-out` and GSAP `power3/4.out`. Durations used: 75, 150, 200, 300, 500, 700 ms and GSAP 0.85 to 1.15 s.
- **Personality:** dark editorial luxury. Should feel crisp and restrained, not bouncy.
- **Frequency:** hero and drawers = occasional; cards, tilt, hover = tens of times per visit; nothing is keyboard-driven or hit 100+ times a day.

## 2. Already right (not findings)

- No `ease-in`, no `scale(0)`, no keyframe loops. Hero reveal and scroll scrub use only `transform` and `opacity`.
- Reduced motion is respected for Lenis, GSAP, the shader (freezes), the card tilt, the magnetic buttons and the section reveal.
- Tailwind 4 already limits `hover:` styles to devices that can hover, so CSS hover is safe on touch. The JavaScript mouse handlers below are not.
- Press feedback exists on two buttons (`Header.tsx:144`, `InquirySection.tsx:314`).

## 3. Findings (ordered by leverage = impact ÷ effort)

| # | Sev | Category | Location | Finding | Fix summary |
|---|---|---|---|---|---|
| 1 | HIGH | Performance | `HeroScrollStage.tsx:432-472` | The shader redraws every frame forever (three light-field samples per pixel, up to 1.75x pixel density), even after the hero has scrolled away and while a drawer with background blur is open. Every later section scrolls under a busy GPU. | Pause the loop with an `IntersectionObserver` on the hero when it is off screen; resume on return. Optional: cap pixel density at 1.25 on touch screens. |
| 2 | MED | Cohesion | `index.css:3-16`; `ease-out` used at `HeroScrollStage.tsx:605,619`, `SelectedWork.tsx:39,63`, `CapabilitiesSection.tsx:159` | No easing tokens. Everything uses the built-in weak `ease-out`. | Add to `@theme`: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1);` `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);` `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);`. In Tailwind 4 these feed the `ease-*` classes, so every existing `ease-out` upgrades at once. |
| 3 | MED | Physicality | `CaseStudyDrawer.tsx:39-47`; `ConciergeDrawer.tsx:88-118` | Both drawers appear and disappear instantly, backdrop included. Your brief calls them slide-overs; nothing slides. | Keep mounted for the exit. Backdrop fade 200 ms; panel `translateX(100%)` to `0` in 400 ms with `--ease-drawer`; exit 250 ms. Under reduced motion: fade only, 150 ms. |
| 4 | MED | Performance | `transition-all` at `Header.tsx:78,144`; `HeroScrollStage.tsx:532,645`; `CapabilitiesSection.tsx:58,328`; `ScopeExplorer.tsx:237,285`; `ConceptMockup.tsx:314,332,340`; `InquirySection.tsx:314` | 12 uses of `transition-all`. In the header it also animates the background blur between `blur-lg` and `blur-xl` (24 px, above the 20 px guide) on a fixed bar. | Name the properties (`transition-[background-color,border-color,box-shadow]`). Keep one blur size (`backdrop-blur-lg`) in both header states. |
| 5 | MED | Performance / touch | `HeroScrollStage.tsx:221-222,493-502,597-620` | Magnetic buttons update React state on every mouse move, so the whole 670-line hero re-renders each time. On touch screens a tap fires a mouse move and the button stays shifted (up to 14 px) until another tap. | Only on `(hover: hover) and (pointer: fine)`. Write `transform` straight to the element through a ref; reset on `pointerleave` and `pointercancel`. Remove the two `useState` hooks. |
| 6 | MED | Purpose | `CapabilitiesSection.tsx:40-48,157-162` | The lighting comparison box (which holds the drag slider) tilts in 3D with the mouse while you drag. The picture moves under the thing you are comparing. Also sticks tilted after a touch tap. | Delete the tilt on this widget. A precision control should stay still. |
| 7 | MED | Performance / touch | `SelectedWork.tsx:18-35,49-68` | Card tilt uses state on every mouse move, so the row and its mockup re-render each time. It also sticks tilted after a touch tap. | Same fix as #5: hover-capable only, ref-based transform, reset on pointer leave. Keep the effect. |
| 8 | MED | Easing / missed | `CapabilitiesSection.tsx:58,165-169`; `ConceptMockup.tsx:314,332,340` | `transition-all duration-500` on an image `src` change and on gradient backgrounds does nothing (neither can be interpolated). Flagship/Console and Dusk/Nocturne switches hard-cut. | Stack two layers and crossfade `opacity` 300 ms with `--ease-out`, plus `filter: blur(2px)` during the dissolve to hide the double exposure. |
| 9 | MED | Accessibility | `ConceptMockup.tsx:70-79`; used at `SelectedWork.tsx:70` (three at once) and `CaseStudyDrawer.tsx:143` | Autoplay looping videos ignore reduced motion, have no pause control and keep playing off screen. | Play only while visible (`IntersectionObserver`); under reduced motion do not autoplay and show the existing `posterUrl`; add `preload="metadata"`. |
| 10 | MED | Performance | `Header.tsx:18-48,69-72` | The scroll bar sets React state every scroll frame, re-rendering the header, and adds a 75 ms transition on top of Lenis smoothing, so it lags twice. | Write `scaleX` to a ref directly in the scroll callback; remove the transition. Keep `isScrolled` state (it changes once, at 28 px). |
| 11 | MED | Purpose | `SelectedWork.tsx:39-44,131-177` | One reveal for the whole section. Rows 2 and 3 finish animating below the screen before anyone sees them. A scroll listener (165-171) also stays attached after the observer fires. | One `IntersectionObserver` per row (threshold 0.2); `translateY(26px)` to `0`, 600 ms, `--ease-out`; 60 ms steps only inside a row; remove the scroll listener. |
| 12 | LOW | Easing | `HeroScrollStage.tsx:233-271` | The headline reveal starts in `useEffect`, after the first paint, so the finished headline may show for one frame, vanish, then animate in. Cannot be judged from code alone. | Start from the hidden state before paint (`useLayoutEffect`). Feel-check: reload with CPU throttled 6x. |
| 13 | LOW | Physicality | `HeroScrollStage.tsx:605,619`; `SelectedWork.tsx:119`; `CaseStudyDrawer.tsx:218,231`; `ScopeExplorer.tsx:368,381` | Main buttons have no press feedback. | `active:scale-[0.97]` with `transition: scale 160ms var(--ease-out)`. Use `scale`, not `transform`, so it does not fight #5. |
| 14 | LOW | Cohesion | `HeroScrollStage.tsx:439-440,444-449` | Pointer and colour smoothing use a fixed step per frame (0.055 and 0.065), so everything is twice as fast on a 120 Hz screen. | Time-based: `1 - Math.exp(-k * dt)` with k = 3.39 (pointer) and 4.03 (colour), which matches today at 60 Hz. |
| 15 | LOW | Layout | `CaseStudyDrawer.tsx:29-31`; `ConciergeDrawer.tsx:64-66` | Setting `body.overflow = hidden` removes the scroll bar, so the page jumps sideways by its width when a drawer opens (Lenis already stops scrolling). | `scrollbar-gutter: stable` on `html`, or drop the body lock when Lenis is running. |

## 4. Missed opportunities (additive)

1. **Enquiry sent** (`InquirySection.tsx`, the `submitted` state): the success message just appears. A rare, high-emotion moment. Fade and rise 300 ms with `--ease-out`.
2. **Concierge messages** (`ConciergeDrawer.tsx:167-223`): new messages and the "Reviewing studio architecture…" text teleport in. Each message: `translateY(8px)` + fade, 200 ms, `--ease-out`; three-dot typing indicator while thinking.
3. **Reel / Desktop / Mobile switch** (`CaseStudyDrawer.tsx:141-155`): swaps instantly. Crossfade 200 ms; the phone frame can enter from `scale(0.97)`.

## 5. Feel checks needed (cannot be judged from code)

- Item 12 (first-paint flash), item 8 (crossfade look), item 3 (drawer feel), and the hero shader on a real phone and a 120 Hz screen.

## 6. Not covered

- Sections 1 to 5 come from reading the code only. Section 7 adds measurements and overrides the ratings above where they differ. `ProcessSection` and `Footer` have only colour hovers and were cleared.

## 7. Measured results (2026-12-15, Chrome 159, 1270x913 screen at 1x, dev server, no source changed)

| # | Claim | Result | New rating |
|---|---|---|---|
| 1 | Shader keeps drawing off screen | **Confirmed.** 60 draws per second with the hero 4,357 px above the screen. GPU cost per frame: 3.9 ms at this screen (23% of the 16.7 ms budget); 9.0 ms at 1.75x pixel density (54%). Scrolling 7,000 px in 6 s: shader on = 58.5 fps and about 6.5 hitches; shader off = 59.7 fps and about 1.5 hitches (4 runs, 2 each). | MEDIUM on this PC; likely HIGH on phones and retina laptops (not measured) |
| 3 | Drawers appear instantly | **Confirmed.** The dialog is in the page within 50 ms with no transition. | MEDIUM (unchanged) |
| 15 | Page jumps when a drawer opens | **Confirmed.** Headline moves right 7.5 px (49.5 to 57); header widens 15 px. | LOW to MEDIUM (visible, tiny fix) |
| 5 | Magnetic buttons cost too much | **Not confirmed.** 0.14 ms per mouse move, no dropped frames. Stuck-on-touch is a code-logic issue, not measured on a phone. | LOW |
| 7 | Card tilt re-renders cost too much | **Not confirmed.** Frame rate with tilt events 58.6 to 59.6 fps vs 59.6 to 59.9 without; within noise. Stuck tilt without a mouse-leave **confirmed** (card stays rotated and scaled 1.012). | LOW |
| 9 | Videos play off screen | **Wrong in Chrome.** Chrome pauses them (0 frames decoded in 2 s while off screen). Reduced-motion handling still missing (not testable here). | LOW |

**Applied 2026-12-15 (items 1, 3, 15 only; checkpoint commit 36efdf0 before them).** After: draws per second 60 with the hero in view, 0 when scrolled away, back to about 60 on return; drawers slide in over 400 ms and out over 250 ms with `cubic-bezier(0.32, 0.72, 0, 1)`; page shift on drawer open 0 px (was 7.5 px); no console errors. All other items were left unchanged on purpose.

Not measured: items 4, 6, 8, 10, 11, 12, 13, 14 (style or feel judgements, or too small to measure). Real phone touch and a 120 Hz screen were not tested.
