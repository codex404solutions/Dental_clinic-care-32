# CARE 32 Website — Design System and UX Direction

**Design goal:** A premium, calm and trustworthy dental-clinic experience that feels modern without looking like a generic hospital template.

## 1. Brand foundation

### Brand name

Use the owner-approved form consistently. The supplied public listing says **Care 32 Dental Clinic And Implant Centre**. The signboard says **CARE 32 DENTAL CLINIC**. Confirm the final public/business name before creating the wordmark or page titles.

### Existing tagline

“We Care for Your Smile” is visible on the supplied signboard. Confirm exact wording and permission before using it as the website tagline.

### Brand personality

- Calm and reassuring.
- Clean and organised.
- Warm and approachable.
- Clinically responsible.
- Clear and locally relevant.

Avoid childish cartoon teeth, excessive gradients, stock-photo-heavy layouts, fake medical badges, flashing appointment banners or exaggerated claims.

## 2. Recommended colour system

Use CSS custom properties so colours remain consistent and can be updated after the clinic owner approves the logo/brand assets.

| Token | Hex | Use |
|---|---|---|
| `--color-navy-900` | `#102A43` | Header, footer, main headings |
| `--color-navy-700` | `#243B53` | Body emphasis and secondary headings |
| `--color-teal-600` | `#0F8B8D` | Primary action and interactive accents |
| `--color-teal-100` | `#DDF4F1` | Soft accent surfaces |
| `--color-sky-50` | `#F2F8FB` | Light section backgrounds |
| `--color-white` | `#FFFFFF` | Main cards and content surfaces |
| `--color-ink` | `#1F2933` | Body text |
| `--color-muted` | `#52606D` | Secondary text |
| `--color-border` | `#D9E2EC` | Borders and dividers |
| `--color-warm-accent` | `#D6A64F` | Small decorative highlights only |
| `--color-danger` | `#B42318` | Error states only |

Check all foreground/background combinations for WCAG 2.2 AA contrast. Never use colour alone to communicate status.

## 3. Typography

- Primary font: `Manrope`, `Inter` or a similar highly readable sans-serif with a self-hosted/licensed font file where possible.
- Fallback: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
- Use a restrained type scale: 14–16 px body text, 18–20 px lead text, 28–40 px desktop page headings and responsive smaller sizes on mobile.
- Body line-height: around 1.55–1.7.
- Avoid long all-caps paragraphs and overly thin font weights.
- Load only the font weights actually used.

## 4. Layout and spacing

- Mobile-first, max content width around 1160–1200 px.
- Use a consistent 4/8 px spacing rhythm.
- Desktop horizontal gutters: 24–32 px; mobile gutters: 16–20 px.
- Body sections should have generous vertical spacing without making mobile pages excessively long.
- Cards should align cleanly and have consistent padding and corner radius.
- Use a subtle shadow only when it improves hierarchy; prefer borders and whitespace.
- Avoid nested cards inside cards.

## 5. Header and navigation

### Desktop

- Compact top utility row only if it genuinely improves contact/location access.
- Main header with Care 32 wordmark, navigation and one neutral contact action.
- Sticky header is optional; if used, keep it compact and ensure it does not cover anchor targets.

### Mobile

- Logo/wordmark and accessible menu button.
- Menu opens with keyboard support and closes after navigation.
- A persistent bottom contact strip may show Call and Directions, but it must not obscure content, cookie notices or browser controls.
- Do not add an oversized floating chat bubble.

## 6. Homepage composition

Recommended section sequence:

1. **Header:** compact identity and navigation.
2. **Hero:** clinic name, Chingrighata location and a clear factual statement. Use an approved real clinic or treatment-room photograph if available; otherwise use a refined typographic/abstract dental illustration.
3. **Quick information:** verified phone, hours and address.
4. **About:** short factual introduction and link to About page.
5. **Treatments:** only owner-confirmed services, presented in an uncluttered grid.
6. **Practitioners:** text-led factual summary; link to full verified practitioner information.
7. **Patient information:** fees, availability, patient rights and language access.
8. **Location:** approved map destination and address.
9. **Footer:** legal links, contacts and language switcher.

Do not add a patient-review carousel, “before and after” slider, treatment-success counter, discount strip or unsupported award badges.

## 7. Content components

### Treatment card

