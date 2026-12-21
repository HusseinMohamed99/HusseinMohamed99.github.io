---
name: Fakahani (فاكهاني)
category: Fruit E-Commerce · Cash on Delivery
period: Dec 2024
short_description: "A fruit shop in your pocket, redesigned: smart and voice
  search, daily deals, buy-again, weekly subscription, loyalty tiers, order tracking and a full admin dashboard — Arabic and English, light-only, cash on delivery, no
  card needed. Version 2.2.3 with transparent fruit cutouts, a published privacy page, a signed Android release and Google/Facebook sign-in."
icon: images/fakahani/icon.svg
order: 5
accent_color: "#A21CAF"
overview: >
  Fakahani (فاكهاني) brings fresh fruit from the market to your door. Version
  2.2.3 builds on the full creative redesign: smart and voice search, daily deals,
  buy-again, a weekly subscription basket, loyalty tiers with referral,
  recipes, a shared family cart and order tracking with courier information, in Arabic or
  English with real language switching and a light-only theme. Sign-in works
  with email, Google, or Facebook. Version 2.2.3 adds an identity share card with product deep links; every fruit photo has a transparent cutout so products sit cleanly on the design, and the published privacy policy is linked from inside the app and the landing page. Earlier 2.1.1 fixed onboarding overlap,
  home polish, the time-of-day greeting, a forgot-password crash, and phone
  number validation.


  Payment is cash on delivery — no card needed. Delivery is 60 EGP and free
  on orders of 1,500 EGP or more unless a coupon is used. The owner runs the
  store from a strong in-app admin dashboard — banners, delivery zones and a
  gift mode included — so the catalog stays real and current.
stats:
  - number: 2.2.3
    label: Current version with a signed Android release
  - number: 75.6 MB
    label: Signed Android APK on GitHub Releases
  - number: ar/en
    label: Full bilingual UI, light-only theme
  - number: "322"
    label: Passing tests, emulator-verified release
  - number: "0"
    label: Cards needed — cash on delivery only
capabilities:
  - icon: 🍎
    title: Real fruit catalog
    description: Fresh fruit with real products and prices, ready to order —
      no placeholder items.
  - icon: 🧺
    title: Daily deals, buy-again & subscription
    description: Daily deals, one-tap buy-again, a weekly subscription basket,
      recipes and a shared family cart.
  - icon: 💵
    title: Cash on delivery
    description: Pay at your door, no card needed. Delivery 60 EGP, free on
      orders of 1,500 EGP or more unless a coupon is used.
  - icon: 🛠️
    title: Strong admin dashboard
    description: Products, prices, orders, banners, delivery zones and gift
      mode — managed in-app, plus order tracking with courier information for customers.
  - icon: 🎙️
    title: Smart & voice search, loyalty
    description: Search by text or voice, loyalty tiers with referral, real
      Arabic/English switching with RTL in a light-only magenta identity.
  - icon: 🎁
    title: Loyalty tiers, referral & gift mode
    description: Loyalty tiers with referral rewards, and a gift mode so an
      order can be sent to someone else — managed from the admin dashboard.
  - icon: 🚚
    title: Order tracking & delivery zones
    description: Order status and courier information for the customer, with delivery zones,
      banners and fees (60 EGP, free from 1,500 EGP without a coupon)
      controlled by the owner in-app.
  - icon: 🔐
    title: Email, Google & Facebook sign-in
    description: Firebase Auth with email/password, Google, and Facebook
      sign-in enabled, plus a fixed forgot-password flow and phone validation.
architecture_text: >
  Built with Flutter, Firebase Auth and Firestore, with
  Remote Config gating versions and Sentry watching crashes. 322 tests pass and
  the release was verified on an emulator; signed APKs ship through GitHub
  Releases with CI green before merge. The Huawei AppGallery submission is
  under review, so the signed GitHub release is the official download today.
architecture_flow:
  - step: Flutter UI (ar/en, RTL)
  - step: Firebase Auth
  - step: Firestore catalog & orders
  - step: Admin dashboard & order status
banner: images/fakahani/cover.svg
mockups:
  - image: images/fakahani/ar-home.svg
    caption: الرئيسية — عروض اليوم وسلة الأسبوع
  - image: images/fakahani/ar-categories.svg
    caption: التصنيفات
  - image: images/fakahani/ar-search.svg
    caption: البحث الذكي والصوتي
  - image: images/fakahani/ar-details.svg
    caption: تفاصيل المنتج
  - image: images/fakahani/ar-cart.svg
    caption: سلة التسوق
  - image: images/fakahani/ar-checkout.svg
    caption: إتمام الطلب — الدفع عند الاستلام
  - image: images/fakahani/ar-profile.svg
    caption: حسابي — الولاء والإحالة
  - image: images/fakahani/en-home.svg
    caption: English home (LTR)
challenges:
  - label: Honesty
    title: A real catalog, no fake stock
    body: Products and prices are managed by the owner in-app, delivery fees
      are stated plainly before ordering, and there are no invented ratings —
      the landing says «لا توجد تقييمات بعد» until real ones exist.
  - label: Honest storefront
    title: No fake ratings, no card wall
    body: Huawei AppGallery submission is under review and there is no public
      store listing yet, so the page says so plainly — «لا توجد تقييمات بعد»
      instead of invented stars, cash on delivery instead of a card form, and
      the signed v2.2.3 APK (75.6 MB) ships through GitHub Releases until a
      store listing is real.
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
