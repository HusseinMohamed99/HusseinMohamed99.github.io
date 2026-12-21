---
name: BodyLab
category: Health & Body Metrics · Offline-First
period: May 2022 · revamped Dec 2026
short_description: "A private body-metrics app that turns height, age, weight,
  waist and activity level into a full picture: BMI with an animated gauge, BMR
  and daily calorie needs, ideal weight range, body-fat estimate, health score,
  macros and water targets — with saved history and a trend chart. No account,
  no ads, and measurements never leave the phone. Published on Huawei AppGallery (2.2.0, free) with the 2.5.2 upgrade in review; latest development 2.5.12 adds share-card links on top of reminders, backup files and full Arabic UI."
icon: images/bodylab/bodylab-icon.png
order: 8
accent_color: "#171724"
overview: >
  BodyLab turns five inputs — height, age, weight, waist and activity level —
  into a full picture of your body: BMI on an animated gauge, BMR and daily
  calorie needs, ideal weight range, body-fat estimate, a health score, macros
  and water targets, and progress toward a target weight. Every check can be
  saved, so history and a trend chart show where you are heading, not just where
  you are today.


  It is private by design: no account, no ads — measurements never leave the phone. The latest development version, 2.5.12, keeps daily water and weekly weight reminders (Arabic or English), real backup-file export and validated import, per-entry history delete, designed share image cards that carry the app link, and a first-launch privacy prompt — on top of the water tracker, macros donut, BMI scale bar, goal ETA, kg/lb units, history statistics with CSV export, and body-fat classification, all in the Neon Lab design.
stats:
  - number: 2.5.12
    label: Latest development — share-card links, reminders, backup files, Arabic UI
  - number: 2.2.0
    label: Published free on Huawei AppGallery (50.5 MB); 2.5.2 upgrade in review there
  - number: "0"
    label: Accounts or ads — measurements stay on the device
  - number: "112"
    label: Passing tests guarding the health calculations
  - number: 10+
    label: Metrics from a single check, BMI to water target
capabilities:
  - icon: ⚖️
    title: BMI with an animated gauge
    description: Body-mass index plotted on a gauge that animates to your result,
      with the healthy range marked so the number means something at a glance.
  - icon: 🔥
    title: BMR & daily calorie needs
    description: Basal metabolic rate and total daily energy expenditure from your
      activity level, turned into a concrete daily calorie goal.
  - icon: 🎯
    title: Ideal weight & body-fat estimate
    description: A healthy weight range for your height and an estimated body-fat
      percentage from waist and weight — no smart scale required.
  - icon: ❤️
    title: Health score
    description: One plain-language score that combines the metrics, so progress is
      visible without reading ten numbers.
  - icon: 🥗
    title: Macros & water targets
    description: Daily protein, carbs and fat split for your calorie goal, plus a
      water target matched to your weight.
  - icon: 📈
    title: Target-weight progress
    description: Set a goal weight and see how far each new check moves you toward
      it, in kilograms and percent.
  - icon: 📊
    title: History & trend chart
    description: Saved checks build a history list and a trend chart, stored only on
      the phone.
  - icon: 📤
    title: Shareable result card
    description: Share a clean result card with the numbers you choose — nothing is
      uploaded anywhere by the app itself.
architecture_text: >
  Built with Flutter and BLoC/Cubit, with the health calculations kept as pure,
  unit-tested Dart so every formula is verified independently of the UI. History
  lives in local storage only; Firebase Remote Config drives the version gate
  and Sentry watches for crashes. Signed Android releases are built through
  GitHub Actions with secrets kept out of the repo. BodyLab is published on
  Huawei AppGallery (2.2.0, free, 50.5 MB) with the 2.5.2 upgrade under review
  there; 2.5.12 is the latest development version and downloads go through
  AppGallery. The current build was verified on an Android emulator; it has not
  yet been verified on a real device, and the screenshots below are emulator
  captures.
architecture_flow:
  - step: Inputs
  - step: Validation
  - step: Health engine
  - step: Result
  - step: History
banner: images/bodylab/bodylab-cover-v2.png
mockups:
  - caption: Onboarding (emulator)
    image: apps/bodylab/screenshots/05-onboarding.png
  - caption: Check (emulator)
    image: apps/bodylab/screenshots/01-check.png
  - caption: Check in Arabic (emulator)
    image: apps/bodylab/screenshots/06-check-ar.png
  - caption: Result (emulator)
    image: apps/bodylab/screenshots/02-result.png
  - caption: Result numbers (emulator)
    image: apps/bodylab/screenshots/03-result-numbers.png
  - caption: Water tracker (emulator)
    image: apps/bodylab/screenshots/07-water.png
  - caption: History (emulator)
    image: apps/bodylab/screenshots/04-history.png
  - caption: Settings (emulator)
    image: apps/bodylab/screenshots/08-settings.png
challenges:
  - label: Health Math
    title: Numbers people act on have to be right
    body: BMI, BMR, TDEE and body-fat formulas each have variants and edge cases —
      extreme inputs, unit rounding, activity multipliers. The calculations were
      isolated as pure functions with tests around the boundaries, so a UI
      change can never silently change a medical-adjacent number.
  - label: Redesign
    title: Neon Lab without losing clarity
    body: The Neon Lab redesign went dark and neon, which fights readability for dense
      numeric screens. The result screens were rebuilt around hierarchy first —
      one hero number, supporting metrics below — with the neon reserved for
      accents and the gauge.
  - label: Release
    title: A signed, gated release pipeline
    body: Shipping signed Android releases with secrets kept out of the repo, a
      Remote Config version gate for forced updates, and crash reporting from
      day one — the full production setup for a personal app.
tech_tags:
  - tag: Flutter
  - tag: flutter_bloc / Cubit
  - tag: shared_preferences
  - tag: Firebase Remote Config
  - tag: Sentry
  - tag: share_plus
  - tag: flutter_screenutil
  - tag: Local notifications
  - tag: file_picker
  - tag: GitHub Actions
links:
  live_url: https://husseinmohamed99.github.io/apps/bodylab/
  app_gallery: https://appgallery.huawei.com/app/C120189597
---
