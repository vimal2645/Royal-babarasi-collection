# DESIGN_NOTES.md
## Layout & Interaction Reference — Indian Silk E-Commerce (Kalyan Silks pattern)
> Compiled from analysis of leading Indian silk saree storefronts. Used as layout reference only.
> No images, text, logos or videos were copied from any website.

---

## 1. Section Order — Homepage (top → bottom)

1. **Announcement Bar** — single scrolling marquee or static strip
2. **Sticky Header** — logo center or left, nav center, icons right (search, wishlist, cart/WA)
3. **Hero Banner / Slider** — full-width, 3–5 slides, autoplay 4 s, bottom dots
4. **Shop by Fabric / Category Tiles** — horizontal scroll on mobile, 4–6 col grid on desktop
5. **Occasion Tiles** — 4-col grid, square cards with label overlay
6. **New Arrivals Carousel** — heading + "View All" link, 4 cards desktop / 1.5 scroll mobile
7. **Shop by Pattern / Weave** — 7–14 small square tiles, 4–7 col flex row
8. **Shop the Looks / Editorial** — 3–5 portrait cards, lifestyle images, link to product
9. **Testimonials Slider** — 3 visible desktop, 1 mobile, stars, name, city
10. **Trust / USP Badges** — 4 horizontal icons in a strip
11. **Newsletter Banner** — full-width CTA with email input
12. **Footer** — 4–5 columns, logo, links, support, social, copyright

---

## 2. Header

| Property | Value |
|---|---|
| Height | 64–72 px desktop, 56 px mobile |
| Position | Sticky (top: 0), `position: sticky`, `z-index: 50` |
| Background | Solid white/dark on scroll; may start transparent over hero |
| Logo | Left-aligned or centered, text or SVG |
| Nav | Horizontal links, center-aligned, Playfair or serif font |
| Icons (right) | Search, Wishlist, Cart/WhatsApp — 24 px icons |
| Mega-menu | Appears on hover, full-width panel, 4-col grid of sub-categories, 400–480 px tall, `box-shadow: 0 8px 24px rgba(0,0,0,0.12)` |
| Mobile | Hamburger (☰) right or left; full-height side drawer slides from left; overlay backdrop |
| Mobile drawer | Logo at top, stacked accordion nav, close (×) button |
| Announcement bar | 36–40 px height, background brand-color, white text, centered; may auto-scroll |

---

## 3. Hero Slider

| Property | Value |
|---|---|
| Height | 85–100 vh desktop; 55–65 vh mobile |
| Aspect ratio | ~16:7 desktop, ~4:5 mobile |
| Autoplay interval | 4000 ms |
| Controls | Prev/Next arrows (semi-transparent circle), bottom dot indicators |
| Dot style | 8 px circle, active = brand color filled, inactive = white/gray outline |
| CTA button | Centered, `px-8 py-3`, rounded-full or rounded-sm, brand color |
| Text overlay | Centered, white text, subtle dark gradient at bottom |
| Transition | Fade or slide (translateX), 600 ms ease |

---

## 4. Category / Fabric Tiles

| Property | Value |
|---|---|
| Desktop columns | 6 (fabric) or 4 (occasion) |
| Tablet columns | 3–4 |
| Mobile columns | 2 (fabric tiles), 2 (occasions) |
| Card aspect ratio | 1:1 square or 3:4 portrait |
| Card style | Image fills card, label centered below or overlaid at bottom |
| Border radius | 8–12 px or full circle for small fabric icons |
| Hover | Scale 1.03–1.05 on image, label color shift |
| Gap | 16–20 px |

---

## 5. Product Card

| Property | Value |
|---|---|
| Aspect ratio | 3:4 portrait (image top ~70%, info bottom ~30%) |
| Border radius | 8–10 px on card; 0 on image (image fills to edges) |
| Shadow | `0 2px 8px rgba(0,0,0,0.08)` default; `0 6px 20px rgba(0,0,0,0.14)` on hover |
| Image hover | Second image fades/slides in (swap on hover); subtle zoom 1.04 |
| Badge | "New", "Bestseller" — absolute top-left, 6 px rounded, brand color bg, white text, 10–11 px font |
| Product name | 14–15 px, semibold, 2-line clamp, dark charcoal |
| Price | 15–16 px, brand color or dark, bold; original strikethrough if discounted |
| Sub-label | Fabric / color — 12 px, gray-500 |
| CTA button | Appears on hover (slide up overlay) — "Quick View" + "Add to Cart" |
| Grid desktop | 4 columns |
| Grid tablet | 3 columns |
| Grid mobile | 2 columns |
| Card gap | 16–24 px |

