---
name: Baddilha (بدّلها)
category: Barter Marketplace · Arabic & English
badge: Freelance Project
period: Feb – Mar 2023
short_description: "A barter app for swapping what you have for what you need:
  post an ad with photos, browse categories, and send a swap request offering
  one of your own items. Real swap requests, three-way swaps, chat and ratings,
  smart Arabic search, favorites, notifications with an unread counter, and
  full Arabic (RTL) and English support. Version 2.3.0 (69.2 MB signed APK)
  with a marketplace-style home, social sign-in, backup and ad deep links."
icon: images/baddilha/icon.svg
order: 10
accent_color: "#2B3A8F"
overview: >
  Baddilha (بدّلها) was a freelance client project built in February–March 2023: a barter marketplace where, instead of buying and selling, you
  post what you have, browse what others offer, and propose a swap — your item
  for theirs. Ads live in eight categories with twenty-seven subcategories,
  each in Arabic and English, and search and filters narrow the feed down to
  what you actually want.


  Swap requests are real, not decorative: you pick one of your own ads, add a
  message, and the other side gets a notification and can accept, decline or
  cancel. Accepting marks both ads as swapped and closes other requests on
  them. When no direct pair matches, a three-way swap chain connects three
  people; after acceptance a chat opens and both sides rate each other once
  the swap is confirmed done.


  Version 2.3.0 renews the home into a familiar marketplace: white header,
  camera search, offer strip, banner carousel, category photo tiles,
  recommended and mega-match sections with swap badges. It also adds Google
  social sign-in, real backup as an exportable file (with background Google
  Drive backup after owner setup), four-step onboarding, and sharing ads as
  an identity card image plus a deep link — on top of smart Arabic search, a
  30-day ad lifetime with renewal, reports, blocking and full account
  deletion, in Arabic RTL or English, light or dark.
stats:
  - number: 2.3.0
    label: Current version — 69.2 MB signed Android APK
  - number: "8"
    label: Categories with 27 subcategories, Arabic and English
  - number: ar/en
    label: Full bilingual UI with real RTL switching
  - number: Private
    label: Profiles, favorites & notifications — ads visible to signed-in users for browsing
capabilities:
  - icon: 🔁
    title: Real swap requests
    description: Offer one of your own ads plus a message; the other side is
      notified and can accept, decline or cancel, and accepting marks both ads
      as swapped.
  - icon: 🗂️
    title: Categories & search
    description: Eight categories and twenty-seven subcategories in Arabic and
      English, with search and filtering across live ads.
  - icon: 🔍
    title: Smart Arabic search
    description: Search understands Arabic spelling variants — hamzas, ta
      marbuta and Arabic-Indic digits — with sorting, a local search history,
      recently-viewed ads and saved searches that alert you to new matches.
  - icon: 🔺
    title: Three-way swaps, chat & ratings
    description: When two people do not match directly, a three-person chain
      does; accepted swaps open a chat, and both sides rate each other after
      confirming completion.
  - icon: ❤️
    title: Favorites
    description: Save ads you like and come back to them from your profile.
  - icon: 🔔
    title: Notifications
    description: Swap requests and updates land as real notifications with an
      unread counter.
  - icon: 🌐
    title: Arabic & English
    description: A fully bilingual interface with proper RTL layout in Arabic
      and LTR in English.
  - icon: 🛡️
    title: Reports, blocking & account deletion
    description: Report or block abusive users so their ads and requests
      disappear for you, and delete your account and data permanently from
      your profile.
  - icon: 🔒
    title: Honest data rules
    description: Ads are visible to signed-in users for browsing, while
      profiles, favorites and notifications stay private to their owner under
      Firestore security rules — no public, signed-out reads.
  - icon: 🛍️
    title: Marketplace home
    description: A familiar marketplace layout — white header, camera search,
      offer strip, banner carousel, category photo tiles, recommended ads and
      mega matches with swap-wanted and quick-swap badges.
  - icon: 👤
    title: Social sign-in & backup
    description: Google social sign-in alongside email and password, real
      backup exported as a file with preview-before-import, background Google
      Drive backup after owner setup, and four-step onboarding.
architecture_text: >
  Built with Flutter and Cubit state management, organized as core and
  features. Firebase provides email and Google authentication and Firestore
  for ads, profiles, favorites, notifications and swap requests — ads are
  browsable by signed-in users, profiles, favorites and notifications stay
  private to their owner. Firebase Remote Config drives force-update and
  maintenance gates, Sentry reports crashes, ad photos upload through
  Cloudinary, and releases ship through Fastlane and GitHub Actions with CI
  green before every merge.
banner: images/baddilha/cover.svg
challenges:
  - label: Rebuild
    title: A 2023 app rebuilt from scratch
    body: The original project dated from 2023 with an old Firebase project
      whose data was publicly readable. Rather than patch it, the app was
      rebuilt on a fresh Firebase project with signed-in-only ad browsing and owner-private profiles, a new package
      id, and a new identity — navy, blue and violet with custom flat icons.
  - label: Swap logic
    title: Two-sided state that cannot desync
    body: A swap touches two ads and every open request on them. Accepting a
      request marks both ads swapped and closes competing requests in one
      flow, so the marketplace never shows an item as available after it has
      been traded.
tech_tags:
  - tag: Flutter
  - tag: flutter_bloc / Cubit
  - tag: Firebase Auth
  - tag: Cloud Firestore
  - tag: Cloudinary
  - tag: Sentry
  - tag: Firebase Remote Config
  - tag: Fastlane
  - tag: GitHub Actions
links:
  github: https://github.com/HusseinMohamed99/Baddilha
  live_url: https://husseinmohamed99.github.io/Baddilha/
---
