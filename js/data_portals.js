/* ==========================================================================
   MAKTAB & MADRASA OS - INTERACTIVE 4-PORTAL DATA BLUEPRINT
   Attaches window.MAKTAB_PORTALS for the interactive clickable UI & Field Inspector.
   Audience: Madrasa Leadership (Mufti Faisal Sahab, Saleem Bhai, Ziya Bhai) & Developers.
   ========================================================================== */

window.MAKTAB_PORTALS = {
  portals: [
    {
      id: "public",
      badge: "PORTAL 1",
      name: "Public Home Page",
      nameUr: "پبلک ہوم پیج (عمومی ویب سائٹ)",
      audience: "Parents, Donors, Community & Visitors (No Login Required)",
      audienceUr: "والدین، مخیر حضرات اور زائرین (بغیر لاگ ان)",
      device: "web",
      color: "#0B4F3E",
      summary: "The digital front gate of Jamia: online admission, Shariah-segregated Zakat/Lillah donations, QR receipt & Sanad verification, and public notices.",
      summaryUr: "جامعہ کا ڈیجیٹل گیٹ: آن لائن داخلہ، شرعی زکوٰۃ و للہ عطیات، رسید اور سند کی تصدیق، اور اعلانات۔",
      screens: [
        {
          id: "pub_home",
          name: "Home & Prayer Strip",
          nameUr: "ہوم پیج اور اوقاتِ نماز",
          desc: "Live Hijri date, 5 daily Jamaat times, Jamia announcements, and quick entry cards for admissions, donations, and document verification."
        },
        {
          id: "pub_admission",
          name: "Online Admission Form",
          nameUr: "آن لائن داخلہ فارم",
          desc: "Step-by-step admission form for Maktab, Hifz, and Dars-e-Nizami with gender privacy routing, hostel request, and document upload."
        },
        {
          id: "pub_donate",
          name: "Zakat & Lillah Donation",
          nameUr: "زکوٰۃ و للہ عطیات",
          desc: "Shariah-compliant fund selection separating Zakat from Lillah/Sadaqah, instant UPI/card payment, and monthly Talib-e-Ilm Kafalat autopay."
        },
        {
          id: "pub_verify",
          name: "Verify Receipt / Sanad QR",
          nameUr: "رسید اور سند کی تصدیق",
          desc: "Instant public verification of Safeer donation receipts and Hifz/Alimiyat Sanad certificates using QR code or serial number."
        }
      ]
    },
    {
      id: "admin",
      badge: "PORTAL 2",
      name: "Admin & Mohtamim Portal",
      nameUr: "ایڈمن اور مہتمم پورٹل",
      audience: "Mohtamim, Nazim-e-Talimat, Accountant, Safeer & Hostel Warden",
      audienceUr: "مہتمم، ناظمِ تعلیمات، اکاؤنٹنٹ، سفیر اور ہاسٹل وارڈن",
      device: "web",
      color: "#1B3B6F",
      summary: "Complete command center for Jamia leadership: daily KPIs, Shariah Zakat firewall with Tamleek proof, Safeer field cash controls, hostel fire muster, Matbakh kitchen counts, and Shawwal year-end rollover.",
      summaryUr: "جامعہ کی انتظامیہ کا مرکزی کنٹرول روم: روزانہ حاضری، شرعی زکوٰۃ فائر وال اور تملیک، سفیر کیش کنٹرول، ہاسٹل فائر حاضری، مطبخ راشن اور شوال سالانہ پروموشن۔",
      screens: [
        {
          id: "admin_kpi",
          name: "Mohtamim Dashboard",
          nameUr: "مہتمم ڈیش بورڈ",
          desc: "One-glance leadership view of live student attendance, Zakat vs Lillah balances, hostel headcount, and instant role-switcher for Mufti Faisal Sahab."
        },
        {
          id: "admin_zakat",
          name: "Zakat Firewall & Safeer",
          nameUr: "زکوٰۃ فائر وال اور سفیر",
          desc: "Hard Shariah guardrails: Banu Hashim/Sayyid eligibility gate, digital Tamleek ownership deeds, segregated bank buckets, and Safeer cash lock limits."
        },
        {
          id: "admin_hostel",
          name: "Hostel Muster & Matbakh",
          nameUr: "ہاسٹل حاضری اور مطبخ",
          desc: "Emergency hostel fire muster list, live Matbakh kitchen meal counts by dining hall, and Sickbay medical administration record (MAR)."
        },
        {
          id: "admin_ops",
          name: "Rollover, Delivery Queue & Exams",
          nameUr: "شوال رول اوور، پیغام قطار اور امتحانات",
          desc: "Scheduled WhatsApp delivery outbox, 1-click Shawwal academic year rollover, anomaly detection alerts, and strict Purdah photo/data masking."
        }
      ]
    },
    {
      id: "ustad",
      badge: "PORTAL 3",
      name: "Ustad Mobile App (Offline-First)",
      nameUr: "استاد موبائل ایپ (آف لائن فرسٹ)",
      audience: "Hifz Qaris, Maktab Teachers, Dars-e-Nizami Muftis & Saami",
      audienceUr: "حفظ قاری صاحبان، مکتب اساتذہ، درسِ نظامی مفتیان اور سامع",
      device: "phone",
      color: "#8B5A2B",
      summary: "Zero-typing classroom app built for elder and young Ustads alike: 1-tap attendance, 4-minute swipe Hifz logging with Mushaf mistake pins, 64dp Urdu voice-to-Sabaq button, and Dars-e-Nizami Kitab pacing radar.",
      summaryUr: "اساتذہ کے لیے بغیر ٹائپنگ آسان ایپ: ایک ٹیپ حاضری، سوائپ کے ذریعے سبق/سبقی/منزل اور مصحف پر غلطی کا نشان، بڑا اردو وائس بٹن، اور درسِ نظامی کتابوں کا شیڈول۔",
      screens: [
        {
          id: "ustad_roll",
          name: "1-Tap Roll Call",
          nameUr: "ایک ٹیپ حاضری",
          desc: "Fast classroom roll call with single tap P/A/L toggle, automatic Azan/class phone mute reminder, and optional NFC ID card tap."
        },
        {
          id: "ustad_hifz",
          name: "4-Min Swipe Hifz & Mushaf",
          nameUr: "حفظ سوائپ اور مصحف نشان",
          desc: "Log Sabaq, FSRS-scheduled Sabqi, and Manzil in seconds, pin Tajweed mistakes directly on 15-line Mushaf pages, record Saami peer hearing, with a 5-minute Undo grace bar."
        },
        {
          id: "ustad_voice",
          name: "64dp Urdu Voice-to-Sabaq",
          nameUr: "بڑا اردو وائس سبق بٹن",
          desc: "Extra-large 64dp hold-to-speak microphone for elder Ustads who prefer speaking in Urdu instead of typing; AI parses student, Surah, Ayat, and mistakes automatically."
        },
        {
          id: "ustad_nizami",
          name: "Dars-e-Nizami Kitab Radar",
          nameUr: "درسِ نظامی کتاب ریڈار",
          desc: "Track daily Kitab page progress against the Shawwal-to-Shaban academic calendar, spot behind-schedule books early, and manage evening Takrar peer pairs."
        }
      ]
    },
    {
      id: "parent",
      badge: "PORTAL 4",
      name: "Parent / Wali App & WhatsApp",
      nameUr: "والدین ایپ اور واٹس ایپ",
      audience: "Fathers, Mothers, Guardians (Wali) & Fee Payers",
      audienceUr: "والدین، سرپرست (ولی) اور فیس ادا کرنے والے",
      device: "phone",
      color: "#166534",
      summary: "Peace of mind for every parent, even those who cannot read English: instant daily Sabaq card with Urdu audio 'Suniye' button, 2-way WhatsApp replies, OTP hostel Chhutti gate pass, and private dignified fee Muafi requests.",
      summaryUr: "والدین کے لیے مکمل اطمینان: روزانہ سبق کارڈ مع اردو آڈیو 'سنیے' بٹن، دو طرفہ واٹس ایپ، ہاسٹل چھٹی کے لیے او ٹی پی گیٹ پاس، اور باوقار رازدارانہ فیس معافی درخواست۔",
      screens: [
        {
          id: "parent_today",
          name: "Child Sabaq & Urdu Audio",
          nameUr: "بچے کا سبق اور اردو آڈیو",
          desc: "Switch between siblings, view today's Sabaq/Sabqi/Manzil progress, listen to an Urdu voice summary, and customize personal mistake alert thresholds."
        },
        {
          id: "parent_wa",
          name: "2-Way WhatsApp Bot",
          nameUr: "دو طرفہ واٹس ایپ بوٹ",
          desc: "Works without installing any app: interactive WhatsApp quick-reply buttons for parents and 1-tap 'Sun Liya' (Heard at home) confirmation."
        },
        {
          id: "parent_pass",
          name: "Hostel Chhutti OTP & Van",
          nameUr: "ہاسٹل چھٹی او ٹی پی اور وین",
          desc: "Secure 6-digit OTP gate pass for hostel leave pickup plus 1-tap 'I Am Here' button for smooth day-scholar dismissal carline."
        },
        {
          id: "parent_fees",
          name: "Fees, Canteen & Muafi",
          nameUr: "فیس، کینٹین اور معافی",
          desc: "1-tap UPI fee payment link, student canteen pocket-money wallet cap, and completely private fee Muafi (concession) request straight to Mohtamim."
        }
      ]
    }
  ],

  fields: {
    /* ======================================================================
       PORTAL 1: PUBLIC HOME PAGE (13 Fields)
       ====================================================================== */
    pub_prayer_strip: {
      id: "pub_prayer_strip",
      portal: "public",
      screen: "pub_home",
      label: "Live Hijri Date & Jamaat Prayer Strip",
      labelUr: "ہجری تاریخ اور اوقاتِ نماز پٹی",
      inputType: "Auto-Synced Read-Only Header Widget (Admin Configurable)",
      required: "System Managed (Daily Auto-Update)",
      example: "14 Shawwal 1447 AH | Fajr 05:15 | Zuhr 13:15 | Asr 17:05 | Maghrib 18:42 | Isha 20:15",
      dbTable: "jamia_prayer_schedules",
      dbColumn: "hijri_offset_days (SMALLINT) + jamaat_times_json (JSONB)",
      validation: "Follows Hanafi Asr (Misl-e-Sani) calculation with Mohtamim moon-sighting +/-1 day Hijri override.",
      visibility: "Visible publicly on top of every website page; editable only by Mohtamim or Masjid Imam role.",
      why: "Sets the authentic Madrasa identity immediately and drives automatic silent-mode rules during Jamaat hours.",
      plainExplain: "Shows today's Islamic date and the exact Jamia Masjid prayer times at the top of the home page, adjusted whenever the moon committee announces a new month.",
      plainExplainUr: "ویب سائٹ کے اوپر آج کی ہجری تاریخ اور جامعہ کی مسجد کے عین اوقاتِ جماعت دکھاتا ہے، جنہیں رویتِ ہلال کے مطابق فوراً بدلا جا سکتا ہے۔"
    },

    pub_adm_student_name: {
      id: "pub_adm_student_name",
      portal: "public",
      screen: "pub_admission",
      label: "Student Full Name (English + Urdu)",
      labelUr: "طالب علم کا مکمل نام (انگریزی اور اردو)",
      inputType: "Dual Text Input (Latin + RTL Urdu)",
      required: "Mandatory (English required; Urdu auto-transliterated & editable)",
      example: "Muhammad Zaid Khan | محمد زید خان",
      dbTable: "admission_applications",
      dbColumn: "student_name_en (VARCHAR 120), student_name_ur (VARCHAR 120)",
      validation: "Trim spaces, min 3 chars, rejects digits/symbols, preserves exact spelling for future Sanad printing.",
      visibility: "Applicant enters on public form; Admissions Clerk and Nazim-e-Talimat review before student ID creation.",
      why: "Having both English and Urdu names from day one prevents spelling mistakes later on Hifz certificates, exam sheets, and WhatsApp cards.",
      plainExplain: "The student's full name in both English and Urdu so every ID card, register, and future Hifz certificate prints neatly in both languages.",
      plainExplainUr: "طالب علم کا مکمل نام انگریزی اور اردو دونوں میں درج ہوتا ہے تاکہ شناختی کارڈ، رجسٹر اور مستقبل کی سند پر درست املا آئے۔"
    },

    pub_adm_dob_gender: {
      id: "pub_adm_dob_gender",
      portal: "public",
      screen: "pub_admission",
      label: "Date of Birth & Gender (Banin / Banat)",
      labelUr: "تاریخِ پیدائش اور جنس (بنین / بنات)",
      inputType: "Date Picker + 2-Button Toggle (Boy / Girl)",
      required: "Mandatory",
      example: "12-Mar-2016 (Age: 10 yrs) | Boy (Shu'bah-e-Banin)",
      dbTable: "admission_applications",
      dbColumn: "dob (DATE), gender (ENUM: male, female)",
      validation: "Age 4 to 25 years. Automatically routes 'female' applicants to Shu'bah-e-Banat (strict Purdah campus/wing).",
      visibility: "Male applications go to Banin admin queue; Female applications are isolated to Banat female-staff queue only.",
      why: "Enforces Shariah Purdah separation from the very first click and checks minimum age for Maktab vs Hifz vs Alimiyat.",
      plainExplain: "Checks the child's age for the right class and automatically separates boys (Banin) and girls (Banat) into separate campuses and staff views.",
      plainExplainUr: "بچے کی عمر کے مطابق درست درجے کا تعین کرتا ہے اور بنین (لڑکوں) و بنات (لڑکیوں) کا ریکارڈ شروع ہی سے الگ رکھتا ہے۔"
    },

    pub_adm_track: {
      id: "pub_adm_track",
      portal: "public",
      screen: "pub_admission",
      label: "Educational Track (Maktab / Nazirah / Hifz / Nizami)",
      labelUr: "شعبہ تعلیم (مکتب / ناظرہ / حفظ / درسِ نظامی)",
      inputType: "Visual 4-Card Selector",
      required: "Mandatory",
      example: "Hifz-ul-Quran (Full-Time) - Starting Qaida / Juz 30",
      dbTable: "admission_applications",
      dbColumn: "program_track (ENUM: maktab, nazirah, hifz, dars_e_nizami)",
      validation: "Must be one of Jamia's active tracks; dynamically shows previous Para or Arabic grammar test questions.",
      visibility: "Public selector; routes application straight to the respective Head Qari or Nazim-e-Talimat for entrance test.",
      why: "Different departments have different entrance interviews, timings, fee structures, and teacher assignments.",
      plainExplain: "Lets parents pick which course they want: part-time Maktab, Nazirah Quran, full-time Hifz, or Dars-e-Nizami Alim course.",
      plainExplainUr: "والدین کو آسانی سے شعبہ منتخب کرنے دیتا ہے: پارٹ ٹائم مکتب، ناظرہ، مکمل حفظ یا درسِ نظامی۔"
    },

    pub_adm_wali_phone: {
      id: "pub_adm_wali_phone",
      portal: "public",
      screen: "pub_admission",
      label: "Father / Wali WhatsApp Number (OTP Verified)",
      labelUr: "والد یا سرپرست کا واٹس ایپ نمبر (او ٹی پی تصدیق)",
      inputType: "Phone Input (+91 / Country Code) + 4-Digit OTP Check",
      required: "Mandatory",
      example: "+91 98201 44512 (Verified via WhatsApp OTP)",
      dbTable: "admission_applications",
      dbColumn: "wali_whatsapp_e164 (VARCHAR 20), otp_verified_at (TIMESTAMPTZ)",
      validation: "Strict E.164 format; must pass WhatsApp/SMS OTP check so fake spam forms cannot flood the admissions office.",
      visibility: "Stored encrypted; masked for non-authorized staff; automatically becomes the Parent Portal login ID upon approval.",
      why: "Eliminates wrong phone numbers that break daily Sabaq alerts, fee reminders, and hostel emergency calls.",
      plainExplain: "The parent's active WhatsApp number verified with a quick code, so admission updates and future daily Sabaq reports always reach the right person.",
      plainExplainUr: "والد یا سرپرست کا واٹس ایپ نمبر جو کوڈ کے ذریعے تصدیق شدہ ہو تاکہ داخلہ کی اطلاع اور روزانہ سبق رپورٹ درست نمبر پر پہنچے۔"
    },

    pub_adm_hostel_req: {
      id: "pub_adm_hostel_req",
      portal: "public",
      screen: "pub_admission",
      label: "Residency Mode (Day Scholar vs Dar-ul-Iqamah Hostel)",
      labelUr: "رہائش کی قسم (غیر مقیم یا دارالاقامہ ہاسٹل)",
      inputType: "2-Option Radio Card + Optional Bed Availability Indicator",
      required: "Mandatory",
      example: "Dar-ul-Iqamah (Boarding Hostel) - Includes Matbakh Meals",
      dbTable: "admission_applications",
      dbColumn: "is_hostel_requested (BOOLEAN), guardian_local_contact (VARCHAR 100)",
      validation: "If Hostel is selected, requires emergency medical notes and local guardian contact if family lives outstation.",
      visibility: "Triggers Hostel Warden bed-capacity review and Matbakh kitchen headcount forecast once admitted.",
      why: "Prevents overbooking dormitory rooms and ensures Matbakh kitchen and medical safety forms are collected upfront.",
      plainExplain: "Asks whether the student will come daily from home or stay in the Jamia hostel (Dar-ul-Iqamah), so the warden can check available beds.",
      plainExplainUr: "واضح کرتا ہے کہ طالب علم روزانہ گھر سے آئے گا یا جامعہ کے دارالاقامہ (ہاسٹل) میں مقیم رہے گا تاکہ وارڈن بستر کا انتظام دیکھ سکے۔"
    },

    pub_adm_docs: {
      id: "pub_adm_docs",
      portal: "public",
      screen: "pub_admission",
      label: "Identity & Transfer Documents Upload",
      labelUr: "شناختی دستاویزات اور ٹرانسفر سرٹیفکیٹ اپ لوڈ",
      inputType: "Camera / PDF File Uploader (Auto-Compressed)",
      required: "Optional online (Mandatory before final roll number)",
      example: "birth_cert.pdf (420 KB) + Aadhaar_Masked.jpg",
      dbTable: "admission_documents",
      dbColumn: "doc_type (ENUM), storage_key_encrypted (TEXT), purdah_restricted (BOOLEAN)",
      validation: "Max 5 MB per file (JPG/PNG/PDF); auto-strips EXIF GPS data; student photo disabled for Banat girls over age 9.",
      visibility: "Strictly private S3/bucket signed URLs expiring in 60 seconds; never publicly accessible via direct link.",
      why: "Saves parents from waiting in long photocopy queues while keeping sensitive Aadhaar/birth papers locked under privacy controls.",
      plainExplain: "Parents can snap a photo of the birth certificate or previous Madrasa transfer letter right from their phone, stored safely with zero public access.",
      plainExplainUr: "والدین موبائل سے پیدائش سرٹیفکیٹ یا سابقہ مدرسہ کی تصدیق اپ لوڈ کر سکتے ہیں جو مکمل حفاظت اور پردہ داری میں محفوظ رہتی ہے۔"
    },

    pub_don_fund_type: {
      id: "pub_don_fund_type",
      portal: "public",
      screen: "pub_donate",
      label: "Shariah Fund Head (Zakat / Fitrah / Lillah / Sadaqah)",
      labelUr: "شرعی مدِ عطیہ (زکوٰۃ / فطرہ / للہ / صدقہ نافلہ)",
      inputType: "Color-Coded Shariah Fund Selector with Fatwa Tooltip",
      required: "Mandatory",
      example: "ZAKAT (Strict Tamleek Pool - Eligible Poor Students Only)",
      dbTable: "donation_transactions",
      dbColumn: "fund_head (ENUM: zakat, fitrah, lillah, sadaqah, construction)",
      validation: "Immutable once paid! Zakat and Fitrah can NEVER be auto-moved into Lillah, building construction, or staff salary accounts.",
      visibility: "Shown prominently on donor receipt and locked directly to the corresponding bank sub-ledger in Accountant Portal.",
      why: "Protects Jamia from the gravest Shariah accounting risk: accidentally mixing Zakat funds with construction or general utility expenses.",
      plainExplain: "Lets donors clearly mark whether their money is Zakat, Fitrah, or Lillah so the computer locks Zakat into a separate Shariah-safe bucket automatically.",
      plainExplainUr: "مخیر حضرات واضح طور پر زکوٰۃ، فطرہ یا للہ منتخب کرتے ہیں تاکہ سسٹم زکوٰۃ کی رقم کو تعمیرات یا عام اخراجات سے بالکل الگ محفوظ رکھے۔"
    },

    pub_don_amount: {
      id: "pub_don_amount",
      portal: "public",
      screen: "pub_donate",
      label: "Donation Amount & Purpose Tag",
      labelUr: "عطیہ کی رقم اور مصرف",
      inputType: "Preset Chips (Rs 500, 2,500, 5,000, Custom) + Currency",
      required: "Mandatory",
      example: "Rs 2,500 (1 Month Talib-e-Ilm Food & Books Kafalat)",
      dbTable: "donation_transactions",
      dbColumn: "amount_paise (BIGINT), currency (CHAR 3), purpose_tag (VARCHAR 60)",
      validation: "Integer paise storage (no floating-point rounding errors); minimum Rs 50; instant UPI/Razorpay/Stripe checksum verification.",
      visibility: "Donor receives instant PDF/WhatsApp receipt; Accountant sees real-time ledger reconciliation.",
      why: "Preset meaningful chips (like '1 Student Monthly Food') help donors see the real impact of their charity while avoiding typing errors.",
      plainExplain: "Simple preset buttons like '1 Month Student Meal' or any custom amount, saved accurately down to the last rupee with an instant WhatsApp receipt.",
      plainExplainUr: "رقم کے آسان بٹن مثلاً ایک طالب علم کا ماہانہ طعام یا اپنی مرضی کی رقم، جس کی فوری واٹس ایپ رسید جاری ہوتی ہے۔"
    },

    pub_don_donor_phone: {
      id: "pub_don_donor_phone",
      portal: "public",
      screen: "pub_donate",
      label: "Donor Name, WhatsApp & 80G PAN (Optional)",
      labelUr: "عطیہ دہندہ کا نام، واٹس ایپ اور ٹیکس تفصیل (اختیاری)",
      inputType: "Quick Contact Form + 'Keep Anonymous (Gumnam)' Toggle",
      required: "WhatsApp mandatory for receipt; Name/PAN optional",
      example: "Haji Abdul Rahim | +91 98110 77231 | Anonymous on Wall: Yes",
      dbTable: "donors",
      dbColumn: "full_name (VARCHAR 120), whatsapp_e164 (VARCHAR 20), is_anonymous (BOOLEAN), tax_id_enc (TEXT)",
      validation: "If 80G tax receipt is requested, validates 10-char PAN format; Anonymous flag hides name from all public lists.",
      visibility: "Accountant sees full compliance record; public donor rolls display 'Ahl-e-Khair (Anonymous)' when toggled.",
      why: "Honors Islamic humility (Ikhlas) for donors who wish to stay hidden while still issuing legal receipts for Jamia trust audits.",
      plainExplain: "Sends the official Jamia receipt straight to the donor's WhatsApp and lets humble donors stay 'Anonymous' if they prefer.",
      plainExplainUr: "عطیہ دہندہ کے واٹس ایپ پر فوری مصدقہ رسید بھیجتا ہے اور اخلاص کے لیے 'گمنام' رہنے کا اختیار بھی دیتا ہے۔"
    },

    pub_don_kafalat_autopay: {
      id: "pub_don_kafalat_autopay",
      portal: "public",
      screen: "pub_donate",
      label: "Monthly Talib-e-Ilm Kafalat Autopay",
      labelUr: "ماہانہ طالب علم کفالت آٹو پے",
      inputType: "Toggle Switch + Monthly Billing Date (e.g., 5th of Month)",
      required: "Optional (Recurring Sponsorship)",
      example: "Sponsor 2 Hifz Students - Rs 5,000 / month via UPI AutoPay",
      dbTable: "kafalat_subscriptions",
      dbColumn: "mandate_id (VARCHAR 80), monthly_amount_paise (BIGINT), sponsored_count (SMALLINT), status (ENUM)",
      validation: "Uses UPI AutoPay / eNACH mandate; sends polite WhatsApp reminder 48h before debit and lets donor pause with 1 tap.",
      visibility: "Donor gets quarterly anonymized progress dua card ('Your sponsored student completed Para 18!'); Mohtamim sees predictable monthly income.",
      why: "Predictable monthly Kafalat relieves Jamia from Ramadan-only cash crunches and funds Matbakh meals all 12 months.",
      plainExplain: "Allows generous supporters to sponsor a student's monthly meals and studies automatically every month, with a 1-tap option to pause anytime.",
      plainExplainUr: "مخیر حضرات کو ہر ماہ باقاعدگی سے ایک یا زائد طلبہ کی کفالت کرنے کی سہولت دیتا ہے تاکہ سال بھر مطبخ اور تعلیم کا نظام آسانی سے چلتا رہے۔"
    },

    pub_ver_qr_code: {
      id: "pub_ver_qr_code",
      portal: "public",
      screen: "pub_verify",
      label: "Receipt / Sanad QR Scanner & Serial Input",
      labelUr: "رسید یا سند کیو آر اسکینر اور سیریل نمبر",
      inputType: "Camera QR Scanner + Manual Serial Text Box",
      required: "Mandatory to run verification",
      example: "JM-2026-ZKT-004819  or  SANAD-HIFZ-1447-0112",
      dbTable: "verifiable_documents",
      dbColumn: "serial_no (VARCHAR 40 UNIQUE), doc_category (ENUM: receipt, sanad, id_card)",
      validation: "Rate-limited (10 checks/min per IP) to stop scraping; accepts both QR deep link URL and short typed serial code.",
      visibility: "Open to any donor, mosque committee, or employer verifying authenticity without needing a login.",
      why: "Stops fake collection books and counterfeit Hifz/Alimiyat certificates in the community instantly.",
      plainExplain: "Any donor or mosque can scan the QR code on a Jamia receipt or certificate to confirm in 2 seconds that it is 100% genuine.",
      plainExplainUr: "کوئی بھی عطیہ دہندہ یا ادارہ رسید یا سند پر موجود کیو آر کوڈ اسکین کر کے دو سیکنڈ میں تصدیق کر سکتا ہے کہ یہ جامعہ کی اصل دستاویز ہے۔"
    },

    pub_ver_result_hash: {
      id: "pub_ver_result_hash",
      portal: "public",
      screen: "pub_verify",
      label: "Tamper-Proof Cryptographic Verification Badge",
      labelUr: "غیر قابلِ تبدیلی تصدیقی مہر (ہیش بیج)",
      inputType: "Signed Verification Card (Green Verified / Red Revoked)",
      required: "System Generated (SHA-256 + Ed25519 Signature)",
      example: "VERIFIED GENUINE | Receipt #004819 | Rs 5,000 (Zakat) | Issued 14 Shawwal 1447 | Safeer: Maulana Tariq",
      dbTable: "verifiable_documents",
      dbColumn: "payload_sha256 (CHAR 64), status (ENUM: valid, cancelled, revoked), issued_at (TIMESTAMPTZ)",
      validation: "Recomputes hash against immutable ledger record; masks private phone/address while confirming exact amount, fund head, and date.",
      visibility: "Publicly shows only non-sensitive verification proof (never exposes full donor phone or student home address).",
      why: "Even if someone alters a printed PDF amount from Rs 500 to Rs 5,000, the QR check immediately reveals the true ledger figure.",
      plainExplain: "Displays a green verified seal showing the exact official amount or graduation year stored in Jamia's locked ledger, making fake receipts impossible.",
      plainExplainUr: "جامعہ کے محفوظ کھاتے سے اصل رقم یا سند کی تصدیق سبز مہر کے ساتھ دکھاتا ہے جس سے جعلی رسید بنانا ناممکن ہو جاتا ہے۔"
    },

    /* ======================================================================
       PORTAL 2: ADMIN & MOHTAMIM PORTAL (16 Fields)
       ====================================================================== */
    adm_kpi_attendance: {
      id: "adm_kpi_attendance",
      portal: "admin",
      screen: "admin_kpi",
      label: "Live Daily Attendance & Unmarked Class Pulse",
      labelUr: "روزانہ لائیو حاضری اور باقی کلاسز کی صورتحال",
      inputType: "Real-Time KPI Tile with Drill-Down Drawer",
      required: "Auto-Aggregated from Ustad App",
      example: "94.2% Present (412 / 437) | 18 Absent | 7 On Leave | 1 Class Pending Roll Call",
      dbTable: "attendance_daily_rollups",
      dbColumn: "present_cnt (INT), absent_cnt (INT), leave_cnt (INT), pending_classes_cnt (INT)",
      validation: "Refreshes within 5 seconds of Ustad sync; flags any class whose roll call is not submitted 30 minutes after Fajr/start time.",
      visibility: "Mohtamim and Nazim-e-Talimat see all departments; Banat Head sees Banat wing only.",
      why: "Eliminates walking room-to-room with paper registers just to know how many students showed up today.",
      plainExplain: "Shows Mufti Faisal Sahab at a glance how many students are present today, who is absent, and if any class has not taken attendance yet.",
      plainExplainUr: "مہتمم صاحب کو ایک نظر میں بتاتا ہے کہ آج کتنے طلبہ حاضر ہیں، کتنے غیر حاضر، اور کس کلاس کی حاضری ابھی باقی ہے۔"
    },

    adm_kpi_zakat_pool: {
      id: "adm_kpi_zakat_pool",
      portal: "admin",
      screen: "admin_kpi",
      label: "Segregated Zakat vs Lillah Treasury Balances",
      labelUr: "زکوٰۃ اور للہ فنڈز کا علیحدہ بیلنس",
      inputType: "Dual Color-Locked Treasury Cards (Emerald Zakat / Navy Lillah)",
      required: "Auto-Calculated from Double-Entry Ledger",
      example: "Zakat Pool: Rs 14,82,500 (Tamleek Pending: 12%) | Lillah General: Rs 6,40,200",
      dbTable: "gl_fund_balances_mv",
      dbColumn: "zakat_balance_paise (BIGINT), lillah_balance_paise (BIGINT), tamleek_pending_paise (BIGINT)",
      validation: "Ledger enforces SUM(debits) = SUM(credits) per fund_head; visually alerts if Zakat pool sits undisbursed near Ramadan.",
      visibility: "Mohtamim, Treasurer (Saleem Bhai), and External Auditor (read-only); hidden from Teachers and Wardens.",
      why: "Gives leadership total financial clarity and ensures Zakat is distributed to Mustahiq students before year-end.",
      plainExplain: "Displays Zakat money and Lillah money in two strictly separate boxes so leadership always knows exactly how much is available in each fund.",
      plainExplainUr: "زکوٰۃ اور للہ کی رقوم کو دو بالکل الگ خانوں میں دکھاتا ہے تاکہ انتظامیہ کو ہر وقت ہر مد کا درست بیلنس معلوم رہے۔"
    },

    adm_kpi_muster: {
      id: "adm_kpi_muster",
      portal: "admin",
      screen: "admin_kpi",
      label: "Live Hostel Headcount & Off-Campus Alert",
      labelUr: "ہاسٹل میں موجود طلبہ اور رخصت پر طلبہ",
      inputType: "Live Occupancy Pill + Overdue Return Counter",
      required: "Auto-Updated by Gate Pass & Night Roll",
      example: "184 On-Campus | 11 Approved Chhutti | 1 Overdue Return (>2 hrs late)",
      dbTable: "hostel_occupancy_live",
      dbColumn: "on_campus_cnt (INT), approved_leave_cnt (INT), overdue_return_cnt (INT)",
      validation: "Turns amber/red automatically if any student's OTP return deadline passes without gate check-in.",
      visibility: "Mohtamim and Hostel Warden; instant WhatsApp escalation if a student is overdue after Maghrib.",
      why: "Child safety is Amanah: leadership must know immediately if even one boarding student has not returned to Dar-ul-Iqamah.",
      plainExplain: "Counts exactly how many hostel students are safely inside the building right now, how many went home with permission, and flags anyone late returning.",
      plainExplainUr: "ہر لمحہ بتاتا ہے کہ ہاسٹل میں کتنے طلبہ موجود ہیں، کتنے اجازت سے گھر گئے ہیں، اور اگر کوئی مقررہ وقت پر واپس نہ آئے تو فوراً الرٹ دیتا ہے۔"
    },

    adm_switch_role: {
      id: "adm_switch_role",
      portal: "admin",
      screen: "admin_kpi",
      label: "Mohtamim Dual-Hat Role Switcher",
      labelUr: "مہتمم رول سوئچر (دوسری ذمہ داری دیکھنا)",
      inputType: "Top-Bar Role Context Dropdown (Audit Logged)",
      required: "Available only for Multi-Role Senior Leadership",
      example: "Acting As: Mohtamim -> Switch to: Hifz Ustad (Halqah 1) / Accountant View",
      dbTable: "user_role_sessions",
      dbColumn: "active_role_code (VARCHAR 30), switched_at (TIMESTAMPTZ), actor_user_id (UUID)",
      validation: "Can only switch into roles explicitly granted to that person; every action still stamps their real user ID in audit logs.",
      visibility: "Only visible to staff holding 2+ roles (for example, Mufti Faisal Sahab who is both Mohtamim and Senior Bukhari teacher).",
      why: "In real Madrasas, the Mohtamim also teaches a class and checks accounts; one clean switcher avoids juggling 3 separate logins.",
      plainExplain: "Lets leaders who wear multiple hats (like teaching a class and running the Madrasa) switch screens in 1 tap without logging out and back in.",
      plainExplainUr: "جن اکابرین کے پاس ایک سے زیادہ ذمہ داریاں ہوں (مثلاً مہتمم اور مدرس) وہ لاگ آؤٹ کیے بغیر ایک کلک میں اپنی دوسری اسکرین کھول سکتے ہیں۔"
    },

    adm_zak_sayyid_check: {
      id: "adm_zak_sayyid_check",
      portal: "admin",
      screen: "admin_zakat",
      label: "Banu Hashim / Sayyid Zakat Eligibility Gate",
      labelUr: "سادات و بنو ہاشم زکوٰۃ عدمِ جواز فلٹر",
      inputType: "Mandatory Shariah Declaration Checkbox + Family Lineage Flag",
      required: "Mandatory before any Zakat scholarship or stipend",
      example: "Student: Syed Hamza -> Lineage: Banu Hashim (BLOCKED from Zakat -> Routed to Lillah/Waqf)",
      dbTable: "student_shariah_profiles",
      dbColumn: "is_banu_hashim_sayyid (BOOLEAN NOT NULL), zakat_eligible_verified_by (UUID)",
      validation: "Database CHECK constraint physically blocks inserting any Zakat disbursement row if is_banu_hashim_sayyid = TRUE.",
      visibility: "Private between Admissions Mufti and Accountant; never displayed publicly on student ID cards or classroom lists.",
      why: "In Shariah, Zakat is Haram for Banu Hashim/Sayyid families; enforcing this at the database layer prevents unintentional clerical errors.",
      plainExplain: "Checks privately during admission if a student is from a Sayyid (Banu Hashim) family; if so, the system blocks Zakat money and supports them from Lillah instead.",
      plainExplainUr: "سادات طلبہ کو شرعی حکم کے مطابق زکوٰۃ کے کھاتے سے خودکار طور پر روک دیتا ہے اور ان کی مدد للہ یا وقف فنڈ سے کرتا ہے۔"
    },

    adm_zak_tamleek_deed: {
      id: "adm_zak_tamleek_deed",
      portal: "admin",
      screen: "admin_zakat",
      label: "Hanafi Tamleek (Ownership Transfer) Digital Deed",
      labelUr: "حنفی تملیک نامہ (مالک بنانے کا شرعی ریکارڈ)",
      inputType: "Signed Digital Wakalat / Tamleek Voucher + Student/Wali Signature Pad",
      required: "Mandatory for Zakat-funded Matbakh food, books, & hostel stipends",
      example: "Deed #TMK-1447-089 | Rs 3,000 handed to Baligh student / Wali -> Voluntary Wakalat for Matbakh",
      dbTable: "zakat_tamleek_deeds",
      dbColumn: "deed_no (VARCHAR 32), beneficiary_type (ENUM: baligh_student, poor_wali), signed_proof_url (TEXT), amount_paise (BIGINT)",
      validation: "Blocks transferring Zakat pool money to Matbakh kitchen expense ledger until matching signed Tamleek deeds cover 100% of the amount.",
      visibility: "Accountant prepares; Mufti/Nazim approves; stored permanently for annual Shariah & trust audit.",
      why: "Under Hanafi Fiqh, Tamleek (making the poor recipient the actual owner) is a condition for valid Zakat; digital deeds make compliance effortless and airtight.",
      plainExplain: "Records the proper Shariah Tamleek proof showing Zakat cash was legally made the poor student's or parent's property before being spent on food or books.",
      plainExplainUr: "فقہ حنفی کے مطابق زکوٰۃ کی ادائیگی کے لیے ضروری تملیک کا مکمل دستخط شدہ ریکارڈ محفوظ رکھتا ہے تاکہ زکوٰۃ شرعاً سو فیصد ادا ہو۔"
    },

    adm_zak_bank_bucket: {
      id: "adm_zak_bank_bucket",
      portal: "admin",
      screen: "admin_zakat",
      label: "Strict Shariah Bank Bucket & Expense Firewall",
      labelUr: "شرعی بینک اکاؤنٹ اور خرچ فائر وال",
      inputType: "Locked Ledger Routing Matrix (Read-Only Guardrail + Alert Log)",
      required: "System Enforced on Every Voucher",
      example: "Expense: Electricity Bill (Rs 18,400) -> Allowed: Lillah Only | Zakat Account: HARD BLOCKED",
      dbTable: "gl_journal_entries",
      dbColumn: "fund_head (ENUM), expense_category (ENUM), shariah_rule_version (VARCHAR 16)",
      validation: "DB trigger rejects any journal entry linking fund_head='zakat' to non-Tamleek categories (electricity, bricks, salaries, repairs).",
      visibility: "Accountant sees instant explanation if a wrong account is chosen; Mohtamim sees any blocked attempt in audit log.",
      why: "Even a new junior clerk cannot accidentally pay a water bill or teacher salary out of the Zakat fund.",
      plainExplain: "Acts like a smart Shariah lock on every bill: electricity, repairs, and salaries can only be paid from Lillah, never from Zakat.",
      plainExplainUr: "بجلی بل، تعمیرات اور تنخواہوں کو زکوٰۃ کے کھاتے سے ادا کرنے پر مکمل پابندی لگاتا ہے تاکہ کسی کلرک سے بھی غلطی نہ ہو۔"
    },

    adm_safeer_cash_cap: {
      id: "adm_safeer_cash_cap",
      portal: "admin",
      screen: "admin_zakat",
      label: "Safeer (Field Collector) Cash-in-Hand Cap",
      labelUr: "سفیر (چندہ محصل) نقد رقم کی حد",
      inputType: "Per-Safeer Rupee Limit Bar + Auto-Lock Status",
      required: "Mandatory for every authorized Safeer",
      example: "Maulana Tariq: Rs 38,500 / Rs 50,000 Cap (77% - Deposit Required Soon)",
      dbTable: "safeer_profiles",
      dbColumn: "cash_cap_paise (BIGINT), unremitted_cash_paise (BIGINT), receipt_issuance_locked (BOOLEAN)",
      validation: "When unremitted cash hits 100% of cap, mobile receipt printer pauses until cash is deposited at Jamia treasury or bank.",
      visibility: "Safeer sees their own bar; Treasurer (Saleem Bhai) and Mohtamim see all Safeers live on one board.",
      why: "Protects both the Safeer (from carrying risky large cash sums) and Jamia (from delayed Ramadan collections).",
      plainExplain: "Sets a safe cash limit for each field collector; once they collect that amount, the app reminds them to deposit it at Jamia before issuing more receipts.",
      plainExplainUr: "ہر سفیر کے پاس نقد رقم رکھنے کی محفوظ حد مقرر کرتا ہے؛ حد پوری ہونے پر رقم جمع کرانے تک نئی رسید عارضی طور پر رک جاتی ہے۔"
    },

    adm_safeer_sms_lock: {
      id: "adm_safeer_sms_lock",
      portal: "admin",
      screen: "admin_zakat",
      label: "Instant Donor Receipt SMS/WhatsApp Lock",
      labelUr: "فوری عطیہ رسید واٹس ایپ اور لاک سسٹم",
      inputType: "Immutable Receipt Commit + Automatic Donor Broadcast",
      required: "System Enforced on Every Field Collection",
      example: "Safeer taps Issue -> Donor instantly receives WhatsApp Receipt #004819 (Cannot Edit Amount)",
      dbTable: "safeer_receipts",
      dbColumn: "receipt_no (VARCHAR 32 UNIQUE), amount_paise (BIGINT), donor_notified_at (TIMESTAMPTZ), void_approval_by (UUID)",
      validation: "Once issued, Safeer cannot delete or lower the amount; voiding a typo requires Mohtamim/Treasurer approval and notifies the donor.",
      visibility: "Donor gets instant proof; Treasurer sees every void request with reason and timestamp.",
      why: "Completely eliminates duplicate carbon-book discrepancies and builds rock-solid donor trust during Ramadan drives.",
      plainExplain: "The moment a Safeer enters a donation, the donor gets an official WhatsApp receipt from Jamia and the amount is locked so nobody can change it quietly.",
      plainExplainUr: "جوں ہی سفیر چندہ درج کرتا ہے، عطیہ دہندہ کو فوری جامعہ کی طرف سے واٹس ایپ رسید مل جاتی ہے اور رقم لاک ہو جاتی ہے۔"
    },

    adm_hos_fire_muster: {
      id: "adm_hos_fire_muster",
      portal: "admin",
      screen: "admin_hostel",
      label: "1-Tap Emergency Fire & Night Muster List",
      labelUr: "ہنگامی فائر اور رات کی حاضری فہرست",
      inputType: "Offline-Cached Dormitory Roll Call + 'Missing' Red Alarm",
      required: "Mandatory Nightly (After Isha) & Instant Emergency Mode",
      example: "Dorm B (Floor 2): 42 Expected | 41 Accounted | 1 In Sickbay (Verified)",
      dbTable: "hostel_muster_events",
      dbColumn: "dorm_id (UUID), expected_student_ids (UUID[]), accounted_ids (UUID[]), emergency_mode (BOOLEAN)",
      validation: "Works 100% offline on Warden's phone; automatically excludes students currently out on verified OTP Chhutti.",
      visibility: "Hostel Warden operates on-site; Mohtamim receives live completion status and any unaccounted alert.",
      why: "In a fire, power cut, or nightly Isha check, Wardens need an exact, offline-ready list of who is supposed to be in every room.",
      plainExplain: "Gives the hostel warden an instant room-by-room headcount list (even without internet) that already knows who went home on approved leave.",
      plainExplainUr: "وارڈن کو بغیر انٹرنیٹ کے بھی کمرہ وار طلبہ کی درست فہرست دکھاتا ہے جس میں چھٹی پر گئے طلبہ پہلے سے الگ ہوتے ہیں۔"
    },

    adm_hos_matbakh_count: {
      id: "adm_hos_matbakh_count",
      portal: "admin",
      screen: "admin_hostel",
      label: "Live Matbakh (Kitchen) Meal Headcount & Ration Forecast",
      labelUr: "مطبخ (باورچی خانہ) کھانے کی تعداد اور راشن اندازہ",
      inputType: "Auto-Calculated Meal Counter (Breakfast / Lunch / Dinner)",
      required: "Auto-Synced 2 Hours Before Each Meal",
      example: "Tonight's Dinner: 184 Students + 14 Staff + 6 Guests = 204 Plates (Est. 28 kg Rice, 12 kg Dal)",
      dbTable: "matbakh_daily_counts",
      dbColumn: "meal_slot (ENUM: breakfast, lunch, dinner, sehri, iftar), headcount_total (INT), guest_extra_cnt (INT)",
      validation: "Automatically subtracts students on approved Chhutti and adds registered Jamia guests; supports Ramadan Sehri/Iftar mode.",
      visibility: "Matbakh Cook/Incharge sees simple Urdu plate count; Treasurer sees monthly ration cost per student.",
      why: "Stops daily food wastage (Israf) when 30 students go home for Eid or weekend Chhutti without anyone telling the kitchen.",
      plainExplain: "Automatically tells the Jamia kitchen exactly how many plates to cook for lunch and dinner based on who is actually in the hostel today, preventing food waste.",
      plainExplainUr: "مطبخ کو خودکار بتاتا ہے کہ آج کتنے طلبہ اور مہمان موجود ہیں تاکہ کھانا بالکل درست مقدار میں پکے اور رزق کا ضیاع (اسراف) نہ ہو۔"
    },

    adm_hos_sickbay_mar: {
      id: "adm_hos_sickbay_mar",
      portal: "admin",
      screen: "admin_hostel",
      label: "Sickbay Medical & Medicine Log (MAR)",
      labelUr: "بیمار خانہ اور دوائی کا ریکارڈ",
      inputType: "Student Symptom Card + Medicine Dose Schedule + Parent Alert Toggle",
      required: "Mandatory whenever medicine is given or doctor visited",
      example: "Bilal Ahmed (Dorm A) | Fever 100.8F | Paracetamol 500mg at 09:00 AM | Allergy: None | Parent Notified",
      dbTable: "hostel_medical_mar",
      dbColumn: "student_id (UUID), symptoms (TEXT), medication_dose (VARCHAR 120), administered_at (TIMESTAMPTZ), parent_notified (BOOLEAN)",
      validation: "Displays red banner for known student drug/food allergies before logging; alerts Warden when next dose is due.",
      visibility: "Warden and Jamia Doctor/Nurse; parents receive reassuring Urdu WhatsApp update when their child is unwell.",
      why: "Prevents double-dosing medicines across shift changes and reassures outstation parents that their child is cared for.",
      plainExplain: "Tracks whenever a boarding student gets fever or medicine, warns about any allergies, and sends a caring update to the parents.",
      plainExplainUr: "ہاسٹل کے کسی طالب علم کی طبیعت خراب ہونے پر دوائی، وقت اور الرجی کا ریکارڈ رکھتا ہے اور والدین کو تسلی بخش اطلاع دیتا ہے۔"
    },

    adm_ops_delivery_queue: {
      id: "adm_ops_delivery_queue",
      portal: "admin",
      screen: "admin_ops",
      label: "WhatsApp / SMS Delivery Queue & Retry Monitor",
      labelUr: "واٹس ایپ پیغامات کی قطار اور اسٹیٹس مانیٹر",
      inputType: "Live Outbox Table (Pending Grace / Sent / Delivered / Failed)",
      required: "System Managed Background Outbox",
      example: "412 Delivered | 9 In 5-Min Undo Grace | 2 Failed (Fallback SMS Sent)",
      dbTable: "notification_outbox",
      dbColumn: "channel (ENUM: whatsapp, sms, push), notify_after_utc (TIMESTAMPTZ), status (ENUM), retry_count (SMALLINT)",
      validation: "Auto-falls back to SMS if WhatsApp fails on critical alerts (Absent, Hostel Overdue, Safeer Receipt); honors 5-min grace timer.",
      visibility: "Admin Ops (Ziya Bhai) can inspect failures, cancel mistaken bulk alerts during grace window, and resend.",
      why: "Guarantees zero silent failures so leadership always knows whether parents actually received urgent notices.",
      plainExplain: "Shows every outgoing WhatsApp message in one place: which ones are waiting in the 5-minute undo window, which succeeded, and automatically retries failed ones via SMS.",
      plainExplainUr: "تمام واٹس ایپ پیغامات کی صورتحال دکھاتا ہے، ۵ منٹ کی مہلت والے پیغامات الگ رکھتا ہے، اور ناکام پیغام کو خودکار ایس ایم ایس سے بھیجتا ہے۔"
    },

    adm_ops_shawwal_rollover: {
      id: "adm_ops_shawwal_rollover",
      portal: "admin",
      screen: "admin_ops",
      label: "1-Click Shawwal Hijri Academic Year Rollover",
      labelUr: "شوال سالانہ تعلیمی پروموشن وزرڈ",
      inputType: "3-Step Dry-Run Promotion Wizard (Preview -> Lock -> Commit)",
      required: "Annual Operation (10 Shawwal)",
      example: "1447 AH -> 1448 AH | Promote 382 Passed | Retain 14 | Graduate 28 Huffaz/Alims | Archive Old Ledgers",
      dbTable: "academic_years",
      dbColumn: "hijri_year (VARCHAR 16), start_date (DATE), end_date (DATE), rollover_snapshot_id (UUID)",
      validation: "Runs full dry-run check first; preserves immutable historical Hifz/exam records; allows 24-hour rollback if a class mapping was wrong.",
      visibility: "Mohtamim and Nazim-e-Talimat only (requires 2-person confirmation PIN).",
      why: "Madrasas run on the Shawwal-to-Shaban Hijri calendar, not April-March; automates weeks of manual register copying in 2 minutes.",
      plainExplain: "Moves the whole Madrasa smoothly into the new Hijri year after Ramadan: promotes passing students, marks graduates, and saves last year's registers safely.",
      plainExplainUr: "شوال میں نئے تعلیمی سال کے آغاز پر تمام کامیاب طلبہ کو اگلے درجے میں ترقی دیتا ہے، فارغ التحصیل طلبہ کو الگ کرتا ہے اور پچھلا ریکارڈ محفوظ رکھتا ہے۔"
    },

    adm_ops_anomaly_guard: {
      id: "adm_ops_anomaly_guard",
      portal: "admin",
      screen: "admin_ops",
      label: "Silent Anomaly & Dropout Early-Warning Guard",
      labelUr: "غیر معمولی تبدیلی اور ترکِ تعلیم الرٹ",
      inputType: "Automated Weekly Risk Digest Card",
      required: "System Computed Nightly",
      example: "3 Alerts: Tariq absent 3 Fridays in a row | Halqah 4 zero Sabqi logged in 5 days | Sudden Zakat spike",
      dbTable: "anomaly_alerts",
      dbColumn: "rule_code (VARCHAR 40), severity (ENUM: info, warn, critical), entity_ref (UUID), resolved_by (UUID)",
      validation: "Detects silent patterns: repeated absences, stalled Hifz pace (>10 days same Para), unusual fee waivers, or late Safeer deposits.",
      visibility: "Delivered privately to Mohtamim and Nazim-e-Talimat every Thursday evening before Jumuah.",
      why: "Catches struggling students or administrative gaps weeks before a student drops out or an audit issue grows.",
      plainExplain: "Quietly watches for warning signs like a child missing 3 days in a row or stuck on the same Quran page for 2 weeks, and alerts the Nazim early.",
      plainExplainUr: "خاموشی سے ایسے اشارے پکڑتا ہے مثلاً کسی بچے کی مسلسل غیر حاضری یا ایک ہی صفحے پر دو ہفتے رکنا، تاکہ ناظم صاحب بروقت توجہ دے سکیں۔"
    },

    adm_ops_purdah_mask: {
      id: "adm_ops_purdah_mask",
      portal: "admin",
      screen: "admin_ops",
      label: "Strict Shariah Purdah & Banat Data Masking Switch",
      labelUr: "شرعی پردہ اور بنات ڈیٹا تحفظ کنٹرول",
      inputType: "Tenant-Wide Security Policy Switch + Per-Wing Isolation",
      required: "Always ON for Shu'bah-e-Banat (Girls Wing)",
      example: "Banat Photos: DISABLED | Male Staff Access to Banat Names: BLOCKED | Voice Clips: Female Staff Only",
      dbTable: "tenant_purdah_policies",
      dbColumn: "banat_photo_blocked (BOOLEAN DEFAULT TRUE), cross_gender_rls_strict (BOOLEAN DEFAULT TRUE), wali_contact_masked (BOOLEAN)",
      validation: "Enforced via PostgreSQL Row-Level Security (RLS) so male staff API queries physically return 0 rows for Banat personal records.",
      visibility: "Configured only by Mohtamim; cannot be weakened by technical staff or regular admins.",
      why: "Parents trust Jamia with their daughters' dignity; hardware-grade Purdah isolation ensures zero accidental exposure of Banat photos or voices.",
      plainExplain: "Locks girls' (Banat) wing records so photos are never uploaded, male staff cannot see girls' profiles, and female teachers work in a completely separate space.",
      plainExplainUr: "شعبہ بنات کی تصاویر، آواز اور ذاتی ریکارڈ پر مکمل شرعی پردہ نافذ رکھتا ہے تاکہ مرد عملے کو بنات کا ڈیٹا ہرگز نظر نہ آئے۔"
    },

    /* ======================================================================
       PORTAL 3: USTAD MOBILE APP (14 Fields)
       ====================================================================== */
    ust_roll_status: {
      id: "ust_roll_status",
      portal: "ustad",
      screen: "ustad_roll",
      label: "1-Tap Student Attendance Status (P / A / L / E)",
      labelUr: "ایک ٹیپ حاضری اسٹیٹس (حاضر / غیر حاضر / تاخیر / رخصت)",
      inputType: "Large 52dp Pill Toggle (Defaults Everyone Present -> Tap Exceptions Only)",
      required: "Mandatory Daily Per Halqah / Class",
      example: "All 18 Default Present -> Tap Zaid = Absent (A), Tap Bilal = Late (L) -> Done in 12 Seconds",
      dbTable: "attendance_records",
      dbColumn: "status (ENUM: present, absent, late, excused), marked_at_local (TIMESTAMPTZ), synced_at (TIMESTAMPTZ)",
      validation: "Works 100% offline via PowerSync SQLite; backdated edits automatically suppress parent WhatsApp panic alerts.",
      visibility: "Ustad marks; Mohtamim sees live KPI; Parent receives WhatsApp alert ONLY for Absent/Late after 5-minute grace timer.",
      why: "Marking only the 2 absent kids instead of tapping 20 names saves Ustads precious teaching minutes every single morning.",
      plainExplain: "Everyone starts marked Present so the Ustad only taps the 1 or 2 students who are absent or late, finishing the whole class roll call in 15 seconds.",
      plainExplainUr: "پوری کلاس پہلے سے حاضر ہوتی ہے، استاد صرف غیر حاضر یا دیر سے آنے والے ایک دو طلبہ پر ٹیپ کرتے ہیں اور ۱۵ سیکنڈ میں حاضری مکمل ہو جاتی ہے۔"
    },

    ust_roll_automute: {
      id: "ust_roll_automute",
      portal: "ustad",
      screen: "ustad_roll",
      label: "Masjid & Class Auto-Mute (Adab Mode)",
      labelUr: "مسجد اور کلاس آٹو سائلنٹ (ادب موڈ)",
      inputType: "1-Tap Toggle Tied to Jamia Prayer & Class Schedule",
      required: "Optional (Recommended ON by Default)",
      example: "Auto-Silent Active: Fajr-08:30 AM & All 5 Jamaat Windows (Restores Ringtone After)",
      dbTable: "ustad_device_prefs",
      dbColumn: "auto_mute_enabled (BOOLEAN), mute_during_jamaat (BOOLEAN), mute_during_halqah (BOOLEAN)",
      validation: "Uses Android Do-Not-Disturb permission locally on device; automatically unmutes when class ends so Ustad never misses family calls.",
      visibility: "Private local setting on Ustad's own phone.",
      why: "Preserves the sanctity of Quran recitation and Masjid Jamaat so phones never ring during Hifz hearing or Salah.",
      plainExplain: "Automatically puts the Ustad's phone on silent during Jamaat prayer and class hours, then turns the sound back on afterwards.",
      plainExplainUr: "نمازِ باجماعت اور سبق کے اوقات میں استاد کا موبائل خودکار سائلنٹ کر دیتا ہے اور کلاس کے بعد دوبارہ نارمل کر دیتا ہے۔"
    },

    ust_roll_nfc_tap: {
      id: "ust_roll_nfc_tap",
      portal: "ustad",
      screen: "ustad_roll",
      label: "Optional NFC / QR Student ID Card Tap",
      labelUr: "اختیاری این ایف سی / کیو آر شناختی کارڈ ٹیپ",
      inputType: "Contactless Phone-Back Tap or Quick QR Scan",
      required: "Optional (Zero Extra Hardware Needed)",
      example: "Student taps Jamia ID card on Ustad phone -> Marked Present (07:04 AM) + Opens Sabaq Card",
      dbTable: "attendance_records",
      dbColumn: "capture_method (ENUM: tap_ui, nfc_card, qr_scan), card_uid_hash (VARCHAR 64)",
      validation: "Matches encrypted card UID against active student roster; prevents double-taps within 60 seconds.",
      visibility: "Instantly pops open that exact student's Hifz Mushaf screen for the Ustad.",
      why: "Great for large Maktab halls with 50+ kids: students tap their card as they walk in and attendance finishes itself.",
      plainExplain: "Students simply touch their Jamia ID card to the teacher's phone as they sit down to mark attendance and open their Quran page instantly.",
      plainExplainUr: "طالب علم کلاس میں آتے ہی اپنا شناختی کارڈ استاد کے موبائل سے ٹچ کرتا ہے جس سے حاضری لگ جاتی ہے اور اس کا سبق کھل جاتا ہے۔"
    },

    ust_hifz_sabaq_range: {
      id: "ust_hifz_sabaq_range",
      portal: "ustad",
      screen: "ustad_hifz",
      label: "Today's New Sabaq (Para, Surah, Ayat & Lines)",
      labelUr: "آج کا نیا سبق (پارہ، سورت، آیات اور سطریں)",
      inputType: "Smart Auto-Next Picker + Swipe Pass/Repeat Gesture",
      required: "Mandatory for Hifz & Nazirah Students",
      example: "Para 1 | سُوْرَةُ الْبَقَرَةِ (2:1-5) | الٓمّٓ ... اُولٰٓىِٕكَ | 15-Line Page 2 (7 Lines) | Grade: Mumtaz",
      dbTable: "hifz_sabaq_logs",
      dbColumn: "para_no (SMALLINT), surah_no (SMALLINT), ayah_from (SMALLINT), ayah_to (SMALLINT), lines_count (SMALLINT), rating (ENUM)",
      validation: "Auto-suggests starting from yesterday's ending Ayah + 1; validates Ayah bounds against 15-line Indo-Pak Mushaf index (6236 Ayahs).",
      visibility: "Ustad logs; Nazim tracks monthly lines velocity; Parent sees clean Urdu summary + Mushaf progress bar.",
      why: "Auto-filling yesterday's ending point means the Ustad only picks the new ending Ayah and swipes Pass - cutting logging to under 10 seconds.",
      plainExplain: "Automatically starts where the child stopped yesterday so the Ustad just taps the new ending line and swipes Pass or Repeat.",
      plainExplainUr: "کل جہاں سبق ختم ہوا تھا وہاں سے خودکار شروع ہوتا ہے، استاد صرف آج کا اختتام منتخب کر کے پاس یا دہرانے پر سوائپ کر دیتے ہیں۔"
    },

    ust_hifz_sabqi_fsrs: {
      id: "ust_hifz_sabqi_fsrs",
      portal: "ustad",
      screen: "ustad_hifz",
      label: "Smart Sabqi (Recent Para) with FSRS Memory Radar",
      labelUr: "سبقی (حالیہ پارہ) اور یادداشت کمزوری ریڈار",
      inputType: "Auto-Suggested Page Queue + Mistake Counter (+/-)",
      required: "Mandatory for Active Hifz Students",
      example: "Sabqi: Para 14 (Pages 262-266) | 1 Mutashabih Slip | FSRS Next Review: Tomorrow",
      dbTable: "hifz_sabqi_fsrs_state",
      dbColumn: "page_no (SMALLINT), stability_days (REAL), difficulty_score (REAL), next_due_date (DATE), slips_count (SMALLINT)",
      validation: "Uses Free Spaced Repetition Scheduler (FSRS) to surface weak pages automatically before the child forgets them.",
      visibility: "Ustad sees 'Needs Extra Sabqi' amber tag on weak pages; Parent sees Sabqi quality rating.",
      why: "Prevents the classic Hifz tragedy where a student rushes forward to Para 20 while quietly forgetting Paras 10 to 15.",
      plainExplain: "Remembers which recent pages a student stumbled on and gently brings those exact pages back for revision before the child forgets them.",
      plainExplainUr: "جن حالیہ صفحات میں بچے نے غلطی کی ہو انہیں یاد رکھتا ہے اور بھولنے سے پہلے دوبارہ سبقی سننے کی یاد دہانی کراتا ہے۔"
    },

    ust_hifz_manzil_para: {
      id: "ust_hifz_manzil_para",
      portal: "ustad",
      screen: "ustad_hifz",
      label: "Manzil (Old Revision) Para & Quarter Selector",
      labelUr: "منزل (پچھلا دور) پارہ اور ربع انتخاب",
      inputType: "Para Grid (1-30) + Rub/Nisf/Full Chip",
      required: "Mandatory for Students with 1+ Memorized Paras",
      example: "Manzil: Para 7 (Full Para) | Mistakes: 2 (Atkan) | Quality: Jayyid Jiddan",
      dbTable: "hifz_manzil_logs",
      dbColumn: "para_no (SMALLINT), portion (ENUM: rub, nisf, salasah, full), mistakes_cnt (SMALLINT), heard_by_id (UUID)",
      validation: "Para number must be <= student's completed Para list; automatically rotates to the next due Para in the child's Manzil cycle.",
      visibility: "Ustad and Nazim see full 30-Para heat map (Green Strong / Amber Weak / Red Unheard >14 days).",
      why: "Gives a visual 30-Para strength map so Ustads immediately know which older Paras need extra revision before Ramadan Taraweeh.",
      plainExplain: "Tracks old Quran revision (Manzil) para by para and colors strong Paras green and weak Paras amber so nothing gets neglected.",
      plainExplainUr: "پرانے یاد شدہ پاروں (منزل) کا ریکارڈ رکھتا ہے اور مضبوط پاروں کو سبز اور کمزور پاروں کو پیلے رنگ میں دکھاتا ہے۔"
    },

    ust_hifz_mushaf_pin: {
      id: "ust_hifz_mushaf_pin",
      portal: "ustad",
      screen: "ustad_hifz",
      label: "15-Line Indo-Pak Mushaf Word Mistake Pin",
      labelUr: "۱۵ سطری مصحف پر غلطی کا نشان (پن)",
      inputType: "Tap Directly on Word in AlQuran Neo Mushaf -> Color Tag",
      required: "Optional (1-Tap Per Mistake)",
      example: "Word Pinned: الضَّآلِّيْنَ (Red: Madd Lazim 6 Harakat) | لَاۤ إِلٰهَ (Amber: Madd Munfasil)",
      dbTable: "hifz_mushaf_pins",
      dbColumn: "mushaf_page (SMALLINT), word_index (INT), pin_type (ENUM: atkan, harakah, tajweed_madd, mutashabih), is_resolved (BOOLEAN)",
      validation: "Renders in AlQuran Neo Hanafi script (U+0653 Muttasil/Lazim, U+06E4 Munfasil, U+0670 Khari Zabar); pins stay highlighted until resolved.",
      visibility: "Ustad sees previous red pins next time student recites that page; Parent sees exact highlighted word to practice at home.",
      why: "Replaces pencil scratches on paper Mushafs with clean, permanent visual memory of every Madd, Harakah, and Mutashabih slip.",
      plainExplain: "The Ustad simply taps the exact Arabic word on the screen where the child made a Tajweed or memory slip, so both child and parent see exactly what to practice.",
      plainExplainUr: "استاد اسکرین پر موجود ۱۵ سطری مصحف کے عین اس لفظ پر ٹیپ کر دیتے ہیں جہاں غلطی ہوئی ہو تاکہ گھر پر والدین بھی وہی لفظ دہرا سکیں۔"
    },

    ust_hifz_saami: {
      id: "ust_hifz_saami",
      portal: "ustad",
      screen: "ustad_hifz",
      label: "Saami (Peer / Assistant Listener) Tag",
      labelUr: "سامع (ساتھی یا معاون قاری) کا اندراج",
      inputType: "Quick Dropdown (Self Ustad vs Senior Student Saami)",
      required: "Optional (Defaults to Logged-In Ustad)",
      example: "Manzil Heard By: Hafiz Salman (Senior Saami) -> Spot-Checked by Qari Sahab",
      dbTable: "hifz_manzil_logs",
      dbColumn: "listener_type (ENUM: ustad, assistant, peer_saami), saami_student_id (UUID NULL)",
      validation: "Flags if a student has only been heard by a peer Saami for >4 consecutive days without direct Ustad spot-check.",
      visibility: "Nazim-e-Talimat sees balanced Ustad vs Saami ratio; prevents over-reliance on young peers.",
      why: "Reflects real Madrasa tradition where senior Huffaz help listen to Manzil while ensuring the main Qari Sahab still checks every student directly.",
      plainExplain: "Records whether the main Ustad heard the revision or a senior student Saami helped listen, and reminds the Qari Sahab to spot-check regularly.",
      plainExplainUr: "درج کرتا ہے کہ منزل خود استاد نے سنی یا کسی سینئر طالب علم (سامع) نے، اور استاد کو باقاعدہ چیکنگ کی یاد دلاتا رہتا ہے۔"
    },

    ust_hifz_undo_grace: {
      id: "ust_hifz_undo_grace",
      portal: "ustad",
      screen: "ustad_hifz",
      label: "5-10 Min Parent Alert Grace Timer (Undo)",
      labelUr: "والدین کو پیغام سے قبل ۵ منٹ کی واپسی مہلت",
      inputType: "Background Queue Timer (NotifyAfterUtc) + Bottom Undo Snackbar",
      required: "Automatic (System Enforced)",
      example: "Queued -> Sends at 09:15 AM (04:42 left to Undo)",
      dbTable: "audit_logs_powersync_outbox",
      dbColumn: "notify_after_utc (TIMESTAMPTZ) + is_backdated (BOOL)",
      validation: "If entry_date < TODAY, skip alert silently. If TODAY, hold 5-10 min before WhatsApp dispatch.",
      visibility: "Ustad sees 1-Tap Undo bar; Admin sees Delivery Queue; Parent only receives final confirmed message.",
      why: "Discovered from HifzTracker .NET decompile: stops elder Ustads from accidentally panicking parents with a wrong tap.",
      plainExplain: "When an Ustad marks a student absent or logs mistakes, the app waits 5 minutes before sending WhatsApp so any accidental tap can be fixed calmly.",
      plainExplainUr: "جب استاد حاضری یا سبق درج کریں تو سسٹم ۵ منٹ رک کر والدین کو پیغام بھیجتا ہے تاکہ غلط کلک کی صورت میں فوراً اصلاح ہو سکے۔"
    },

    ust_voice_mic_btn: {
      id: "ust_voice_mic_btn",
      portal: "ustad",
      screen: "ustad_voice",
      label: "64dp Hold-to-Speak Urdu Voice Button",
      labelUr: "بڑا اردو وائس سبق بٹن (دبائیں اور بولیں)",
      inputType: "Extra-Large 64dp Tactile Microphone Button (High-Contrast Emerald)",
      required: "Optional (Zero-Typing Mode for Elder Ustads)",
      example: "Hold & Speak: 'Zaid ne aaj Para 15 Surah Bani Israil ki 10 satrein sunayi, do atkan thin, pass kar do'",
      dbTable: "voice_sabaq_utterances",
      dbColumn: "audio_blob_local (BYTEA), duration_ms (INT), lang_hint (VARCHAR 10 DEFAULT 'ur-IN')",
      validation: "Records cleanly even in noisy Halqah rooms (noise-gate filter); queues offline and transcribes immediately when Wi-Fi returns.",
      visibility: "Audio stays private to Ustad and transcription engine; deleted after 30 days unless saved as Parent Urdu feedback.",
      why: "Many respected elder Qari Sahabs dislike small phone keyboards; a single giant voice button gives them 100% digital power in natural Urdu.",
      plainExplain: "A big, easy-to-press microphone button where an Ustad simply speaks the student's Sabaq in plain Urdu instead of typing anything.",
      plainExplainUr: "بزرگ اور مصروف اساتذہ کے لیے ایک بڑا مائیک بٹن، جسے دبا کر صرف سادہ اردو میں سبق بول دیں اور ٹائپنگ کی ضرورت نہ رہے۔"
    },

    ust_voice_parsed_json: {
      id: "ust_voice_parsed_json",
      portal: "ustad",
      screen: "ustad_voice",
      label: "AI Voice-to-Sabaq Confirmation Card",
      labelUr: "آواز سے تیار شدہ سبق کی تصدیقی کارڈ",
      inputType: "Structured Preview Card with 1-Tap 'Confirm (Theek Hai)' / 'Edit'",
      required: "Mandatory Ustad Confirmation Before Saving",
      example: "Student: Zaid Khan | Para 15, Surah 17 (10 Lines) | Mistakes: 2 | Status: PASS -> [Confirm]",
      dbTable: "voice_sabaq_utterances",
      dbColumn: "parsed_payload_json (JSONB), confidence_score (REAL), confirmed_by_ustad (BOOLEAN)",
      validation: "Never auto-commits below 100% Ustad tap; highlights uncertain words (like similar student names) in yellow for 1-tap choice.",
      visibility: "Shown in large clear Urdu + numbers right after Ustad releases the mic button.",
      why: "Combines AI speed with human accuracy: nothing enters a student's official Hifz record until the Ustad reads it and taps 'Theek Hai'.",
      plainExplain: "Turns the Ustad's spoken Urdu into a neat summary card showing student name, Para, lines, and mistakes so the Ustad just taps 'Confirm'.",
      plainExplainUr: "استاد کی بولی ہوئی اردو کو صاف کارڈ میں بدل کر دکھاتا ہے تاکہ استاد ایک نظر دیکھ کر صرف 'ٹھیک ہے' پر کلک کر دیں۔"
    },

    ust_niz_kitab_page: {
      id: "ust_niz_kitab_page",
      portal: "ustad",
      screen: "ustad_nizami",
      label: "Dars-e-Nizami Kitab Daily Page & Bab Tracker",
      labelUr: "درسِ نظامی کتاب روزانہ صفحہ اور باب ریکارڈ",
      inputType: "Book Card + Page/Bab Stepper (e.g., Hidayah, Bukhari, Jalalayn)",
      required: "Mandatory Daily Per Period",
      example: "Al-Hidayah Vol 1 (Kitab-ul-Buyu) | Page 142 -> 146 (+4 Pages Today)",
      dbTable: "nizami_kitab_logs",
      dbColumn: "kitab_id (UUID), bab_title (VARCHAR 160), page_from (INT), page_to (INT), total_target_pages (INT)",
      validation: "Checks page_to <= total_target_pages; allows marking 'Tamreen / Ijra' revision days when page count stays same.",
      visibility: "Mufti/Ustad logs in 5 seconds; Nazim-e-Talimat sees syllabus completion % across all 8 Darajahs.",
      why: "Replaces end-of-year syllabus panic by tracking every Kitab smoothly from Shawwal through Shaban.",
      plainExplain: "Lets Dars-e-Nizami teachers log which page and chapter of Hidayah, Bukhari, or Nahw Meer they taught today in two quick taps.",
      plainExplainUr: "درسِ نظامی کے اساتذہ دو کلک میں درج کر سکتے ہیں کہ آج ہدایہ، بخاری یا نحو میر کا کون سا باب اور صفحہ پڑھایا گیا۔"
    },

    ust_niz_pacing_radar: {
      id: "ust_niz_pacing_radar",
      portal: "ustad",
      screen: "ustad_nizami",
      label: "Shawwal-to-Shaban Syllabus Pacing Radar",
      labelUr: "شوال تا شعبان نصاب رفتار ریڈار",
      inputType: "Visual Progress Bar (Actual % vs Expected Hijri Calendar %)",
      required: "Auto-Calculated Weekly",
      example: "Mishkat Vol 1: 68% Done vs 72% Expected (4 Days Behind - Add 1 Page/Day)",
      dbTable: "nizami_pacing_snapshots",
      dbColumn: "actual_pct (NUMERIC 5,2), expected_pct (NUMERIC 5,2), variance_days (SMALLINT), status_band (ENUM: ahead, on_track, behind)",
      validation: "Excludes Eid, Ashura, and scheduled Jamia holidays from working-day math so the pacing target is realistic.",
      visibility: "Visible privately to the Ustad teaching that Kitab and Nazim-e-Talimat.",
      why: "Instead of discovering in Rajab that 150 pages are left before Wifaq exams, the radar gently flags a 4-day lag back in Safar.",
      plainExplain: "Compares how much of the book is finished against how many weeks remain before annual exams, warning early if a book is falling behind.",
      plainExplainUr: "کتاب کے مکمل شدہ حصے کا امتحانات سے باقی دنوں کے ساتھ موازنہ کرتا ہے تاکہ کوئی کتاب پیچھے رہ جائے تو مہینوں پہلے معلوم ہو جائے۔"
    },

    ust_niz_takrar_pair: {
      id: "ust_niz_takrar_pair",
      portal: "ustad",
      screen: "ustad_nizami",
      label: "Evening Takrar (Peer Revision) Group & Attendance",
      labelUr: "مغرب/عشاء تکرار گروپ اور حاضری",
      inputType: "Paired Circle Chips (Muqarrir + Partner Students)",
      required: "Mandatory for Residential Dars-e-Nizami Classes",
      example: "Circle 3 (Sharh-ul-Wiqayah): Muqarrir: Talha + 3 Partners | Maghrib Takrar: Completed",
      dbTable: "nizami_takrar_sessions",
      dbColumn: "circle_id (UUID), muqarrir_student_id (UUID), member_ids (UUID[]), completed_at (TIMESTAMPTZ)",
      validation: "Ensures every weak student is paired with a strong Muqarrir; logs evening completion with 1 tap by Monitor or Nigran.",
      visibility: "Class Ustad and Hostel Nigran see which Takrar circles ran smoothly each evening.",
      why: "In Dars-e-Nizami, evening Takrar is half the learning; tracking pairs ensures quiet students never get left out.",
      plainExplain: "Organizes evening peer study circles (Takrar) by pairing strong and developing students together and recording that evening revision happened.",
      plainExplainUr: "شام کے تکرار کے حلقے منظم کرتا ہے جن میں ذہین اور کمزور طلبہ کی جوڑی بنائی جاتی ہے اور روزانہ تکرار کی حاضری درج ہوتی ہے۔"
    },

    /* ======================================================================
       PORTAL 4: PARENT / WALI APP & WHATSAPP (11 Fields)
       ====================================================================== */
    par_child_switcher: {
      id: "par_child_switcher",
      portal: "parent",
      screen: "parent_today",
      label: "Multi-Child Sibling Switcher Bar",
      labelUr: "متعدد بچوں کا سوئچر (بھائی بہن)",
      inputType: "Top Avatar Pill Row (One Login for Entire Family)",
      required: "Auto-Populated by Wali WhatsApp Number",
      example: "[Zaid - Hifz Para 14]  |  [Aisha - Banat Nazirah]  |  [Umar - Maktab Qaida]",
      dbTable: "student_guardians",
      dbColumn: "guardian_id (UUID), student_id (UUID), relation (ENUM: father, mother, uncle, guardian)",
      validation: "Links all siblings under one verified phone number automatically; respects Banat photo-hiding rules (shows clean monogram icon).",
      visibility: "Only the verified Wali sees their own children; zero cross-family visibility.",
      why: "Many families send 2 to 4 children to the same Jamia; parents should never need separate passwords for each child.",
      plainExplain: "If a parent has two or three children studying in Jamia, they see all of them in one place and switch between them with a single tap.",
      plainExplainUr: "اگر ایک ہی گھر کے دو یا تین بچے جامعہ میں پڑھتے ہوں تو والدین ایک ہی لاگ ان میں ایک ٹیپ سے ہر بچے کی رپورٹ دیکھ سکتے ہیں۔"
    },

    par_today_sabaq_card: {
      id: "par_today_sabaq_card",
      portal: "parent",
      screen: "parent_today",
      label: "Today's Sabaq, Sabqi & Manzil Summary Card",
      labelUr: "آج کے سبق، سبقی اور منزل کا خلاصہ کارڈ",
      inputType: "Color-Coded Daily Progress Card (English + Urdu + Arabic Ayah)",
      required: "Auto-Delivered After Ustad's 5-Min Grace Window",
      example: "Present | Sabaq: سُوْرَةُ الْفَاتِحَةِ (7 Ayahs) - Mumtaz | Sabqi: Para 1 (1 Slip) | Manzil: Para 30",
      dbTable: "hifz_daily_parent_cards",
      dbColumn: "student_id (UUID), card_date (DATE), sabaq_summary_ur (TEXT), pinned_words_json (JSONB), grade_badge (VARCHAR 24)",
      validation: "Displays Mushaf words in AlQuran Neo Hanafi script with exact tashkeel; highlights any Ustad mistake pins clearly.",
      visibility: "Parent sees their child's card immediately on phone app and mirrored cleanly in WhatsApp.",
      why: "Gives busy working fathers and mothers exact clarity every evening on what their child memorized today.",
      plainExplain: "A clear, friendly daily report showing whether the child attended, what new Quran lines they learned, and which words need a little practice at home.",
      plainExplainUr: "والدین کو روزانہ سادہ کارڈ پر دکھاتا ہے کہ بچہ حاضر تھا، آج کون سا نیا سبق سنایا، اور گھر پر کن الفاظ کی مشق کرانی ہے۔"
    },

    par_urdu_suniye_audio: {
      id: "par_urdu_suniye_audio",
      portal: "parent",
      screen: "parent_today",
      label: "1-Tap Urdu Audio Summary ('Suniye' Button)",
      labelUr: "اردو آڈیو خلاصہ ('سنیے' بٹن)",
      inputType: "Large Green Speaker Play Button (Auto-Generated Natural Urdu TTS / Ustad Voice)",
      required: "Auto-Generated on Every Daily Card",
      example: "Audio (18 sec): 'Assalamu Alaikum! Aaj Zaid ne Para 14 ke 10 satrein achhe se sunayi...'",
      dbTable: "parent_audio_summaries",
      dbColumn: "daily_card_id (UUID), audio_url_signed (TEXT), duration_sec (SMALLINT), played_at (TIMESTAMPTZ)",
      validation: "Small compressed Opus/MP3 (<40 KB) so it plays smoothly even on slow 3G/2G village networks.",
      visibility: "Parent taps once in App or plays directly as a WhatsApp Voice Note.",
      why: "Many loving parents or grandparents cannot read English or small phone text; hearing a polite 15-second Urdu voice note includes every family equally.",
      plainExplain: "Parents who prefer listening instead of reading can tap 'Suniye' to hear a warm, polite 15-second Urdu voice summary of their child's day.",
      plainExplainUr: "جو والدین یا دادا دادی پڑھنے کے بجائے سننا پسند کرتے ہیں وہ 'سنیے' بٹن دبا کر ۱۵ سیکنڈ میں بچے کی پوری رپورٹ اردو آواز میں سن سکتے ہیں۔"
    },

    par_custom_threshold: {
      id: "par_custom_threshold",
      portal: "parent",
      screen: "parent_today",
      label: "Parent Custom Alert Sensitivity Slider",
      labelUr: "والدین کی مرضی کی الرٹ سیٹنگ",
      inputType: "3-Level Preference Selector (Every Day / Only Mistakes >3 / Weekly Digest)",
      required: "Optional (Defaults to Daily Evening Summary)",
      example: "Notify Immediately on Absence | Send Sabaq Summary at 07:30 PM | Alert if Mistakes >= 3",
      dbTable: "parent_notification_prefs",
      dbColumn: "guardian_id (UUID), mistake_alert_threshold (SMALLINT DEFAULT 3), digest_time_local (TIME), mute_minor_alerts (BOOLEAN)",
      validation: "Absence and Emergency Hostel alerts can NEVER be muted; only routine daily Hifz notifications respect quiet hours.",
      visibility: "Parent controls freely; reduces WhatsApp fatigue while keeping critical safety alerts 100% active.",
      why: "Busy parents stop muting Jamia's WhatsApp channel when they can choose when and how often routine reports arrive.",
      plainExplain: "Lets parents pick their preferred evening time for daily summaries and decide how many mistakes should trigger an extra alert, without ever blocking urgent safety alerts.",
      plainExplainUr: "والدین اپنی سہولت سے روزانہ رپورٹ کا وقت طے کر سکتے ہیں تاکہ واٹس ایپ پیغامات کی بھرمار نہ ہو، جبکہ غیر حاضری کی اطلاع ہمیشہ فوری ملے۔"
    },

    par_wa_reply_buttons: {
      id: "par_wa_reply_buttons",
      portal: "parent",
      screen: "parent_wa",
      label: "Zero-App 2-Way WhatsApp Interactive Buttons",
      labelUr: "بغیر ایپ دو طرفہ واٹس ایپ بٹن",
      inputType: "WhatsApp Official Cloud API Quick-Reply Buttons (Max 3 Per Message)",
      required: "Always Included in WhatsApp Messages",
      example: "[1. Sun Liya / سُن لیا]  |  [2. Kal Chhutti / کل چھٹی]  |  [3. Ustad Se Baat / استاد سے بات]",
      dbTable: "whatsapp_inbound_actions",
      dbColumn: "wa_message_id (VARCHAR 80), guardian_id (UUID), action_code (ENUM: sun_liya, request_leave, request_callback), received_at (TIMESTAMPTZ)",
      validation: "Uses verified Meta WhatsApp Business webhook signature; routes 'Kal Chhutti' directly into Ustad's morning roll call screen.",
      visibility: "Works on any basic smartphone with WhatsApp - parents do NOT even need to download an app.",
      why: "Over 95% of Madrasa parents already use WhatsApp daily; meeting them inside WhatsApp achieves near-100% engagement from day one.",
      plainExplain: "Parents do not even have to install a new app: every WhatsApp report has simple tap buttons to confirm homework, inform about tomorrow's leave, or request a call.",
      plainExplainUr: "والدین کو الگ ایپ انسٹال کرنے کی بھی ضرورت نہیں؛ واٹس ایپ پیغام کے نیچے موجود بٹن دبا کر چھٹی کی اطلاع یا استاد سے رابطہ کیا جا سکتا ہے۔"
    },

    par_wa_sun_liya_ack: {
      id: "par_wa_sun_liya_ack",
      portal: "parent",
      screen: "parent_wa",
      label: "'Sun Liya' (Heard Sabaq at Home) Confirmation",
      labelUr: "'سُن لیا' (گھر پر سبق سننے کی تصدیق)",
      inputType: "1-Tap Green Acknowledgement Button (App & WhatsApp)",
      required: "Optional Home-Revision Signal",
      example: "Father tapped 'Sun Liya' at 08:45 PM -> Ustad sees Green Home-Tick next morning",
      dbTable: "hifz_home_acknowledgements",
      dbColumn: "daily_card_id (UUID), acknowledged_by_id (UUID), home_practice_mins (SMALLINT NULL), ack_at (TIMESTAMPTZ)",
      validation: "Deduplicated per student per day; gently boosts student's home-support streak without shaming parents who miss a day.",
      visibility: "Shows a quiet green tick next to the child's name on Ustad's morning Hifz screen.",
      why: "Connects Madrasa and home: when a child knows their father will listen to their Sabaq and tap 'Sun Liya', Hifz speed nearly doubles.",
      plainExplain: "After listening to their child practice at home, the parent taps 'Sun Liya' so the Ustad knows the next morning that the family revised together.",
      plainExplainUr: "گھر پر بچے سے سبق سننے کے بعد والدین 'سُن لیا' بٹن دبا دیتے ہیں جس سے اگلی صبح استاد کو گھر کی محنت کا علم ہو جاتا ہے۔"
    },

    par_chhutti_otp: {
      id: "par_chhutti_otp",
      portal: "parent",
      screen: "parent_pass",
      label: "Hostel Chhutti 6-Digit Security Gate OTP",
      labelUr: "ہاسٹل چھٹی ۶ ہندسوں کا حفاظتی گیٹ او ٹی پی",
      inputType: "Time-Limited 6-Digit Gate Pass + Authorized Pickup Person Photo/ID",
      required: "Mandatory for Any Hostel Student Leaving Campus",
      example: "Pass #CH-419 | Pickup By: Father (Haji Imran) | Gate OTP: 849-201 | Return By: Sun 06:00 PM",
      dbTable: "hostel_leave_passes",
      dbColumn: "student_id (UUID), approved_by_warden (UUID), pickup_person_name (VARCHAR 100), gate_otp_hash (CHAR 64), return_due_at (TIMESTAMPTZ)",
      validation: "Gatekeeper cannot open checkout without matching OTP sent ONLY to registered father/Wali's WhatsApp; auto-updates Matbakh & Fire Muster.",
      visibility: "Parent requests -> Warden approves -> Watchman verifies OTP at gate -> Parent gets instant 'Child Checked Out Safely' WhatsApp.",
      why: "Eliminates unauthorized child pickup risk completely and gives parents peace of mind the exact minute their child leaves or re-enters the gate.",
      plainExplain: "Before any hostel student leaves campus, a secret 6-digit OTP goes to the registered parent's phone and must be verified at the gate, keeping every child 100% safe.",
      plainExplainUr: "ہاسٹل کا کوئی طالب علم بغیر سرپرست کے واٹس ایپ پر آنے والے ۶ ہندسوں کے او ٹی پی کے گیٹ سے باہر نہیں جا سکتا، جس سے بچے کی حفاظت یقینی ہوتی ہے۔"
    },

    par_carline_im_here: {
      id: "par_carline_im_here",
      portal: "parent",
      screen: "parent_pass",
      label: "Day-Scholar Dismissal 'I Am At Gate' Button",
      labelUr: "چھٹی کے وقت 'میں گیٹ پر ہوں' بٹن",
      inputType: "1-Tap Geofenced Arrival Button (Within 200m of Jamia Gate)",
      required: "Optional for Day-Scholar Maktab Pickups",
      example: "Zaid's Father arrived at Gate 2 -> Classroom Screen announces 'Zaid Ready for Pickup'",
      dbTable: "dismissal_queue_events",
      dbColumn: "student_id (UUID), guardian_id (UUID), gate_label (VARCHAR 24), arrived_at (TIMESTAMPTZ), handed_over_at (TIMESTAMPTZ)",
      validation: "Active only during dismissal window (e.g., 15 min before/after closing); clears from gate monitor once Watchman taps 'Handed Over'.",
      visibility: "Gate Watchman and Classroom Monitor see live pickup queue; cuts street traffic congestion outside the Masjid.",
      why: "Stops chaotic crowding outside the Madrasa gate at Maghrib/Asr dismissal and ensures little children are handed strictly to their parents.",
      plainExplain: "When arriving to pick up a day student, the parent taps 'I Am Here' so the child is sent smoothly to the gate without crowding or long waiting.",
      plainExplainUr: "چھٹی کے وقت والدین گیٹ پر پہنچ کر یہ بٹن دبا دیتے ہیں تاکہ بچہ سکون سے گیٹ پر آ جائے اور باہر رش یا انتظار نہ ہو۔"
    },

    par_fee_upi_link: {
      id: "par_fee_upi_link",
      portal: "parent",
      screen: "parent_fees",
      label: "1-Tap UPI / Card Fee Payment & Auto-Receipt",
      labelUr: "ایک ٹیپ یو پی آئی فیس ادائیگی اور فوری رسید",
      inputType: "Deep-Link Pay Button (GPay / PhonePe / Paytm / Card) + PDF Receipt",
      required: "Optional (Cash at Office Still Supported)",
      example: "Shawwal Tuition + Hostel Fee: Rs 1,500 -> [Pay via UPI] -> Instant Signed Receipt #FEE-9021",
      dbTable: "fee_invoices",
      dbColumn: "invoice_no (VARCHAR 32 UNIQUE), net_due_paise (BIGINT), paid_paise (BIGINT), payment_mode (ENUM: upi, cash, bank, muafi), receipt_url (TEXT)",
      validation: "Reconciles payment webhook automatically in real time; never charges late penalty interest (zero Riba policy).",
      visibility: "Parent sees full fee history; Accountant sees reconciled invoice with zero manual cash counting.",
      why: "Lets busy parents pay monthly fees in 10 seconds from home while keeping strict Islamic zero-interest (no Riba late fee) rules.",
      plainExplain: "Parents can pay monthly tuition or hostel fees directly via UPI in one tap and get an instant official receipt, with zero interest or late-fee penalties.",
      plainExplainUr: "والدین گھر بیٹھے ایک کلک میں یو پی آئی کے ذریعے فیس ادا کر کے فوری رسید حاصل کر سکتے ہیں، اور شرعی اصول کے تحت کوئی لیٹ فیس سود نہیں ہوتا۔"
    },

    par_canteen_balance: {
      id: "par_canteen_balance",
      portal: "parent",
      screen: "parent_fees",
      label: "Hostel Canteen Pocket-Money Wallet & Daily Cap",
      labelUr: "ہاسٹل کینٹین جیب خرچ والٹ اور روزانہ حد",
      inputType: "Prepaid Ledger Balance + Parent-Set Daily Limit (e.g., Rs 40/day)",
      required: "Optional for Boarding Students",
      example: "Balance: Rs 340 | Daily Spend Cap: Rs 40/day | Today: Milk & Notebook (Rs 35)",
      dbTable: "student_canteen_wallets",
      dbColumn: "student_id (UUID UNIQUE), balance_paise (BIGINT), daily_limit_paise (BIGINT), last_txn_at (TIMESTAMPTZ)",
      validation: "Blocks purchases exceeding daily_limit_paise or zero balance; no cash handling required for young hostel kids.",
      visibility: "Parent tops up via UPI and sees itemized purchases; Canteen Incharge scans student ID card to deduct.",
      why: "Prevents theft or loss of loose cash in hostel dormitories and stops young students from spending a whole month's pocket money on snacks in two days.",
      plainExplain: "Replaces loose cash in the hostel with a safe pocket-money balance where parents set a daily limit (like Rs 40/day) and see what their child bought.",
      plainExplainUr: "ہاسٹل میں نقد پیسے گم ہونے سے بچانے کے لیے محفوظ جیب خرچ کھاتہ، جس میں والدین روزانہ کی حد مقرر کر سکتے ہیں۔"
    },

    par_muafi_private_req: {
      id: "par_muafi_private_req",
      portal: "parent",
      screen: "parent_fees",
      label: "Private Dignified Fee Muafi (Concession) Request",
      labelUr: "رازدارانہ باوقار فیس معافی درخواست",
      inputType: "Confidential Form Routed Exclusively to Mohtamim",
      required: "Optional (100% Confidential)",
      example: "Request: 50% Concession for 3 Months (Medical Hardship) -> Status: Approved Privately by Mohtamim",
      dbTable: "fee_muafi_requests",
      dbColumn: "student_id (UUID), requested_waiver_pct (SMALLINT), reason_encrypted (TEXT), funding_source (ENUM: zakat_tamleek, lillah_waiver), approved_by_mohtamim (UUID)",
      validation: "Encrypted at rest; if approved from Zakat pool, automatically verifies non-Sayyid status and triggers Tamleek workflow; never shown to teachers or classmates.",
      visibility: "Visible ONLY to the Parent and Mohtamim (and Accountant only as an anonymous ledger credit once approved); zero visibility to Ustads or other parents.",
      why: "Protects the self-respect (Izzat-e-Nafs) of deserving families going through financial hardship so no child ever leaves Islamic education due to embarrassment.",
      plainExplain: "Lets families facing financial hardship ask privately for fee concession straight to Mufti Faisal Sahab, completely hidden from teachers, students, and office clerks.",
      plainExplainUr: "مالی تنگی کی صورت میں والدین مکمل رازداری اور عزتِ نفس کے ساتھ براہِ راست مہتمم صاحب سے فیس معافی کی درخواست کر سکتے ہیں جس کا علم اساتذہ یا طلبہ کو ہرگز نہیں ہوتا۔"
    }
  }
};
