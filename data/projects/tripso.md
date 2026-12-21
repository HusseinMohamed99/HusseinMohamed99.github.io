---
name: TRIPSO
category: Travel Planning · Full Redesign
badge: Graduation Project
period: Nov 2022 – Jul 2023
short_description: "My university graduation project, later rebuilt and expanded: explore 72
  cities and 549 real places with real ratings, plan trips day by day or follow
  one of 59 ready plans, and keep a wishlist — built on Flutter and Firebase
  with real data throughout, no invented ratings."
icon: images/tripso/tripso-icon.png
order: 3
accent_color: "#2F5D8A"
overview: "TRIPSO began as my university graduation project (Nov 2022 – Jul 2023)
  and was later rebuilt and expanded into a full travel companion: explore 72
  cities and 549 real places with real ratings, open a city to see its sights,
  plan trips day by day or follow one of 59 ready plans, search across
  everything, and keep a wishlist for later. The data is real throughout — no
  invented ratings or prices. The downloadable Android build is v2.1.0,
  distributed directly via GitHub Releases and signed with a debug key rather
  than a release keystore — stated plainly on the landing page. A further
  expansion (Arabic/English bilingual UI with full RTL, local notifications,
  global search with share and offline support, a guided tour, on-device photo
  identification, plan ideas, and a digital passport) is merged in the
  repository and ships with the next signed release."
stats:
  - number: "72"
    label: Cities to explore
  - number: "549"
    label: Real places with real ratings
  - number: "59"
    label: Ready-made trip plans
capabilities:
  - icon: 🏛️
    title: 72 cities, 549 real places
    description: Browse cities and their sights with real photos, ratings, opening
      hours and ticket info — every number from real data, never placeholders.
  - icon: 🎲
    title: Surprise me
    description: Not sure where to go? One tap suggests a destination to start from.
  - icon: 🔍
    title: Search with filters
    description: Search inside the open city with categories, ticket-price filters
      and recent-search history.
  - icon: 🌤️
    title: Live city weather
    description: Current conditions and forecast for the destination, fetched live
      when you open the city.
  - icon: 🗺️
    title: Day-by-day planner
    description: Distribute places across your trip days, with a trip budget total,
      a departure countdown and a packing checklist that remembers your ticks.
  - icon: 🧭
    title: 59 ready-made plans
    description: Start from a curated plan for the city instead of an empty
      itinerary, then make it yours.
  - icon: ❤️
    title: Keepsakes
    description: Save places to your Keepsakes, tied to your account so they are
      there when you come back.
  - icon: 🔊
    title: Listen to the story
    description: Place descriptions can be read aloud with text-to-speech while you walk.
  - icon: 📍
    title: Hand-off to native maps
    description: Every place opens directly in the device's maps app for directions.
  - icon: 🔐
    title: Account optional
    description: Explore everything as a guest; sign in only to keep plans,
      Keepsakes and your profile. Light and dark themes included.
architecture_text: >
  Built with Flutter and Firebase: Cubit state management for the main flows, a
  separate Provider track for live weather, Firestore-backed cities, places and
  plans, and cached place imagery with graceful fallbacks when a photo is
  unavailable. Firebase Remote Config drives the version gate, Sentry watches
  for crashes, and releases ship through Fastlane and GitHub Actions. The data
  is audited so what the app shows is what is real: places whose photos are
  definitively dead are excluded, while rate-limited or incomplete entries are
  never silently dropped.
architecture_flow:
  - step: Guest or signed-in session restored
  - step: Home loads 72 cities with cached imagery
  - step: City opens with sights, hours, tickets and live weather
  - step: Search and filters narrow the places
  - step: Planner distributes places across days with budget and countdown
  - step: Keepsakes and plans sync per user through Firestore
banner: images/tripso/tripso-cover-v3.svg
mockups:
  - caption: Onboarding
    image: images/tripso/onboarding-dark.webp
  - caption: Sign in
    image: images/tripso/signin-light.webp
  - image: images/tripso/tripso-home.webp
    caption: Home
  - caption: City
    image: images/tripso/city-dark.webp
  - caption: Sight
    image: images/tripso/sight-dark.webp
  - caption: Search
    image: images/tripso/search-dark.webp
  - caption: Planner
    image: images/tripso/planner-ios-light.webp
  - caption: Profile
    image: images/tripso/profile-light.webp
challenges:
  - label: Dependency Migration
    title: Carrying a 2022 codebase onto a modern Dart / Firebase toolchain
    body: "The app was originally written against an older Dart and Firebase
      toolchain and sat untouched after graduation. A major migration commit
      moved the SDK constraint forward and jumped every Firebase package,
      flutter_bloc, http, image_picker and image_cropper to their current major
      versions. The real work was in the fallout: 13 \"if not mounted, return\"
      guards were added at async gaps (a weather fetch before navigation,
      account deletion, sign-in/sign-up), provider lookups were hoisted above
      their awaits so they're resolved while the context is still valid, and 22
      calls to a deprecated opacity API were replaced with a small extension
      built on the modern equivalent."
  - label: Cross-Platform UI
    title: Dropping a third-party platform-widgets package for a hand-rolled
      adaptive layer
    body: The project originally leaned on a platform-widgets package to render
      Material or Cupertino chrome depending on OS. That dependency was removed
      and replaced with a small, purpose-built adaptive layer that branches on
      the operating system and returns the right native-feeling spinner or alert
      dialog for Android vs iOS. That ~200-line layer is still what the shipped
      app uses for every loading indicator and dialog today.
  - label: Data Quality
    title: 72 cities and 549 places, with nothing invented and nothing silently
      dropped
    body: The catalogue was audited place by place. Entries whose photos were
      definitively dead (404, gone, not an image) were excluded and re-verified;
      rate-limited checks and places missing a category, rating or hours were
      kept, because inconclusive is not the same as broken. The result the app
      shows — 72 cities, 549 places — is exactly what survived that audit, with
      cached imagery and compass fallbacks so a slow photo never leaves a grey
      hole in the journal.
tech_tags:
  - tag: Flutter
  - tag: flutter_bloc / Cubit
  - tag: Provider (ChangeNotifier)
  - tag: Firebase Auth
  - tag: Cloud Firestore
  - tag: Firebase Storage
  - tag: shared_preferences
  - tag: REST (WeatherAPI)
  - tag: flutter_screenutil
  - tag: cached_network_image
  - tag: flutter_tts
  - tag: image_picker / image_cropper
  - tag: connectivity_plus
  - tag: url_launcher
  - tag: Firebase Remote Config
  - tag: Sentry
  - tag: shimmer
links:
  live_url: https://husseinmohamed99.github.io/TRIPSO/
  app_gallery: https://appgallery.huawei.com/app/C120297719
---