---

## 6. Carousels

| Property | Value |
|---|---|
| New Arrivals | 4 cards desktop, 2 tablet, 1.3 mobile (peek), arrows + dots |
| Testimonials | 3 desktop, 1.5 tablet, 1 mobile, dots only |
| Hero | Full-width, arrows + dots |
| Scroll behavior | CSS scroll-snap or JS drag (Embla/Swiper style) |
| Arrow style | 40 px circle, white bg, shadow, absolute left/right, `z-10` |
| Dot style | 8 px, gap 6 px, active brand color |
| Autoplay | Hero: yes (4 s). New Arrivals: no. Testimonials: yes (5 s) |

---

## 7. Quick View Modal

| Property | Value |
|---|---|
| Trigger | Hover over product card → "Quick View" button appears |
| Modal size | 900 px wide, centered, `max-h-[90vh]` |
| Layout | Left: single image (no gallery); Right: name, price, fabric, color selector, size (if any), Add to Cart / Order WA |
| Backdrop | `rgba(0,0,0,0.5)`, click to close |
| Border radius | 12–16 px |
| Close button | ×, top-right corner |
| Animation | Fade + scale from 0.95 to 1.0, 200 ms |

---

## 8. Collection / Category Page

| Property | Value |
|---|---|
| Banner | Full-width, ~280–320 px tall, text overlay (category name + breadcrumb) |
| Filters | Sidebar on desktop (240 px wide), drawer on mobile (slide from left) |
| Filter sections | Fabric, Price Range, Color, Occasion, Sort-by — accordion style |
| Sort dropdown | Top-right, inline, border 1 px, 12 px rounded |
| Grid | 3 col desktop, 2 col tablet, 2 col mobile |
| Pagination | Numbered pages, prev/next arrows, centered below grid |
| Breadcrumb | Home > Category > Sub — 12–13 px, gray, `mb-4` |

---

## 9. Product Detail Page

| Property | Value |
|---|---|
| Gallery | Left: main image ~55% width; Right: product info ~45% |
| Thumbnails | Vertical strip left of main image (4–5 thumbs, 72–80 px square) |
| Main image | Click to zoom / lightbox; `object-fit: contain` on white bg |
| Zoom | CSS `transform: scale` on hover, or dedicated zoom overlay |
| Product info | Name (H1, 22–26 px), price (20–22 px, brand color), fabric tag, color swatches |
| Tabs | "Description", "Care Instructions", "Shipping & Returns" — underline tabs |
| Tab content | Plain text paragraphs, `pt-4` |
| CTA buttons | "Order on WhatsApp" — full-width, brand color; secondary "Save to Wishlist" |
| Related products | "You May Also Like" section below, same 4-col carousel |
| Breadcrumb | Top of page |
| Mobile | Gallery stacks above info; thumbnails become horizontal scroll strip below main image |

---

## 10. Typography Scale

| Token | Size | Weight | Font |
|---|---|---|---|
| H1 | 36–40 px / 2.25–2.5 rem | 700 | Playfair Display |
| H2 (section) | 28–32 px / 1.75–2 rem | 700 | Playfair Display |
| H3 (card name) | 16–18 px / 1–1.125 rem | 600 | Inter |
| Body | 14–16 px / 0.875–1 rem | 400 | Inter |
| Small / Label | 11–13 px / 0.688–0.813 rem | 400–500 | Inter |
| Button | 14–15 px / 0.875–0.938 rem | 600 | Inter |
| Price | 16–18 px / 1–1.125 rem | 700 | Inter |

---

## 11. Spacing System (approximate)

