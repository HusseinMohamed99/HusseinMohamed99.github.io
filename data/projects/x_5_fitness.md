---
name: 5X Fitness
category: Fitness & Habit Tracking · Flutter · Firebase
badge: Featured Project
period: Aug 2026 – Dec 2026
short_description: A bilingual (Arabic/English, RTL) fitness companion on Google Play,
  built on Flutter and Firebase — gym attendance streaks, a daily plank habit, a complete
  coach with 9 gym and home programs, a 50-exercise reference library (42 with drawings),
  gym membership tracking, daily weight/water/calories/protein, and on-device
    InBody/FitSlim OCR. Version 2.0.2 is live on Huawei AppGallery; on Google Play 1.0.1 is live and 2.0.3 is in review.
icon: images/5x-fitness/logo.png
order: 4
accent_color: "#00d4ff"
overview: >
  5X Fitness is a fitness habit-tracker I built end to end on Flutter and
  Firebase, live on Huawei AppGallery (version 2.0.2) and Google Play (version 1.0.1, with version 2.0.3 in review and availability expanding to 178 countries) — gym attendance, gym membership tracking, a daily plank habit, a complete coach with 9 gym and home programs, workout logging against a 50-exercise library (42 with drawings), daily weight, water, calories and protein, on-device InBody/FitSlim OCR, backup file and Google Drive backup, a share card, and body
  progress, all bilingual (Arabic/English, RTL) from day one. It's not a workout-video app; it's built
  around the boring, high-leverage habits that actually compound: did you show
  up, did you log the set, is the plank target still climbing.


  The app runs on three fully isolated Firebase projects (dev/staging/prod), each with its own application id and its own App Check enforcement — production gets Play Integrity / App Attest even if a release build is accidentally compiled in debug mode, so a stray debug token can never reach it.
stats:
  - number: "50"
    label: Exercises in the bundled reference library, 42 with drawings
  - number: AR / EN
    label: Bilingual from the ground up, RTL-checked on every screen
  - number: "3"
    label: Isolated Firebase environments (dev / staging / production)
capabilities:
  - icon: 🏋️
    title: Gym attendance
    description: Check-ins against a weekly target, with streaks, history, and gym membership tracking — the
      habit the rest of the app is built to reinforce.
  - icon: ⏱️
    title: Daily plank habit
    description: A timed daily plank whose target climbs on its own as you keep
      showing up, until you set one yourself.
  - icon: 📋
    title: Complete coach and workout logging
    description: A complete coach with 9 gym and home programs, plus exercises, sets, and weights in kg or lb, picked from the bundled
      library or typed freehand.
  - icon: 📚
    title: Exercise library
    description: 50 movements across Push/Pull/Legs/Upper/Lower, each with bilingual
      instructions and suggested sets/reps/rest, and 42 with a reference drawing
      that crossfades between the start and end of the lift.
  - icon: 📈
    title: Body progress
    description: Daily weight, water, calories and protein, plus measurements and on-device InBody/FitSlim OCR figures charted over time, feeding
      recommendations read directly off your own record.
  - icon: 🔐
    title: Privacy-first by design
    description: A plain-language privacy screen that also exports everything the
      app holds about you as a file you can share out — not just a policy link. Backup file and Google Drive backup, plus a share card.
architecture_text: "5X Fitness is structured with Clean Architecture using Riverpod
  for declarative, reactive state management and GoRouter for deep-linkable
  navigation. The persistence layer integrates Firebase Authentication with Cloud
  Firestore for real-time habit tracking and user metrics, alongside Firebase
  Storage for progress media. The client enforces robust offline caching so gym
  logging continues seamlessly without internet connectivity, automatically syncing
  when connection is restored. Security is enforced through Firebase App Check
  with Google Play Integrity attestation."
architecture_flow:
  - step: Riverpod State & UI Layer
  - step: Domain Habit & Workout Logic
  - step: Local Cache & Offline Queue
  - step: Cloud Firestore & Firebase Auth (App Check Protected)
challenges:
  - label: Environment Isolation
    title: Multi-Tenant Firebase Environments
    body: Maintained three isolated Firebase projects (dev, staging, production) with distinct application IDs, environment-specific configurations, and automated App Check token management, ensuring development experiments never impact production data.
  - label: Offline Logging
    title: Resilient Offline Gym Tracking
    body: Gym basements often have zero cellular connectivity. Built an offline-first caching mechanism for workout sets, plank timers, and attendance checks, queuing mutations locally and synchronizing seamlessly upon reconnection.
  - label: Plain-Language Privacy
    title: In-App Data Transparency & Export
    body: Designed an in-app privacy center empowering users to review, export their complete workout history and InBody metrics as a portable file, or execute full account deletion compliant with Google Play guidelines.
banner: images/5x-fitness/fitness_00_cover.png
mockups:
  - image: images/5x-fitness/fitness_01_signin.png
    caption: SignIn
  - image: images/5x-fitness/fitness_02_signup.png
    caption: SignUp
  - image: images/5x-fitness/fitness_03_home.png
    caption: Home
  - image: images/5x-fitness/fitness_04_workout_active.png
    caption: Workout Active
  - image: images/5x-fitness/fitness_05_library.png
    caption: Exercise Library
  - image: images/5x-fitness/fitness_06_exercise.png
    caption: Exercise
  - image: images/5x-fitness/fitness_07_workout_stats.png
    caption: Workout Stats
  - image: images/5x-fitness/fitness_08_progress_week.png
    caption: Progress Week
  - image: images/5x-fitness/fitness_09_progress_month.png
    caption: Progress Month
  - image: images/5x-fitness/fitness_10_body.png
    caption: InBody
  - image: images/5x-fitness/fitness_11_measurement.png
    caption: Measurement
  - image: images/5x-fitness/fitness_12_profile.png
    caption: Profile
  - image: images/5x-fitness/fitness_13_notifications.png
    caption: Notifications
  - image: images/5x-fitness/fitness_14_plank.png
    caption: Plank
  - image: images/5x-fitness/fitness_15_report.png
    caption: Report
tech_tags:
  - tag: Flutter
  - tag: Riverpod
  - tag: GoRouter
  - tag: Firebase Auth
  - tag: Firestore
  - tag: Firebase Storage
  - tag: Cloud Messaging
  - tag: Firebase Analytics
  - tag: Crashlytics
  - tag: App Check
links:
  live_url: https://husseinmohamed99.github.io/apps/5x-fitness/
  google_play: https://play.google.com/store/apps/details?id=com.hsmsoftware.fivexfitness
  app_gallery: https://appgallery.huawei.com/app/C120300427
---