- Clear treatment name.
- One or two factual sentences.
- “Read about this service” link.
- No price badge unless an approved current fee is supplied.
- No result guarantee, superiority claim or pain promise.

### Practitioner information card

- Full verified name.
- Recognised qualification.
- Registration number and registering body as confirmed.
- Factual role and availability at this branch.
- No unverified “specialist” badge.
- No portrait in the default design. Add practitioner photographs only after regulatory/owner approval.

### Branch/location card

- Branch name and neighbourhood.
- Full address.
- Primary phone number.
- Confirmed hours.
- Directions link.
- Do not show another branch's rating, address, hours or phone.

### Patient-information panel

- Small, readable labels.
- Clear fee tables where the clinic supplies current item-wise fees.
- Downloadable information brochure only if the file is owner-approved and accessible.
- English and Bengali versions must communicate the same information.

## 8. Imagery and media

### Preferred assets

1. Actual approved clinic exterior or entrance photograph.
2. Actual reception and treatment-room photographs with no identifiable patients.
3. Actual equipment photographs only where the clinic confirms that equipment is currently installed and in use.
4. Simple dental illustrations for generic educational explanations.

### Asset rules

- Use the supplied signboard photograph as a reference for clinic identity, not as a substitute for a high-quality hero image.
- Do not use photos from other Care 32 clinics or unrelated clinics.
- Do not use a stock photo that implies a real doctor or patient from this clinic.
- Record image source, licence/permission and alt text.
- Compress to WebP/AVIF with an accessible fallback and responsive sizes.
- Do not embed patient images, X-rays or identifiable treatment information by default.

## 9. Responsive behaviour

Required viewport checks:

| Viewport | Expected behaviour |
|---|---|
| 320–360 px | Single column, no horizontal scrolling, readable navigation |
| 375–430 px | Comfortable text and touch targets; no clipped contact details |
| 768 px | Tablet grid with sensible spacing |
| 1024 px | Two/three-column sections where content supports it |
| 1280–1440 px | Balanced max-width layout; no excessively wide text lines |

Avoid fixed pixel widths for content containers. Use CSS Grid/Flexbox with `minmax(0, 1fr)`, flexible images and `max-width: 100%` where needed. Long phone numbers and addresses must wrap safely.

## 10. Accessibility requirements

- Target WCAG 2.2 AA.
- Semantic landmarks: header, nav, main, footer.
- Skip-to-content link.
- One clear H1 per page and logical heading sequence.
- Visible keyboard focus, not removed by CSS.
- Button and link names must describe their action.
- Images need meaningful alt text or empty alt for decorative images.
- Mobile menu must expose expanded/collapsed state to assistive technology.
- Form labels must remain visible; placeholders are not labels.
- Error messages must be announced and linked to the invalid field.
- Honour reduced-motion preference.

## 11. Interaction and motion

- Use short, subtle transitions only for menus, focus and small visual changes.
- No parallax, auto-rotating carousels or autoplay video.
- Do not hide important contact information behind animation.
- Make map directions and telephone links work without JavaScript.
- Provide clear hover, active, focus and disabled states.

## 12. Sample copy direction

These are design examples only; the final wording requires owner approval.

**Hero heading:**

> CARE 32 Dental Clinic & Implant Centre

**Supporting text:**

> Find clinic information, available dental services, practitioner details and directions for our Chingrighata, Kolkata location.

**Primary action:**

> Call the clinic

**Secondary action:**

> View directions

**Service disclaimer:**

> Treatment options and suitability depend on an individual dental examination. Please contact the clinic for current service availability and fees.

Avoid:

- “The best dental clinic in Kolkata.”
- “100% painless dental treatment.”
- “Guaranteed smile makeover.”
- “Book now before slots fill up.”

## 13. Design quality checklist

- [ ] Visual identity is consistent on every page.
- [ ] Header/footer are shared components.
- [ ] No page is visually unfinished or uses default browser styling.
- [ ] Buttons and links have clear hierarchy and accessible focus.
- [ ] No overflow at 320 px.
- [ ] Images have correct crops and do not distort.
- [ ] No placeholder text, broken icons or unrelated stock photos.
- [ ] English/Bengali switch is understandable and works.
- [ ] The site remains readable with reduced motion and keyboard-only navigation.
- [ ] All factual and medical copy is owner-approved.
