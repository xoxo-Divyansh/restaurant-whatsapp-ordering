# Implementation Roadmap

## Phase 0: Documentation Setup

### Objective

Create the project foundation before implementation.

### Tasks

- Define product requirements.
- Define packages.
- Define MVP scope.
- Define architecture and data models.
- Define delivery and maintenance model.

### Output

- Complete `/docs` folder.

### Completion Criteria

- Documentation clearly supports one product, three sellable variants, and Growth MVP first.

## Phase 1: Project Setup

### Objective

Scaffold the frontend project.

### Tasks

- Create Next.js App Router project.
- Add TypeScript.
- Add Tailwind CSS.
- Define base folder structure.
- Add lint/build scripts.
- Add initial metadata.

### Output

- Working Next.js project ready for page implementation.

### Completion Criteria

- App runs locally.
- Folder structure matches the architecture plan.
- No backend or database is added yet.

## Phase 2: Static Restaurant Website Layout

### Objective

Build the core restaurant website shell.

### Tasks

- Create header and footer.
- Build hero section.
- Build popular dishes section.
- Build contact section.
- Add opening hours and map section.

### Output

- Static mobile-first restaurant landing page.

### Completion Criteria

- Page looks credible as a restaurant website.
- Contact and map information are visible.

## Phase 3: Menu Data and Rendering

### Objective

Render menu from structured data.

### Tasks

- Create restaurant data.
- Create category data.
- Create menu item data.
- Build menu item card component.
- Render category-wise menu.

### Output

- Data-driven menu page/section.

### Completion Criteria

- Menu content is not hardcoded inside components.
- Available and unavailable item states render correctly.

## Phase 4: Search/Filter/Category System

### Objective

Help customers find food quickly.

### Tasks

- Add category filter.
- Add search input.
- Add empty search state.
- Ensure filters work together.

### Output

- Searchable and filterable menu experience.

### Completion Criteria

- Customers can filter by category.
- Customers can search by item name/tags.
- Empty states are user-friendly.

## Phase 5: Cart System

### Objective

Create Growth Variant cart behavior.

### Tasks

- Add cart state.
- Add item to cart.
- Increase/decrease quantity.
- Remove item.
- Calculate total.
- Optionally persist cart with localStorage.

### Output

- Functional frontend cart.

### Completion Criteria

- Cart operations are reliable.
- Totals are accurate.
- Unavailable items cannot be added.

## Phase 6: WhatsApp Checkout Integration

### Objective

Convert cart into WhatsApp order enquiry.

### Tasks

- Add customer detail fields.
- Create WhatsApp message utility.
- Generate encoded `wa.me` URL.
- Add checkout validation.
- Test mobile/desktop behavior.

### Output

- WhatsApp checkout button with full order summary.

### Completion Criteria

- WhatsApp opens with formatted order details.
- Empty cart and missing data states are handled.

## Phase 7: Responsive Polish and SEO

### Objective

Prepare the MVP for client demo quality.

### Tasks

- Polish mobile layout.
- Add responsive spacing and typography.
- Add SEO title and description.
- Improve accessibility basics.
- Check performance-sensitive images.

### Output

- Professional responsive MVP.

### Completion Criteria

- Website is comfortable to use on mobile.
- SEO metadata exists.
- UI feels demo-ready.

## Phase 8: Demo Content and Deployment

### Objective

Make the product showcase-ready.

### Tasks

- Add polished demo restaurant content.
- Add realistic menu items and offers.
- Configure Vercel deployment.
- Verify deployed WhatsApp flow.

### Output

- Live Growth Variant demo.

### Completion Criteria

- Deployment works.
- Demo data looks realistic.
- WhatsApp checkout works in production.

## Phase 9: Client Delivery Assets

### Objective

Prepare repeatable client delivery process.

### Tasks

- Create client intake checklist.
- Create launch checklist.
- Create basic handover notes.
- Define maintenance plan.

### Output

- Productized service delivery kit.

### Completion Criteria

- A new restaurant client can be onboarded with a clear process.

## Phase 10: Premium/Admin Future Upgrade

### Objective

Add admin capabilities when justified.

### Tasks

- Choose database/auth stack.
- Build protected admin routes.
- Add menu/category CRUD.
- Add restaurant settings.
- Add image upload.
- Add optional enquiry logging and analytics.

### Output

- Premium admin-enabled product.

### Completion Criteria

- Client can manage key website content without developer intervention.

