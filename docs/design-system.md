# Design system

Tokens live in `src/app/globals.css` (`@theme`). Components reference tokens, never raw colours, so the dark theme is
a token swap on `<html class="dark">`.

## Colour

HIMARK corporate palette (HIMARK Brand Identity System, December 2026, v0.1).

| Token | Light | Use |
|---|---|---|
| `navy` | #0B2742 (Deep Navy) | Headings, primary buttons |
| `ink`, `graphite` | #0F1115 (Ink) | Body text, hover |
| `slate` | #3E4B59 (Ocean Slate) | Secondary text |
| `steel` | 70% tint of Ocean Slate | Placeholders, decorative only (not for small text) |
| `offwhite` | #F7F6F3 (Off-White) | Subtle fills |
| `teal` / `teal-strong` | #2F5D7C (Ocean Blue) | Accent (token names kept from the previous brand) |
| `cyan` | #B7D0E3 (Pale Ocean) | Secondary accent |
| `mist` | #EDF3F7 (Mist) | Active states, selected backgrounds |
| `line` | #D5DCE0 (Line) | Borders |

Dark mode uses Deep Navy as the field, with White and Pale Ocean for contrast. Charts use `--color-chart-1` to `5`.

The organisation accent colour (Settings → Branding) overrides `--color-teal` at runtime, only when it differs from the default Ocean Blue.

## Shape, type and motion

* **Radius 0** everywhere (all radius tokens are 0). Only intrinsically circular elements use `rounded-full`
  (avatars, progress rings, step markers, the play button).
* Geist Sans. Large headings weight 300; body 400; labels and key values 500. Hierarchy comes from size and spacing.
* Motion: page fade + 6px rise (220ms), tab indicator shared-layout (200ms), dialogs pop (200ms), menus drop
  (140ms), list insert/remove (180ms). `prefers-reduced-motion` disables transitions; Motion uses `reducedMotion="user"`.
* Scrollbars are hidden globally; content still scrolls.

## Components

* `ui/` — Button (with pending state), Input, Textarea, **Select** (custom listbox), **DateInput** (custom calendar,
  typed dates accepted), **TimeInput** (15-minute list), Dialog (modals; detail views use large modals or pages, never
  side panels), menus, Checkbox, Switch, Badge, ProgressBar, Skeleton.
* `common/` — SectionCard, StatusBadge, DataTable (TanStack, sortable, selectable), Search, Empty/NoResults/Error
  states, QueryBoundary (per-section loading/error), ConfirmationDialog (with optional required reason).
* `charts/` — ProgressRing, SegmentDonut, Sparkline, MetricCard, TrendChart, ReportChart, BarList.
* Layout — floating sidebar (collapsible icon rail), white header with search, theme toggle, notifications, help,
  apps and profile/role switcher; hero banner with the monolith artwork behind real HTML text.

Native browser pickers and dropdowns are never shown: `Input type="date|time"` and `Select` render the VIRTUE
components while keeping a hidden native element so React Hook Form `register()` and controlled usage both work.
