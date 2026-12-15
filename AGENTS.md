# Krasva portfolio: rules for every AI tool

Antigravity reads this file. Claude Code reads it through `CLAUDE.md`. Edit only this file, never a copy.

## What this is
- A portfolio site for a web, AI agent and 3D studio (working brand "Krasva", set in `src/config/brand.ts`).
- Stack: Vite, React 19, TypeScript, Tailwind 4, GSAP and Lenis. Commands: `npm run dev` (port 3000), `npm run lint` (type check), `npm run build`.
- Full design plan and the latest build status: `D:\Antigravatity mastery\krasva-portfolio-brief.md`. Read it before big changes.

## Working together (Antigravity and Claude Code)
1. One tool edits at a time. If unsure whether the other tool is running, ask the user.
2. Start with `git status`. If there are changes you did not make, ask before touching anything.
3. Finish with `npm run lint` and `npm run build`. If either fails, fix it or say so.
4. Then commit with a message that starts with the tool name, for example `claude: fix hero mobile clipping`. This is the handoff.
5. Update the "Current Build Snapshot" section of the brief so the next tool knows where things stand.
6. Do not push, deploy, post or send anything unless the user asks.
7. Default split (the user can change it): Antigravity for visual work and testing in its browser; Claude for code review, security, SEO, copy checks and tidy-ups.

## Shared skills
- `.agents/skills` and `.claude/skills` are links to one folder, `D:\UPGRADES\tools\agent-skills\skills`. Do not edit or delete files through them; tell the user instead.
- Installed: animation polish (Emil), web design and React checks (Vercel) and 3D walkthrough building (MengTo). List and sources: `D:\UPGRADES\REPOS_TO_INSTALL.md`.

## Project rules
- Be honest: label work as "Studio Concept Builds". No fake testimonials, client numbers or real brand names.
- Keep secrets out of the browser code. Keys go in `.env` (never committed) and are used only by a server function.
- Before launch, run the security checklist in `D:\Antigravatity mastery\full intro.md`: no secrets in frontend code, spam protection (Cloudflare Turnstile), strict headers in `public/_headers`, input checks with Zod, rate limiting.
- Check mobile, `prefers-reduced-motion`, a fallback when WebGL is missing, and page speed.
- Spell-check every visible word before finishing.
- Keep it simple: change only what was asked, add no new packages without asking, and report other problems instead of fixing them.
