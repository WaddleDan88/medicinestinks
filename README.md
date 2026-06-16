# 🌿 Canna — Cannabis Community App

A mobile-first community app for the cannabis community — a hybrid of Instagram's
visual feed and a Reddit-style topic forum, focused on **medical use, recreation,
science, benefits, culture, and pride**. Built with **Expo (React Native) +
TypeScript** and **Expo Router**.

> **Responsible-use first.** Canna is for community & education only — there are
> **no sales or transactions**. Content is intended for adults **21+** and
> registered medical patients.

This is a **prototype** with mock data: no backend, all engagement (likes, saves,
comments, follows, new posts) is held in memory for the session.

---

## ✨ Features

- **Feed (Home)** — scrollable, card-based posts with image, caption, author,
  likes & comments. **Pull-to-refresh** and category filtering via chips.
- **Categories / filter** — filter the feed by tag: Medical, Recreational,
  Science, Benefits, Pride, Strain Review.
- **Post creation** — pick a photo, write a caption (with `#tags`), and tag the
  post type. Conditional fields appear for strain reviews and science posts.
- **Strain reviews** — structured posts with strain name, type
  (Indica / Sativa / Hybrid), THC/CBD, effects, flavors and a **star rating**.
- **Science section** — posts can cite sources/studies and show a
  **“Verified info”** badge; sources open in the browser.
- **Profiles** — avatar, bio, badges, follower/following/post counts, a post
  **grid**, a strain-reviews tab, and an About tab. Tap any author to view theirs.
- **Engagement** — like, comment (threaded replies), save/bookmark, and share.
- **Explore** — search (strains, tags, people), trending tags, featured strain
  reviews, and a verified-science section.
- **Saved** — all your bookmarked posts in one place.
- **Community pride** — a dedicated tag with a celebratory gradient treatment for
  culture, legalization and advocacy.
- **Bottom navigation** — Home · Explore · **Post** (raised center button) ·
  Saved · Profile.

## 🎨 Design

Warm botanical greens with amber / terpene accents on a soft cream canvas —
deliberately avoiding clichéd neon-green “stoner” tropes. Rounded cards, soft
shadows, and clean typography (**Plus Jakarta Sans**).

Design tokens live in [`src/constants/theme.ts`](src/constants/theme.ts).

## 🚀 Run it

```bash
npm install
npx expo start
```

Then open it on:

- **Your phone** — scan the QR code with the [Expo Go](https://expo.dev/go) app
- **iOS simulator** — press `i` · **Android emulator** — press `a`
- **Web** — press `w` (or `npm run web`)

## 🧱 Project structure

```
src/
├── app/                  # Expo Router routes (file-based)
│   ├── _layout.tsx       # Root: fonts, providers, stack
│   ├── (tabs)/           # Bottom-tab screens
│   │   ├── _layout.tsx   # Tabs + custom tab bar
│   │   ├── index.tsx     # Home feed
│   │   ├── explore.tsx   # Explore / search
│   │   ├── post.tsx      # Create post
│   │   ├── saved.tsx     # Bookmarks
│   │   └── profile.tsx   # Current user profile
│   ├── post/[id].tsx     # Post detail + threaded comments
│   └── user/[id].tsx     # Any user's profile
├── components/           # PostCard, EngagementBar, StrainDetails, TabBar, ui/…
├── constants/            # theme tokens + category config
├── context/              # in-memory app state (likes/saves/comments/posts)
├── data/                 # mock users, posts & TypeScript types
└── utils/                # formatting helpers
```

## 🛠️ Tech

- Expo SDK 56 · React Native · React · TypeScript
- Expo Router (file-based navigation) with a custom bottom tab bar
- `expo-image`, `expo-linear-gradient`, `@expo/vector-icons`
- `@expo-google-fonts/plus-jakarta-sans`

## 📝 Notes

- Sample images come from placeholder services
  ([picsum.photos](https://picsum.photos) / [pravatar.cc](https://pravatar.cc)),
  so an internet connection is needed to display them.
- State resets each launch — this is a UI/UX prototype, not a production backend.