| Token | Value |
|---|---|
| Section vertical padding | 64–80 px (`py-16` to `py-20`) |
| Container max-width | 1280 px (`max-w-7xl`) |
| Container horizontal padding | 16 px mobile, 32–48 px desktop |
| Card gap | 16–24 px (`gap-4` to `gap-6`) |
| Component inner padding | 12–16 px |
| Announcement bar height | 36–40 px |

---

## 12. Border Radius

| Element | Radius |
|---|---|
| Product card | 8–10 px |
| Buttons (primary) | 4–6 px (rounded-md) or 9999 px (rounded-full) |
| Modal | 12–16 px |
| Input fields | 6–8 px |
| Badge / pill | 4–6 px |
| Category icon cards | 50% (circle) or 12 px |
| Tab underline indicator | 2 px |

---

## 13. Shadows

| Element | Shadow |
|---|---|
| Product card default | `0 1px 4px rgba(0,0,0,0.06)` |
| Product card hover | `0 8px 24px rgba(0,0,0,0.12)` |
| Header (on scroll) | `0 2px 8px rgba(0,0,0,0.08)` |
| Modal / Drawer | `0 20px 60px rgba(0,0,0,0.3)` |
| Arrow button | `0 2px 8px rgba(0,0,0,0.15)` |
| Trust badge icons | none or `0 2px 6px rgba(0,0,0,0.06)` |

---

## 14. Mobile Breakpoints

| Breakpoint | Width | Behavior |
|---|---|---|
| `sm` | 640 px | 2-col grids, hamburger nav visible |
| `md` | 768 px | 2–3 col grids, some desktop features |
| `lg` | 1024 px | Full desktop layout, mega-menu, 4-col grid |
| `xl` | 1280 px | Max container width |

---

## 15. Hover & Transition Effects

- **Image hover swap**: second product image cross-fades in on card hover (`opacity-0 → opacity-100`, 300 ms)
- **Card lift**: `translateY(-4px)` + shadow increase on hover, 200 ms ease
- **Button hover**: darken 10%, slight scale 1.02
- **Nav links**: underline slides in from left, brand color
- **Category tiles**: image scale 1.05 inside fixed container (overflow hidden)
- **Mega-menu**: `opacity 0→1` + `translateY(-8px → 0)`, 200 ms ease

---

## 16. Footer Structure

| Column | Content |
|---|---|
| 1 — Brand | Logo, tagline, social icons (Instagram, Facebook, YouTube, Pinterest) |
| 2 — Collections | Katan Silk, Georgette, Organza, Bridal, New Arrivals, Gift Cards |
| 3 — Company | About Us, Contact, Blog, Careers, Sitemap |
| 4 — Support | Phone, Email, WhatsApp, FAQ, Track Order, Returns |
| 5 — Newsletter | "Get exclusive offers" heading, email input + Subscribe button |
| Bottom strip | Copyright · Privacy Policy · Shipping Policy · Terms · Return Policy |
| Background | Very dark (charcoal or brand dark) or cream with dark text |
| Padding | `py-16` top, `py-6` bottom strip |

---

## 17. Announcement Bar

- Height: `h-9` (36 px)
- Background: brand primary (maroon / gold)
- Text: white, 12–13 px, centered or marquee-scrolling
- Content: "Free shipping above ₹999 | Order via WhatsApp | Authentic Banarasi Weave"
- May have prev/next arrows to cycle between 2–3 messages

---

## 18. Shop by Pattern Tiles

- 14 tiles in a wrapping flex row or CSS grid
- Each tile: ~100–140 px wide, label below image
- Mobile: horizontal scroll, `snap-x mandatory`
- Hover: border highlight (brand color), label bold

---

## 19. Trust Badge Strip

- 4 badges, horizontal row, `py-10`
- Each badge: icon (SVG, 32–40 px) + heading (14 px bold) + sub-text (12 px gray)
- Dividers or just generous gaps between badges
- Background: cream or white

---

## 20. Editorial / "Shop the Looks" Cards

- 5 portrait cards, ~260–300 px wide × 380–420 px tall
- Lifestyle image fills card
- Play icon overlay (▶) center, semi-transparent circle
- Product name + price at bottom (gradient overlay)
- Horizontal scroll on mobile
