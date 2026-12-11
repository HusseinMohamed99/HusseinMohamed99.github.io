---
name: Fakahani (فاكهاني)
category: Fruit E-Commerce · Cash on Delivery
badge: Personal Project
period: Dec 2026 – Present
short_description: "A fruit shop in your pocket: a real catalog of fresh fruit
  ready to order, weekly basket and seasonal offers, Arabic and English with
  real switching, light and dark themes — and cash on delivery, no card
  needed. Version 2.0.1 with a signed Android release."
icon: images/fakahani/icon.svg
order: 17
accent_color: "#A21CAF"
overview: >
  Fakahani (فاكهاني) brings fresh fruit from the market to your door. A real
  catalog is ready to order, with the ready-made weekly basket, «قطفة النهاردة»
  picks and seasonal offers, in Arabic or English with real language switching
  and light/dark themes.


  Payment is cash on delivery — no card needed. Delivery is 60 EGP and free
  on orders of 1,500 EGP or more unless a coupon is used. The store owner
  manages products, prices and orders from an in-app admin screen, so the
  catalog stays real and current.
stats:
  - number: 2.0.1
    label: Current version with a signed Android release
  - number: 72.7 MB
    label: Signed Android APK on GitHub Releases
  - number: ar/en
    label: Full bilingual UI, light and dark themes
  - number: "0"
    label: Cards needed — cash on delivery only
capabilities:
  - icon: 🍎
    title: Real fruit catalog
    description: Fresh fruit with real products and prices, ready to order —
      no placeholder items.
  - icon: 🧺
    title: Weekly basket & offers
    description: A ready-made weekly basket, «قطفة النهاردة» daily picks and
      seasonal offers.
  - icon: 💵
    title: Cash on delivery
    description: Pay at your door, no card needed. Delivery 60 EGP, free on
      orders of 1,500 EGP or more unless a coupon is used.
  - icon: 🛠️
    title: Owner admin screen
    description: The store owner edits products, prices and orders inside the
      app, keeping the catalog current.
  - icon: 🌙
    title: Arabic/English, light/dark
    description: Real language switching with RTL, plus light and dark themes
      in a magenta market identity.
architecture_text: >
  Built with Flutter, Firebase Auth and Firestore on the free Spark plan, with
  Remote Config gating versions and Sentry watching crashes. Releases ship as
  signed APKs through GitHub Releases with CI green before merge.
challenges:
  - label: Honesty
    title: A real catalog, no fake stock
    body: Products and prices are managed by the owner in-app, delivery fees
      are stated plainly before ordering, and there are no invented ratings —
      the landing says «لا توجد تقييمات بعد» until real ones exist.
tech_tags:
  - tag: Flutter
  - tag: Firebase Auth
  - tag: Firestore
  - tag: Firebase Remote Config
  - tag: Sentry
  - tag: GitHub Actions
links:
  github: https://github.com/HusseinMohamed99/Fakahani
  live_url: https://husseinmohamed99.github.io/Fakahani/
---
