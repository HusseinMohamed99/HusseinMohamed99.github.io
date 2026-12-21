---
name: أخبار دلوقتي
category: Arabic News · Egypt-First
period: 2022 · relaunched 2026
short_description: "Arabic news app built on direct official sources — المصري اليوم and اليوم السابع for Egypt, Sky News Arabia, Al Jazeera Net and BBC Arabic for the Arab world — with cross-source confirmation badges, breaking news only when confirmed, a live weather/USD/gold/matches strip and «صباحك في دقيقة». Version 2.5.11, no ads and no account."
icon: images/breaking-news-أخبار-دلوقتي/breaking-news-icon.png
order: 11
accent_color: "#0B6B4F"
overview: >
  أخبار دلوقتي is an Arabic news app that starts where its
  readers live: Egypt first, then the Arab world, then the world. Story-circle
  sections, a live breaking ticker and ranked top stories get you oriented in
  seconds, and every article opens with a two-line summary so you know what
  happened before you commit to reading it.


  Version 2.5.11 is built on direct official sources — المصري اليوم and
  اليوم السابع for Egypt, and Sky News Arabia, Al Jazeera Net and BBC Arabic
  for the Arab world. Every story carries a confirmation badge («أكدته N مصادر»
  or «مصدر واحد — لسه مش مؤكد»), breaking news is flagged only when confirmed
  by more than one source, and «اتأكد بنفسك» lets readers verify a story
  themselves. A live strip shows weather, the USD rate, gold prices and
  matches, «صباحك في دقيقة» summarises the morning in a minute, and readers
  can search the archive, mute sources or keywords, reorder sections, share
  stories as a designed image card in the app identity, and back up their
  settings to a real file. The current release is covered by 147 tests.
  Version 2.5.11 was submitted to Huawei AppGallery on 21 Dec 2026 after
  addressing review feedback and is now in review; there is no store link yet.


stats:
  - number: 2.5.11
    label: Current version — Android APK, direct download from GitHub Releases v2.5.11 (debug-key signing, disclosed)
  - number: "5"
    label: Direct official sources — 2 Egyptian, 3 Arab-world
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
  - icon: ✅
    title: Cross-source confirmation badges
    description: Every story shows whether multiple sources confirmed it
      («أكدته N مصادر») or it is still single-source («مصدر واحد — لسه مش مؤكد»),
      and breaking is flagged only for confirmed stories.
  - icon: 🕵️
    title: «اتأكد بنفسك»
    description: A verify-it-yourself view so readers can check a story
      against its sources instead of trusting a headline.
  - icon: 📊
    title: Live strip
    description: Weather, USD rate, gold prices and match scores in one
      live strip above the feed — and the gold card names its price source.
  - icon: ☀️
    title: «صباحك في دقيقة»
    description: The morning headlines summarised in one minute.
  - icon: 🗄️
    title: Archive search & muting
    description: Search the archive, mute sources or keywords, and reorder
      sections to match your reading.
  - icon: 📰
    title: «مصادرنا» & privacy
    description: A published sources page naming every official feed, plus a
      published privacy policy.
  - icon: 🏥
    title: Health & sports from dedicated feeds
    description: Since 2.5.5 the health and sports sections are fed directly
      from اليوم السابع's صحة وطب and أخبار الرياضة feeds — their own official
      source, not keyword filtering of the general feed — 2.5.6 keeps those sections fresh, and since 2.5.7 sports also comes
      from Sky News Arabia's sports feed, with old news removed.
  - icon: 🖼️
    title: Clearer, fuller news images
    description: Since 2.5.8 story photos render clearer and fill their
      frames fully, so headlines carry the picture they deserve.
  - icon: 🌙
    title: Arabic-first, light & dark
    description: Full RTL Arabic interface with light and dark themes designed for
      long reading sessions.
architecture_text: >
  Built with Flutter and BLoC. Version 2.5.11 reads direct official RSS feeds —
  المصري اليوم and اليوم السابع for Egypt, Sky News Arabia, Al Jazeera Net and
  BBC Arabic for the Arab world — then ranks, de-duplicates and cross-checks
  stories across sources to drive the confirmation badges and confirmed-only
  breaking flag. Saved articles and preferences live in local storage, images
  are cached, Firebase Remote Config drives the version gate and Sentry watches
  for crashes. Releases ship through Fastlane and GitHub Actions; the current
  direct-download APK is signed with a debug key, disclosed on the landing page,
  and version 2.5.11 is in Huawei AppGallery review after addressing review feedback.
architecture_flow:
  - step: Official RSS sources
  - step: Dio client
  - step: Repository
  - step: BLoC
  - step: Feed & article
banner: images/breaking-news-أخبار-دلوقتي/breaking-cover-v2.png
mockups:
  - caption: Onboarding — البداية
    image: images/breaking-news-أخبار-دلوقتي/257-onboarding.svg
  - caption: Home — الرئيسية (فاتح)
    image: images/breaking-news-أخبار-دلوقتي/257-home-light.svg
  - caption: Home dark — الرئيسية (ليلي)
    image: images/breaking-news-أخبار-دلوقتي/257-home-dark.svg
  - caption: Health — الصحة
    image: images/breaking-news-أخبار-دلوقتي/257-health.svg
  - caption: Sports — الرياضة
    image: images/breaking-news-أخبار-دلوقتي/257-sports.svg
  - caption: Live strip & gold — الشريط الحي والذهب
    image: images/breaking-news-أخبار-دلوقتي/257-gold.svg
  - caption: Settings — الإعدادات
    image: images/breaking-news-أخبار-دلوقتي/257-settings.svg
  - caption: Save & share — الحفظ والمشاركة
    image: images/breaking-news-أخبار-دلوقتي/257-save-share.svg
challenges:
  - label: Data Source
    title: Trust layer on direct official sources
    body: Earlier versions aggregated Egypt coverage by keyword because the API
      had no direct Egypt feed. Version 2.5.0 connected the official feeds of
      المصري اليوم and اليوم السابع directly, cross-checks every story across
      sources, and labels single-source stories as unconfirmed instead of
      presenting them as fact.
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
  - tag: Official RSS feeds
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
