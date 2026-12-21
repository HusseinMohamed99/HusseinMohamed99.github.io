---
name: Vaulta (فولتا)
category: Personal Finance · Offline-First · Bilingual Arabic/English
period: Sep 2026 – Present
short_description: Version 2.0.0 of a money and receipt manager that works on the phone
  without an account — an encrypted database with PIN, separate fingerprint/Face ID and optional two-step lock, accounts
  and transactions, a receipt vault with on-device Arabic/English scanning you
  review before saving, warranty claims, bills, subscriptions, budgets, goals,
  debts and reports, in Arabic and English.
icon: images/vaulta/logo.png
order: 9
accent_color: "#334F88"
overview: >-
  Vaulta (فولتا) is a bilingual personal-finance app that keeps money and
  receipts together on the phone. Accounts and transactions, budgets, savings
  goals, debts and subscriptions sit beside a receipt vault with on-device
  Arabic and English scanning, itemized splits, and warranty and bill tracking
  with reminders. Reports cover spending, net worth and cash flow, and the whole
  app mirrors between Arabic RTL and English LTR.


  Version 2.0.0 encrypts the whole database (AES-256) with the key held in secure storage, and adds an app lock (PIN, separate fingerprint and Face ID opt-ins, optional two-step verification), a step-by-step warranty-claim assistant with reminders 30, 7 and 1 day before expiry, a subscription audit that flags duplicate or forgotten subscriptions, and price memory that shows how an item's price moved across your old receipts.


  The app works without an account: there is no server behind it, cloud sync is switched off, and backups are password-encrypted files you save and restore yourself, with optional backup to your own Google Drive. Vaulta is built offline-first, and no Vaulta server ever sees your money data. Version 2.0.0 is built and verified and is not on any store yet.
stats:
  - number: "0"
    label: Floating-point numbers in money math — every amount is checked integer
      minor units
  - number: "v23"
    label: Current encrypted database schema, migrated in place at every step,
      never silently recreated
  - number: AR / EN
    label: The whole app in both languages, RTL and LTR, in light and dark themes
capabilities:
  - icon: 🔐
    title: Encrypted database & app lock
    description: The full database is encrypted with AES-256 and its key lives in
      secure storage; the app itself locks behind a PIN, separate fingerprint and Face ID opt-ins, and optional two-step verification.
  - icon: 🧾
    title: Receipt vault
    description: Receipts with merchant, date, total and reference, plus photos from
      the camera or gallery, image files or PDFs kept in private storage, each
      one linkable to the transaction it paid for.
  - icon: 🔍
    title: Scan receipts on the device
    description: Tesseract reads Arabic and English receipts on the phone itself.
      Every value lands in a review screen and stays editable; nothing is saved
      until you confirm it, and manual entry is always available.
  - icon: 🧮
    title: Itemize and split
    description: Line items, tax, service and discount are reconciled against the
      printed total, and a mismatch has to be reviewed before saving. A receipt
      can then be split between people.
  - icon: 🛡️
    title: Warranty claims, bills and subscriptions
    description: Warranties linked to their receipt with a step-by-step claim
      assistant and reminders 30, 7 and 1 day before expiry; bills with due
      dates; and a subscription audit that flags duplicates and forgotten
      subscriptions you still pay for.
  - icon: 💰
    title: Accounts, budgets, goals and debts
    description: Expenses, income and transfers — including between currencies at a
      rate you enter — with balances derived from the ledger, plus budgets,
      savings goals, money borrowed or lent, reports and global search.
  - icon: 📈
    title: Price memory
    description: Every receipt feeds a price history, so you can see whether an
      item got more expensive, cheaper, or stayed the same across your old
      invoices.
  - icon: 💾
    title: Backup and export, no account
    description: Save a password-encrypted backup file or CSV exports wherever you choose, restore it yourself, or optionally back up to your own Google Drive. Android cloud backup and device transfer are
      switched off for the app's data.
