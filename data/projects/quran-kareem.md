---
name: Quran Kareem
category: Quran Reading & Listening · Arabic-First
badge: Personal Project
period: Oct 2023 – Present
short_description: "Arabic-first Quran app, fully redesigned in version 2.1.0:
  mushaf reading with bookmarks and continue-reading, background recitation with
  lock-screen controls, reciters with saved favourites, Quran radio, audio
  tafsir, riwayat and videos, plus font-size and theme settings. No account and
  no ads."
icon: images/quran-kareem/logo.svg
order: 8
accent_color: "#1E7A5A"
overview: "Quran Kareem is an Arabic-first Quran companion, fully redesigned in
  version 2.1.0: read the mushaf with bookmarks and continue-reading, listen to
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
    title: Full Quran Reader
    description: Lists all surahs from the mushaf index and opens a verse-by-verse
      reading view with Arabic text, revelation type, and verse count.
  - icon: 🔊
    title: Verse & Full-Surah Recitation
    description: Plays the audio for any individual ayah or streams an entire surah
      recited by Mishary Alafasy through a dedicated audio player.
  - icon: 📻
    title: Live Quran Radio
    description: Streams Quran radio stations from the mp3quran API with play/pause
      and previous/next station controls.
  - icon: 🎓
    title: Audio Tafsir Library
    description: Browses tafsir recordings surah by surah with its own transport
      controls for playback and navigation.
  - icon: 🧑‍🏫
    title: Reciters Directory
    description: Lists available reciters and drills into each reciter's individual
      mushaf recordings.
  - icon: 📚
    title: Riwayat Browser
    description: Displays the different narrations (riwayat) of the Quran available
      through the mp3quran catalogue.
  - icon: 🎬
    title: Video Section
    description: Plays Islamic video content inline with custom playback controls.
  - icon: 📤
    title: Share a Verse
    description: Shares any ayah's Arabic text together with a direct link to its
      recitation audio via the native share sheet.
  - icon: 📶
    title: Connectivity-Aware Shell
    description: Watches the device connection and swaps the whole app shell to an
      offline state the moment the network drops.
  - icon: ⬆️
    title: Remote Update Prompt
    description: Compares the installed build against a version published remotely
      and prompts the user when an update exists.
architecture_text: Built with Flutter and BLoC state management, streaming
  recitation and radio from public Quran audio sources with background playback,
  and local storage for bookmarks, favourites and reading position — no account
  and no tracking.
architecture_flow:
  - step: App initializes Firebase, boots the networking layer, and locks
      orientation to portrait
  - step: InternetCubit is provided app-wide and gates the entire UI based on
      connection state
  - step: Onboarding fires a remote version check and shows an update dialog when
      needed
  - step: Home screen renders a feature grid; each tile builds a fresh, scoped
      MainCubit
  - step: MainCubit fetches from the mp3quran or alquran.cloud APIs and emits
      Loading/Success/Error
  - step: Feature screens rebuild from that state, falling back to empty models so a
      failed fetch renders instead of crashing
  - step: Playback runs through per-feature audio player instances with explicit
      stop/dispose handling
banner: images/quran-kareem/cover.png
mockups:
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
  - caption: Onboarding
    image: images/quran-kareem/10-onboarding.png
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
tech_tags:
  - tag: Flutter
  - tag: flutter_bloc / Cubit
  - tag: Dio
  - tag: audioplayers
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
---
