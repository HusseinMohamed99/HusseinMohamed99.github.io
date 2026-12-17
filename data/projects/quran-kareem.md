---
name: Quran Kareem
category: Quran Reading & Listening · Arabic-First
period: Oct 2023
short_description: "Arabic-first Quran app, first built in October 2023 and
  fully redesigned in version 2.1.0, the current public release:
  mushaf reading with bookmarks and continue-reading, background recitation with
  lock-screen controls, reciters with saved favourites, Quran radio, audio
  tafsir, riwayat and videos, plus font-size and theme settings. No account and
  no ads."
icon: images/quran-kareem/quran-icon.png
order: 12
accent_color: "#1E7A5A"
overview: "Quran Kareem is an Arabic-first Quran companion, first built in
  October 2023 and fully redesigned in version 2.1.0, the current public
  release: read the mushaf with bookmarks and continue-reading, listen to
  reciters and Quran radio with background playback and lock-screen controls,
  follow audio tafsir, browse riwayat and videos, and tune font size and theme
  to your comfort. No account, no ads — your settings and bookmarks stay on your
  device."
stats:
  - number: "114"
    label: Surahs to read and hear
  - number: 2.1.0
    label: Current version
  - number: "0"
    label: Accounts or ads
capabilities:
  - icon: 📖
    title: Mushaf reading, your place kept
    description: Read the mushaf surah by surah with bookmarks and continue-reading
      that returns you to the exact ayah you left, in the redesigned 2.1.0
      reader.
  - icon: 🔊
    title: Background recitation
    description: Recitation keeps playing with the screen off, with lock-screen
      controls, so listening continues while you walk, drive or work.
  - icon: 🧑‍🏫
    title: Reciters & favourites
    description: Browse reciters and their mushaf recordings, and save favourite
      reciters for one-tap access.
  - icon: 📻
    title: Live Quran radio
    description: Quran radio stations streaming live, with station switching from
      the same player.
  - icon: 🎓
    title: Audio tafsir
    description: Tafsir recordings organised surah by surah, playable in the
      background like the recitation.
  - icon: 📚
    title: Riwayat browser
    description: The different narrations (riwayat) of the Quran, browsable from the
      mp3quran catalogue.
  - icon: 🎬
    title: Video section
    description: Islamic video content with inline playback controls.
  - icon: 🔤
    title: Font & theme settings
    description: Font size and theme tuned for long reading sessions, saved on the device.
  - icon: 📤
    title: Share a verse
    description: Share any ayah's Arabic text with a direct link to its recitation
      through the native share sheet.
  - icon: 🔒
    title: No account, no ads
    description: Bookmarks, favourites and settings stay on your phone — nothing to
      sign up for and nothing tracking you.
architecture_text: Built with Flutter and BLoC state management, streaming
  recitation and radio from public Quran audio sources with background playback,
  and local storage for bookmarks, favourites and reading position — no account
  and no tracking.
architecture_flow:
  - step: App starts, Firebase and Remote Config version gate check
  - step: Home opens on continue-reading and the main sections
  - step: Cubit fetches from mp3quran / alquran.cloud and emits state
  - step: One audio session coordinates recitation, radio and tafsir
  - step: Background playback with lock-screen controls via audio_service
  - step: Bookmarks, favourites and position saved locally
banner: images/quran-kareem/quran-cover-v2.png
mockups:
  - caption: Onboarding
    image: images/quran-kareem/10-onboarding.png
  - image: images/quran-kareem/quran-home.png
    caption: Home
  - caption: Mushaf
    image: images/quran-kareem/02-moshaf.png
  - caption: Ayat
    image: images/quran-kareem/03-ayat.png
  - caption: Reciters
    image: images/quran-kareem/04-reciters.png
  - caption: Radio
    image: images/quran-kareem/05-radio.png
  - caption: Tafsir
    image: images/quran-kareem/06-tafasir.png
  - caption: Riwayat
    image: images/quran-kareem/07-riwayat.png
  - caption: Videos
    image: images/quran-kareem/08-videos.png
  - caption: Settings
    image: images/quran-kareem/09-settings.png
challenges:
  - label: Audio
    title: Two independent players fighting over the same output
    body: The radio screen and the tafsir screen each owned a separate audio player
      instance, so starting one while the other was already streaming produced
      two recitations playing over each other, and leaving a screen left its
      stream running in the background. The fix restructured both toggle paths
      so each one explicitly stops the opposite player before starting its own,
      added proper dispose handling so leaving a screen actually stops playback,
      and fixed a genuine copy-paste bug where the radio play button was wired
      to the tafsir player's play function instead of its own.
  - label: Release
    title: Replacing an off-the-shelf upgrader with a Remote Config version gate
    body: "The project originally depended on a third-party upgrader package, later
      removed as unused. The replacement is a hand-rolled check built on
      Firebase Remote Config that compares the installed version against a
      remotely published one and notifies the user. Getting it stable took
      several follow-up fixes: the version comparison originally threw on
      non-numeric segments and was made to fail gracefully instead, the config
      fetch was wrapped so a failed check can't block app start, and the update
      check was moved to run after the first frame instead of before it."
  - label: Redesign
    title: Rebuilding the whole experience in 2.1.0 without losing the reader
    body: Version 2.1.0 was a full redesign — new reader, background playback with
      lock-screen controls, favourites and settings — on top of an app people
      already used daily. Bookmarks, reading position and settings had to
      survive the move, and the release shipped behind a Remote Config version
      gate with crash reporting watched from the first build.
tech_tags:
  - tag: Flutter
  - tag: flutter_bloc / Cubit
  - tag: Dio
  - tag: audioplayers
  - tag: audio_service
  - tag: shared_preferences
  - tag: Sentry
  - tag: video_player
  - tag: connectivity_plus
  - tag: Firebase Core
  - tag: Firebase Crashlytics
  - tag: Firebase Remote Config
  - tag: flutter_screenutil
  - tag: share_plus
  - tag: url_launcher
  - tag: mp3quran API
  - tag: alquran.cloud API
links:
  github: https://github.com/HusseinMohamed99/Quran_Kareem
  live_url: https://husseinmohamed99.github.io/Quran_Kareem/
  app_gallery: https://appgallery.huawei.com/app/C120189679
---
