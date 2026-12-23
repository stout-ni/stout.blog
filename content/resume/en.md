**SITAO NI**
Senior Software Engineer | Frontend & Full-Stack
stout.self@gmail.com

## TECHNICAL SKILLS

- **Frontend & Frameworks:** TypeScript, React, Next.js, Modern.js, Web Components, Stencil.js, Lynx, Micro-Frontend (Module Federation)
- **Build & DX Tooling:** Rspack, CLI Tooling, GitLab CI/CD, LLM API Integration
- **Backend & Ops:** Node.js, Golang, BFF & Microservices, Docker, Cloud PaaS

## WORK EXPERIENCE

### Senior Software Engineer — TikTok (ByteDance), Monetization Platform

_Jul 2021 – Jul 2026 (Promoted from Software Engineer in 1.5 yrs)_

#### Keystone Design System (Core Contributor | Jan 2024 – Jul 2026)

- Architected TikTok for Business’s unified Web Components UI library from 0 to v1.0, consolidating **3–4 fragmented legacy libraries** across React and Vue 2/3 stacks for **200+ engineers across 20+ product lines**.
- Customized forked **Stencil.js** and **@lit/react** runtimes to resolve micro-frontend and cross-framework gaps: added versioned tag suffixes to eliminate version conflicts, enabled Vue 2 support via `vue-demi`, built runtime syntactic sugar over native Shadow DOM `slot`s for React JSX props, and introduced `WeakMap`-based event listener caching to remove route-transition overhead.
- Resolved a critical memory bottleneck in a forked **TanStack Table v8** by refactoring per-cell object literals into prototype-based ES6 classes (eliminating millions of duplicate method allocations), cutting memory usage from **250MB+ to <50MB** while sustaining **60fps** under **1M+ cell** stress tests.
- Engineered the interactive multi-framework docs playground, developer CLI, and GitLab CI/CD + Changesets release pipeline with LLM-powered semantic changelog automation; managed header-based traffic swimlanes, canary rollouts, and production rollbacks via internal cloud PaaS.

#### TikTok Instant Page (Core Developer | Jul 2021 – Dec 2023)

- Built core features across the full product lifecycle (beta to GA) of a native instant-loading ad landing page platform on **Lynx**, scaling to **10K+ new pages/day** and **$900K+ daily ad revenue**.
- Designed and delivered end-to-end features spanning the ToC native rendering client, ToB JSON Schema-driven zero-code visual editor, and **6 downstream backend services** supporting landing page authoring and client bundle packaging/distribution.
- Prototyped a cross-end preview POC running ToC Lynx code inside the ToB web editor via Lynx Web Runtime to validate rendering parity.

#### Technical Leadership & Global Compliance

- Led Tech Spec/RFC reviews and served as a primary Keystone code reviewer across cross-functional, multi-timezone teams; mentored 3 interns (2 converted to full-time).
- Implemented multi-region code/data residency isolation, cross-region data sync adaptations, and compliant operations across global multi-datacenter deployments.

## EDUCATION

**Hangzhou Normal University** — B.S. in Software Engineering | _2017 – 2021_