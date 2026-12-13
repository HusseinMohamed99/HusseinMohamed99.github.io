---
name: Raff (رفّ)
category: Free Books · Arabic & English
period: Nov 2023
short_description: "A free-books app built on the Google Books API: browse
  categories on wooden shelves, search with filters, read previews inside the
  app, and keep your own shelf with notes, personal ratings and reading
  progress. Reading goal, streak, book of the day, offline cache and a daily
  reminder — in Arabic (RTL) and English. Version 2.8.3 (signed APK, 88.2 MB) is fully dark-only, with curated Arabic shelves and Arabic-first results, a rebuilt grouped Settings screen, reader highlights and notes, real Firestore reviews, challenges, badges and stats, Goodreads import, a home-screen widget, a daily quote and text-to-speech — plus optional account sync, offline downloads of legally free books and ISBN scanning."
icon: images/raff/icon.svg
order: 6
accent_color: "#100B20"
overview: >
  Raff (رفّ) is a free-books app powered by the Google Books API. Featured and
  newest titles sit on wooden shelves under a night-shelf identity, categories
  from programming to novels load on demand and cache for the API quota, and
  search is real — debounced, with advanced filters and recent searches kept.


  Your shelf is the heart of it: save books, add notes and a personal rating,
  track reading progress and pick up where you left off. A yearly reading
  goal, a day streak, book of the day, recommendations from your own shelf,
  author books, JSON backup of your shelf, and a daily reading reminder make
  it a complete reading companion — in Arabic RTL or English, with an embedded
  Google Books preview reader so you never leave the app to sample a book. Optional account syncs your shelf across devices (the app works fully without one), legally free books download for offline reading, and ISBN scanning works by camera or manual entry. Later releases added curated Arabic shelves with Arabic-first results, reader highlights and notes, real Firestore reviews, reading challenges, badges and stats, Goodreads import, a home-screen widget, a daily quote and text-to-speech. Version 2.8.3 is the current published signed download (88.2 MB): the whole app — reader included — is dark-only, Settings is rebuilt as grouped icon cards, Arabic UI defaults to Arabic results, and a responsive/overflow pass is verified across phone widths.
stats:
  - number: 2.8.3
    label: Current signed version — dark-only, Arabic shelves, 88.2 MB APK
  - number: "156"
    label: Passing tests across the feature set
  - number: ar/en
    label: Full bilingual UI with real RTL switching
  - number: "0"
    label: Fake ratings or prices — only what the API returns
capabilities:
  - icon: 📚
    title: Shelves & categories
    description: Featured and newest free books on wooden shelves, with
      categories that load on demand and cache against the API quota.
  - icon: 🔎
    title: Search with filters
    description: Debounced Google Books search with advanced filters, recent
      searches, and load-more pagination.
  - icon: 📖
    title: In-app preview reader
    description: Google Books previews open embedded inside Raff, with honest
      loading, failure and no-preview states.
  - icon: ❤️
    title: My shelf
    description: Custom shelves with notes, personal ratings, reading progress
      and continue-reading, backed up as JSON.
  - icon: 🎯
    title: Goal, streak & book of the day
    description: A yearly reading goal with progress, a reading-day streak, a
      daily book pick, and recommendations from your shelf.
  - icon: 🌙
    title: Offline & reminders
    description: Cached books stay readable offline with a last-updated note,
      plus a local daily reading reminder.
architecture_text: >
  Built with Flutter and Cubit state management, organized as core and
  features following a scaled production pattern. The Google Books API is the
  single source of truth — covers load through a cached image pipeline with
  shimmer placeholders, and nothing is invented where the API returns nothing.
  Firebase Remote Config gates versions, Sentry watches crashes, and releases
  ship through Fastlane and GitHub Actions with CI green before every merge.
  Raff is not on Google Play or the App Store yet; the Huawei AppGallery
  version is under review, and the signed GitHub release is the official
  download today.
banner: images/raff/cover.svg
mockups:
  - image: images/raff/ar-home.svg
    caption: الرئيسية — رفوف عربية مختارة وواجهة ليلية بالكامل
  - image: images/raff/ar-search.svg
    caption: البحث — كتب مجانية مع الفلاتر ونتائج عربية افتراضيًا
  - image: images/raff/ar-details.svg
    caption: تفاصيل الكتاب — تقييم ومراجعات حقيقية وقراءة داخل التطبيق
  - image: images/raff/ar-my-shelf.svg
    caption: رفّي — رفوفك وملاحظاتك وتقدم القراءة
  - image: images/raff/ar-settings.svg
    caption: الإعدادات — كروت مجمعة بأيقونات ولغة النتائج والتنبيهات
  - image: images/raff/en-search.svg
    caption: Search — English interface, dark-only
challenges:
  - label: Honesty
    title: No invented book data
    body: Ratings, prices and page counts only appear when the API actually
      returns them. Where a preview is unavailable, the app says so plainly
      instead of faking a reader. Store status is stated the same way —
      Huawei AppGallery is under review, with the signed GitHub release as
      today's official download.
  - label: Quota
    title: Living within a free API quota
    body: Categories load lazily and cache locally, search debounces, and
      covers are cached — so a free-tier key survives real daily use.
tech_tags:
  - tag: Flutter
  - tag: flutter_bloc / Cubit
  - tag: Google Books API
  - tag: Firebase Remote Config
  - tag: Sentry
  - tag: webview_flutter
  - tag: share_plus
  - tag: Fastlane
  - tag: GitHub Actions
links:
  github: https://github.com/HusseinMohamed99/Raff
  live_url: https://husseinmohamed99.github.io/Raff/
---