architecture_text: >
  Vaulta is feature-first: each feature is split into domain, data, application
  and presentation layers, with money rules in plain Dart. Riverpod composes the
  app, GoRouter handles routes, and Drift (SQLite) opens the private database on
  a background isolate before the first screen, now at schema v23 with versioned
  migrations, encrypted at rest (AES-256 via SQLite3MultipleCiphers) with the
  key in secure storage.


  Receipt files go through a managed store: picked files are staged first, signatures and checksums are verified, and every start-up reconciles the store against the database before any screen appears, keeping every referenced file and removing only orphaned staging copies. Restoring a backup commits in one step, without swapping the live database file.
architecture_flow:
  - step: Riverpod (Presentation)
  - step: Application Services
  - step: Repositories
  - step: Drift / SQLite + Private File Store
banner: images/vaulta-فولتا/vaulta-cover-v2.png
mockups:
  - image: images/vaulta/01-onboarding-welcome-dark.svg
    caption: أهلًا بيك في فولتا — بداية بسيطة من غير حساب (ليلي)
  - image: images/vaulta/02-home-dashboard-dark.svg
    caption: فلوسك كلها في نظرة — أرصدة وحركات وميزانيات (ليلي)
  - image: images/vaulta/03-accounts-list-dark.svg
    caption: كل حساب في مكانه — نقدي وبنكي ومحافظ (ليلي)
  - image: images/vaulta/04-add-transaction-dark.svg
    caption: سجّل في ثواني — معاملة جديدة بسرعة (ليلي)
  - image: images/vaulta/05-receipts-vault-dark.svg
    caption: خزنة إيصالاتك — كل فاتورة محفوظة وقابلة للبحث (ليلي)
  - image: images/vaulta/06-receipt-details-dark.svg
    caption: تفاصيل كل إيصال — بنود وأسعار وضمان (ليلي)
  - image: images/vaulta/07-budgets-dark.svg
    caption: ميزانية تحت السيطرة — حدود شهرية وتنبيه (ليلي)
  - image: images/vaulta/08-reports-dark.svg
    caption: تقارير بتتكلم عربي — مصروفاتك وصافي فلوسك (ليلي)
  - image: images/vaulta/01-onboarding-welcome-light.svg
    caption: أهلًا بيك في فولتا — الوضع الفاتح
  - image: images/vaulta/02-home-dashboard-light.svg
    caption: الرئيسية — الوضع الفاتح
  - image: images/vaulta/03-accounts-list-light.svg
    caption: الحسابات — الوضع الفاتح
  - image: images/vaulta/04-add-transaction-light.svg
    caption: معاملة جديدة — الوضع الفاتح
  - image: images/vaulta/05-receipts-vault-light.svg
    caption: خزنة الإيصالات — الوضع الفاتح
  - image: images/vaulta/06-receipt-details-light.svg
    caption: تفاصيل الإيصال — الوضع الفاتح
challenges:
  - label: Exact Money
    title: An amount is never a double
    body: Every amount is an integer number of minor units with its own currency,
      parsed exactly from what the user typed. A transfer between currencies
      stores both amounts and the rate the user entered, and dashboards and
      reports group by currency instead of inventing one combined total or a
      historical exchange rate.
  - label: Arabic OCR
    title: Reading Arabic receipts without trusting the result
    body: The usual on-device text recognizer does not read Arabic script, and the
      Flutter Tesseract wrappers that were reviewed had gaps — incomplete iOS
      error paths, one that logged image paths, and one whose iOS side used a
      different engine than advertised. Vaulta ships its own small native
      adapter instead. Recognition of Arabic-Indic digits is still imperfect, so
      the design treats OCR output as untrusted — review before save is the
      trust boundary, and raw OCR text is never stored.
  - label: Cloud Without a Server
    title: Sync that fails honestly until a provider exists
    body: Sign-in, sync and shared spaces are built against a provider-independent
      contract and tested with test remotes. The release composition can only
      use an unconfigured remote that fails closed, so the app never reports a
      cloud success that did not happen, and local data keeps working exactly as
      before.
tech_tags:
  - tag: Flutter
  - tag: Riverpod
  - tag: GoRouter
  - tag: Drift / SQLite
  - tag: Tesseract OCR
  - tag: gen-l10n
links:
  live_url: "https://husseinmohamed99.github.io/apps/vaulta/"
---
