# Development Workflow

## Purpose

This document defines the development workflow for the Restaurant WhatsApp Ordering System.

The project is a production-minded local restaurant ordering product built documentation-first as one scalable system with three sellable variants:

- Starter: Basic Digital Menu Website
- Growth: Smart Menu + WhatsApp Cart System
- Premium: Restaurant Website + Admin Management System

The initial implementation target is the Growth Variant MVP.

## 1. Development Philosophy

- Build in small, safe phases.
- Every phase should have a clear objective, output, and completion criteria.
- Avoid random coding without documentation or planned scope.
- Keep commits meaningful and easy to understand.
- Keep the `main` branch stable and deployable.
- Use GitHub as a professional project history for portfolio, client trust, and LinkedIn showcase.
- Prefer clean, traceable progress over large unclear changes.

## 2. Local Development Flow

Use this flow for normal development:

1. Pull the latest `main` branch.
2. Create a new feature branch.
3. Implement only the planned scope.
4. Run formatting, lint, and build checks before commit.
5. Review changed files.
6. Commit with a meaningful message.
7. Push the branch to GitHub.
8. Open a pull request.
9. Review changes.
10. Merge only after checks pass.

Example flow:

```bash
git checkout main
git pull origin main
git checkout -b feature/project-setup
npm install
npm run dev
npm run lint
npm run build
git status
git add .
git commit -m "chore: initialize project setup"
git push origin feature/project-setup
```

## 3. Branching Strategy

| Branch Type | Purpose |
| --- | --- |
| `main` | Stable production-ready branch |
| `docs/*` | Documentation-only changes |
| `feature/*` | New app features |
| `fix/*` | Bug fixes |
| `chore/*` | Setup, config, tooling |
| `refactor/*` | Code improvement without feature change |
| `ui/*` | Visual and layout changes |
| `build/*` | Build, deployment, or CI changes |

Branch examples:

- `docs/initial-product-docs`
- `chore/project-setup`
- `feature/menu-rendering`
- `feature/cart-system`
- `feature/whatsapp-checkout`
- `ui/homepage-layout`
- `fix/cart-total-calculation`

## 4. Commit Message Convention

Use simple conventional commits.

| Type | Use For |
| --- | --- |
| `docs` | Documentation changes |
| `chore` | Setup, config, tooling |
| `feat` | New feature |
| `fix` | Bug fix |
| `refactor` | Code restructuring |
| `style` | UI, CSS, or design-only changes |
| `test` | Test-related changes |
| `build` | Build or deployment changes |

Examples:

```text
docs: add product requirement documents
chore: initialize Next.js project
feat: add menu item cards
feat: implement cart quantity controls
feat: add WhatsApp checkout message generator
fix: prevent checkout with empty cart
style: polish mobile menu layout
refactor: move WhatsApp logic into utility function
```

## 5. Pull Request Workflow

- Every meaningful change should go through a pull request.
- PR title should be clear and specific.
- PR description should mention what changed, why it changed, and how it was tested.
- Screenshots should be added for UI changes.
- Docs should be updated when product behavior, architecture, scope, or delivery flow changes.
- Do not merge broken builds.
- Do not merge if required checks are skipped without explanation.

PR description template:

```md
## Summary

*

## Changes

*

## Testing

* [ ] npm run lint
* [ ] npm run build
* [ ] Manual UI tested
* [ ] WhatsApp checkout tested, if applicable

## Screenshots

Add screenshots for UI changes.

## Notes

Mention limitations or future improvements.
```

## 6. Phase-Based Development Mapping

| Phase | Scope | Branch |
| --- | --- | --- |
| Phase 0 | Documentation setup | `docs/initial-product-docs` |
| Phase 1 | Project setup | `chore/project-setup` |
| Phase 2 | Static layout | `ui/static-restaurant-layout` |
| Phase 3 | Menu data and rendering | `feature/menu-rendering` |
| Phase 4 | Search and category filters | `feature/menu-search-filter` |
| Phase 5 | Cart system | `feature/cart-system` |
| Phase 6 | WhatsApp checkout | `feature/whatsapp-checkout` |
| Phase 7 | Responsive polish and SEO | `ui/responsive-seo-polish` |
| Phase 8 | Deployment setup | `build/vercel-deployment` |
| Phase 9 | Client delivery assets | `docs/client-delivery-assets` |
| Phase 10 | Premium admin future planning | `docs/premium-admin-planning` |

## 7. Quality Checks Before Merge

Before merging a PR, verify:

- Code builds successfully.
- No lint errors.
- No TypeScript errors.
- App runs locally.
- Mobile responsive check is done.
- WhatsApp flow is tested.
- Empty cart case is handled.
- Missing data case is handled.
- Docs are updated if needed.
- Screenshots are captured for visual changes.

## 8. GitHub Repository Hygiene

- Keep the root `README.md` updated when the project has an app implementation.
- Keep `/docs` organized and useful.
- Use clear branch names.
- Delete merged branches.
- Keep commit history readable.
- Avoid committing `.env` files.
- Avoid committing `node_modules`.
- Use `.gitignore` properly.
- Add deployment link when available.
- Add screenshots or GIFs later for portfolio presentation.
- Keep GitHub history professional enough for clients, recruiters, and LinkedIn viewers.

## 9. Environment and Secrets Rules

- Never commit `.env` files.
- Use `.env.local` for local development.
- Use Vercel environment variables for deployment.
- WhatsApp number can be stored in config/static data for the MVP.
- Sensitive credentials should never be committed.
- Future admin/database credentials must be stored only in environment variables.
- Future auth secrets, database URLs, storage keys, and API tokens must stay outside Git history.

## 10. Deployment Flow

- `main` should represent the stable deployable state.
- Vercel deployment should be connected to GitHub.
- Preview deployments can be used for PR branches.
- Production deployment should happen after merge to `main`.
- Test WhatsApp checkout after deployment.
- Confirm the deployed site still matches the Growth Variant MVP scope.

## 11. Documentation Update Rule

When product behavior, architecture, package scope, or delivery flow changes, update the related docs in the same PR.

Examples:

- If cart behavior changes, update `mvp-scope.md` or `user-flows.md`.
- If WhatsApp message format changes, update `whatsapp-ordering-flow.md`.
- If package features change, update `service-packages.md`.
- If admin scope changes, update `admin-system-scope.md`.
- If deployment behavior changes, update this workflow document or future deployment docs.

## 12. Recommended First GitHub Milestones

| Milestone | Goal |
| --- | --- |
| Milestone 1: Documentation Foundation | Complete product, package, MVP, architecture, and delivery docs |
| Milestone 2: Project Setup | Initialize Next.js, TypeScript, Tailwind, and folder structure |
| Milestone 3: Static Restaurant Website | Build core landing page, sections, contact, and map |
| Milestone 4: Menu + Search | Render menu data with category filtering and search |
| Milestone 5: Cart + WhatsApp Checkout | Add cart logic and WhatsApp order enquiry generation |
| Milestone 6: Responsive Production Demo | Polish responsive UI, SEO, and deployment readiness |
| Milestone 7: Client Delivery Kit | Prepare checklist, handover, and maintenance assets |
| Milestone 8: Premium Admin Planning | Plan future admin, database, auth, and analytics scope |

## 13. Current Recommended Next Step

Current next step after documentation:

Create branch `chore/project-setup` and initialize the Next.js + TypeScript + Tailwind project structure according to `docs/technical-architecture.md` and `docs/implementation-roadmap.md`.

