---
name: أخبار دلوقتي
category: Arabic News · Egypt-First
period: 2022
short_description: "Arabic news app that starts with Egypt, then the Arab world
  and the world: story-circle sections, a live breaking ticker, ranked top
  stories, and every article opening with a two-line summary. Search, save and
  share — no ads and no account. Version 2.3.0 (61.1 MB) with «اهتماماتي» personal topics feed."
icon: images/breaking-news-أخبار-دلوقتي/breaking-news-icon.png
order: 11
accent_color: "#0B6B4F"
overview: >
  أخبار دلوقتي is an Arabic news app that starts where its
  readers live: Egypt first, then the Arab world, then the world. Story-circle
  sections, a live breaking ticker and ranked top stories get you oriented in
  seconds, and every article opens with a two-line summary so you know what
  happened before you commit to reading it.


  Version 2.3.0 adds «اهتماماتي» — pick your topics or keywords for a personal feed — local notifications with quiet hours (no server push, stated plainly in the app), a full settings screen, reading history and stats, and an offline cache, on the Arabic-first light/dark identity. Where the news source has no direct Egypt feed, Egypt coverage is aggregated by keyword and presented honestly as such.
stats:
  - number: 2.3.0
    label: Current version — 61.1 MB Android APK, direct download
  - number: "3"
    label: Sections — Egypt, the Arab world and the world
  - number: 2-line
    label: Summary opening every single article
  - number: "0"
    label: Ads or accounts, ever
capabilities:
  - icon: 🇪🇬
    title: Egypt-first feed
    description: Egyptian headlines lead the home screen, followed by the Arab world
      and world sections — the order an Egyptian reader actually wants.
  - icon: ⚡
    title: Live breaking ticker
    description: A scrolling ticker carries the latest breaking headlines across the
      top of the feed.
  - icon: ⭕
    title: Story-circle sections
    description: Sections presented as story circles for fast, familiar navigation
      between Egypt, Arab world and world coverage.
  - icon: 🏆
    title: Ranked top stories
    description: The most important stories are ranked up front instead of buried in
      a chronological stream.
  - icon: ✂️
    title: Two-line article summaries
    description: Every article opens with a two-line summary of what happened, so
      scanning ten stories takes a minute, not ten.
  - icon: 🔍
    title: Search
    description: Debounced search across headlines and topics, in Arabic or English.
  - icon: 🔖
    title: Save & share
    description: Save articles to read later, stored on the device, and share any
      story to other apps.
  - icon: ⭐
    title: «اهتماماتي» personal feed
    description: Pick topics or your own keywords and get a feed built around
      them, with reading history and stats kept on the device.
  - icon: 🔔
    title: Local notifications, quiet hours
    description: Breaking, sports and health alerts generated on the device
      with 23:00–07:00 quiet hours and an unread inbox — no server push, and
      the app says so plainly.
  - icon: 🌙
    title: Arabic-first, light & dark
    description: Full RTL Arabic interface with light and dark themes designed for
      long reading sessions.
architecture_text: >
  Built with Flutter and BLoC, with a Dio client for the news API whose key is
  injected at build time, never committed. Egypt coverage is aggregated by
  keyword because the source has no direct Egypt feed; results are ranked and
  de-duplicated before they reach the feed. Saved articles live in local
  storage, images are cached, Firebase Remote Config drives the version gate and
  Sentry watches for crashes. Releases ship through Fastlane and GitHub Actions.
architecture_flow:
  - step: News API
  - step: Dio client
  - step: Repository
  - step: BLoC
  - step: Feed & article
banner: images/breaking-news-أخبار-دلوقتي/breaking-cover-v2.png
mockups:
  - caption: Onboarding
    image: images/breaking-news-أخبار-دلوقتي/08-onboarding.png
  - caption: Home
    image: images/breaking-news-أخبار-دلوقتي/breaking-news-home.png
  - caption: Home dark
    image: images/breaking-news-أخبار-دلوقتي/02-home-dark.png
  - caption: Arab world
    image: images/breaking-news-أخبار-دلوقتي/03-arab-world.png
  - caption: World
    image: images/breaking-news-أخبار-دلوقتي/04-world.png
  - caption: Article
    image: images/breaking-news-أخبار-دلوقتي/05-article-arabic.png
  - caption: Search
    image: images/breaking-news-أخبار-دلوقتي/06-search.png
  - caption: Saved
    image: images/breaking-news-أخبار-دلوقتي/07-saved.png
challenges:
  - label: Data Source
    title: No Egypt feed exists — so build one honestly
    body: The news API has no direct Egypt source, the exact coverage the app
      promises first. The solution aggregates Egyptian outlets by keyword, ranks
      and de-duplicates the results, and the app says plainly how the Egypt
      section is built instead of pretending it is a wire feed.
  - label: Revival
    title: Bringing a 2022 codebase back to life
    body: The original app carried a hardcoded API key, an inverted theme and
      unguarded empty states. The revival removed the key into build-time
      injection, fixed the theming, added search debounce and empty-list guards,
      and modernised the toolchain before any redesign work began.
  - label: Arabic UX
    title: RTL layout with mixed-direction headlines
    body: Arabic headlines routinely embed English names, numbers and scores.
      Getting bidi text, tickers and story circles to behave in full RTL —
      without breaking the English world section — took deliberate layout work,
      not a direction flag.
tech_tags:
  - tag: Flutter
  - tag: flutter_bloc / BLoC
  - tag: Dio
  - tag: NewsAPI
  - tag: cached_network_image
  - tag: shared_preferences
  - tag: Firebase Remote Config
  - tag: Sentry
  - tag: share_plus
  - tag: Fastlane
  - tag: GitHub Actions
links:
  github: https://github.com/HusseinMohamed99/Akhbar-Dlwaqti
  live_url: https://husseinmohamed99.github.io/Akhbar-Dlwaqti/
---
