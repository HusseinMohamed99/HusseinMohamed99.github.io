---
name: Shurrly
category: Consultation Marketplace · Valuerythm
badge: Company Project
period: Nov 2023 – Jul 2024
short_description: On-demand consultation marketplace built and delivered at Valuerythm (2023–2024) as
  two apps — a Client app to discover, book and buy, and an Advisor app to
  manage sessions, materials and earnings — in Arabic and English.
icon: images/shurrly/icon.svg
order: 15
accent_color: "#EF4444"
overview: >
  Shurrly (branded Esteshary in the app) was a bilingual consultation
  marketplace built in Flutter at Valuerythm over nine months, delivered as
  two apps: a Client app and an Advisor app. In the Client app, seekers
  could discover advisors, book live consultation sessions, and buy digital
  products — PDF, DOC and video content. In the Advisor app, advisors managed
  upcoming sessions and booking approvals, published materials, and tracked
  earnings and balance. Both apps shared advanced filtering and smart search,
  favorites, chat, live video sessions, light/dark theming, and full
  Arabic/English localization, and were distributed to testers through
  Firebase App Distribution with a GitHub Actions + Fastlane pipeline.
stats:
  - number: "2"
    label: "Apps delivered: Client and Advisor"
  - number: 9 months
    label: Built at Valuerythm (Nov 2023 – Jul 2024)
  - number: AR / EN
    label: Bilingual with light and dark themes
  - number: CI/CD
    label: GitHub Actions + Fastlane + Firebase App Distribution
capabilities:
  - icon: 🔐
    title: Two Apps — Client & Advisor
    description: A Client app for discovering, booking and buying, and a
      separate Advisor app for sessions, materials, earnings and balance.
  - icon: 🗓️
    title: Live Consultation Booking
    description: Clients browsed advisor availability and booked scheduled live
      sessions; advisors approved requests and managed upcoming sessions.
  - icon: 📄
    title: Digital Products
    description: Advisors published PDF, DOC and video materials from the Advisor
      app; clients bought and opened them in-app, including a built-in PDF viewer.
  - icon: 🔍
    title: Smart Search & Filtering
    description: Search with recent history, plus advanced filtering by
      category, rating and availability to find the right advisor.
  - icon: 💰
    title: Advisor Earnings & Balance
    description: The Advisor app surfaced total earnings, available balance
      and personal balance alongside upcoming sessions and published materials.
  - icon: ❤️
    title: Favorites
    description: Saved and managed favorite advisors and products for quick
      return visits.
  - icon: 🌓
    title: Theming & Localization
    description: Light and dark themes with Arabic/English localization and
      correct RTL layout direction.
  - icon: 📦
    title: Pagination & Caching
    description: Infinite-scroll pagination with offline-friendly caching so
      lists stay fast and usable on weak connections.
  - icon: 🚀
    title: Automated Distribution
    description: GitHub Actions and Fastlane built the apps and distributed them
      to internal testers via Firebase App Distribution, with development and
      production flavors.
architecture_text: >
  Two Flutter apps — Client and Advisor — shared a Clean Architecture core
  with feature modules for authentication, discovery, sessions, products,
  chat, profile, favorites and settings, each split into data, domain and
  presentation layers. State management was Bloc/Cubit with HydratedBloc for
  persisted state, dependencies were wired with get_it, and networking runs
  on Dio with a Retrofit-generated API client and Freezed models. Secrets
  are loaded from a .env file, tokens lived in secure storage, and builds
  ship in development/production flavors through Fastlane.
architecture_flow:
  - step: App initialized Firebase, localization, theming and secure storage,
      then resolved the saved session before the first frame
  - step: Dependencies were registered in get_it and cubits were provided above
      the app
  - step: A client or advisor action called the feature's Cubit, which emitted
      a loading state
  - step: The Cubit called its repository, which invoked the Retrofit API
      client over Dio with the auth header attached
  - step: Results mapped into typed states; paginated lists appended pages and
      cached data painted instantly on return visits
  - step: BlocBuilder widgets rendered loading, empty, error and success states
      explicitly in both languages and themes
banner: images/shurrly/cover.svg
mockups:
  - image: images/shurrly/onboarding.svg
    caption: Client flow 1/4 — Onboarding (Design)
  - image: images/shurrly/explore.svg
    caption: Client flow 2/4 — Explore categories and materials (Design)
  - image: images/shurrly/product.svg
    caption: Client flow 3/4 — Digital material details (Design)
  - image: images/shurrly/schedule.svg
    caption: Client flow 4/4 — Booking a live session (Design)
  - image: images/shurrly/session.svg
    caption: Shared 1/2 — Live video session (Design)
  - image: images/shurrly/chat.svg
    caption: Shared 2/2 — Chat (Design)
  - image: images/shurrly/home.svg
    caption: Advisor flow 1/2 — Earnings, upcoming sessions and materials (Design)
  - image: images/shurrly/profile.svg
    caption: Advisor flow 2/2 — Profile, balance and settings (Design)
challenges:
  - label: Two Apps, One Platform
    title: Client and Advisor apps without duplicating the platform
    body: "Clients and advisors shared discovery, search, chat and live sessions, but diverged on booking versus approvals, buying versus publishing, and earnings. Shurrly was delivered as two apps — Client and Advisor — over a shared architecture and component core, so shared work was written once while each app only carried its own flows."
  - label: Honest Scope
    title: Company project, presented as delivered work
    body: "Shurrly was built over nine months at Valuerythm (Nov 2023 – Jul 2024),
      delivered to the company, and distributed to internal testers via
      Firebase App Distribution during development. It was not published on a
      public store during that period, so no store listing, rating or download
      numbers are claimed here — only the product and engineering work that was
      delivered."
tech_tags:
  - tag: Flutter
  - tag: Bloc / Cubit
  - tag: HydratedBloc
  - tag: Dio
  - tag: Retrofit
  - tag: Freezed
  - tag: GetIt
  - tag: Firebase Core
  - tag: flutter_secure_storage
  - tag: easy_localization
  - tag: flutter_screenutil
  - tag: cached_network_image
  - tag: infinite_scroll_pagination
  - tag: Fastlane + GitHub Actions
links:
  live_url: https://husseinmohamed99.github.io/apps/shurrly/
---
