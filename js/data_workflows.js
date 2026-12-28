/* ==========================================================================
   MAKTAB PLAN - Interactive Story Pillars, Workflows, WhatsApp Bot & Mushaf
   Target: Jamia Al-Ehsan Madrasa Enterprise Blueprint (window.MAKTAB_WORKFLOWS)
   ========================================================================== */

window.MAKTAB_WORKFLOWS = {
  storyCards: [
    {
      id: "story_ecosystem",
      img: "assets/art/01_ecosystem_4_portals.jpg",
      tag: "4-Portal Ecosystem",
      title: "4 Connected Portals, Zero Student Phones",
      titleUr: "چار مربوط پورٹلز، طلبہ کے لیے زیرو موبائل",
      oneLiner: "Ustad, Parent, Muhtamim, and Admin stay synced in real time while students stay 100% focused on Quran and Ilm with no phone required.",
      oneLinerUr: "استاد، والدین، مہتمم اور ایڈمن ریئل ٹائم میں جڑے رہتے ہیں جبکہ طلبہ بغیر کسی موبائل کے مکمل توجہ قرآن و علم پر رکھتے ہیں۔",
      jumpTab: "portals",
      jumpPortal: "muhtamim",
      steps3: [
        "Ustad logs Sabaq and attendance in 10 seconds on a simple tablet or phone.",
        "Parents receive instant Urdu voice updates on WhatsApp without installing any app.",
        "Muhtamim and Admin see live Hifz, hostel headcount, and Zakat compliance in one view."
      ],
      steps3Ur: [
        "استاد صرف دس سیکنڈ میں سبق اور حاضری درج کرتے ہیں۔",
        "والدین کو بغیر کسی ایپ کے واٹس ایپ پر فوری اردو آڈیو پیغام ملتا ہے۔",
        "مہتمم اور ایڈمن ایک ہی اسکرین پر حفظ، ہاسٹل اور زکوٰۃ کی نگرانی کرتے ہیں۔"
      ]
    },
    {
      id: "story_hifz",
      img: "assets/art/02_hifz_fsrs_journey.jpg",
      tag: "Hifz & FSRS-6",
      title: "Smart Hifz: Sabaq, Sabqi, Manzil & FSRS-6",
      titleUr: "سمارٹ حفظ: سبق، سبقی، منزل اور FSRS-6",
      oneLiner: "Traditional three-tier Hifz tracking enhanced with FSRS-6 memory science so weak Paras and Mutashabihat are caught before they fade.",
      oneLinerUr: "روایتی سبق، سبقی اور منزل کے نظام کو جدید FSRS-6 یادداشت سائنس کے ساتھ جوڑا گیا ہے تاکہ کمزور پارے بھولنے سے پہلے دہرائے جا سکیں۔",
      jumpTab: "portals",
      jumpPortal: "ustad",
      steps3: [
        "Tap exact words on the digital Mushaf to pin Lahn, Harkat, or Mutashabihat mistakes.",
        "5-minute undo buffer lets Ustad fix accidental taps before locking the daily log.",
        "FSRS-6 schedules Manzil revision automatically based on each student's recall strength."
      ],
      steps3Ur: [
        "ڈیجیٹل مصحف پر لفظ کو چھو کر لحن، حرکت یا متشابہات کی غلطی نشان زد کریں۔",
        "پانچ منٹ کا ان ڈو بفر استاد کو ریکارڈ لاک ہونے سے پہلے تصحیح کا موقع دیتا ہے۔",
        "FSRS-6 ہر طالب علم کی یادداشت کے مطابق منزل دہرانے کا شیڈول خود بناتا ہے۔"
      ]
    },
    {
      id: "story_zakat",
      img: "assets/art/03_shariah_zakat_firewall.jpg",
      tag: "Hanafi Shariah Finance",
      title: "Unbreakable Hanafi Zakat Tamleek Firewall",
      titleUr: "ناقابلِ شکست حنفی زکوٰۃ تملیک فائر وال",
      oneLiner: "Database-level Shariah rules block Sayyid/Hashimi Zakat assignment, enforce Tamleek ownership, isolate Bank A, and lock Safeer cash receipts via SMS.",
      oneLinerUr: "ڈیٹا بیس کی سطح پر شرعی قوانین سادات کو زکوٰۃ سے روکتے ہیں، تملیک یقینی بناتے ہیں، بینک اے کو الگ رکھتے ہیں اور سفیر رسید ایس ایم ایس سے لاک کرتے ہیں۔",
      jumpTab: "portals",
      jumpPortal: "admin",
      steps3: [
        "System hard-blocks Zakat allocation to Sayyid students or non-Tamleek building costs.",
        "Zakat funds sit in isolated Bank A ledgers, strictly separate from Sadaqah and general fees.",
        "Safeer field receipts trigger an instant SMS serial code to the donor to stop tampering."
      ],
      steps3Ur: [
        "سسٹم سادات طلبہ یا تعمیراتی اخراجات پر زکوٰۃ خرچ ہونے سے سختی سے روکتا ہے۔",
        "زکوٰۃ کی رقم علیحدہ بینک اے کھاتے میں رہتی ہے، صدقات اور فیس سے بالکل الگ۔",
        "سفیر کی رسید کٹتے ہی عطیہ دہندہ کو فوری ایس ایم ایس سیریل کوڈ مل جاتا ہے۔"
      ]
    },
    {
      id: "story_hostel",
      img: "assets/art/04_hostel_matbakh_sync.jpg",
      tag: "Hostel & Matbakh",
      title: "Hostel Fire Muster, Gate OTP & Matbakh Sync",
      titleUr: "ہاسٹل فائر مسٹر، گیٹ او ٹی پی اور مطبخ سنک",
      oneLiner: "One verified Chhutti QR scan at the gate updates emergency fire headcount and recalculates kitchen rice and dal quantities automatically.",
      oneLinerUr: "گیٹ پر رخصت کیو آر اسکین ہوتے ہی ہنگامی حاضری اور مطبخ کے کھانے کی مقدار خودکار طور پر اپڈیٹ ہو جاتی ہے۔",
      jumpTab: "portals",
      jumpPortal: "admin",
      steps3: [
        "Parent approves leave via WhatsApp OTP and authorized guardian photo verification.",
        "Chowkidar scans Chhutti QR at the gate, dropping live Hostel Fire Muster count by 1.",
        "Matbakh dashboard syncs the exact headcount before cooking to eliminate food waste."
      ],
      steps3Ur: [
        "والدین واٹس ایپ او ٹی پی اور سرپرست کی تصویر کی تصدیق سے رخصت منظور کرتے ہیں۔",
        "چوکیدار گیٹ پر کیو آر اسکین کرتا ہے اور ہاسٹل کی موجودہ تعداد فوراً کم ہو جاتی ہے۔",
        "مطبخ کا ڈیش بورڈ پکائی سے پہلے درست تعداد دکھا کر کھانے کا ضیاع روکتا ہے۔"
      ]
    },
    {
      id: "story_voice",
      img: "assets/art/05_voice_whatsapp_ux.jpg",
      tag: "Voice & WhatsApp Bot",
      title: "64dp Urdu Voice-to-Sabaq & 2-Way WhatsApp Bot",
      titleUr: "بڑے بٹن، اردو وائس سبق اور دو طرفہ واٹس ایپ بوٹ",
      oneLiner: "Designed for senior Asatiza and low-literacy parents with giant 64dp touch buttons, spoken Urdu input, and 1-to-5 WhatsApp replies.",
      oneLinerUr: "بزرگ اساتذہ اور سادہ لوح والدین کے لیے 64dp بڑے بٹن، اردو آواز سے اندراج اور 1 تا 5 واٹس ایپ جوابات کا آسان نظام۔",
      jumpTab: "portals",
      jumpPortal: "parent",
      steps3: [
        "Ustad taps a 64dp mic button and speaks in Urdu: 'Bilal Para 29 Mulk Ayat 1 to 10 Pass'.",
        "Parent receives a warm Urdu audio summary directly inside WhatsApp with menu 1 to 5.",
        "Replying '1' sends an instant green Sun Liya tick back to Ustad's attendance list."
      ],
      steps3Ur: [
        "استاد بڑا مائیک بٹن دبا کر اردو میں بولتے ہیں اور سبق خود درج ہو جاتا ہے۔",
        "والدین کو واٹس ایپ میں اردو آڈیو خلاصہ اور 1 تا 5 آسان مینیو ملتا ہے۔",
        "'1' لکھ کر جواب دینے پر استاد کی فہرست میں سبز سن لیا نشان لگ جاتا ہے۔"
      ]
    },
    {
      id: "story_purdah",
      img: "assets/art/06_purdah_safety_library.jpg",
      tag: "Purdah & Safeguarding",
      title: "Niswan Purdah Shield, Safeguarding & 3-Way Clearance",
      titleUr: "شعبہ نسواں پردہ شیلڈ، تحفظ اور تین طرفہ کلیئرنس",
      oneLiner: "Strict column-level database masking protects female students, mother-only audio routing respects Purdah, and Sha'ban clearance verifies OBv3 QR Sanads.",
      oneLinerUr: "ڈیٹا بیس ماسکنگ طالبات کی مکمل حفاظت کرتی ہے، آڈیو صرف والدہ تک پہنچتا ہے اور شعبان کلیئرنس کے بعد کیو آر سند جاری ہوتی ہے۔",
      jumpTab: "portals",
      jumpPortal: "muhtamim",
      steps3: [
        "Database RLS masks Niswan photos, voice logs, and contact numbers from all male staff.",
        "Ustaza voice feedback routes exclusively to the verified mother's WhatsApp number.",
        "Sha'ban 3-way clearance (Library, Hostel, Accounts) unlocks Blind Mumtahin exam and QR Sanad."
      ],
      steps3Ur: [
        "ڈیٹا بیس سیکیورٹی طالبات کی تصاویر، آواز اور نمبر تمام مرد عملے سے مکمل چھپا دیتی ہے۔",
        "استاذہ کے صوتی پیغامات صرف تصدیق شدہ والدہ کے واٹس ایپ پر جاتے ہیں۔",
        "لائبریری، ہاسٹل اور اکاؤنٹس کلیئرنس کے بعد خفیہ امتحان اور کیو آر سند جاری ہوتی ہے۔"
      ]
    }
  ],

  workflows: [
    {
      id: "wf_hifz",
      title: "Daily Hifz Sabaq -> 5-Min Undo -> FSRS-6 -> Parent Urdu Audio",
      titleUr: "روزانہ حفظ سبق سے والدین کو اردو آڈیو پیغام تک",
      steps: [
        {
          stepNum: 1,
          actor: "Ustad (Hifz Teacher)",
          actorBadge: "USTAD PORTAL",
          title: "Log Sabaq, Sabqi & Manzil via 64dp Urdu Voice or Mushaf Tap",
          titleUr: "64dp اردو آواز یا مصحف ٹیپ سے سبق، سبقی اور منزل کا اندراج",
          plainWhat: "Ustad taps Bilal's card, speaks the daily Sabaq in Urdu or taps mistake words directly on Surah Al-Mulk, and hits Save.",
          plainWhatUr: "استاد بلال کا کارڈ کھول کر اردو میں سبق بولتے ہیں یا مصحف پر غلط لفظ کو چھو کر محفوظ کرتے ہیں۔",
          fieldsUsed: [
            "hifz_logs.student_id",
            "hifz_logs.sabaq_surah_ayah",
            "hifz_logs.sabqi_grade",
            "hifz_logs.manzil_juz",
            "hifz_logs.mushaf_mistake_pins"
          ],
          systemRule: "Offline-first IndexedDB queue accepts entry even with zero Wi-Fi and syncs once signal returns.",
          outcome: "Draft Hifz record created with timestamp and mistake coordinates pinned to the Mushaf."
        },
        {
          stepNum: 2,
          actor: "System Grace Buffer",
          actorBadge: "UNDO ENGINE",
          title: "5-Minute Undo Window Before Permanent Lock",
          titleUr: "مستقل لاک سے پہلے پانچ منٹ کا ان ڈو بفر",
          plainWhat: "If Ustad accidentally tapped the wrong student or wrong Ayah number, a bright 5-minute Undo banner allows instant one-tap correction.",
          plainWhatUr: "اگر غلطی سے کسی اور طالب علم یا غلط آیت کا اندراج ہو جائے تو پانچ منٹ کے اندر ایک کلک پر درست کیا جا سکتا ہے۔",
          fieldsUsed: [
            "hifz_logs.log_status",
            "hifz_logs.undo_expires_at",
            "hifz_logs.locked_at",
            "audit_logs.edit_reason"
          ],
          systemRule: "WhatsApp dispatch is held for 300 seconds so parents never receive an accidental or duplicate mistake alert.",
          outcome: "After 5 minutes, log transitions from DRAFT to LOCKED and triggers downstream engines."
        },
        {
          stepNum: 3,
          actor: "FSRS-6 Memory Engine",
          actorBadge: "AI SCHEDULER",
          title: "Recalculate Retention Stability & Flag Weak Paras",
          titleUr: "یادداشت کی مضبوطی کا حساب اور کمزور پاروں کی نشاندہی",
          plainWhat: "FSRS-6 reads today's Lahn and Mutashabihat count to update how strongly Bilal remembers Para 29 and sets the exact next Manzil date.",
          plainWhatUr: "FSRS-6 آج کی غلطیوں کے مطابق پارہ 29 کی پختگی کا اندازہ لگاتا ہے اور اگلی منزل کی تاریخ طے کرتا ہے۔",
          fieldsUsed: [
            "fsrs_cards.juz_number",
            "fsrs_cards.stability_days",
            "fsrs_cards.difficulty_score",
            "fsrs_cards.next_review_date",
            "fsrs_cards.weak_ayah_flags"
          ],
          systemRule: "Any Juz dropping below 85% predicted recall is automatically prioritized into tomorrow's Manzil queue.",
          outcome: "Personalized revision schedule updated; Ustad sees amber alert badge on weak Mutashabihat."
        },
        {
          stepNum: 4,
          actor: "Urdu Audio & WhatsApp Gateway",
          actorBadge: "2-WAY BOT",
          title: "Generate Urdu Voice Summary & Send to Parent WhatsApp",
          titleUr: "اردو صوتی خلاصہ تیار کر کے والدین کو واٹس ایپ بھیجنا",
          plainWhat: "System renders a clear 18-second Urdu voice note summarizing Bilal's Sabaq and sends it on WhatsApp with simple numeric reply options 1 to 5.",
          plainWhatUr: "سسٹم بلال کے سبق کا اٹھارہ سیکنڈ کا صاف اردو آڈیو پیغام بنا کر 1 تا 5 مینیو کے ساتھ واٹس ایپ پر بھیجتا ہے۔",
          fieldsUsed: [
            "parents.whatsapp_e164",
            "wa_outbox.audio_note_url",
            "wa_outbox.template_id",
            "wa_outbox.delivery_status"
          ],
          systemRule: "Zero app install needed for parents; audio plays inside native WhatsApp even on 2G/3G networks.",
          outcome: "Parent listens to Bilal's progress in warm Urdu and sees quick reply prompt."
        },
        {
          stepNum: 5,
          actor: "Parent & Ustad Loop",
          actorBadge: "CLOSED LOOP",
          title: "Parent Replies '1' (Sun Liya) -> Green Tick Syncs to Ustad",
          titleUr: "والدین کا '1' (سن لیا) جواب اور استاد کے پاس سبز نشان",
          plainWhat: "Father replies '1' on WhatsApp; Ustad's roster immediately shows a green Sun Liya tick next to Bilal, proving home follow-up happened.",
          plainWhatUr: "والد کے '1' لکھتے ہی استاد کی فہرست میں بلال کے نام کے آگے سبز سن لیا نشان آ جاتا ہے۔",
          fieldsUsed: [
            "wa_inbox.reply_digit",
            "hifz_logs.parent_ack_at",
            "hifz_logs.parent_ack_status",
            "muhtamim_kpi.parent_engagement_pct"
          ],
          systemRule: "Three consecutive unacknowledged alerts escalate politely to the class supervisor for a wellness call.",
          outcome: "Parent-Ustad accountability loop closes with zero paper diaries lost."
        }
      ]
    },
    {
      id: "wf_zakat",
      title: "Zakat Donation -> Sayyid Block & Tamleek -> Bank A -> Safeer SMS Lock",
      titleUr: "زکوٰۃ عطیہ، تملیک فائر وال اور سفیر تحفظ",
      steps: [
        {
          stepNum: 1,
          actor: "Donor / Safeer (Collector)",
          actorBadge: "COLLECTION",
          title: "Record Zakat Receipt via UPI, Counter, or Safeer App",
          titleUr: "یو پی آئی، کاؤنٹر یا سفیر ایپ پر زکوٰۃ رسید کا اندراج",
          plainWhat: "Donor gives Rs. 15,000 earmarked strictly as Zakat; system tags the transaction as ZAKAT before a single rupee touches any ledger.",
          plainWhatUr: "عطیہ دہندہ پندرہ ہزار روپے زکوٰۃ کی مد میں دیتے ہیں اور سسٹم فوراً اس رقم پر زکوٰۃ کا لیبل لگا دیتا ہے۔",
          fieldsUsed: [
            "donations.donation_id",
            "donations.fund_type",
            "donations.amount_inr",
            "donations.donor_mobile",
            "donations.safeer_id"
          ],
          systemRule: "Once fund_type is saved as ZAKAT, no user (not even Admin) can reclassify it to General or Construction.",
          outcome: "Immutable donation row created with sequential Shariah receipt number."
        },
        {
          stepNum: 2,
          actor: "Hanafi Tamleek Firewall",
          actorBadge: "SHARIAH ENGINE",
          title: "Hard-Block Sayyid/Hashimi & Enforce Tamleek Ownership",
          titleUr: "سادات کے لیے زکوٰۃ بلاک اور تملیک کی لازمی شرط",
          plainWhat: "When allocating aid to a student, the database checks Nasab (Sayyid/Hashimi flag), Nisab poverty status, and signed Guardian Wakalah form.",
          plainWhatUr: "طالب علم کو امداد دیتے وقت ڈیٹا بیس خودکار طور پر سادات ہونے، مستحق ہونے اور سرپرست کے وکالت نامے کی جانچ کرتا ہے۔",
          fieldsUsed: [
            "students.is_sayyid_hashimi",
            "students.zakat_eligible_verified",
            "tamleek_forms.wakalah_signed_at",
            "zakat_allocations.firewall_verdict"
          ],
          systemRule: "PostgreSQL CHECK constraint rejects any Zakat insert where is_sayyid_hashimi = true or wakalah_signed_at IS NULL.",
          outcome: "Sayyid students are automatically routed to Sadaqah/Lillah scholarships; Zakat stays 100% Hanafi-valid."
        },
        {
          stepNum: 3,
          actor: "Bank A Segregated Ledger",
          actorBadge: "FUND ISOLATION",
          title: "Isolate Cash in Dedicated Bank A Zakat Account",
          titleUr: "رقم کو علیحدہ بینک اے زکوٰۃ کھاتے میں محفوظ رکھنا",
          plainWhat: "Zakat funds flow exclusively into Bank A and can only pay direct Tamleek student stipends, food, books, or clothing - never bricks, bills, or salaries.",
          plainWhatUr: "زکوٰۃ کی رقم صرف بینک اے میں جاتی ہے اور صرف مستحق طلبہ کی تملیک، خوراک اور کتب پر خرچ ہو سکتی ہے، عمارت یا تنخواہ پر نہیں۔",
          fieldsUsed: [
            "ledger_entries.bank_bucket",
            "ledger_entries.expense_category",
            "ledger_entries.debit_inr",
            "ledger_entries.credit_inr"
          ],
          systemRule: "Expense categories BUILDING, ELECTRICITY, and STAFF_SALARY are hard-blocked at SQL trigger level on BANK_A.",
          outcome: "Zero co-mingling between Zakat, Sadaqah, Waqf, and General Fee balances."
        },
        {
          stepNum: 4,
          actor: "Safeer Anti-Fraud SMS Lock",
          actorBadge: "FRAUD SHIELD",
          title: "Send Instant Serial SMS & GPS Stamp to Donor",
          titleUr: "عطیہ دہندہ کو فوری سیریل ایس ایم ایس اور جی پی ایس تصدیق",
          plainWhat: "Within 3 seconds of a Safeer issuing a receipt in the field, the donor receives an official Jamia SMS stating the exact amount and receipt serial.",
          plainWhatUr: "سفیر کے رسید کاٹنے کے تین سیکنڈ کے اندر عطیہ دہندہ کو جامعہ کی جانب سے درست رقم اور سیریل نمبر کا ایس ایم ایس ملتا ہے۔",
          fieldsUsed: [
            "safeer_receipts.receipt_serial",
            "safeer_receipts.sms_sent_at",
            "safeer_receipts.gps_coords",
            "safeer_receipts.cash_deposited_at"
          ],
          systemRule: "Safeer cannot issue more than 10 offline receipts without syncing cash tally; voided receipts require Muhtamim OTP.",
          outcome: "Eliminates fake duplicate receipt books and builds 100% donor trust."
        },
        {
          stepNum: 5,
          actor: "Mufti & Muhtamim Audit",
          actorBadge: "AUDIT TRAIL",
          title: "Seal Tamleek Handover Proof with Mufti Sign-Off",
          titleUr: "تملیک کی رسید اور مفتی صاحب کی توثیق کا مکمل ریکارڈ",
          plainWhat: "Guardian confirms Tamleek receipt via OTP or thumbprint voucher, producing a one-click Ramadan audit report for Mufti and donors.",
          plainWhatUr: "سرپرست او ٹی پی یا رسید سے تملیک کی تصدیق کرتا ہے جس سے مفتی صاحب اور عطیہ دہندگان کے لیے مکمل آڈٹ رپورٹ تیار ہو جاتی ہے۔",
          fieldsUsed: [
            "tamleek_vouchers.voucher_id",
            "tamleek_vouchers.guardian_otp_verified",
            "tamleek_vouchers.mufti_approved_by",
            "tamleek_vouchers.audit_sha256"
          ],
          systemRule: "Append-only cryptographic hash chain prevents retroactive editing of closed Ramadan Zakat statements.",
          outcome: "Complete Hanafi Zakat audit ready anytime in 1 click."
        }
      ]
    },
    {
      id: "wf_hostel",
      title: "Hostel Chhutti OTP -> Gate QR Scan -> Fire Muster (-1) -> Matbakh Meal Sync",
      titleUr: "ہاسٹل رخصت او ٹی پی، گیٹ اسکین اور مطبخ سنک",
      steps: [
        {
          stepNum: 1,
          actor: "Parent (WhatsApp / Portal)",
          actorBadge: "PARENT AUTH",
          title: "Request Chhutti & Verify Guardian OTP",
          titleUr: "رخصت کی درخواست اور سرپرست او ٹی پی کی تصدیق",
          plainWhat: "Bilal's father replies '2' on WhatsApp to request Friday-to-Sunday leave and enters the 6-digit OTP naming Uncle Tariq as the pickup guardian.",
          plainWhatUr: "بلال کے والد واٹس ایپ پر '2' لکھ کر جمعہ تا اتوار رخصت مانگتے ہیں اور چھ ہندسوں کے او ٹی پی سے لینے آنے والے سرپرست کی تصدیق کرتے ہیں۔",
          fieldsUsed: [
            "hostel_leaves.leave_id",
            "hostel_leaves.student_id",
            "hostel_leaves.parent_otp_verified",
            "hostel_leaves.authorized_pickup_id",
            "hostel_leaves.return_due_at"
          ],
          systemRule: "Leave request cannot proceed unless the pickup guardian is pre-registered with verified ID photo on file.",
          outcome: "Verified leave request appears in Hostel Warden's approval queue."
        },
        {
          stepNum: 2,
          actor: "Hostel Warden",
          actorBadge: "WARDEN CHECK",
          title: "Approve Leave & Issue Time-Bound Chhutti QR Pass",
          titleUr: "وارڈن کی منظوری اور محدود وقت کا رخصت کیو آر پاس",
          plainWhat: "Warden checks that Bilal completed today's Sabaq, visually matches Uncle Tariq's ID photo, and taps Approve to issue a single-use QR exit pass.",
          plainWhatUr: "وارڈن آج کا سبق مکمل ہونے اور سرپرست کی تصویر کی تصدیق کر کے ایک بار استعمال ہونے والا کیو آر پاس جاری کرتا ہے۔",
          fieldsUsed: [
            "hostel_leaves.warden_id",
            "hostel_leaves.approved_at",
            "hostel_leaves.qr_token_hash",
            "hostel_leaves.qr_expires_at"
          ],
          systemRule: "Chhutti QR expires automatically after 4 hours if unused and cannot be reused after exit scan.",
          outcome: "Signed Chhutti QR pass ready for main gate checkout."
        },
        {
          stepNum: 3,
          actor: "Gate Chowkidar",
          actorBadge: "GATE SECURITY",
          title: "Scan Student ID + Chhutti QR at Main Gate",
          titleUr: "مین گیٹ پر طالب علم کارڈ اور رخصت کیو آر اسکین",
          plainWhat: "Chowkidar scans the QR pass on his rugged gate tablet, sees Bilal's and Uncle Tariq's photos side by side, and taps Confirm Exit.",
          plainWhatUr: "چوکیدار گیٹ ٹیبلیٹ پر کیو آر اسکین کر کے بلال اور سرپرست کی تصاویر ملا کر روانگی کی تصدیق کرتا ہے۔",
          fieldsUsed: [
            "gate_logs.gate_event_id",
            "gate_logs.direction",
            "gate_logs.scanned_at",
            "gate_logs.chowkidar_id"
          ],
          systemRule: "Gate exit instantly fires an SMS and WhatsApp timestamp alert to the father: 'Bilal exited Gate 1 with Uncle Tariq at 2:15 PM.'",
          outcome: "Safe, verified handoff logged with zero unrecorded departures."
        },
        {
          stepNum: 4,
          actor: "Live Fire Muster Board",
          actorBadge: "SAFETY MUSTER",
          title: "Decrement On-Campus Fire Muster Headcount (-1)",
          titleUr: "ہاسٹل فائر مسٹر میں موجود طلبہ کی تعداد فوراً کم ہونا",
          plainWhat: "The emergency Hostel Fire Muster instantly updates Room 14 from 8/8 to 7/8 present and campus headcount from 420 to 419.",
          plainWhatUr: "ہنگامی فائر مسٹر بورڈ پر کمرہ 14 اور مجموعی ہاسٹل حاضری فوراً 420 سے 419 ہو جاتی ہے۔",
          fieldsUsed: [
            "hostel_occupancy.room_id",
            "hostel_occupancy.is_on_campus",
            "fire_muster_live.total_present",
            "fire_muster_live.on_leave_count"
          ],
          systemRule: "Fire Muster stays cached offline on Warden and Muhtamim phones so emergency roll call works even during power/internet outage.",
          outcome: "100% accurate live headcount for night roll call and emergency safety."
        },
        {
          stepNum: 5,
          actor: "Matbakh (Kitchen) Engine",
          actorBadge: "MATBAKH SYNC",
          title: "Recalculate Dinner & Next-Day Ration Quantities",
          titleUr: "مطبخ کے کھانے اور راشن کی درست مقدار کا خودکار حساب",
          plainWhat: "Matbakh screen drops tonight's dinner plates by 1 and recalculates exact kg of rice, dal, and flour before the 4:00 PM cooking cutoff.",
          plainWhatUr: "مطبخ اسکرین پر رات کے کھانے کی تعداد ایک کم ہو جاتی ہے اور چار بجے پکائی سے پہلے چاول، دال اور آٹے کا درست وزن اپڈیٹ ہو جاتا ہے۔",
          fieldsUsed: [
            "matbakh_meals.meal_date",
            "matbakh_meals.meal_slot",
            "matbakh_meals.active_diners",
            "matbakh_meals.ration_calc_json"
          ],
          systemRule: "Leave scans before meal cutoff auto-adjust rations; students returning early scan back in to re-add their meal slot.",
          outcome: "Saves thousands of rupees monthly and respects the Sunnah of zero food waste."
        }
      ]
    },
    {
      id: "wf_purdah",
      title: "Niswan Purdah Firewall -> DB Column Mask -> Mother-Only Audio Routing",
      titleUr: "شعبہ نسواں پردہ فائر وال اور والدہ تک آڈیو",
      steps: [
        {
          stepNum: 1,
          actor: "Niswan Admission Desk",
          actorBadge: "NISWAN WING",
          title: "Tag Student Inside Isolated Shoba-e-Niswan Partition",
          titleUr: "طالبہ کو علیحدہ شعبہ نسواں پارٹیشن میں محفوظ کرنا",
          plainWhat: "When Ayesha enrolls in Shoba-e-Niswan, her record is tagged with PURDAH_STRICT and assigned exclusively to a female Ustaza and female hostel supervisor.",
          plainWhatUr: "عائشہ کے شعبہ نسواں میں داخلے پر اس کا ریکارڈ سخت پردہ شیلڈ میں رکھا جاتا ہے اور صرف استاذہ اور خاتون نگران سے جوڑا جاتا ہے۔",
          fieldsUsed: [
            "students.campus_wing",
            "students.purdah_shield_level",
            "students.assigned_ustaza_id",
            "students.hostel_wing_gender"
          ],
          systemRule: "System blocks assigning any male teacher, male warden, or male exam invigilator to a NISWAN record.",
          outcome: "Structural separation enforced from day one of admission."
        },
        {
          stepNum: 2,
          actor: "Database RLS & Column Mask",
          actorBadge: "DB FIREWALL",
          title: "Mask Photos, Voice Notes & Numbers From Male Accounts",
          titleUr: "تصاویر، آواز اور ذاتی نمبر مرد عملے سے ڈیٹا بیس میں چھپانا",
          plainWhat: "If a male Accountant or IT Admin opens a fee report, Ayesha's photo, voice logs, and personal details render as masked placeholders while only her Roll ID and fee balance appear.",
          plainWhatUr: "اگر کوئی مرد اکاؤنٹنٹ فیس رپورٹ کھولے تو طالبہ کی تصویر، آواز اور ذاتی تفصیلات چھپی رہتی ہیں اور صرف رول نمبر اور فیس نظر آتی ہے۔",
          fieldsUsed: [
            "users.staff_gender",
            "rls_policies.niswan_mask_rule",
            "students.photo_blob_masked",
            "hifz_audio.voice_url_masked"
          ],
          systemRule: "PostgreSQL Row-Level Security + dynamic column masking strips sensitive fields before JSON ever leaves the server.",
          outcome: "Zero accidental exposure of female student media, even in admin tables or exports."
        },
        {
          stepNum: 3,
          actor: "Ustaza (Female Teacher)",
          actorBadge: "USTAZA PORTAL",
          title: "Record Daily Sabaq & Private Tajweed Voice Note",
          titleUr: "روزانہ سبق اور تجوید کا صوتی پیغام محفوظ کرنا",
          plainWhat: "Ustaza records a 20-second Tajweed tip in Urdu for Ayesha inside the encrypted Niswan audio vault.",
          plainWhatUr: "استاذہ عائشہ کے لیے تجوید کی رہنمائی کا بیس سیکنڈ کا اردو آڈیو پیغام خفیہ نسواں والٹ میں ریکارڈ کرتی ہیں۔",
          fieldsUsed: [
            "niswan_hifz_logs.log_id",
            "niswan_hifz_logs.ustaza_audio_key",
            "niswan_hifz_logs.encryption_scope",
            "niswan_hifz_logs.male_viewable"
          ],
          systemRule: "Niswan voice files use signed 24-hour single-recipient URLs and have male_viewable permanently hardcoded to FALSE.",
          outcome: "Ustaza feedback stays private, dignified, and strictly inside Shariah Purdah bounds."
        },
        {
          stepNum: 4,
          actor: "Mother-Only Audio Router",
          actorBadge: "PURDAH ROUTER",
          title: "Route Ustaza Voice Note Exclusively to Mother's WhatsApp",
          titleUr: "استاذہ کا صوتی پیغام صرف والدہ کے واٹس ایپ پر بھیجنا",
          plainWhat: "Ustaza's human voice note is sent strictly to Ayesha's verified mother's WhatsApp; if the father is primary contact, he receives a clean text-only summary instead.",
          plainWhatUr: "استاذہ کی آواز صرف والدہ کے تصدیق شدہ واٹس ایپ پر بھیجی جاتی ہے، جبکہ والد کو صرف تحریری خلاصہ موصول ہوتا ہے۔",
          fieldsUsed: [
            "parents.mother_whatsapp_e164",
            "parents.father_whatsapp_e164",
            "wa_router.voice_allowed_gender",
            "wa_router.fallback_mode"
          ],
          systemRule: "If mother_whatsapp_e164 is absent, router auto-converts the update to text-only and never forwards Ustaza voice to a male number.",
          outcome: "100% Purdah-compliant parent communication without losing teaching quality."
        },
        {
          stepNum: 5,
          actor: "Safeguarding & Audit Shield",
          actorBadge: "ZERO-LEAK AUDIT",
          title: "Log Every Access & Alert Muhtamim on Unauthorized Attempt",
          titleUr: "ہر رسائی کا ریکارڈ اور غیر مجاز کوشش پر فوری الرٹ",
          plainWhat: "Every query touching Niswan records is logged; any attempt to bypass masking or export Niswan media triggers an immediate red safeguarding alert to the Muhtamim and Head Ustaza.",
          plainWhatUr: "شعبہ نسواں کے ڈیٹا تک ہر رسائی ریکارڈ ہوتی ہے اور کسی بھی غیر مجاز کوشش پر مہتمم اور صدر استاذہ کو فوری الرٹ چلا جاتا ہے۔",
          fieldsUsed: [
            "safeguarding_audit.event_id",
            "safeguarding_audit.actor_user_id",
            "safeguarding_audit.blocked_columns",
            "safeguarding_audit.alert_escalated"
          ],
          systemRule: "Zero bulk media export allowed from Niswan partition; Head Ustaza holds sole co-approval key.",
          outcome: "Complete institutional peace of mind for families enrolling daughters."
        }
      ]
    },
    {
      id: "wf_sanad",
      title: "Sha'ban 3-Way Clearance -> Blind Mumtahin -> QR Verified Sanad (OBv3)",
      titleUr: "شعبان کلیئرنس، خفیہ ممتحن اور کیو آر سند",
      steps: [
        {
          stepNum: 1,
          actor: "Library, Hostel & Accounts",
          actorBadge: "3-WAY CLEARANCE",
          title: "Verify Sha'ban 3-Way Clearance Before Annual Exam",
          titleUr: "سالانہ امتحان سے پہلے لائبریری، ہاسٹل اور فیس کلیئرنس",
          plainWhat: "Before Sha'ban annual exams, the system checks three green boxes: all Kutub Khana books returned, hostel bed/locker inspected, and fee/canteen dues settled or Zakat-waived.",
          plainWhatUr: "شعبان کے سالانہ امتحان سے پہلے سسٹم تینوں شعبوں کی تصدیق کرتا ہے: کتب خانے کی کتب واپسی، ہاسٹل سامان اور فیس یا کینٹین حساب۔",
          fieldsUsed: [
            "shaban_clearance.student_id",
            "shaban_clearance.library_cleared",
            "shaban_clearance.hostel_cleared",
            "shaban_clearance.accounts_cleared"
          ],
          systemRule: "Exam hall ticket generates automatically the instant all 3 department clearances turn green.",
          outcome: "Zero lost library Kitabs and stress-free Sha'ban exam prep."
        },
        {
          stepNum: 2,
          actor: "Blind Exam Allocator",
          actorBadge: "BLIND MUMTAHIN",
          title: "Assign Anonymous Roll Token to External Mumtahin",
          titleUr: "خارجی ممتحن کو خفیہ رول ٹوکن کی تفویض",
          plainWhat: "External examiner (Mumtahin) sees only anonymous token 'HIFZ-29-047' and random Juz prompts, hiding student name, family, and Ustad name to guarantee pure fairness.",
          plainWhatUr: "خارجی ممتحن کو طالب علم کا نام یا استاد کا نام دکھائے بغیر صرف خفیہ کوڈ 'HIFZ-29-047' اور قرعہ اندازی کے پارے دکھائے جاتے ہیں۔",
          fieldsUsed: [
            "exam_sessions.session_id",
            "exam_sessions.blind_roll_token",
            "exam_sessions.mumtahin_id",
            "exam_sessions.drawn_juz_list"
          ],
          systemRule: "Identity mapping stays encrypted until all Mumtahin scores are finalized and locked.",
          outcome: "100% bias-free oral examination worthy of classical Deoband/Nadwa standards."
        },
        {
          stepNum: 3,
          actor: "Mumtahin Scoring Pad",
          actorBadge: "ORAL RUBRIC",
          title: "Score Hifz Accuracy, Tajweed Makharij & Mutashabihat",
          titleUr: "حفظ کی پختگی، تجوید مخارج اور متشابہات کی نمبرنگ",
          plainWhat: "Mumtahin taps weighted rubric sliders for Hifz recall (60%), Tajweed and Makharij (25%), and Mutashabihat precision (15%), then locks the result.",
          plainWhatUr: "ممتحن حفظ کی پختگی (60%)، تجوید و مخارج (25%) اور متشابہات (15%) کے نمبر درج کر کے نتیجہ لاک کرتے ہیں۔",
          fieldsUsed: [
            "exam_scores.hifz_pct",
            "exam_scores.tajweed_pct",
            "exam_scores.mutashabihat_pct",
            "exam_scores.grade_tier"
          ],
          systemRule: "Scores >= 90% earn Mumtaz (Distinction); any student below 70% gets an automatic FSRS-6 30-day revision plan.",
          outcome: "Objective, transparent marks unsealed into the student's permanent transcript."
        },
        {
          stepNum: 4,
          actor: "Muhtamim & Nazim-e-Talimat",
          actorBadge: "DUAL SIGN-OFF",
          title: "Dual Digital Approval Locks Dastarbandi Sanad",
          titleUr: "مہتمم اور ناظمِ تعلیمات کی دوہری منظوری سے سند لاک",
          plainWhat: "Both the Muhtamim and Nazim-e-Talimat review the final merit list and sign with 2FA PIN, authorizing official Sanad issuance for Dastarbandi.",
          plainWhatUr: "مہتمم اور ناظمِ تعلیمات حتمی فہرست دیکھ کر دوہری ڈیجیٹل تصدیق کرتے ہیں جس سے دستار بندی کی سند کی منظوری ملتی ہے۔",
          fieldsUsed: [
            "sanads.sanad_serial_no",
            "sanads.muhtamim_sign_hash",
            "sanads.nazim_sign_hash",
            "sanads.hijri_issue_date"
          ],
          systemRule: "Neither role can unilaterally issue a Sanad; both cryptographic approvals are mandatory.",
          outcome: "Tamper-proof graduation record permanently bound to Jamia Al-Ehsan's registry."
        },
        {
          stepNum: 5,
          actor: "OBv3 QR Verifier",
          actorBadge: "QR SANAD (OBv3)",
          title: "Issue Open Badges v3 Cryptographic QR Sanad",
          titleUr: "عالمی معیار کی اوپن بیج کیو آر تصدیق شدہ سند کا اجراء",
          plainWhat: "Printed Sanad and PDF carry a signed Open Badges v3 QR code; any university or masjid worldwide can scan it to verify Bilal's Hifz Sanad in 1 second.",
          plainWhatUr: "پرنٹ سند اور پی ڈی ایف پر کیو آر کوڈ موجود ہوتا ہے جسے دنیا بھر کی کوئی بھی یونیورسٹی یا مسجد ایک سیکنڈ میں تصدیق کر سکتی ہے۔",
          fieldsUsed: [
            "sanads.obv3_credential_id",
            "sanads.ed25519_signature",
            "sanads.public_verify_url",
            "sanads.revocation_status"
          ],
          systemRule: "Public verification endpoint confirms authenticity without exposing private family phone numbers or Niswan photos.",
          outcome: "Fake certificates become impossible and graduates carry globally verifiable credentials."
        }
      ]
    }
  ],

  whatsappBotReplies: {
    "1": {
      label: "1 - Sun Liya (Acknowledge)",
      userMsg: "1",
      botReply: "JazakAllah Khair! Acknowledgment recorded for Bilal Ahmad (Para 29, Surah Al-Mulk 67:1-10 - Mumtaz). Ustad Qari Abdul Rahman now sees your green Sun Liya tick.",
      botReplyUr: "جزاک اللہ خیر! بلال احمد (پارہ 29، سورۃ الملک آیات 1 تا 10 - ممتاز) کی رپورٹ سننے کی تصدیق ہو گئی ہے۔ استاد قاری عبدالرحمٰن کے پاس سبز نشان لگ گیا ہے۔",
      systemEffect: "Ustad sees green 'Sun Liya' tick next to Bilal's name; closes parent engagement loop and updates Muhtamim weekly engagement KPI."
    },
    "2": {
      label: "2 - Approve Chhutti OTP",
      userMsg: "2",
      botReply: "Chhutti OTP Sent: Your 6-digit verification code for Bilal's Friday-Sunday leave (Pickup: Uncle Tariq) is 482916. Share this with Hostel Warden only if you approve.",
      botReplyUr: "رخصت او ٹی پی: بلال کی جمعہ تا اتوار رخصت (سرپرست: چچا طارق) کا کوڈ 482916 ہے۔ صرف منظوری کی صورت میں ہاسٹل وارڈن کو بتائیں۔",
      systemEffect: "Unlocks Warden Chhutti QR pass; once Chowkidar scans at Gate 1, Hostel Fire Muster drops (-1) and Matbakh dinner count syncs automatically."
    },
    "3": {
      label: "3 - Play Urdu Audio Summary",
      userMsg: "3",
      botReply: "[Voice Note 0:18 - Urdu] Assalamu Alaikum! Aaj Bilal ne Surah Al-Mulk ki aayaat 1 se 10 sunayin. Sabaq: Pass (1 minor Harkat note on 'Al-Mawta'). Sabqi: Strong. Manzil: Para 28 complete.",
      botReplyUr: "[آڈیو پیغام 0:18 - اردو] السلام علیکم! آج بلال نے سورۃ الملک کی آیات 1 تا 10 سنائیں۔ سبق: پاس ('الْمَوْتَ' پر معمولی حرکت کی نشاندہی)۔ سبقی: بہترین۔ منزل: پارہ 28 مکمل۔",
      systemEffect: "Re-sends low-bandwidth 18KB Opus Urdu voice note via WhatsApp; accessible for parents who prefer listening over reading."
    },
    "4": {
      label: "4 - Pay Fee / Canteen UPI",
      userMsg: "4",
      botReply: "Bilal Ahmad (Roll #H-104) Dues: Monthly Hostel Fee Rs. 2,500 + Canteen Top-Up Rs. 500 = Rs. 3,000. Tap verified Jamia General Account UPI link (strictly separate from Bank A Zakat). Instant receipt auto-sent.",
      botReplyUr: "بلال احمد (رول نمبر H-104) واجبات: ماہانہ ہاسٹل فیس 2,500 روپے + کینٹین 500 روپے = کل 3,000 روپے۔ جامعہ کے تصدیق شدہ جنرل اکاؤنٹ یو پی آئی لنک پر ادائیگی کریں، رسید فوراً مل جائے گی۔",
      systemEffect: "Generates signed UPI intent into General Bank B ledger (never Zakat Bank A); auto-clears dues and updates Sha'ban 3-way clearance."
    },
    "5": {
      label: "5 - Request Ustad Callback",
      userMsg: "5",
      botReply: "Callback Requested! Qari Abdul Rahman has been notified to call you during Parent Office Hours (Asr to Maghrib, 5:15 PM - 6:00 PM) so class teaching is never interrupted.",
      botReplyUr: "کال بیک درخواست موصول ہو گئی! قاری عبدالرحمٰن کو اطلاع دے دی گئی ہے، وہ عصر تا مغرب (5:15 تا 6:00 بجے) والدین کے مقررہ وقت میں آپ سے رابطہ کریں گے۔",
      systemEffect: "Creates a polite callback ticket in Ustad Portal scheduled after class hours; keeps Ustad's personal phone number private."
    }
  },

  mushafSampleAyahs: [
    { id: "w_01", ayahRef: "0:0", arabic: "بِسْمِ", translit: "Bismi", defaultTag: null },
    { id: "w_02", ayahRef: "0:0", arabic: "اللّٰهِ", translit: "Allahi", defaultTag: null },
    { id: "w_03", ayahRef: "0:0", arabic: "الرَّحْمٰنِ", translit: "Ar-Rahmani", defaultTag: null },
    { id: "w_04", ayahRef: "0:0", arabic: "الرَّحِیْمِ", translit: "Ar-Rahimi", defaultTag: null },
    { id: "w_05", ayahRef: "67:1", arabic: "تَبٰرَكَ", translit: "Tabaraka", defaultTag: null },
    { id: "w_06", ayahRef: "67:1", arabic: "الَّذِیْ", translit: "Alladhi", defaultTag: null },
    { id: "w_07", ayahRef: "67:1", arabic: "بِیَدِهِ", translit: "Biyadihi", defaultTag: null },
    { id: "w_08", ayahRef: "67:1", arabic: "الْمُلْكُ", translit: "Al-Mulku", defaultTag: null },
    { id: "w_09", ayahRef: "67:1", arabic: "وَهُوَ", translit: "Wa-Huwa", defaultTag: null },
    { id: "w_10", ayahRef: "67:1", arabic: "عَلٰی", translit: "Ala", defaultTag: null },
    { id: "w_11", ayahRef: "67:1", arabic: "كُلِّ", translit: "Kulli", defaultTag: null },
    { id: "w_12", ayahRef: "67:1", arabic: "شَیْءٍ", translit: "Shay'in", defaultTag: null },
    { id: "w_13", ayahRef: "67:1", arabic: "قَدِیْرٌ", translit: "Qadirun", defaultTag: null },
    { id: "w_14", ayahRef: "67:2", arabic: "الَّذِیْ", translit: "Alladhi", defaultTag: null },
    { id: "w_15", ayahRef: "67:2", arabic: "خَلَقَ", translit: "Khalaqa", defaultTag: null },
    { id: "w_16", ayahRef: "67:2", arabic: "الْمَوْتَ", translit: "Al-Mawta", defaultTag: null },
    { id: "w_17", ayahRef: "67:2", arabic: "وَالْحَیٰوةَ", translit: "Wal-Hayata", defaultTag: null },
    { id: "w_18", ayahRef: "67:2", arabic: "لِیَبْلُوَكُمْ", translit: "Liyabluwakum", defaultTag: null },
    { id: "w_19", ayahRef: "67:2", arabic: "اَیُّكُمْ", translit: "Ayyukum", defaultTag: null },
    { id: "w_20", ayahRef: "67:2", arabic: "اَحْسَنُ", translit: "Ahsanu", defaultTag: null },
    { id: "w_21", ayahRef: "67:2", arabic: "عَمَلًا", translit: "Amalan", defaultTag: null },
    { id: "w_22", ayahRef: "67:2", arabic: "وَهُوَ", translit: "Wa-Huwa", defaultTag: null },
    { id: "w_23", ayahRef: "67:2", arabic: "الْعَزِیْزُ", translit: "Al-Azizu", defaultTag: null },
    { id: "w_24", ayahRef: "67:2", arabic: "الْغَفُوْرُ", translit: "Al-Ghafuru", defaultTag: null }
  ]
};
