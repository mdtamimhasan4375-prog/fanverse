# FanVerse — Fan Community / Fandom Hub

A complete, realistic fan-community platform for **original fictional universes** (Starfall Chronicles, Neon Requiem, The Ashen Crown, Pixel Racers GP, Velvet Static, Iron Wolves FC and more). No real franchises, celebrities, teams or copyrighted characters — every world, band and club was invented for FanVerse.

Warm-cream + deep-plum design with electric violet/coral gradients, sticker-style chips, rounded cards, dark/light theme toggle, fully phone-responsive. Static HTML/CSS/JS, GitHub Pages compatible.

## Pages

- `index.html` — hero, trending communities, live feed preview, upcoming events, poll of the day, quiz teaser, top creators, testimonials, membership CTA
- `communities.html` — 12 communities with search, category filter, sorting, grid/list toggle
- `community.html?id=` — community home: about, stats, moderators, house rules, join/leave, create post, posts feed with like/comment/save, upcoming events, related communities
- `feed.html` — cross-community discussion feed with topic/community filters, search, composer
- `events.html` / `event.html?id=` — watch parties, meetups, convention, tournament, quiz night; search + type filter; RSVP with seat selection and bKash/Nagad/card payment, booking reference, cancellation, waitlist
- `creators.html` / `creator.html?id=` — 8 fan creators (artists, writers, cosplayers, streamers) with profiles, specialties, follow/unfollow
- `shop.html` — 12 merch products with ৳ prices, category filter, search, sorting, cart drawer with quantities and promo code `FANVERSE15` (15% off)
- `checkout.html` — validated delivery form, Dhaka/outside-Dhaka delivery zones, bKash/Nagad/card, order confirmation with order number
- `membership.html` — Fan (free), Superfan (৳299/mo), Legend (৳799/mo) tiers with join/upgrade flow
- `quiz.html` — 10-question fandom trivia quiz with explanations and saved scores, 3 community polls with live percentages, leaderboard
- `blog.html` / `article.html?id=` — FanVerse Journal: 6 full articles, newsletter signup
- `about.html`, `contact.html` (validated form), `faq.html` (accordion)
- `login.html`, `signup.html`, `forgot.html` — local accounts; passwords stored only as per-user salted iterated hashes in the browser, never plain text, never sent anywhere
- `dashboard.html` — overview stats, joined communities, my posts, RSVPs, orders, saved posts, profile editing, CSV data export, logout
- `404.html` — friendly not-found page

## How state works

Everything persists in `localStorage` under the `fv_` prefix: accounts, session, community joins, posts/comments/likes/saves, RSVPs and waitlists, cart/promo/orders, creator follows, poll votes, quiz scores, membership tier, newsletter signups, contact messages and theme. Reload the page and it all stays.

## Images

34 photographs from Pexels (Pexels License), downloaded into `images/` at max 1100px wide, no hotlinking, each visually verified against its subject on a contact sheet. See `images/SOURCES.md` for the full source table.
