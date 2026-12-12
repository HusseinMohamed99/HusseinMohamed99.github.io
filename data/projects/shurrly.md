---
name: Shurrly
category: Consultation Marketplace · Valuerythm
badge: Company Project
period: Nov 2023 – Jul 2024
short_description: On-demand consultation marketplace built at Valuerythm —
  advisors offer live sessions and digital products, seekers discover, book and
  buy — with role-based accounts in Arabic and English.
icon: images/shurrly/icon.svg
order: 15
accent_color: "#EF4444"
overview: >
  Shurrly (branded Esteshary in the app) is a bilingual consultation
  marketplace built in Flutter at Valuerythm. Advisors publish services and
  digital products — PDF, DOC and video content — while seekers discover
  advisors, book live consultation sessions, and buy premium content across
  fields such as medical, legal, career and tech. The app is built around two
  roles with separate flows, advanced filtering and smart search, favorites,
  light/dark theming, and full Arabic/English localization, distributed to
  testers through Firebase App Distribution with a GitHub Actions + Fastlane
  pipeline.
stats:
  - number: "2"
    label: "Roles with separate flows: advisor and seeker"
  - number: AR / EN
    label: Bilingual with light and dark themes
  - number: CI/CD
    label: GitHub Actions + Fastlane + Firebase App Distribution
capabilities:
  - icon: 🔐
    title: Role-Based Authentication
    description: Separate sign-up and login flows for seekers and advisors,
      each landing in its own experience after authentication.
  - icon: 🗓️
    title: Live Consultation Booking
    description: Seekers browse advisor availability and book scheduled live
      sessions; advisors manage their sessions and calendar.
  - icon: 📄
    title: Digital Products
    description: Advisors publish PDF, DOC and video products that seekers can
      buy and open in-app, including a built-in PDF viewer.
  - icon: 🔍
    title: Smart Search & Filtering
    description: Search with recent history, plus advanced filtering by
      category, rating and availability to find the right advisor.
  - icon: ❤️
    title: Favorites
    description: Save and manage favorite advisors and products for quick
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
    description: GitHub Actions and Fastlane build the app and distribute it
      to internal testers via Firebase App Distribution, with development and
      production flavors.
architecture_text: >
  Clean Architecture with feature modules for authentication, seeker, advisor,
  sessions, products, profile, favorites and settings, each split into data,
  domain and presentation layers. State management is Bloc/Cubit with
  HydratedBloc for persisted state, dependencies are wired with get_it, and
  networking runs on Dio with a Retrofit-generated API client and Freezed
  models. Secrets are loaded from a .env file, tokens live in secure storage,
  and builds ship in development/production flavors through Fastlane.
architecture_flow:
  - step: App initializes Firebase, localization, theming and secure storage,
      then resolves the saved session and role before the first frame
  - step: Dependencies are registered in get_it and cubits are provided above
      the app
  - step: A seeker or advisor action calls the feature's Cubit, which emits
      a loading state
  - step: The Cubit calls its repository, which invokes the Retrofit API
      client over Dio with the auth header attached
  - step: Results map into typed states; paginated lists append pages and
      cached data paints instantly on return visits
  - step: BlocBuilder widgets render loading, empty, error and success states
      explicitly in both languages and themes
banner: images/shurrly/cover.svg
mockups:
  - image: images/shurrly/home.svg
    caption: Home — earnings and upcoming sessions (Design)
  - image: images/shurrly/explore.svg
    caption: Explore — categories and materials (Design)
  - image: images/shurrly/product.svg
    caption: Product page — digital material details (Design)
  - image: images/shurrly/schedule.svg
    caption: Schedule — booking a live session (Design)
  - image: images/shurrly/session.svg
    caption: Live video session (Design)
  - image: images/shurrly/chat.svg
    caption: Chat with advisors (Design)
  - image: images/shurrly/profile.svg
    caption: Profile and settings (Design)
  - image: images/shurrly/onboarding.svg
    caption: Onboarding (Design)
challenges:
  - label: Two Roles, One App
    title: Advisor and seeker flows without duplicating the app
    body: "Advisors and seekers share discovery, search and profiles, but
      diverge on booking, publishing and session management. The app keeps one
      codebase with role-based entry after authentication and feature modules
      per role, so shared components are written once while each role only
      sees its own flows."
  - label: Honest Scope
    title: Company project, presented as delivered work
    body: "Shurrly was built over nine months at Valuerythm and distributed to
      internal testers via Firebase App Distribution. No store listing, rating
      or download numbers are claimed here — only the product and engineering
      work that shipped to the company."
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
links: {}
---
