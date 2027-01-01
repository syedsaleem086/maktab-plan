/* ==========================================================================
   MADRASA MARKAZUL QURAN WAS SUNNAH - INTERACTIVE 4-PORTAL DATA BLUEPRINT
   Offline Physical Residential Madrasa (Est. 2013)
   Khanqah Darul Ehsan, Quba Colony, Giddappanahalli, Sulibele, Taluka Hoskote,
   Bengaluru 562129, India | markazqws@gmail.com | 7760490593 / 7666341815
   Attaches window.MAKTAB_PORTALS for the interactive clickable UI & Field Inspector.
   Audience: Patron Hazrat Maulana Syed Muhammad Talha Sahab Qasmi (D.B.),
   Mufti Abu Hurairah Faisal Sahab, Haji Yusuf Sahab, Mufti Muhammad Suhaib Sahab,
   Maulana Abu Abdullah Zubair Ahmad Sahab, Hazrat Maulana Abdul Basit Sahab,
   Janab Shahbaz Bhai & Development Team.
   ========================================================================== */

window.MAKTAB_PORTALS = {
  portals: [
    {
      id: "public",
      badge: "PORTAL 1",
      name: "Public Home Page",
      nameUr: "پبلک ہوم پیج (عمومی ویب سائٹ)",
      audience: "Parents, Well-Wishers, Alumni (~50) & Visitors (No Login Required)",
      audienceUr: "والدین، مخیر حضرات، فضلاء اور زائرین (بغیر لاگ ان)",
      device: "web",
      color: "#0B4F3E",
      summary: "The digital front gate of Madrasa Markazul Quran Was Sunnah (Est. 2013, Quba Colony, Hoskote, Bengaluru): physical residential admissions (Hifz, Nazirah, Tajweed + N.I.O.S. up to Class 10), dignified Transparent Madrasa Needs List (Hazrat Thanwi & Hazrat Hardoi principle, zero soliciting), Shariah-segregated Zakat/Lillah Bank/IFSC support, and QR receipt & Sanad verification.",
      summaryUr: "مدرسہ مرکز القرآن والسنہ (قائم شدہ ۲۰۱۳ء، خانقاہ دارالاحسان، قباء کالونی، سولی بیلے، ہوسکوٹے، بنگلور) کا ڈیجیٹل گیٹ: اقامتی داخلہ (حفظ، ناظرہ، تجوید مع این آئی او ایس دسویں تک)، باوقار شفاف ضروریاتِ مدرسہ (حضرت تھانوی و حضرت ہردوئی کے اصول کے مطابق بلا سوال)، شرعی زکوٰۃ و للہ تعاون، اور رسید و سند کی کیو آر تصدیق۔",
      screens: [
        {
          id: "pub_home",
          name: "Home & Prayer Strip",
          nameUr: "ہوم پیج اور اوقاتِ نماز",
          desc: "Live Hijri date (10 Shawwal to 18 Ramadan academic year), Khanqah Darul Ehsan Masjid 5 daily Jamaat times, Annual Report Summary, campus life highlights, and direct contacts (markazqws@gmail.com, WhatsApp 7760490593 / 7666341815)."
        },
        {
          id: "pub_admission",
          name: "Online Admission Form",
          nameUr: "اقامتی داخلہ فارم",
          desc: "Step-by-step physical residential admission form for Hifz, Nazirah & Noorani Qaida, and Tajweed integrated with N.I.O.S. modern schooling up to Class 10 at the Quba Colony campus."
        },
        {
          id: "pub_donate",
          name: "Transparent Needs & Zakat/Lillah",
          nameUr: "ضروریاتِ مدرسہ اور زکوٰۃ و للہ",
          desc: "Dignified Transparent Madrasa Needs Board (Hazrat Thanwi & Hazrat Hardoi principle, zero begging/soliciting) displaying real items (Projector, Printing Machine, Library Books, Student Kafalat) with Shariah-segregated Zakat/Lillah Bank IFSC & WhatsApp support."
        },
        {
          id: "pub_verify",
          name: "Verify Receipt / Sanad QR",
          nameUr: "رسید اور سند کی تصدیق",
          desc: "Instant public verification of Markazul Quran Was Sunnah official receipts (issued by Haji Yusuf Sahab's finance desk) and Hifz/Tajweed/Alumni Sanad certificates via QR code or serial number."
        }
      ]
    },
    {
      id: "admin",
      badge: "PORTAL 2",
      name: "Admin & Leadership Portal",
      nameUr: "ایڈمن اور انتظامیہ پورٹل",
      audience: "Mufti Abu Hurairah Faisal Sahab, Haji Yusuf Sahab, Mufti Muhammad Suhaib Sahab, Janab Shahbaz Bhai & Hostel Caretakers",
      audienceUr: "مفتی ابو ہریرہ فیصل صاحب، حاجی یوسف صاحب، مفتی محمد صہیب صاحب، جناب شہباز بھائی اور دارالاقامہ نگران",
      device: "web",
      color: "#1B3B6F",
      summary: "Complete physical-campus command center for Markazul Quran Was Sunnah: live attendance of all 34 residential students (14 Hifz, 13 Nazirah & Qaida, 7 Tajweed), Shariah Zakat firewall with Tamleek proof, Transparent Needs List & Construction tracker, Darul Iqamah fire muster, Matbakh (3 meals + fruit + weekly Biryani), medical-duty vehicle log, and 10 Shawwal academic rollover.",
      summaryUr: "مدرسہ مرکز القرآن والسنہ کا مرکزی کنٹرول روم: ۳۴ مقیم طلبہ (۱۴ حفظ، ۱۳ ناظرہ و قاعدہ، ۷ تجوید) کی حاضری، شرعی زکوٰۃ فائر وال اور تملیک، شفاف ضروریاتِ مدرسہ و تعمیرات ریکارڈ، دارالاقامہ حاضری، مطبخ (تین وقت طعام، پھل اور ہفتہ وار بریانی)، طبی گاڑی ریکارڈ اور ۱۰ شوال سالانہ پروموشن۔",
      screens: [
        {
          id: "admin_kpi",
          name: "Leadership Dashboard",
          nameUr: "انتظامیہ ڈیش بورڈ",
          desc: "One-glance leadership cockpit for Mufti Abu Hurairah Faisal Sahab (Academic & Policy), Haji Yusuf Sahab (Finance & Admin), and Mufti Muhammad Suhaib Sahab (Construction & Urgent Needs), plus Patron review reports for Hazrat Maulana Syed Muhammad Talha Sahab (D.B.)."
        },
        {
          id: "admin_zakat",
          name: "Zakat Firewall & Needs Receipts",
          nameUr: "زکوٰۃ فائر وال اور شفاف رسید نظام",
          desc: "Hard Shariah guardrails: Banu Hashim/Sayyid eligibility gate, Hanafi Tamleek deeds, segregated Zakat/Lillah bank buckets, and strict deposit caps + instant WhatsApp locks for voluntary Needs Board receipts."
        },
        {
          id: "admin_hostel",
          name: "Darul Iqamah, Matbakh & Medical",
          nameUr: "دارالاقامہ، مطبخ اور طبی ریکارڈ",
          desc: "Physical residential campus care: individual-bedding room muster, Matbakh 3-meals + evening fruit + weekly Biryani/meat curry counts, caretaker laundry log, and medical-duty Ustad + Madrasa vehicle clinic visit MAR."
        },
        {
          id: "admin_ops",
          name: "Shawwal Rollover, Reviews & Exams",
          nameUr: "شوال رول اوور، جائزے اور امتحانات",
          desc: "10 Shawwal to 18 Ramadan (11-month) academic rollover, Monthly General Review + Half-Yearly + Annual exams, Senior Reviewing Ustad periodic audits, WhatsApp outbox, and strict privacy controls."
        }
      ]
    },
    {
      id: "ustad",
      badge: "PORTAL 3",
      name: "Ustad Mobile App (Offline-First)",
      nameUr: "استاد موبائل ایپ (آف لائن فرسٹ)",
      audience: "Hifz Qaris, Nazirah & Tajweed Ustads, Maulana Abu Abdullah Zubair Ahmad Sahab, N.I.O.S. Teachers & Senior Reviewing Ustad",
      audienceUr: "حفظ، ناظرہ و تجوید اساتذہ، مولانا ابو عبداللہ زبیر احمد صاحب، این آئی او ایس اساتذہ اور سینئر ممتحن استاد",
      device: "phone",
      color: "#8B5A2B",
      summary: "Zero-typing physical-classroom app built for residential Halqahs at Quba Colony: 1-tap attendance, 4-minute swipe Hifz/Nazirah/Tajweed logging with 15-line Mushaf mistake pins, 64dp Urdu voice-to-Sabaq button, and integrated N.I.O.S. (up to Class 10) + Deeniyat & Future Alimiyyat Kitab pacing radar.",
      summaryUr: "قباء کالونی کے اقامتی حلقوں کے لیے بغیر ٹائپنگ آسان ایپ: ایک ٹیپ حاضری، سوائپ کے ذریعے حفظ/ناظرہ/تجوید سبق و مصحف پر غلطی کا نشان، بڑا اردو وائس بٹن، اور این آئی او ایس (دسویں تک) مع دینیات و مستقبل کی عالمیت کتابوں کا ریڈار۔",
      screens: [
        {
          id: "ustad_roll",
          name: "1-Tap Halqah Roll Call",
          nameUr: "ایک ٹیپ حلقہ حاضری",
          desc: "Fast classroom roll call across Hifz (14), Nazirah & Qaida (13), and Tajweed (7) batches, Masjid Jamaat Auto-Mute, and optional physical campus ID card tap."
        },
        {
          id: "ustad_hifz",
          name: "4-Min Swipe Hifz & Mushaf",
          nameUr: "حفظ سوائپ اور مصحف نشان",
          desc: "Log daily Sabaq, FSRS-scheduled Sabqi, and Manzil in seconds, pin Tajweed/Hifz mistakes directly on 15-line AlQuran Neo Mushaf, tag Saami & Senior Reviewing Ustad audits, with a 5-minute Undo grace bar."
        },
        {
          id: "ustad_voice",
          name: "64dp Urdu Voice-to-Sabaq",
          nameUr: "بڑا اردو وائس سبق بٹن",
          desc: "Extra-large 64dp hold-to-speak microphone for elder and busy Ustads to speak daily Sabaq, Weekly Anjuman (Qira'at/Na'at/Taqreer), or Monthly General Review notes in plain Urdu without typing."
        },
        {
          id: "ustad_nizami",
          name: "N.I.O.S. & Future Alimiyyat Radar",
          nameUr: "این آئی او ایس اور عالمیت نصاب ریڈار",
          desc: "Track integrated Deeniyat, Urdu, English & N.I.O.S. Class 10 syllabus today across the 10 Shawwal to 18 Ramadan calendar, ready out of the box for future Alimiyyat + University Graduation, Ifta, and Takhassus expansion."
        }
      ]
    },
    {
      id: "parent",
      badge: "PORTAL 4",
      name: "Parent / Wali App & WhatsApp",
      nameUr: "والدین ایپ اور واٹس ایپ",
      audience: "Fathers, Mothers & Guardians (Wali) of Residential Students",
      audienceUr: "مقیم طلبہ کے والدین اور سرپرست (ولی)",
      device: "phone",
      color: "#166534",
      summary: "Complete peace of mind for families whose sons stay at Darul Iqamah in Quba Colony, Bengaluru: daily Hifz/Nazirah/Tajweed + N.I.O.S. card with 1-tap Urdu audio 'Suniye', 2-way WhatsApp via 7760490593 / 7666341815, 24/7 CCTV gate OTP Chhutti pass, and dignified private fee Muafi requests straight to leadership.",
      summaryUr: "بنگلور کے قباء کالونی دارالاقامہ میں مقیم بچوں کے والدین کے لیے مکمل اطمینان: روزانہ حفظ/ناظرہ/تجوید و این آئی او ایس کارڈ مع اردو آڈیو 'سنیے' بٹن، دو طرفہ واٹس ایپ، ۲۴ گھنٹے چوکیدار و سی سی ٹی وی گیٹ او ٹی پی چھٹی پاس، اور باوقار رازدارانہ فیس معافی درخواست۔",
      screens: [
        {
          id: "parent_today",
          name: "Child Sabaq, N.I.O.S. & Urdu Audio",
          nameUr: "بچے کا سبق، این آئی او ایس اور اردو آڈیو",
          desc: "Switch between siblings, see today's Quranic Sabaq/Sabqi/Manzil, N.I.O.S. Class progress, Weekly Anjuman & playground Tarbiyah notes, and tap 'Suniye' for an Urdu voice summary."
        },
        {
          id: "parent_wa",
          name: "2-Way WhatsApp Bot",
          nameUr: "دو طرفہ واٹس ایپ بوٹ",
          desc: "Zero-app-install WhatsApp updates linked to official Madrasa lines (7760490593 / 7666341815) with 1-tap 'Sun Liya', Chhutti approval, and Ustad callback buttons."
        },
        {
          id: "parent_pass",
          name: "Darul Iqamah OTP Pass & Visit",
          nameUr: "دارالاقامہ او ٹی پی گیٹ پاس اور ملاقات",
          desc: "Secure 6-digit OTP gate pass verified by the 24/7 Watchman under CCTV supervision for home visits, plus 1-tap 'I Am At Gate' notice for smooth parent pickup."
        },
        {
          id: "parent_fees",
          name: "Kafalat, Pocket Ledger & Muafi",
          nameUr: "فیس، جیب خرچ اور رازدارانہ معافی",
          desc: "1-tap UPI/Bank IFSC contribution, cashless pocket-money wallet for books/stationery, and 100% private Fee Muafi request routed exclusively to Mufti Abu Hurairah Faisal Sahab & Haji Yusuf Sahab."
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
      label: "Live Hijri Date, Campus Location & Jamaat Strip",
      labelUr: "ہجری تاریخ، مدرسہ پتہ اور اوقاتِ نماز پٹی",
      inputType: "Auto-Synced Read-Only Header Widget (Admin Configurable)",
      required: "System Managed (Daily Auto-Update)",
      example: "14 Shawwal 1447 AH (Session: 10 Shawwal - 18 Ramadan) | Khanqah Darul Ehsan, Quba Colony, Sulibele, Hoskote, Bengaluru 562129 | Fajr 05:15 | Zuhr 13:15 | Asr 17:05 | Maghrib 18:42 | Isha 20:15",
      dbTable: "jamia_prayer_schedules",
      dbColumn: "hijri_offset_days (SMALLINT) + jamaat_times_json (JSONB)",
      validation: "Follows Hanafi Asr (Misl-e-Sani) calculation for Bengaluru/Hoskote coordinates with Patron/Mufti moon-sighting +/-1 day Hijri override.",
      visibility: "Visible publicly on top of every website page alongside official contact WhatsApp 7760490593 / 7666341815 and markazqws@gmail.com; editable only by leadership.",
      why: "Anchors Madrasa Markazul Quran Was Sunnah (founded 2013) in its true spiritual home at Khanqah Darul Ehsan and drives automatic Masjid Jamaat & Weekly Islahi Majlis silent-mode windows.",
      plainExplain: "Shows today's Islamic date, the 10 Shawwal to 18 Ramadan academic calendar, and exact Khanqah Darul Ehsan Masjid prayer times at the top of the Madrasa website.",
      plainExplainUr: "ویب سائٹ کے اوپر آج کی ہجری تاریخ، ۱۰ شوال تا ۱۸ رمضان تعلیمی سال، اور خانقاہ دارالاحسان مسجد (قباء کالونی، ہوسکوٹے، بنگلور) کے عین اوقاتِ جماعت دکھاتا ہے۔"
    },

    pub_adm_student_name: {
      id: "pub_adm_student_name",
      portal: "public",
      screen: "pub_admission",
      label: "Student Full Name (English + Urdu)",
      labelUr: "طالب علم کا مکمل نام (انگریزی اور اردو)",
      inputType: "Dual Text Input (Latin + RTL Urdu)",
      required: "Mandatory (English required for N.I.O.S. registration; Urdu auto-transliterated & editable)",
      example: "Muhammad Zaid Khan | محمد زید خان",
      dbTable: "admission_applications",
      dbColumn: "student_name_en (VARCHAR 120), student_name_ur (VARCHAR 120)",
      validation: "Trim spaces, min 3 chars, rejects digits/symbols, enforces exact spelling match required for both N.I.O.S. Class 10 board registration and Hifz/Tajweed Sanad printing.",
      visibility: "Applicant enters on public form; Mufti Abu Hurairah Faisal Sahab (Academic & Policy) and Janab Shahbaz Bhai review before physical admission interview.",
      why: "Every residential student studies both Quranic sciences and N.I.O.S. modern schooling up to Class 10, so matching English and Urdu spelling from day one avoids board exam and Sanad mismatches.",
      plainExplain: "Saves the student's exact name in both English and Urdu so his Madrasa register, N.I.O.S. school exam forms, and future Hifz certificate always match cleanly.",
      plainExplainUr: "طالب علم کا مکمل نام انگریزی اور اردو دونوں میں درج ہوتا ہے تاکہ مدرسہ رجسٹر، این آئی او ایس بورڈ فارم اور مستقبل کی حفظ سند پر یکساں اور درست املا آئے۔"
    },

    pub_adm_dob_gender: {
      id: "pub_adm_dob_gender",
      portal: "public",
      screen: "pub_admission",
      label: "Date of Birth, Age Check & Wing Eligibility",
      labelUr: "تاریخِ پیدائش، عمر اور شعبہ اہلیت",
      inputType: "Date Picker + Residential Wing Selector",
      required: "Mandatory",
      example: "12-Mar-2016 (Age: 10 yrs) | Physical Residential Boys Campus (Quba Colony, Hoskote)",
      dbTable: "admission_applications",
      dbColumn: "dob (DATE), gender (ENUM: male, female)",
      validation: "Validates age eligibility for Noorani Qaida/Nazirah, Hifz, Tajweed, and N.I.O.S. grade placement; enforces strict Shariah privacy isolation if a separate Banat wing is enabled in future.",
      visibility: "Reviewed exclusively by Admissions Desk (Mufti Abu Hurairah Faisal Sahab & Maulana Abu Abdullah Zubair Ahmad Sahab); DOB never shown publicly.",
      why: "Ensures each boy is placed in the right age-appropriate Darul Iqamah dormitory group, Quranic batch, and N.I.O.S. academic class up to Class 10.",
      plainExplain: "Checks the child's exact age so leadership can place him in the right Quran class, N.I.O.S. school grade, and age-matched Darul Iqamah room.",
      plainExplainUr: "بچے کی عمر کے مطابق درست قرآنی درجے، این آئی او ایس کلاس اور دارالاقامہ کے موزوں کمرے کا تعین کرتا ہے۔"
    },

    pub_adm_track: {
      id: "pub_adm_track",
      portal: "public",
      screen: "pub_admission",
      label: "Integrated Track (Hifz / Nazirah & Qaida / Tajweed + N.I.O.S.)",
      labelUr: "مربوط تعلیمی شعبہ (حفظ / ناظرہ و قاعدہ / تجوید مع این آئی او ایس)",
      inputType: "Visual Program Selector (Current Residential Tracks + Future Expansion Preview)",
      required: "Mandatory",
      example: "Hifz-ul-Quran (14 active) + Integrated N.I.O.S. English & Modern Schooling (up to Class 10)",
      dbTable: "admission_applications",
      dbColumn: "program_track (ENUM: maktab, nazirah, hifz, dars_e_nizami)",
      validation: "Active residential tracks: Hifz (14), Nazirah & Noorani Qaida (13), Tajweed (7) - all paired with Deeniyat, Urdu, English & N.I.O.S. up to Class 10; future waitlist ready for Alimiyyat + University Graduation & Ifta.",
      visibility: "Public selector; routes applicant straight to Mufti Abu Hurairah Faisal Sahab and Senior Ustad for in-person recitation & N.I.O.S. placement interview at Quba Colony.",
      why: "Showcases Markazul Quran Was Sunnah's core strength: students do not have to choose between Hifz and modern schooling because both happen on one physical campus.",
      plainExplain: "Lets parents pick Hifz, Nazirah & Noorani Qaida, or Tajweed, clearly showing that every track includes English and N.I.O.S. modern schooling up to Class 10 right on campus.",
      plainExplainUr: "والدین حفظ، ناظرہ و نورانی قاعدہ یا تجوید کا انتخاب کرتے ہیں، اور ہر شعبے کے ساتھ دینیات، اردو، انگریزی اور این آئی او ایس (دسویں تک) کی تعلیم ایک ہی کیمپس میں شامل ہے۔"
    },

    pub_adm_wali_phone: {
      id: "pub_adm_wali_phone",
      portal: "public",
      screen: "pub_admission",
      label: "Father / Wali WhatsApp Number (OTP Verified)",
      labelUr: "والد یا سرپرست کا واٹس ایپ نمبر (او ٹی پی تصدیق)",
      inputType: "Phone Input (+91 / Country Code) + 4-Digit OTP Check",
      required: "Mandatory",
      example: "+91 98450 44512 (Verified -> Linked with Madrasa WhatsApp 7760490593 / 7666341815)",
      dbTable: "admission_applications",
      dbColumn: "wali_whatsapp_e164 (VARCHAR 20), otp_verified_at (TIMESTAMPTZ)",
      validation: "Strict E.164 format; must pass WhatsApp/SMS OTP check so admission interview invites, Monthly General Review reports, and hostel gate OTPs always reach the real parent.",
      visibility: "Stored encrypted; accessible only to leadership and assigned Ustad; becomes the Parent Portal login ID upon physical enrollment.",
      why: "For an offline residential Madrasa in Hoskote serving families across Bengaluru and other towns, a verified parent WhatsApp number is the lifeline for daily Sabaq updates and medical/leave safety.",
      plainExplain: "Verifies the father's or guardian's active WhatsApp number with a quick code so interview dates, monthly review reports, and hostel safety OTPs always reach the right family.",
      plainExplainUr: "والد یا سرپرست کے واٹس ایپ نمبر کی کوڈ کے ذریعے تصدیق کرتا ہے تاکہ داخلہ انٹرویو، ماہانہ عمومی جائزہ رپورٹ اور ہاسٹل او ٹی پی ہمیشہ درست نمبر پر پہنچے۔"
    },

    pub_adm_hostel_req: {
      id: "pub_adm_hostel_req",
      portal: "public",
      screen: "pub_admission",
      label: "Darul Iqamah Residential Seat & Campus Care Preferences",
      labelUr: "دارالاقامہ اقامتی نشست اور کیمپس سہولیات",
      inputType: "Residential Boarding Card (Individual Bedding, Matbakh Meals, Caretaker Laundry)",
      required: "Mandatory",
      example: "Darul Iqamah Residential Seat (Individual Bedding, 3 Meals + Fruit + Weekly Biryani, Laundry & Medical Care)",
      dbTable: "admission_applications",
      dbColumn: "is_hostel_requested (BOOLEAN), guardian_local_contact (VARCHAR 100)",
      validation: "Collects student allergy/health notes (for Medical-duty Ustad & clinic vehicle protocol) and local Bengaluru/Hoskote emergency guardian contact.",
      visibility: "Reviewed by Haji Yusuf Sahab (Finance & Admin) and Hostel Caretaker to assign individual bedding and update Matbakh headcount.",
      why: "Markazul Quran Was Sunnah is an offline physical residential Madrasa (currently 34 resident students); collecting health notes and bedding readiness upfront keeps campus care personal and safe.",
      plainExplain: "Confirms the residential Darul Iqamah seat (with individual bedding, 3 daily meals + fruit, caretaker laundry, and medical care) and records any health allergies or local emergency contact.",
      plainExplainUr: "دارالاقامہ میں اقامتی نشست (علیحدہ بستر، تین وقت کھانا مع پھل، کپڑوں کی دھلائی استری اور طبی نگرانی) کی تصدیق اور کسی الرجی یا مقامی سرپرست کی تفصیل محفوظ کرتا ہے۔"
    },

    pub_adm_docs: {
      id: "pub_adm_docs",
      portal: "public",
      screen: "pub_admission",
      label: "Birth Certificate, Aadhaar & Previous School/Madrasa TC",
      labelUr: "پیدائش سرٹیفکیٹ، آدھار اور سابقہ مدرسہ/اسکول سرٹیفکیٹ",
      inputType: "Camera / PDF File Uploader (Auto-Compressed & Encrypted)",
      required: "Optional online (Mandatory before physical enrollment & N.I.O.S. registration)",
      example: "birth_cert.pdf (420 KB) + aadhaar_masked.jpg + previous_school_tc.pdf (For N.I.O.S. Class 10 Eligibility)",
      dbTable: "admission_documents",
      dbColumn: "doc_type (ENUM), storage_key_encrypted (TEXT), purdah_restricted (BOOLEAN)",
      validation: "Max 5 MB per file (JPG/PNG/PDF); strips EXIF GPS metadata; validates documents required for N.I.O.S. board enrollment and local residential compliance.",
      visibility: "Strictly private signed URLs expiring in 60 seconds; visible only to Haji Yusuf Sahab's admin desk and Janab Shahbaz Bhai for N.I.O.S. filing.",
      why: "Saves traveling families from repeated photocopy trips to Sulibele/Hoskote while keeping N.I.O.S. registration documents organized and locked away from public access.",
      plainExplain: "Lets parents snap and upload birth certificate, ID, and previous school/Madrasa papers securely from their phone so both Madrasa and N.I.O.S. files are ready before arrival.",
      plainExplainUr: "والدین موبائل سے پیدائش سرٹیفکیٹ، شناختی کارڈ اور سابقہ مدرسہ یا اسکول کی تصدیق محفوظ طریقے سے اپ لوڈ کر سکتے ہیں جو این آئی او ایس داخلے کے لیے بھی کام آتی ہے۔"
    },

    pub_don_fund_type: {
      id: "pub_don_fund_type",
      portal: "public",
      screen: "pub_donate",
      label: "Shariah Fund Head (Zakat / Fitrah / Lillah / Needs Board)",
      labelUr: "شرعی مدِ تعاون (زکوٰۃ / فطرہ / للہ / ضروریاتِ مدرسہ)",
      inputType: "Color-Coded Shariah Selector + Hazrat Thanwi & Hazrat Hardoi Dignity Note",
      required: "Mandatory",
      example: "LILLAH / NEEDS BOARD (Projector, Printing Machine, Library Books)  |  ZAKAT (Strict Tamleek Pool for Mustahiq Students Only)",
      dbTable: "donation_transactions",
      dbColumn: "fund_head (ENUM: zakat, fitrah, lillah, sadaqah, construction)",
      validation: "Immutable once recorded! Zakat and Fitrah can NEVER be routed to capital items (Projector, Printing Machine, Construction) or utility bills; only Lillah/General funds pay for non-Tamleek campus needs.",
      visibility: "Clearly printed on the Bank IFSC / WhatsApp receipt and locked to segregated bank ledgers overseen by Haji Yusuf Sahab and Mufti Abu Hurairah Faisal Sahab.",
      why: "Combines the noble non-soliciting principle of Hazrat Thanwi (R.A.) & Hazrat Hardoi (R.A.) with airtight Hanafi Zakat vs Lillah separation so every rupee is spent strictly where Shariah allows.",
      plainExplain: "Lets well-wishers transparently choose Zakat (for eligible student welfare only) or Lillah (for listed Madrasa Needs like Library Books, Projector, or Construction) with zero aggressive fundraising.",
      plainExplainUr: "حضرت تھانوی و حضرت ہردوئی رحمہما اللہ کے باوقار اصول (بلا سوال شفاف بیانِ ضرورت) کے تحت مخیر حضرات خود زکوٰۃ (طلبہ کے لیے) یا للہ (پروجیکٹر، پرنٹنگ مشین، کتب خانہ، تعمیرات) منتخب کرتے ہیں۔"
    },

    pub_don_amount: {
      id: "pub_don_amount",
      portal: "public",
      screen: "pub_donate",
      label: "Transparent Madrasa Needs List & Voluntary Contribution",
      labelUr: "شفاف فہرستِ ضروریاتِ مدرسہ اور رضاکارانہ تعاون",
      inputType: "Live Transparent Needs Cards (Itemized Goal + Progress) + Bank IFSC / UPI Copy",
      required: "Mandatory",
      example: "Listed Needs: Classroom Projector | Printing Machine | Urdu & English Library Books | 1 Month Student Welfare (Matbakh + Bedding + N.I.O.S. Books)",
      dbTable: "donation_transactions",
      dbColumn: "amount_paise (BIGINT), currency (CHAR 3), purpose_tag (VARCHAR 60)",
      validation: "Integer paise accounting (zero rounding error); items automatically mark 'Fulfilled - Alhamdulillah' once funded so no excess is ever collected for a completed need.",
      visibility: "Published transparently on the Needs Board alongside the Annual Report Summary; urgent construction items coordinated by Mufti Muhammad Suhaib Sahab.",
      why: "Following Hazrat Thanwi & Hazrat Hardoi's dignified principle, the Madrasa never begs door-to-door; it simply lists genuine current needs honestly and lets well-wishers participate via Bank IFSC or WhatsApp (7760490593 / 7666341815).",
      plainExplain: "Shows real, specific Madrasa needs (like a Projector, Printing Machine, Library Books, or Student Welfare) with Bank IFSC details and marks each need complete the moment it is fulfilled.",
      plainExplainUr: "مدرسے کی حقیقی ضروریات (مثلاً پروجیکٹر، پرنٹنگ مشین، اردو و انگریزی لائبریری کتب، طلبہ کفالت) شفاف انداز میں بینک تفصیلات کے ساتھ دکھاتا ہے اور ضرورت پوری ہوتے ہی خودکار بند کر دیتا ہے۔"
    },

    pub_don_donor_phone: {
      id: "pub_don_donor_phone",
      portal: "public",
      screen: "pub_donate",
      label: "Well-Wisher Name, WhatsApp Receipt & Anonymity Toggle",
      labelUr: "مخیر حضرات کا نام، واٹس ایپ رسید اور گمنامی اختیار",
      inputType: "Quick Contact Form + 'Keep Anonymous (Gumnam)' Toggle + Bank UTR Upload",
      required: "WhatsApp mandatory for official receipt; Name/PAN optional",
      example: "Well-Wisher | Bank IFSC UTR #419283746 | Receipt via WhatsApp 7760490593 | Anonymous: Yes",
      dbTable: "donors",
      dbColumn: "full_name (VARCHAR 120), whatsapp_e164 (VARCHAR 20), is_anonymous (BOOLEAN), tax_id_enc (TEXT)",
      validation: "Validates Bank IFSC/UPI UTR reference so Haji Yusuf Sahab can reconcile bank statements quickly; Anonymous flag hides identity from all public summaries.",
      visibility: "Finance & Admin (Haji Yusuf Sahab) verifies and issues signed digital receipt; public Annual Report Summary shows aggregate totals only.",
      why: "Honors Islamic sincerity (Ikhlas) for silent well-wishers while keeping 100% transparent financial accountability for the Madrasa's annual report.",
      plainExplain: "Allows supporters transferring via Bank IFSC or UPI to share their reference number, receive an official WhatsApp receipt from the Madrasa office, and stay anonymous if they wish.",
      plainExplainUr: "بینک یا یو پی آئی سے تعاون کرنے والے حضرات کو فوری مصدقہ واٹس ایپ رسید بھیجتا ہے اور اخلاص کے لیے 'گمنام' رہنے کا پورا اختیار دیتا ہے۔"
    },

    pub_don_kafalat_autopay: {
      id: "pub_don_kafalat_autopay",
      portal: "public",
      screen: "pub_donate",
      label: "Voluntary Monthly Student Welfare (Kafalat) Pledge",
      labelUr: "رضاکارانہ ماہانہ کفالتِ طالب علم عہد",
      inputType: "Optional Monthly Reminder / Standing Order Toggle (Zero Pressure)",
      required: "Optional (Voluntary Recurring Welfare Support)",
      example: "Sponsor 1 Residential Student's Monthly Welfare (3 Meals + Evening Fruit + Weekly Biryani + N.I.O.S. Books + Laundry)",
      dbTable: "kafalat_subscriptions",
      dbColumn: "mandate_id (VARCHAR 80), monthly_amount_paise (BIGINT), sponsored_count (SMALLINT), status (ENUM)",
      validation: "Polite opt-in monthly Bank/UPI reminder or mandate with 1-tap pause/cancel anytime; never sends aggressive follow-ups.",
      visibility: "Well-wisher receives dignified Annual Report Summary & anonymized progress Dua note ('Your supported Hifz student completed Para 18!'); Haji Yusuf Sahab plans steady Matbakh & campus budgets.",
      why: "Steady voluntary Kafalat supports all 34 residential students' food, individual bedding, laundry, medical care, and N.I.O.S. schooling smoothly across the 11-month academic year without ever resorting to soliciting.",
      plainExplain: "Lets well-wishers voluntarily cover a residential student's monthly meals, books, and care with a gentle monthly option they can pause anytime in one tap.",
      plainExplainUr: "مخیر حضرات کو رضاکارانہ طور پر ایک یا زائد مقیم طلبہ کے ماہانہ طعام، کتب اور ضروریات کی باوقار کفالت کی سہولت دیتا ہے جسے جب چاہیں ایک کلک میں روکا جا سکتا ہے۔"
    },

    pub_ver_qr_code: {
      id: "pub_ver_qr_code",
      portal: "public",
      screen: "pub_verify",
      label: "Official Receipt / Hifz & Alumni Sanad QR Verifier",
      labelUr: "مصدقہ رسید یا حفظ/تجوید سند کیو آر اسکینر",
      inputType: "Camera QR Scanner + Manual Serial Text Box",
      required: "Mandatory to run verification",
      example: "MQWS-2026-LIL-001428  or  SANAD-MQWS-HIFZ-1447-0051",
      dbTable: "verifiable_documents",
      dbColumn: "serial_no (VARCHAR 40 UNIQUE), doc_category (ENUM: receipt, sanad, id_card)",
      validation: "Rate-limited (10 checks/min per IP) to prevent scraping; verifies official receipts from Markazul Quran Was Sunnah and certificates for ~50 alumni and graduating students.",
      visibility: "Open publicly to any well-wisher, masjid committee, N.I.O.S. coordinator, or higher seminary verifying authenticity without needing a login.",
      why: "Protects the good name of Madrasa Markazul Quran Was Sunnah (Est. 2013) against unauthorized collection slips or forged Hifz/Tajweed certificates.",
      plainExplain: "Anyone can scan the QR code on a Markazul Quran Was Sunnah receipt or graduation Sanad to verify in 2 seconds that it was genuinely issued by the Madrasa.",
      plainExplainUr: "کوئی بھی شخص مدرسہ مرکز القرآن والسنہ کی رسید یا حفظ/تجوید سند پر موجود کیو آر کوڈ اسکین کر کے دو سیکنڈ میں اس کی اصالت کی تصدیق کر سکتا ہے۔"
    },

    pub_ver_result_hash: {
      id: "pub_ver_result_hash",
      portal: "public",
      screen: "pub_verify",
      label: "Tamper-Proof Cryptographic Verification Badge",
      labelUr: "غیر قابلِ تبدیلی تصدیقی مہر (ہیش بیج)",
      inputType: "Signed Verification Card (Green Verified / Red Revoked)",
      required: "System Generated (SHA-256 + Ed25519 Signature)",
      example: "VERIFIED GENUINE | Madrasa Markazul Quran Was Sunnah | Receipt #MQWS-001428 | Lillah (Library Books) | Issued 14 Shawwal 1447 | Verified by Finance Desk (Haji Yusuf Sahab)",
      dbTable: "verifiable_documents",
      dbColumn: "payload_sha256 (CHAR 64), status (ENUM: valid, cancelled, revoked), issued_at (TIMESTAMPTZ)",
      validation: "Recomputes cryptographic hash against immutable finance/exam ledger; masks personal phone/address while confirming exact fund head, amount or Sanad year, and valid status.",
      visibility: "Publicly displays non-sensitive verification proof only, with direct helpline 7760490593 / 7666341815 if anything does not match.",
      why: "Guarantees 100% financial and academic transparency: no printed amount or graduate name can ever be altered without failing QR verification immediately.",
      plainExplain: "Shows a green verified seal pulled directly from the Madrasa's locked ledger, confirming the exact receipt amount or graduation certificate details.",
      plainExplainUr: "مدرسے کے محفوظ کھاتے سے اصل رقم یا سند کی تصدیق سبز مہر کے ساتھ دکھاتا ہے جس سے کسی بھی قسم کی ردوبدل ناممکن ہو جاتی ہے۔"
    },

    /* ======================================================================
       PORTAL 2: ADMIN & LEADERSHIP PORTAL (16 Fields)
       ====================================================================== */
    adm_kpi_attendance: {
      id: "adm_kpi_attendance",
      portal: "admin",
      screen: "admin_kpi",
      label: "Live Daily Campus Attendance (34 Residential Students)",
      labelUr: "روزانہ لائیو حاضری (۳۴ مقیم طلبہ)",
      inputType: "Real-Time KPI Tile with Track Breakdown Drawer",
      required: "Auto-Aggregated from Ustad App",
      example: "97.1% Present (33 / 34) | Hifz: 14/14 | Nazirah & Qaida: 12/13 (1 Approved Home Visit) | Tajweed: 7/7 | N.I.O.S. Afternoon Batch: All Marked",
      dbTable: "attendance_daily_rollups",
      dbColumn: "present_cnt (INT), absent_cnt (INT), leave_cnt (INT), pending_classes_cnt (INT)",
      validation: "Refreshes within 5 seconds of Ustad sync; tracks morning Quranic Halqahs, afternoon N.I.O.S./English classes, Weekly Anjuman, and Weekly Islahi Majlis.",
      visibility: "Visible to Patron Hazrat Maulana Syed Muhammad Talha Sahab (D.B.), Mufti Abu Hurairah Faisal Sahab, Haji Yusuf Sahab, and Hazrat Maulana Abdul Basit Sahab (Advisor).",
      why: "Gives leadership exact daily visibility across every Quranic track and N.I.O.S. class without chasing paper registers around the Quba Colony campus.",
      plainExplain: "Shows Mufti Abu Hurairah Faisal Sahab at one glance how many of the 34 residential students are present across Hifz, Nazirah, Tajweed, and N.I.O.S. classes today.",
      plainExplainUr: "مفتی ابو ہریرہ فیصل صاحب کو ایک نظر میں بتاتا ہے کہ ۳۴ مقیم طلبہ (۱۴ حفظ، ۱۳ ناظرہ، ۷ تجوید) اور این آئی او ایس کلاسز میں آج کتنے حاضر ہیں۔"
    },

    adm_kpi_zakat_pool: {
      id: "adm_kpi_zakat_pool",
      portal: "admin",
      screen: "admin_kpi",
      label: "Segregated Zakat, Lillah & Transparent Needs Treasury",
      labelUr: "زکوٰۃ، للہ اور ضروریاتِ مدرسہ فنڈ کا علیحدہ بیلنس",
      inputType: "Dual Color-Locked Treasury Cards + Active Needs Progress Strip",
      required: "Auto-Calculated from Double-Entry Ledger",
      example: "Zakat Pool (Mustahiq Tamleek): Rs 2,84,500 | Lillah & Campus Needs (Projector, Printing, Library, Construction): Rs 1,92,400",
      dbTable: "gl_fund_balances_mv",
      dbColumn: "zakat_balance_paise (BIGINT), lillah_balance_paise (BIGINT), tamleek_pending_paise (BIGINT)",
      validation: "Enforces strict double-entry SUM(debits) = SUM(credits) per fund_head; prepares one-click figures for the Transparent Annual Report Summary.",
      visibility: "Haji Yusuf Sahab (Finance & Admin), Mufti Abu Hurairah Faisal Sahab, Mufti Muhammad Suhaib Sahab (Construction & Urgent Needs), and Patron read-only view.",
      why: "Keeps Zakat and Lillah completely separate while showing exact funding status for urgent campus needs and future expansion (Computer Lab, Science Lab, Alimiyyat wing).",
      plainExplain: "Displays Zakat money, Lillah funds, and live Needs Board items in strictly separated boxes so Haji Yusuf Sahab and leadership always have exact numbers.",
      plainExplainUr: "زکوٰۃ، للہ اور ضروریاتِ مدرسہ (پروجیکٹر، پرنٹنگ مشین، کتب خانہ، تعمیرات) کی رقوم کو علیحدہ خانوں میں دکھاتا ہے تاکہ حاجی یوسف صاحب کو ہر وقت درست بیلنس معلوم رہے۔"
    },

    adm_kpi_muster: {
      id: "adm_kpi_muster",
      portal: "admin",
      screen: "admin_kpi",
      label: "Live Darul Iqamah Headcount & 24/7 Gate Status",
      labelUr: "دارالاقامہ میں موجود طلبہ اور ۲۴ گھنٹے گیٹ صورتحال",
      inputType: "Live Occupancy Pill + Overdue Return Counter (Synced with 24/7 Watchman)",
      required: "Auto-Updated by Gate OTP Pass & Nightly Isha Roll",
      example: "33 On-Campus (Individual Bedding Occupied) | 1 Approved Chhutti | 0 Overdue | 24/7 Watchman & CCTV Gate: Active",
      dbTable: "hostel_occupancy_live",
      dbColumn: "on_campus_cnt (INT), approved_leave_cnt (INT), overdue_return_cnt (INT)",
      validation: "Turns amber/red immediately if any residential student's approved return deadline passes without Watchman gate check-in.",
      visibility: "Mufti Abu Hurairah Faisal Sahab, Haji Yusuf Sahab, Hostel Caretaker, and 24/7 Watchman.",
      why: "Every residential boy is an Amanah from his parents: leadership always knows exactly who is on campus, who is at the clinic with the Medical-duty Ustad, and who is home with family.",
      plainExplain: "Counts exactly how many of the 34 boarding students are safely inside Darul Iqamah right now, who is out on approved leave, and alerts immediately if anyone returns late.",
      plainExplainUr: "ہر لمحہ بتاتا ہے کہ ۳۴ مقیم طلبہ میں سے کتنے دارالاقامہ میں محفوظ موجود ہیں، کتنے اجازت سے گھر گئے ہیں، اور مقررہ وقت پر واپسی نہ ہونے پر فوری الرٹ دیتا ہے۔"
    },

    adm_switch_role: {
      id: "adm_switch_role",
      portal: "admin",
      screen: "admin_kpi",
      label: "Leadership Multi-Hat Role Switcher",
      labelUr: "انتظامیہ رول سوئچر (دوسری ذمہ داری دیکھنا)",
      inputType: "Top-Bar Role Context Dropdown (Audit Logged)",
      required: "Available only for Multi-Role Senior Leadership",
      example: "Mufti Abu Hurairah Faisal Sahab: Academic & Policy View <-> Hifz/Senior Review View | Janab Shahbaz Bhai: Technical <-> N.I.O.S. Academic View",
      dbTable: "user_role_sessions",
      dbColumn: "active_role_code (VARCHAR 30), switched_at (TIMESTAMPTZ), actor_user_id (UUID)",
      validation: "Only switches into roles explicitly authorized for that leader; every action stamps their true user ID in the immutable audit log.",
      visibility: "Visible only to leaders serving multiple roles (e.g., Mufti Abu Hurairah Faisal Sahab, Mufti Muhammad Suhaib Sahab, Janab Shahbaz Bhai).",
      why: "At Markazul Quran Was Sunnah, senior scholars both oversee administration/policy and teach or review students personally; one clean switcher prevents juggling multiple logins.",
      plainExplain: "Lets senior leaders who handle both administration and teaching switch between their Admin view and Ustad classroom view in one tap without logging out.",
      plainExplainUr: "جن ذمہ داران کے پاس انتظامیہ اور تدریس دونوں کی ذمہ داریاں ہوں (مثلاً مفتی ابو ہریرہ فیصل صاحب یا جناب شہباز بھائی) وہ لاگ آؤٹ کیے بغیر ایک کلک میں دوسری اسکرین کھول سکتے ہیں۔"
    },

    adm_zak_sayyid_check: {
      id: "adm_zak_sayyid_check",
      portal: "admin",
      screen: "admin_zakat",
      label: "Banu Hashim / Sayyid Zakat Eligibility Gate",
      labelUr: "سادات و بنو ہاشم زکوٰۃ عدمِ جواز فلٹر",
      inputType: "Mandatory Shariah Declaration Checkbox + Family Lineage Flag",
      required: "Mandatory before any Zakat scholarship or Matbakh Zakat allocation",
      example: "Student: Syed Hamza -> Lineage: Banu Hashim (HARD BLOCKED from Zakat -> Supported from Lillah Welfare Pool)",
      dbTable: "student_shariah_profiles",
      dbColumn: "is_banu_hashim_sayyid (BOOLEAN NOT NULL), zakat_eligible_verified_by (UUID)",
      validation: "Database CHECK constraint physically blocks linking any Zakat Tamleek disbursement if is_banu_hashim_sayyid = TRUE.",
      visibility: "Private between Mufti Abu Hurairah Faisal Sahab and Haji Yusuf Sahab; never shown on classroom rolls or student cards.",
      why: "In Shariah, Zakat is impermissible for Banu Hashim/Sayyid families; enforcing this at the database layer guarantees zero clerical mistakes.",
      plainExplain: "Privately checks during admission if a student is from a Sayyid family; if so, the system blocks Zakat money and covers his meals and books from Lillah instead.",
      plainExplainUr: "سادات طلبہ کو شرعی حکم کے مطابق زکوٰۃ کے کھاتے سے خودکار طور پر روک دیتا ہے اور ان کے طعام و کتب کا انتظام للہ فنڈ سے کرتا ہے۔"
    },

    adm_zak_tamleek_deed: {
      id: "adm_zak_tamleek_deed",
      portal: "admin",
      screen: "admin_zakat",
      label: "Hanafi Tamleek (Ownership Transfer) Digital Deed",
      labelUr: "حنفی تملیک نامہ (مالک بنانے کا شرعی ریکارڈ)",
      inputType: "Signed Digital Wakalat / Tamleek Voucher + Student/Wali Signature Pad",
      required: "Mandatory for Zakat-funded Matbakh food, bedding, clothes & N.I.O.S. books",
      example: "Deed #TMK-MQWS-1447-019 | Mustahiq Wali / Baligh Student Ownership Confirmed -> Voluntary Wakalat for Matbakh & Books",
      dbTable: "zakat_tamleek_deeds",
      dbColumn: "deed_no (VARCHAR 32), beneficiary_type (ENUM: baligh_student, poor_wali), signed_proof_url (TEXT), amount_paise (BIGINT)",
      validation: "Blocks transferring Zakat funds to Matbakh kitchen or student-welfare expenses until signed Tamleek deeds cover 100% of the exact disbursed amount.",
      visibility: "Prepared by Haji Yusuf Sahab (Finance & Admin); reviewed under Mufti Abu Hurairah Faisal Sahab's Shariah oversight; archived permanently.",
      why: "Under Hanafi Fiqh, valid Zakat requires Tamleek (making the poor recipient owner first); digital deeds make Shariah compliance effortless and 100% auditable.",
      plainExplain: "Keeps signed Shariah Tamleek proof showing Zakat support was properly made the deserving student's or guardian's property before covering food, bedding, or study costs.",
      plainExplainUr: "فقہ حنفی کے مطابق زکوٰۃ کی ادائیگی کے لیے ضروری تملیک کا مکمل دستخط شدہ ریکارڈ محفوظ رکھتا ہے تاکہ زکوٰۃ شرعاً سو فیصد ادا ہو۔"
    },

    adm_zak_bank_bucket: {
      id: "adm_zak_bank_bucket",
      portal: "admin",
      screen: "admin_zakat",
      label: "Strict Shariah Bank Bucket & Expense Firewall",
      labelUr: "شرعی بینک اکاؤنٹ اور خرچ فائر وال",
      inputType: "Locked Ledger Routing Matrix (Read-Only Guardrail + Audit Log)",
      required: "System Enforced on Every Expense Voucher",
      example: "Expense: Printing Machine / Projector / Construction / Electricity -> Allowed: Lillah & Needs Fund ONLY | Zakat Pool: HARD BLOCKED",
      dbTable: "gl_journal_entries",
      dbColumn: "fund_head (ENUM), expense_category (ENUM), shariah_rule_version (VARCHAR 16)",
      validation: "Database trigger rejects any journal entry attempting to pay construction, printing machine, projector, library shelves, utilities, or Ustad salaries from fund_head='zakat'.",
      visibility: "Haji Yusuf Sahab and Mufti Muhammad Suhaib Sahab see exact allowed buckets on every voucher; any blocked attempt is logged for Patron/Mufti review.",
      why: "Guarantees that capital items on the Needs List, construction bills, and staff stipends are strictly paid from Lillah/General funds and never touch Zakat.",
      plainExplain: "Acts as a permanent Shariah lock on every bill: electricity, construction, projectors, printing machines, and salaries can only be paid from Lillah, never Zakat.",
      plainExplainUr: "بجلی بل، تعمیرات، پروجیکٹر، پرنٹنگ مشین اور تنخواہوں کو زکوٰۃ کے کھاتے سے ادا کرنے پر مکمل پابندی لگاتا ہے تاکہ کبھی غلطی سے بھی مد نہ بدلے۔"
    },

    adm_safeer_cash_cap: {
      id: "adm_safeer_cash_cap",
      portal: "admin",
      screen: "admin_zakat",
      label: "Voluntary Needs & Office Cash-Deposit Cap (Zero Soliciting)",
      labelUr: "رضاکارانہ تعاون اور دفتر نقد جمع کرانے کی حد (بلا سوال اصول)",
      inputType: "Authorized Desk Receiver Limit Bar + Bank Deposit Reconciliation Lock",
      required: "Mandatory for any Authorized Office / Well-Wisher Receiver",
      example: "Policy: Zero Door-to-Door Soliciting (Hazrat Thanwi & Hazrat Hardoi Principle) | Office Cash-in-Hand Cap: Rs 15,000 before mandatory Bank Deposit",
      dbTable: "safeer_profiles",
      dbColumn: "cash_cap_paise (BIGINT), unremitted_cash_paise (BIGINT), receipt_issuance_locked (BOOLEAN)",
      validation: "Markazul Quran Was Sunnah does NOT run aggressive Safeer campaigns; if any well-wisher hands voluntary cash at Khanqah Darul Ehsan office, receiver cap enforces prompt bank deposit under Haji Yusuf Sahab.",
      visibility: "Haji Yusuf Sahab (Finance & Admin) and Mufti Muhammad Suhaib Sahab (Urgent Needs) monitor live reconciliation.",
      why: "Upholds the dignified non-begging ethos of Hazrat Thanwi (R.A.) & Hazrat Hardoi (R.A.) while keeping any voluntary in-person cash offerings 100% accounted for and promptly banked.",
      plainExplain: "Reflects the Madrasa's zero-soliciting policy: encourages direct Bank IFSC transfers for listed needs, and caps any voluntary office cash so it is deposited into the bank promptly.",
      plainExplainUr: "مدرسے کے بلا سوال اصول کے تحت بینک تعاون کو ترجیح دیتا ہے، اور دفتر میں ازخود آنے والی نقد رقم کے لیے محفوظ حد مقرر کرتا ہے تاکہ رقم فوراً بینک میں جمع ہو۔"
    },

    adm_safeer_sms_lock: {
      id: "adm_safeer_sms_lock",
      portal: "admin",
      screen: "admin_zakat",
      label: "Instant Well-Wisher WhatsApp Receipt & Amount Lock",
      labelUr: "فوری واٹس ایپ رسید اور رقم لاک سسٹم",
      inputType: "Immutable Receipt Commit + Official WhatsApp Broadcast (7760490593 / 7666341815)",
      required: "System Enforced on Every Voluntary Contribution",
      example: "Finance Desk logs Bank/Cash receipt -> Well-wisher instantly receives QR WhatsApp Receipt #MQWS-001428 (Amount Locked)",
      dbTable: "safeer_receipts",
      dbColumn: "receipt_no (VARCHAR 32 UNIQUE), amount_paise (BIGINT), donor_notified_at (TIMESTAMPTZ), void_approval_by (UUID)",
      validation: "Once issued, nobody can silently edit or delete the amount; correcting a typo requires dual approval by Haji Yusuf Sahab & Mufti Abu Hurairah Faisal Sahab and notifies the well-wisher.",
      visibility: "Well-wisher receives instant digital proof; Finance Desk sees full transparent Annual Report audit trail.",
      why: "Builds total confidence among well-wishers supporting the Transparent Needs List so every single rupee is confirmed immediately by official WhatsApp.",
      plainExplain: "The moment a voluntary Bank IFSC or office contribution is entered, the supporter gets an official QR receipt on WhatsApp and the amount is locked against tampering.",
      plainExplainUr: "جوں ہی کوئی رضاکارانہ تعاون درج ہوتا ہے، مخیر حضرات کو مدرسے کی طرف سے فوری کیو آر واٹس ایپ رسید مل جاتی ہے اور رقم غیر قابلِ تبدیلی ہو جاتی ہے۔"
    },

    adm_hos_fire_muster: {
      id: "adm_hos_fire_muster",
      portal: "admin",
      screen: "admin_hostel",
      label: "Darul Iqamah Night Roll, Bedding & Laundry Care Roster",
      labelUr: "دارالاقامہ رات کی حاضری، علیحدہ بستر اور دھلائی ریکارڈ",
      inputType: "Offline-Cached Dormitory Roll Call + Individual Bedding & Caretaker Laundry Check",
      required: "Mandatory Nightly (After Isha) & Instant Emergency Mode",
      example: "Darul Iqamah (34 Beds): 33 Present on Campus | 1 Approved Chhutti | Caretaker Weekly Laundry & Ironing: Completed",
      dbTable: "hostel_muster_events",
      dbColumn: "dorm_id (UUID), expected_student_ids (UUID[]), accounted_ids (UUID[]), emergency_mode (BOOLEAN)",
      validation: "Works 100% offline on Hostel Warden/Caretaker phone; auto-excludes students checked out via verified 24/7 Watchman OTP pass; tracks individual bedding hygiene and caretaker laundry schedule.",
      visibility: "Hostel Caretaker & Night Ustad operate on-site; Mufti Abu Hurairah Faisal Sahab and Haji Yusuf Sahab see nightly green completion status.",
      why: "In a physical residential Madrasa, personal student care covers both emergency life-safety headcounts and everyday dignity (clean individual bedding and ironed clothes).",
      plainExplain: "Gives the Darul Iqamah caretaker an instant offline room check (knowing who is on approved leave) and tracks individual bedding and weekly laundry/ironing care.",
      plainExplainUr: "دارالاقامہ کے نگران کو بغیر انٹرنیٹ رات کی حاضری، علیحدہ بستر کی صفائی اور کپڑوں کی دھلائی و استری کا منظم ریکارڈ فراہم کرتا ہے۔"
    },

    adm_hos_matbakh_count: {
      id: "adm_hos_matbakh_count",
      portal: "admin",
      screen: "admin_hostel",
      label: "Matbakh 3-Meal, Evening Fruit & Weekly Biryani Planner",
      labelUr: "مطبخ تین وقت طعام، شام کا پھل اور ہفتہ وار بریانی پلانر",
      inputType: "Auto-Calculated Meal & Nutrition Counter (3 Meals + Evening Fruit + Weekly Meat/Biryani)",
      required: "Auto-Synced Before Every Meal Slot",
      example: "Today: 33 Students + 6 Ustads/Staff + 3 Khanqah Guests = 42 Plates | Evening Fresh Fruit: 42 Servings | Friday Special: Biryani / Meat Curry",
      dbTable: "matbakh_daily_counts",
      dbColumn: "meal_slot (ENUM: breakfast, lunch, dinner, sehri, iftar), headcount_total (INT), guest_extra_cnt (INT)",
      validation: "Auto-subtracts students on verified Chhutti and adds Khanqah Darul Ehsan guests; tracks 3 daily meals, evening fresh fruit, weekly Biryani/meat curry, and Ramadan Sehri/Iftar.",
      visibility: "Matbakh Cook sees simple Urdu plate & fruit count; Haji Yusuf Sahab sees monthly ration cost transparency.",
      why: "Reflects Markazul Quran Was Sunnah's high standard of student nutrition (3 wholesome meals, daily evening fruit, weekly meat/Biryani) while preventing food wastage (Israf).",
      plainExplain: "Tells the kitchen exactly how many meals, evening fresh fruits, and weekly Biryani portions to prepare based on who is physically on campus today, preventing food waste.",
      plainExplainUr: "مطبخ کو درست تعداد بتاتا ہے کہ آج کتنے مقیم طلبہ، اساتذہ اور مہمان موجود ہیں تاکہ تین وقت طعام، شام کا تازہ پھل اور ہفتہ وار بریانی/گوشت بالکل درست مقدار میں تیار ہو اور اسراف نہ ہو۔"
    },

    adm_hos_sickbay_mar: {
      id: "adm_hos_sickbay_mar",
      portal: "admin",
      screen: "admin_hostel",
      label: "Medical-Duty Ustad, Madrasa Vehicle Clinic Visit & MAR",
      labelUr: "طبی نگران استاد، مدرسہ گاڑی ہسپتال وزٹ اور دوائی ریکارڈ",
      inputType: "Student Symptom Card + Medicine Cooldown Lock + Madrasa Vehicle Clinic Trip Log",
      required: "Mandatory whenever medicine is given or clinic/hospital visited",
      example: "Bilal (Hifz) | Fever 100.4F | Medical-Duty Ustad took via Madrasa Vehicle to Sulibele Clinic | Dose Logged + Allergy Checked + Parent Updated on WhatsApp",
      dbTable: "hostel_medical_mar",
      dbColumn: "student_id (UUID), symptoms (TEXT), medication_dose (VARCHAR 120), administered_at (TIMESTAMPTZ), parent_notified (BOOLEAN)",
      validation: "Shows red allergy warning banner before logging; enforces medicine cooldown lock to prevent double-dosing; logs Medical-duty Ustad escort and Madrasa vehicle trip time.",
      visibility: "Medical-Duty Ustad, Hostel Caretaker, and Mufti Abu Hurairah Faisal Sahab; parents receive a reassuring Urdu WhatsApp update immediately.",
      why: "Documents the Madrasa's real-world medical care protocol (dedicated Medical-duty Ustad + Madrasa vehicle for prompt clinic/hospital visits) and reassures outstation parents.",
      plainExplain: "Logs every fever check, medicine dose (with allergy and double-dose warnings), and any clinic/hospital trip in the Madrasa vehicle by the Medical-duty Ustad, keeping parents informed.",
      plainExplainUr: "طبی نگران استاد کے زیرِ نگرانی دوائی، الرجی چیک، اور مدرسے کی گاڑی سے کلینک/ہسپتال لے جانے کا مکمل ریکارڈ رکھتا ہے اور والدین کو فوری تسلی بخش اطلاع دیتا ہے۔"
    },

    adm_ops_delivery_queue: {
      id: "adm_ops_delivery_queue",
      portal: "admin",
      screen: "admin_ops",
      label: "WhatsApp / SMS Delivery Queue & Retry Monitor",
      labelUr: "واٹس ایپ پیغامات کی قطار اور اسٹیٹس مانیٹر",
      inputType: "Live Outbox Table (5-Min Grace / Sent / Delivered / SMS Fallback)",
      required: "System Managed Background Outbox",
      example: "34 Daily Reports Delivered | 2 In 5-Min Undo Grace | 0 Failed | Official Lines: 7760490593 & 7666341815",
      dbTable: "notification_outbox",
      dbColumn: "channel (ENUM: whatsapp, sms, push), notify_after_utc (TIMESTAMPTZ), status (ENUM), retry_count (SMALLINT)",
      validation: "Auto-falls back to SMS if WhatsApp fails on critical alerts (Absence, Clinic Trip, Gate OTP); honors 5-minute Ustad undo grace window.",
      visibility: "Janab Shahbaz Bhai (Technical & Academic) and Haji Yusuf Sahab monitor delivery health and cancel mistaken bulk messages within grace window.",
      why: "Ensures every parent of a residential student reliably receives daily Sabaq summaries, Monthly General Review results, and urgent notices with zero silent drops.",
      plainExplain: "Tracks every outgoing parent WhatsApp message in one screen, holds routine alerts for 5 minutes in case of a typo, and falls back to SMS if a parent has no internet.",
      plainExplainUr: "والدین کو جانے والے تمام واٹس ایپ پیغامات کی حالت دکھاتا ہے، ۵ منٹ کی اصلاحی مہلت دیتا ہے، اور انٹرنیٹ نہ ہونے پر خودکار ایس ایم ایس بھیجتا ہے۔"
    },

    adm_ops_shawwal_rollover: {
      id: "adm_ops_shawwal_rollover",
      portal: "admin",
      screen: "admin_ops",
      label: "10 Shawwal - 18 Ramadan (11-Month) Annual Rollover",
      labelUr: "۱۰ شوال تا ۱۸ رمضان (۱۱ ماہ) سالانہ تعلیمی رول اوور",
      inputType: "3-Step Dry-Run Promotion Wizard (Annual Exam -> Alumni Archive -> 10 Shawwal Start)",
      required: "Annual Operation (10 Shawwal)",
      example: "1447 AH -> 1448 AH (10 Shawwal to 18 Ramadan) | Promote Passed Hifz/Nazirah/Tajweed + N.I.O.S. Classes | Add Graduates to ~50 Alumni Registry | Generate Annual Report Summary",
      dbTable: "academic_years",
      dbColumn: "hijri_year (VARCHAR 16), start_date (DATE), end_date (DATE), rollover_snapshot_id (UUID)",
      validation: "Runs full dry-run preview after Annual Exam (before 18 Ramadan break); preserves Monthly General Review, Half-Yearly, and Annual exam archives; adds graduating Huffaz to Alumni list.",
      visibility: "Mufti Abu Hurairah Faisal Sahab (Academic & Policy) and Janab Shahbaz Bhai (2-person confirmation PIN).",
      why: "Matches Markazul Quran Was Sunnah's exact 11-month academic year (10 Shawwal to 18 Ramadan), rolling over Quran tracks, N.I.O.S. grades, and the transparent Annual Report Summary cleanly.",
      plainExplain: "Smoothly closes the 10 Shawwal to 18 Ramadan academic year: records Annual Exam promotions, updates N.I.O.S. classes, archives new graduates into the Alumni list, and prepares the next session.",
      plainExplainUr: "۱۰ شوال تا ۱۸ رمضان (۱۱ ماہ) کے تعلیمی سال کی تکمیل پر سالانہ امتحان کے نتائج محفوظ کرتا ہے، طلبہ کو اگلے درجے و این آئی او ایس کلاس میں ترقی دیتا ہے اور فارغ التحصیل طلبہ کو فضلاء فہرست میں شامل کرتا ہے۔"
    },

    adm_ops_anomaly_guard: {
      id: "adm_ops_anomaly_guard",
      portal: "admin",
      screen: "admin_ops",
      label: "Monthly General Review & Senior Reviewing Ustad Audit Guard",
      labelUr: "ماہانہ عمومی جائزہ اور سینئر ممتحن استاد آڈٹ الرٹ",
      inputType: "Automated Monthly & Weekly Quality Digest (Academic + Tarbiyah)",
      required: "System Computed Before Every Monthly General Review",
      example: "Monthly General Review Due | 2 Hifz Students Stalled >7 Days | Senior Reviewing Ustad Audit Scheduled | Half-Yearly / Annual Exam Readiness: 94%",
      dbTable: "anomaly_alerts",
      dbColumn: "rule_code (VARCHAR 40), severity (ENUM: info, warn, critical), entity_ref (UUID), resolved_by (UUID)",
      validation: "Flags stalled Hifz/Nazirah progress, N.I.O.S. assignment gaps, missed Weekly Anjuman participation, or unreviewed Halqahs ahead of the Senior Reviewing Ustad's periodic audit.",
      visibility: "Delivered privately to Mufti Abu Hurairah Faisal Sahab, Hazrat Maulana Abdul Basit Sahab (Advisor), and the Senior Reviewing Ustad.",
      why: "Supports Markazul Quran Was Sunnah's three-tier examination discipline (Monthly General Review + Half-Yearly + Annual) and periodic independent reviews by a Senior Reviewing Ustad.",
      plainExplain: "Quietly highlights any student falling behind in Hifz, Tajweed, or N.I.O.S. subjects before the Monthly General Review and prepares clean checklists for the Senior Reviewing Ustad's audit.",
      plainExplainUr: "ماہانہ عمومی جائزہ، ششماہی اور سالانہ امتحانات سے پہلے کسی طالب علم کی حفظ، تجوید یا این آئی او ایس میں کمی کی بروقت نشاندہی کرتا ہے اور سینئر ممتحن استاد کے معائنے کے لیے رپورٹ تیار رکھتا ہے۔"
    },

    adm_ops_purdah_mask: {
      id: "adm_ops_purdah_mask",
      portal: "admin",
      screen: "admin_ops",
      label: "Student Dignity, Privacy & Future Wing Purdah Switch",
      labelUr: "طلبہ کے تحفظ، رازداری اور شرعی پردہ کنٹرول",
      inputType: "Campus-Wide Privacy & Role-Isolation Switch (PostgreSQL RLS)",
      required: "Always ON Across Campus Records",
      example: "Private Financial/Muafi Status: Hidden from Staff & Peers | Family Contacts: Role-Masked | Future Banat Wing Purdah Rules: Pre-Armed",
      dbTable: "tenant_purdah_policies",
      dbColumn: "banat_photo_blocked (BOOLEAN DEFAULT TRUE), cross_gender_rls_strict (BOOLEAN DEFAULT TRUE), wali_contact_masked (BOOLEAN)",
      validation: "Enforced at database Row-Level Security (RLS) so unauthorized roles physically receive 0 rows for private family contacts, Fee Muafi status, medical notes, or any future separate wing records.",
      visibility: "Controlled strictly by Patron & Mufti Abu Hurairah Faisal Sahab; cannot be bypassed by technical staff.",
      why: "Protects every family's dignity (especially residential children's privacy, confidential Kafalat/Muafi status, and strict Shariah Purdah readiness for future expansion).",
      plainExplain: "Locks sensitive family phone numbers, medical details, confidential fee waivers, and strict Purdah rules inside database-level privacy walls.",
      plainExplainUr: "والدین کے فون نمبرز، طبی تفصیلات، رازدارانہ فیس معافی اور مستقبل کے شعبوں کے شرعی پردہ قواعد کو مکمل ڈیٹا تحفظ میں مقفل رکھتا ہے۔"
    },

    /* ======================================================================
       PORTAL 3: USTAD MOBILE APP (14 Fields)
       ====================================================================== */
    ust_roll_status: {
      id: "ust_roll_status",
      portal: "ustad",
      screen: "ustad_roll",
      label: "1-Tap Halqah Attendance (Hifz 14 / Nazirah 13 / Tajweed 7)",
      labelUr: "ایک ٹیپ حلقہ حاضری (حفظ / ناظرہ / تجوید)",
      inputType: "Large 52dp Pill Toggle (Defaults Everyone Present -> Tap Exceptions Only)",
      required: "Mandatory Daily Per Halqah, N.I.O.S. Class & Weekly Anjuman",
      example: "Hifz Halqah (14 Residential Students) -> All Present by Default -> Tap 1 Exception (At Clinic / On Chhutti) -> Done in 10 Seconds",
      dbTable: "attendance_records",
      dbColumn: "status (ENUM: present, absent, late, excused), marked_at_local (TIMESTAMPTZ), synced_at (TIMESTAMPTZ)",
      validation: "Works 100% offline on campus Wi-Fi or mobile via PowerSync SQLite; automatically pre-marks approved Darul Iqamah Chhutti or Clinic Visit so Ustads never send false absence alerts.",
      visibility: "Class Ustad (e.g., Maulana Abu Abdullah Zubair Ahmad Sahab) marks; Mufti Abu Hurairah Faisal Sahab sees live campus pulse; Parents notified after 5-min grace timer.",
      why: "With 34 residential students split across focused Hifz (14), Nazirah & Qaida (13), and Tajweed (7) batches, exception-only roll call finishes in 10 seconds.",
      plainExplain: "Starts with every student marked Present so the Ustad only taps the rare student who is unwell or on leave, finishing attendance in 10 seconds even offline.",
      plainExplainUr: "پورا حلقہ پہلے سے حاضر ہوتا ہے، استاد صرف غیر حاضر یا کلینک/چھٹی پر گئے طالب علم پر ٹیپ کرتے ہیں اور ۱۰ سیکنڈ میں حاضری مکمل ہو جاتی ہے۔"
    },

    ust_roll_automute: {
      id: "ust_roll_automute",
      portal: "ustad",
      screen: "ustad_roll",
      label: "Khanqah Masjid, Halqah & Islahi Majlis Auto-Mute",
      labelUr: "مسجد، حلقہ اور اصلاحی مجلس آٹو سائلنٹ (ادب موڈ)",
      inputType: "1-Tap Toggle Tied to Khanqah Darul Ehsan Jamaat & Majlis Schedule",
      required: "Optional (Recommended ON by Default)",
      example: "Auto-Silent Active: All 5 Jamaat Times, Morning Quran Halqah, & Weekly Islahi Majlis (Restores Ringtone After)",
      dbTable: "ustad_device_prefs",
      dbColumn: "auto_mute_enabled (BOOLEAN), mute_during_jamaat (BOOLEAN), mute_during_halqah (BOOLEAN)",
      validation: "Uses local Android Do-Not-Disturb permission on Ustad's phone; restores ringtone automatically after Jamaat or Halqah ends.",
      visibility: "Private local setting on each Ustad's phone.",
      why: "Preserves the deep serenity of Quran recitation, Jamaat Salah, and the Weekly Islahi Majlis at Khanqah Darul Ehsan.",
      plainExplain: "Automatically silences the Ustad's phone during the 5 daily prayers, Quran teaching hours, and the Weekly Islahi Majlis, then turns sound back on afterwards.",
      plainExplainUr: "پانچوں نمازوں، قرآنی حلقوں اور ہفتہ وار اصلاحی مجلس کے دوران استاد کا موبائل خودکار سائلنٹ کر دیتا ہے اور بعد میں دوبارہ نارمل کر دیتا ہے۔"
    },

    ust_roll_nfc_tap: {
      id: "ust_roll_nfc_tap",
      portal: "ustad",
      screen: "ustad_roll",
      label: "Optional Campus ID Card Tap (Halqah, Library & Sports)",
      labelUr: "اختیاری کیمپس شناختی کارڈ ٹیپ (حلقہ، کتب خانہ اور کھیل)",
      inputType: "Contactless NFC / QR Campus Card Tap (Zero Student Smartphones)",
      required: "Optional (Zero Extra Hardware Needed)",
      example: "Student taps Madrasa ID card -> Marks Halqah Present OR logs Urdu/English Physical Library book issue",
      dbTable: "attendance_records",
      dbColumn: "capture_method (ENUM: tap_ui, nfc_card, qr_scan), card_uid_hash (VARCHAR 64)",
      validation: "Matches encrypted card UID against the 34 active residential students; keeps campus 100% phone-free for students while speeding up roll call and library lending.",
      visibility: "Opens that exact student's Hifz/Nazirah/Tajweed card or Physical Library lending record instantly for the Ustad.",
      why: "Residential students do not carry smartphones; a simple Rs 30 NFC/QR card lets them check into Halqahs, borrow Urdu/English library books, and log Weekly Anjuman turns effortlessly.",
      plainExplain: "Students carry a simple ID card (never a smartphone) and tap it on the Ustad's phone to mark attendance or borrow books from the campus Urdu & English library.",
      plainExplainUr: "مقیم طلبہ موبائل کے بجائے سادہ شناختی کارڈ استاد کے موبائل سے ٹچ کر کے حاضری لگواتے ہیں اور مدرسے کی اردو و انگریزی لائبریری سے کتاب جاری کراتے ہیں۔"
    },

    ust_hifz_sabaq_range: {
      id: "ust_hifz_sabaq_range",
      portal: "ustad",
      screen: "ustad_hifz",
      label: "Daily Sabaq (Hifz / Nazirah / Noorani Qaida / Tajweed)",
      labelUr: "آج کا نیا سبق (حفظ / ناظرہ / نورانی قاعدہ / تجوید)",
      inputType: "Smart Auto-Next Picker + Swipe Pass/Repeat Gesture",
      required: "Mandatory Daily for All 34 Residential Students",
      example: "Hifz: Para 1 | سُوْرَةُ الْبَقَرَةِ (2:1-5) | الٓمّٓ ... اُولٰٓىِٕكَ | 15-Line Page 2 (7 Lines) | Grade: Mumtaz  (Or Qaida Takhti / Tajweed Makhraj Drill)",
      dbTable: "hifz_sabaq_logs",
      dbColumn: "para_no (SMALLINT), surah_no (SMALLINT), ayah_from (SMALLINT), ayah_to (SMALLINT), lines_count (SMALLINT), rating (ENUM)",
      validation: "Auto-suggests yesterday's ending Ayah + 1 (or Noorani Qaida Takhti / Tajweed lesson); validates against 15-line Indo-Pak Mushaf index (6,236 Ayahs).",
      visibility: "Ustad logs in 10 seconds; Mufti Abu Hurairah Faisal Sahab & Senior Reviewing Ustad see progress before Monthly General Review; Parent sees evening card.",
      why: "Covers all three real active Quranic groups on campus (14 Hifz, 13 Nazirah & Noorani Qaida, 7 Tajweed) in one effortless swipe interface.",
      plainExplain: "Automatically picks up where the student stopped yesterday (whether in Hifz, Nazirah, Noorani Qaida, or Tajweed) so the Ustad just swipes Pass or Repeat.",
      plainExplainUr: "کل جہاں سبق ختم ہوا تھا وہاں سے خودکار شروع ہوتا ہے (حفظ، ناظرہ، نورانی قاعدہ یا تجوید)، استاد صرف آج کی حد منتخب کر کے پاس یا دہرانے پر سوائپ کر دیتے ہیں۔"
    },

    ust_hifz_sabqi_fsrs: {
      id: "ust_hifz_sabqi_fsrs",
      portal: "ustad",
      screen: "ustad_hifz",
      label: "Smart Sabqi (Recent Para) with FSRS Memory Radar",
      labelUr: "سبقی (حالیہ پارہ) اور یادداشت کمزوری ریڈار",
      inputType: "Auto-Suggested Page Queue + Mistake Counter (+/-)",
      required: "Mandatory for All 14 Hifz Students",
      example: "Sabqi: Para 14 (Pages 262-266) | 1 Mutashabih Slip | FSRS Next Review: Tomorrow (Ready for Monthly General Review)",
      dbTable: "hifz_sabqi_fsrs_state",
      dbColumn: "page_no (SMALLINT), stability_days (REAL), difficulty_score (REAL), next_due_date (DATE), slips_count (SMALLINT)",
      validation: "Uses Free Spaced Repetition Scheduler (FSRS) to resurface tricky pages automatically before the Monthly General Review (`ماہانہ عمومی جائزہ`).",
      visibility: "Hifz Ustad sees 'Needs Extra Sabqi' amber tag on weak pages; Parent sees Sabqi strength rating.",
      why: "Protects Hifz retention quality so students enter every Monthly General Review, Half-Yearly, and Annual exam with rock-solid recent Paras.",
      plainExplain: "Remembers exact recent pages where a Hifz student hesitated and brings them back for Sabqi revision before he forgets them.",
      plainExplainUr: "جن حالیہ صفحات میں طالب علم نے اٹکن یا غلطی کی ہو انہیں یاد رکھتا ہے اور ماہانہ عمومی جائزے سے پہلے دوبارہ سبقی سننے کی یاد دہانی کراتا ہے۔"
    },

    ust_hifz_manzil_para: {
      id: "ust_hifz_manzil_para",
      portal: "ustad",
      screen: "ustad_hifz",
      label: "Manzil (Old Revision) Para & Exam Readiness Map",
      labelUr: "منزل (پچھلا دور) پارہ اور امتحانی تیاری نقشہ",
      inputType: "Para Grid (1-30) + Rub/Nisf/Full Chip",
      required: "Mandatory for Hifz Students with 1+ Memorized Paras",
      example: "Manzil: Para 7 (Full Para) | Mistakes: 1 (Atkan) | Quality: Jayyid Jiddan | Prepared for Half-Yearly / Annual Exam",
      dbTable: "hifz_manzil_logs",
      dbColumn: "para_no (SMALLINT), portion (ENUM: rub, nisf, salasah, full), mistakes_cnt (SMALLINT), heard_by_id (UUID)",
      validation: "Para number must be <= student's memorized Paras; automatically queues the next due Para so all memorized Paras cycle cleanly before 18 Ramadan.",
      visibility: "Hifz Ustad, Mufti Abu Hurairah Faisal Sahab, and Senior Reviewing Ustad see a 30-Para color heat map (Green Strong / Amber Needs Revision).",
      why: "Ensures every Hifz student at Markazul Quran Was Sunnah maintains solid old Paras all year long, ready for Senior Reviewing Ustad audits and Ramadan Taraweeh.",
      plainExplain: "Tracks old revision (Manzil) para by para and highlights strong Paras green and weaker ones amber so nothing is neglected before exams.",
      plainExplainUr: "پرانے یاد شدہ پاروں (منزل) کا مکمل ریکارڈ رکھتا ہے اور مضبوط پاروں کو سبز اور کمزور پاروں کو پیلے رنگ میں دکھاتا ہے تاکہ ہر پارہ پختہ رہے۔"
    },

    ust_hifz_mushaf_pin: {
      id: "ust_hifz_mushaf_pin",
      portal: "ustad",
      screen: "ustad_hifz",
      label: "15-Line Indo-Pak Mushaf Word Mistake Pin (Tajweed & Hifz)",
      labelUr: "۱۵ سطری مصحف پر غلطی کا نشان (تجوید و حفظ پن)",
      inputType: "Tap Directly on Word in AlQuran Neo Mushaf -> Color Tag",
      required: "Optional (1-Tap Per Mistake)",
      example: "Pinned: الضَّآلِّيْنَ (Red: Madd Lazim 6 Harakat) | لَاۤ إِلٰهَ (Amber: Madd Munfasil) | Used by Both Hifz (14) & Tajweed (7) Batches",
      dbTable: "hifz_mushaf_pins",
      dbColumn: "mushaf_page (SMALLINT), word_index (INT), pin_type (ENUM: atkan, harakah, tajweed_madd, mutashabih), is_resolved (BOOLEAN)",
      validation: "Renders strictly in AlQuran Neo Hanafi script (U+0653 Muttasil/Lazim, U+06E4 Munfasil, U+0670 Khari Zabar) with 100% complete tashkeel; pins stay visible until corrected.",
      visibility: "Ustad and Senior Reviewing Ustad see unresolved pins next session; Parent sees the exact highlighted word on the evening card.",
      why: "Replaces messy pencil marks in Mushafs with permanent, color-coded Tajweed (Makhraj, Ghunnah, Madd) and Hifz recall memory.",
      plainExplain: "The Ustad taps the exact Arabic word on the 15-line Mushaf where a Tajweed or memory slip occurred, keeping a clean visual guide for the next hearing.",
      plainExplainUr: "استاد ۱۵ سطری مصحف کے عین اس لفظ پر ٹیپ کر دیتے ہیں جہاں تجوید (مد، غنہ، مخرج) یا یادداشت کی غلطی ہوئی ہو تاکہ اگلے دن وہی لفظ پختہ کرایا جا سکے۔"
    },

    ust_hifz_saami: {
      id: "ust_hifz_saami",
      portal: "ustad",
      screen: "ustad_hifz",
      label: "Listener Tag (Class Ustad / Peer Saami / Senior Reviewing Ustad)",
      labelUr: "سامع اندراج (استاد / ساتھی سامع / سینئر ممتحن استاد)",
      inputType: "Quick 3-Way Dropdown (Self Ustad / Senior Peer Saami / Senior Reviewing Ustad Audit)",
      required: "Optional (Defaults to Logged-In Ustad)",
      example: "Heard By: Maulana Abu Abdullah Zubair Ahmad Sahab  |  Periodic Audit: Senior Reviewing Ustad (Passed Monthly Check)",
      dbTable: "hifz_manzil_logs",
      dbColumn: "listener_type (ENUM: ustad, assistant, peer_saami), saami_student_id (UUID NULL)",
      validation: "Flags if a student is heard only by a peer Saami for >4 days without direct Ustad hearing; tags periodic independent audits by the Senior Reviewing Ustad.",
      visibility: "Mufti Abu Hurairah Faisal Sahab sees balanced Ustad listening and Senior Reviewing Ustad audit coverage across all 34 students.",
      why: "Captures Markazul Quran Was Sunnah's authentic quality assurance: daily Ustad listening, structured peer Saami practice, and periodic independent audits by a Senior Reviewing Ustad.",
      plainExplain: "Records whether the student recited to his main Ustad, a senior peer Saami, or during the Senior Reviewing Ustad's periodic quality audit.",
      plainExplainUr: "درج کرتا ہے کہ سبق یا منزل خود استاد نے سنی، سینئر ساتھی (سامع) نے، یا سینئر ممتحن استاد کے خصوصی دورہ جائزے میں سنائی گئی۔"
    },

    ust_hifz_undo_grace: {
      id: "ust_hifz_undo_grace",
      portal: "ustad",
      screen: "ustad_hifz",
      label: "5-10 Min Parent Alert Grace Timer (Undo)",
      labelUr: "والدین کو پیغام سے قبل ۵ منٹ کی واپسی مہلت",
      inputType: "Background Queue Timer (NotifyAfterUtc) + Bottom Undo Snackbar",
      required: "Automatic (System Enforced)",
      example: "Queued -> Sends via Official WhatsApp at 09:15 AM (04:42 left to Undo)",
      dbTable: "audit_logs_powersync_outbox",
      dbColumn: "notify_after_utc (TIMESTAMPTZ) + is_backdated (BOOL)",
      validation: "If entry_date < TODAY, suppresses parent alert silently; if TODAY, holds 5-10 minutes before dispatching WhatsApp so accidental taps never worry outstation parents.",
      visibility: "Ustad sees 1-tap Undo bar; Janab Shahbaz Bhai sees Delivery Queue; Parent receives only final confirmed updates.",
      why: "Parents of residential boys living away from home worry easily if an accidental Absent or low-grade tap fires immediately; a 5-minute Undo buffer keeps communication calm and accurate.",
      plainExplain: "Waits 5 minutes after an Ustad saves attendance or Sabaq before messaging parents, giving a calm 1-tap Undo button if the wrong student was tapped.",
      plainExplainUr: "استاد کے حاضری یا سبق محفوظ کرنے کے بعد ۵ منٹ رک کر والدین کو پیغام بھیجتا ہے تاکہ غلط کلک ہونے پر فوراً واپسی (Undo) کی جا سکے۔"
    },

    ust_voice_mic_btn: {
      id: "ust_voice_mic_btn",
      portal: "ustad",
      screen: "ustad_voice",
      label: "64dp Hold-to-Speak Urdu Voice Button (Sabaq & Tarbiyah)",
      labelUr: "بڑا اردو وائس بٹن (سبق، انجمن اور تربیت نوٹ)",
      inputType: "Extra-Large 64dp Tactile Microphone Button (High-Contrast Emerald)",
      required: "Optional (Zero-Typing Mode for Elder & Busy Ustads)",
      example: "Hold & Speak: 'Bilal ne aaj Para 15 ki 8 satrein sunayi, 1 Tajweed ghalti, aur Haftawar Anjuman mein Na'at bohat umda padhi'",
      dbTable: "voice_sabaq_utterances",
      dbColumn: "audio_blob_local (BYTEA), duration_ms (INT), lang_hint (VARCHAR 10 DEFAULT 'ur-IN')",
      validation: "Noise-gated for busy Halqah rooms; queues 100% offline on campus and transcribes cleanly when Wi-Fi syncs.",
      visibility: "Audio stays private to the Ustad and transcription service; optionally attaches as a warm Urdu voice note on the parent card.",
      why: "Lets respected Ustads log Quranic Sabaq, Weekly Anjuman performance (Qira'at, Na'at, Taqreer), and Monthly General Review remarks in natural spoken Urdu without typing.",
      plainExplain: "A giant, easy-to-hold microphone button where the Ustad simply speaks the student's Sabaq or Weekly Anjuman remark in plain Urdu instead of typing.",
      plainExplainUr: "اساتذہ کے لیے ایک بڑا آسان مائیک بٹن، جسے دبا کر صرف سادہ اردو میں سبق یا ہفتہ وار انجمن کی کارکردگی بول دیں اور ٹائپنگ کی زحمت نہ رہے۔"
    },

    ust_voice_parsed_json: {
      id: "ust_voice_parsed_json",
      portal: "ustad",
      screen: "ustad_voice",
      label: "AI Voice-to-Sabaq Confirmation Card",
      labelUr: "آواز سے تیار شدہ سبق و جائزہ تصدیقی کارڈ",
      inputType: "Structured Preview Card with 1-Tap 'Confirm (Theek Hai)' / 'Edit'",
      required: "Mandatory Ustad Confirmation Before Saving",
      example: "Student: Bilal | Para 15 (8 Lines) | Tajweed Slip: 1 | Weekly Anjuman: Na'at (Mumtaz) -> [Confirm]",
      dbTable: "voice_sabaq_utterances",
      dbColumn: "parsed_payload_json (JSONB), confidence_score (REAL), confirmed_by_ustad (BOOLEAN)",
      validation: "Never auto-commits without explicit Ustad tap; highlights any ambiguous student name in amber for quick 1-tap verification.",
      visibility: "Displayed in crisp large Urdu and numbers immediately after releasing the mic button.",
      why: "Gives Ustads AI speed with 100% human scholarly control so nothing enters official Hifz or exam registers without their explicit approval.",
      plainExplain: "Turns the Ustad's spoken Urdu into a clean structured card showing student name, Para, lines, and Tarbiyah remark so the Ustad simply taps 'Confirm'.",
      plainExplainUr: "استاد کی بولی ہوئی اردو کو صاف کارڈ میں تبدیل کر کے دکھاتا ہے تاکہ استاد ایک نظر دیکھ کر صرف 'ٹھیک ہے' پر کلک کر دیں۔"
    },

    ust_niz_kitab_page: {
      id: "ust_niz_kitab_page",
      portal: "ustad",
      screen: "ustad_nizami",
      label: "Integrated N.I.O.S., Deeniyat & Future Alimiyyat Kitab Tracker",
      labelUr: "این آئی او ایس، دینیات اور مستقبل کی عالمیت کتاب ریکارڈ",
      inputType: "Subject / Kitab Card + Chapter & Page Stepper",
      required: "Mandatory Daily Per Subject / Period",
      example: "Current Campus: N.I.O.S. Class 10 English & Maths + Deeniyat/Urdu (Ch 4, Pg 62-66) | Future Expansion Ready: Alimiyyat, Ifta, Takhassus fil Tafsir & Hadith, Arabic/English Literature & Comparative Religion",
      dbTable: "nizami_kitab_logs",
      dbColumn: "kitab_id (UUID), bab_title (VARCHAR 160), page_from (INT), page_to (INT), total_target_pages (INT)",
      validation: "Tracks current Deeniyat, Urdu, English & N.I.O.S. up to Class 10 chapters today, and seamlessly unlocks Dars-e-Nizami/Alimiyyat, Ifta, Takhassus, Computer Lab & Science Lab modules as the campus expands.",
      visibility: "Subject Ustad / N.I.O.S. Teacher logs in 5 seconds; Mufti Abu Hurairah Faisal Sahab & Janab Shahbaz Bhai review syllabus completion.",
      why: "Directly mirrors Markazul Quran Was Sunnah's real dual curriculum today (Quran + N.I.O.S. up to Class 10) AND its documented Page-6 vision (Alimiyyat + University Graduation, Ifta, Takhassus, Comparative Religion, Computer & Science Labs).",
      plainExplain: "Tracks daily chapters taught in Deeniyat, Urdu, English, and N.I.O.S. up to Class 10 right now, and is already structured for the Madrasa's planned Alimiyyat, Ifta, and Takhassus departments.",
      plainExplainUr: "آج کے دینیات، اردو، انگریزی اور این آئی او ایس (دسویں تک) کے روزانہ اسباق کا ریکارڈ رکھتا ہے اور مدرسے کے آئندہ منصوبوں (عالمیت مع گریجویشن، افتاء، تخصص فی التفسیر والحدیث، کمپیوٹر و سائنس لیب) کے لیے پہلے سے تیار ہے۔"
    },

    ust_niz_pacing_radar: {
      id: "ust_niz_pacing_radar",
      portal: "ustad",
      screen: "ustad_nizami",
      label: "10 Shawwal - 18 Ramadan Exam & N.I.O.S. Pacing Radar",
      labelUr: "۱۰ شوال تا ۱۸ رمضان نصاب اور امتحانی رفتار ریڈار",
      inputType: "Visual Progress Bar (Actual % vs 11-Month Hijri & N.I.O.S. Exam Calendar)",
      required: "Auto-Calculated Weekly",
      example: "N.I.O.S. Class 10 English: 74% Done vs 72% Expected (On Track) | Deeniyat Kitab: 66% vs 72% (Finish 2 Extra Pages Before Half-Yearly Exam)",
      dbTable: "nizami_pacing_snapshots",
      dbColumn: "actual_pct (NUMERIC 5,2), expected_pct (NUMERIC 5,2), variance_days (SMALLINT), status_band (ENUM: ahead, on_track, behind)",
      validation: "Maps teaching weeks across the exact 10 Shawwal to 18 Ramadan (11-month) session, excluding Eid holidays, Annual Sports Day, Annual Excursion, and 26 Jan / 15 Aug campus program days.",
      visibility: "Visible privately to the subject teacher, Mufti Abu Hurairah Faisal Sahab, and Janab Shahbaz Bhai.",
      why: "Prevents last-minute cramming before Monthly General Reviews, Half-Yearly, Annual, and N.I.O.S. Class 10 board examinations.",
      plainExplain: "Compares syllabus completed against remaining weeks in the 10 Shawwal to 18 Ramadan calendar so teachers spot any lagging subject months before exams.",
      plainExplainUr: "۱۰ شوال تا ۱۸ رمضان کے تعلیمی کیلنڈر کے مطابق مکمل شدہ نصاب کا جائزہ لیتا ہے تاکہ ششماہی، سالانہ اور این آئی او ایس امتحانات سے مہینوں پہلے رفتار درست رکھی جا سکے۔"
    },

    ust_niz_takrar_pair: {
      id: "ust_niz_takrar_pair",
      portal: "ustad",
      screen: "ustad_nizami",
      label: "Evening Revision, Weekly Anjuman & Tarbiyah Circle Log",
      labelUr: "شام کی دہرائی، ہفتہ وار انجمن اور تربیتی حلقہ ریکارڈ",
      inputType: "Paired Study & Co-Curricular Chips (Takrar + Anjuman + Sports/Library)",
      required: "Mandatory for Residential Tarbiyah Schedule",
      example: "Evening Revision Pairs: 17/17 Completed | Weekly Anjuman: Qira'at, Na'at & Taqreer Logged | Playground: Football/Volleyball/Badminton | 26 Jan / 15 Aug Prep",
      dbTable: "nizami_takrar_sessions",
      dbColumn: "circle_id (UUID), muqarrir_student_id (UUID), member_ids (UUID[]), completed_at (TIMESTAMPTZ)",
      validation: "Pairs stronger students with developing peers for evening revision, logs Weekly Anjuman (Qira'at, Na'at, Taqreer) turns, and records healthy recreation (Football, Volleyball, Badminton, Annual Sports Day & Excursion).",
      visibility: "Residential Ustads, Maulana Abu Abdullah Zubair Ahmad Sahab, and Mufti Abu Hurairah Faisal Sahab track balanced academic, spiritual, and physical Tarbiyah.",
      why: "Captures Markazul Quran Was Sunnah's holistic residential Tarbiyah beyond textbooks: evening peer study, Weekly Anjuman public speaking, Weekly Islahi Majlis, 26 Jan / 15 Aug programs, and active playground sports.",
      plainExplain: "Organizes evening peer study pairs and logs every boy's participation in Weekly Anjuman (Qira'at, Na'at, Taqreer), library reading, and playground sports.",
      plainExplainUr: "شام کی باہمی دہرائی کی جوڑیاں بناتا ہے اور ہفتہ وار انجمن (قراءت، نعت، تقریر)، لائبریری مطالعہ، ۲۶ جنوری / ۱۵ اگست پروگرام اور کھیل کود (فٹ بال، والی بال، بیڈمنٹن) میں شرکت درج کرتا ہے۔"
    },

    /* ======================================================================
       PORTAL 4: PARENT / WALI APP & WHATSAPP (11 Fields)
       ====================================================================== */
    par_child_switcher: {
      id: "par_child_switcher",
      portal: "parent",
      screen: "parent_today",
      label: "Multi-Child Sibling Switcher Bar",
      labelUr: "متعدد بچوں کا سوئچر (بھائیوں کی رپورٹ ایک جگہ)",
      inputType: "Top Avatar Pill Row (One Login for Entire Family)",
      required: "Auto-Populated by Wali WhatsApp Number",
      example: "[Zaid - Hifz Para 14 + N.I.O.S. Class 8]  |  [Umar - Nazirah & Qaida + N.I.O.S. Class 5]",
      dbTable: "student_guardians",
      dbColumn: "guardian_id (UUID), student_id (UUID), relation (ENUM: father, mother, uncle, guardian)",
      validation: "Automatically links all brothers enrolled at Markazul Quran Was Sunnah under one verified guardian WhatsApp number with strict cross-family data isolation.",
      visibility: "Only the verified Wali sees their own children; zero visibility into any other family.",
      why: "Families who entrust two or more sons to Darul Iqamah at Quba Colony can check every child's Quranic and N.I.O.S. progress with one tap.",
      plainExplain: "If a family has more than one son studying at Markazul Quran Was Sunnah, parents see all of them in one place and switch between them in a single tap.",
      plainExplainUr: "اگر ایک ہی گھر کے دو یا زائد بچے مدرسہ مرکز القرآن والسنہ میں مقیم ہوں تو والدین ایک ہی جگہ ایک ٹیپ سے ہر بچے کی رپورٹ دیکھ سکتے ہیں۔"
    },

    par_today_sabaq_card: {
      id: "par_today_sabaq_card",
      portal: "parent",
      screen: "parent_today",
      label: "Today's Quranic Sabaq, N.I.O.S. & Campus Care Card",
      labelUr: "آج کے سبق، این آئی او ایس اور کیمپس کارکردگی کارڈ",
      inputType: "Color-Coded Daily Progress Card (English + Urdu + AlQuran Neo Arabic)",
      required: "Auto-Delivered After Ustad's 5-Min Grace Window",
      example: "Present (Darul Iqamah) | Sabaq: سُوْرَةُ الْفَاتِحَةِ (7 Ayahs) - Mumtaz | N.I.O.S. Class 8 English: Completed | Weekly Anjuman: Taqreer (Well Done) | Monthly General Review: 92%",
      dbTable: "hifz_daily_parent_cards",
      dbColumn: "student_id (UUID), card_date (DATE), sabaq_summary_ur (TEXT), pinned_words_json (JSONB), grade_badge (VARCHAR 24)",
      validation: "Displays Mushaf words in AlQuran Neo Hanafi script with complete tashkeel; includes Quranic progress, N.I.O.S. update, and Monthly General Review / Half-Yearly / Annual exam summaries.",
      visibility: "Parent sees their son's card on the app and mirrored cleanly via official Madrasa WhatsApp (7760490593 / 7666341815).",
      why: "Gives parents of residential students warm, transparent daily reassurance about both their child's Deeni progress and N.I.O.S. modern schooling.",
      plainExplain: "A clear daily summary showing your son's Quran Sabaq/Sabqi/Manzil, N.I.O.S. school progress, Weekly Anjuman participation, and any words to encourage him on during Sunday calls.",
      plainExplainUr: "والدین کو روزانہ سادہ کارڈ پر دکھاتا ہے کہ مقیم بچے نے آج کون سا قرآنی سبق سنایا، این آئی او ایس کلاس میں کیا پڑھا، اور ہفتہ وار انجمن یا ماہانہ جائزے میں کیسی کارکردگی رہی۔"
    },

    par_urdu_suniye_audio: {
      id: "par_urdu_suniye_audio",
      portal: "parent",
      screen: "parent_today",
      label: "1-Tap Urdu Audio Summary ('Suniye' Button)",
      labelUr: "اردو آڈیو خلاصہ ('سنیے' بٹن)",
      inputType: "Large Green Speaker Play Button (Auto-Generated Natural Urdu TTS / Ustad Voice)",
      required: "Auto-Generated on Every Daily Card",
      example: "Audio (18 sec): 'Assalamu Alaikum! Markazul Quran Was Sunnah se ittila hai ke aap ke bete Zaid ne aaj Para 14 ki 8 satrein aur N.I.O.S. sabaq achhe se mukammal kiya...'",
      dbTable: "parent_audio_summaries",
      dbColumn: "daily_card_id (UUID), audio_url_signed (TEXT), duration_sec (SMALLINT), played_at (TIMESTAMPTZ)",
      validation: "Compressed Opus/MP3 (<40 KB) so mothers, fathers, and grandparents can play it smoothly even on weak rural mobile networks.",
      visibility: "Parent taps once in App or listens directly as a WhatsApp Voice Note.",
      why: "Ensures loving parents and grandparents who prefer listening in Urdu over reading English text stay 100% connected to their son's residential Madrasa life.",
      plainExplain: "Tap 'Suniye' to hear a warm, polite 15-second Urdu voice summary of your son's Quranic and N.I.O.S. day without needing to read small text.",
      plainExplainUr: "جو والدین یا دادا دادی پڑھنے کے بجائے سننا پسند کرتے ہیں وہ 'سنیے' بٹن دبا کر ۱۵ سیکنڈ میں بچے کی پوری رپورٹ سادہ اردو آواز میں سن سکتے ہیں۔"
    },

    par_custom_threshold: {
      id: "par_custom_threshold",
      portal: "parent",
      screen: "parent_today",
      label: "Parent Custom Alert Sensitivity & Quiet-Hours Setting",
      labelUr: "والدین کی مرضی کی الرٹ اور وقت کی سیٹنگ",
      inputType: "3-Level Preference Selector (Daily Summary / Mistakes >3 / Weekly Review Digest)",
      required: "Optional (Defaults to Daily Evening Summary)",
      example: "Always Alert Immediately on Medical/Clinic Visit or Gate OTP | Send Routine Sabaq Summary at 07:30 PM | Extra Alert if Mistakes >= 3",
      dbTable: "parent_notification_prefs",
      dbColumn: "guardian_id (UUID), mistake_alert_threshold (SMALLINT DEFAULT 3), digest_time_local (TIME), mute_minor_alerts (BOOLEAN)",
      validation: "Medical-duty clinic trips, hostel safety, and Gate OTP alerts can NEVER be muted; only routine daily cards respect quiet hours.",
      visibility: "Parent controls freely; prevents message fatigue while keeping all residential safety alerts instant.",
      why: "Respects busy working parents' schedules so they always welcome and read messages from Madrasa Markazul Quran Was Sunnah.",
      plainExplain: "Lets parents pick the best evening time to receive daily study reports while keeping urgent medical and hostel gate alerts instant at all times.",
      plainExplainUr: "والدین اپنی سہولت سے روزانہ تعلیمی رپورٹ کا وقت منتخب کر سکتے ہیں، جبکہ طبی یا ہاسٹل حفاظت کی ہنگامی اطلاع ہمیشہ فوری ملتی ہے۔"
    },

    par_wa_reply_buttons: {
      id: "par_wa_reply_buttons",
      portal: "parent",
      screen: "parent_wa",
      label: "Zero-App 2-Way Official WhatsApp Interactive Buttons",
      labelUr: "بغیر ایپ دو طرفہ آفیشل واٹس ایپ بٹن",
      inputType: "WhatsApp Cloud API Quick-Reply Buttons (Official Lines 7760490593 / 7666341815)",
      required: "Always Included in Parent WhatsApp Messages",
      example: "[1. Sun Liya / سُن لیا]  |  [2. Chhutti Request / چھٹی درخواست]  |  [3. Ustad Se Baat / استاد سے بات]",
      dbTable: "whatsapp_inbound_actions",
      dbColumn: "wa_message_id (VARCHAR 80), guardian_id (UUID), action_code (ENUM: sun_liya, request_leave, request_callback), received_at (TIMESTAMPTZ)",
      validation: "Verified webhook routes Chhutti requests straight to Darul Iqamah approval queue and callback requests to the assigned Ustad or Haji Yusuf Sahab's office.",
      visibility: "Works on any basic smartphone with WhatsApp - parents do NOT even need to install a separate app.",
      why: "Every parent already uses WhatsApp daily; connecting directly through the Madrasa's official numbers (7760490593 / 7666341815) achieves near-100% family engagement.",
      plainExplain: "Parents do not even need to download an app: every WhatsApp update has easy reply buttons to acknowledge progress, request hostel leave, or ask for a callback.",
      plainExplainUr: "والدین کو الگ ایپ انسٹال کرنے کی ضرورت نہیں؛ مدرسے کے آفیشل واٹس ایپ پیغام کے نیچے موجود بٹن دبا کر چھٹی کی درخواست یا استاد سے بات کا وقت طے کیا جا سکتا ہے۔"
    },

    par_wa_sun_liya_ack: {
      id: "par_wa_sun_liya_ack",
      portal: "parent",
      screen: "parent_wa",
      label: "'Sun Liya' (Report Seen & Encouragement Sent) Confirmation",
      labelUr: "'سُن لیا' (رپورٹ دیکھنے اور حوصلہ افزائی کی تصدیق)",
      inputType: "1-Tap Green Acknowledgement Button (App & WhatsApp)",
      required: "Optional Parent Engagement Signal",
      example: "Father tapped 'Sun Liya' at 08:45 PM (or heard child during home visit / Sunday call) -> Ustad sees Green Parent-Tick next morning",
      dbTable: "hifz_home_acknowledgements",
      dbColumn: "daily_card_id (UUID), acknowledged_by_id (UUID), home_practice_mins (SMALLINT NULL), ack_at (TIMESTAMPTZ)",
      validation: "Deduplicated per student per day; gently logs family engagement without ever shaming busy parents.",
      visibility: "Shows a quiet green tick on the Ustad's Halqah screen so the Ustad can tell the residential student 'Your Abu saw your Mumtaz Sabaq and sent Dua!'.",
      why: "For boys living away from home in Darul Iqamah, hearing that their parents saw their daily progress and sent encouragement boosts Hifz motivation tremendously.",
      plainExplain: "One tap on 'Sun Liya' lets the Ustad tell your son the next morning that you saw his good work and sent your Duas, encouraging him even from afar.",
      plainExplainUr: "والدین ایک ٹیپ میں 'سُن لیا' دبا دیتے ہیں جس سے اگلی صبح استاد بچے کو بتاتے ہیں کہ آپ کے والدین نے آپ کی کارکردگی دیکھ کر شاباشی اور دعائیں بھیجی ہیں۔"
    },

    par_chhutti_otp: {
      id: "par_chhutti_otp",
      portal: "parent",
      screen: "parent_pass",
      label: "Darul Iqamah 6-Digit Chhutti Gate OTP (24/7 Watchman + CCTV)",
      labelUr: "دارالاقامہ چھٹی ۶ ہندسوں کا حفاظتی گیٹ او ٹی پی",
      inputType: "Time-Limited 6-Digit Gate Pass + Authorized Guardian Photo/ID",
      required: "Mandatory Before Any Residential Student Leaves Quba Colony Campus",
      example: "Pass #MQWS-CH-119 | Pickup By: Father (Haji Imran) | Gate OTP: 849-201 | Verified by 24/7 Watchman under CCTV | Return By: Sun 06:00 PM",
      dbTable: "hostel_leave_passes",
      dbColumn: "student_id (UUID), approved_by_warden (UUID), pickup_person_name (VARCHAR 100), gate_otp_hash (CHAR 64), return_due_at (TIMESTAMPTZ)",
      validation: "24/7 Watchman cannot check a student out without the matching 6-digit OTP sent exclusively to the registered Wali's WhatsApp; auto-updates Matbakh meal count and nightly Darul Iqamah muster.",
      visibility: "Parent requests -> Leadership/Warden approves -> 24/7 Watchman verifies OTP at CCTV gate -> Parent receives instant 'Checked Out / Returned Safely' WhatsApp.",
      why: "Combines the physical campus security of Markazul Quran Was Sunnah (24/7 Watchman + CCTV gate supervision) with digital OTP verification so zero unauthorized pickup is ever possible.",
      plainExplain: "Before any residential boy leaves the Quba Colony gate, a secret 6-digit OTP goes to the parent's phone and is verified by the 24/7 Watchman under CCTV, keeping every child 100% safe.",
      plainExplainUr: "دارالاقامہ سے کوئی بھی طالب علم سرپرست کے واٹس ایپ پر آنے والے ۶ ہندسوں کے او ٹی پی اور ۲۴ گھنٹے چوکیدار و سی سی ٹی وی تصدیق کے بغیر گیٹ سے باہر نہیں جا سکتا۔"
    },

    par_carline_im_here: {
      id: "par_carline_im_here",
      portal: "parent",
      screen: "parent_pass",
      label: "Parent Gate Arrival ('I Am At Gate') Pickup & Visit Notice",
      labelUr: "والدین آمد اطلاع ('میں گیٹ پر ہوں') بٹن",
      inputType: "1-Tap Geofenced Arrival Button (Within 200m of Quba Colony Campus Gate)",
      required: "Optional for Weekend Visits, Chhutti Pickups & 18 Ramadan Dispersal",
      example: "Zaid's Father arrived at Khanqah Darul Ehsan Gate -> Warden & Watchman prepare student with packed bag & ironed clothes",
      dbTable: "dismissal_queue_events",
      dbColumn: "student_id (UUID), guardian_id (UUID), gate_label (VARCHAR 24), arrived_at (TIMESTAMPTZ), handed_over_at (TIMESTAMPTZ)",
      validation: "Active during approved visiting hours, Chhutti pickup, or 18 Ramadan holiday dispersal; clears once Watchman logs handover.",
      visibility: "24/7 Watchman and Hostel Caretaker see arrival smoothly without parents waiting outside in the sun or rain.",
      why: "Makes parent visits, weekend pickups, and the 18 Ramadan closing-day dispersal organized, dignified, and calm at the Quba Colony campus gate.",
      plainExplain: "When arriving at the Quba Colony gate to visit or pick up your son for approved leave, tap once so the Caretaker brings him smoothly to the gate with his bag ready.",
      plainExplainUr: "ملاقات یا منظور شدہ چھٹی کے لیے قباء کالونی گیٹ پر پہنچ کر ایک بار ٹیپ کریں تاکہ نگران بچے کو سامان سمیت سکون سے گیٹ تک پہنچا دیں۔"
    },

    par_fee_upi_link: {
      id: "par_fee_upi_link",
      portal: "parent",
      screen: "parent_fees",
      label: "1-Tap UPI / Bank IFSC Contribution & Instant QR Receipt",
      labelUr: "ایک ٹیپ یو پی آئی / بینک ادائیگی اور فوری رسید",
      inputType: "Deep-Link UPI / Bank IFSC Details + Auto-Issued Signed PDF Receipt",
      required: "Optional (Office Receipt Still Supported; Zero Late-Fee Interest)",
      example: "Monthly Boarding / N.I.O.S. Exam Fee -> [Pay via UPI / Bank IFSC] -> Instant Signed Receipt #MQWS-FEE-9021",
      dbTable: "fee_invoices",
      dbColumn: "invoice_no (VARCHAR 32 UNIQUE), net_due_paise (BIGINT), paid_paise (BIGINT), payment_mode (ENUM: upi, cash, bank, muafi), receipt_url (TEXT)",
      validation: "Reconciles automatically with Haji Yusuf Sahab's ledger; strictly zero late penalty interest (100% Riba-free Islamic policy).",
      visibility: "Parent sees full payment & receipt history; Haji Yusuf Sahab (Finance & Admin) sees clean bank reconciliation.",
      why: "Lets outstation parents settle monthly boarding or N.I.O.S. board exam charges in 10 seconds from home with an instant verifiable QR receipt.",
      plainExplain: "Lets parents pay monthly charges or N.I.O.S. exam fees via UPI or Bank IFSC in one tap and get an instant official receipt, with zero late-fee interest ever.",
      plainExplainUr: "والدین گھر بیٹھے ایک کلک میں یو پی آئی یا بینک کے ذریعے ماہانہ فیس یا این آئی او ایس امتحانی فیس ادا کر کے فوری رسید پا سکتے ہیں، اور کوئی لیٹ فیس سود نہیں ہوتا۔"
    },

    par_canteen_balance: {
      id: "par_canteen_balance",
      portal: "parent",
      screen: "parent_fees",
      label: "Student Pocket-Money & Stationery Ledger (Cashless)",
      labelUr: "طالب علم جیب خرچ اور اسٹیشنری محفوظ کھاتہ",
      inputType: "Prepaid Pocket Ledger + Parent-Set Weekly Limit (Zero Loose Cash in Hostel)",
      required: "Optional for Residential Students",
      example: "Balance: Rs 340 | Weekly Cap: Rs 100 | Used: N.I.O.S. Notebook & Pen (Rs 45) | Note: All 3 Meals, Evening Fruit & Weekly Biryani Already Included in Matbakh",
      dbTable: "student_canteen_wallets",
      dbColumn: "student_id (UUID UNIQUE), balance_paise (BIGINT), daily_limit_paise (BIGINT), last_txn_at (TIMESTAMPTZ)",
      validation: "Prevents overspending beyond parent cap; eliminates loose cash loss inside Darul Iqamah rooms while covering notebooks, pens, or personal toiletries.",
      visibility: "Parent tops up via UPI and sees itemized entries; Hostel Caretaker logs small stationery or personal needs transparently.",
      why: "Since Matbakh already provides 3 nutritious meals, evening fresh fruit, and weekly Biryani, this simple cashless pocket ledger safely covers only small personal items or N.I.O.S. stationery.",
      plainExplain: "Keeps a small, safe cashless allowance for notebooks or personal items (with a parent-set limit) so young residential boys never have to carry or lose loose cash.",
      plainExplainUr: "تین وقت کھانا اور پھل تو مطبخ سے ملتا ہی ہے، بس کاپی پنسل یا ذاتی ضرورت کے لیے محفوظ جیب خرچ کھاتہ ہے تاکہ بچوں کے پاس نقد پیسے گم ہونے کا خطرہ نہ رہے۔"
    },

    par_muafi_private_req: {
      id: "par_muafi_private_req",
      portal: "parent",
      screen: "parent_fees",
      label: "Private Dignified Fee Muafi / Welfare Support Request",
      labelUr: "رازدارانہ باوقار فیس معافی اور تعاون درخواست",
      inputType: "Confidential Form Routed Exclusively to Mufti Abu Hurairah Faisal Sahab & Haji Yusuf Sahab",
      required: "Optional (100% Confidential)",
      example: "Request: Confidential Boarding/N.I.O.S. Fee Concession -> Reviewed Privately by Mufti Abu Hurairah Faisal Sahab & Haji Yusuf Sahab -> Zero Visibility to Classmates or Ustads",
      dbTable: "fee_muafi_requests",
      dbColumn: "student_id (UUID), requested_waiver_pct (SMALLINT), reason_encrypted (TEXT), funding_source (ENUM: zakat_tamleek, lillah_waiver), approved_by_mohtamim (UUID)",
      validation: "Encrypted at rest; if supported from Zakat pool, automatically enforces Banu Hashim/Sayyid check and Hanafi Tamleek deed; never disclosed to Ustads or other students.",
      visibility: "Visible ONLY to the Parent, Mufti Abu Hurairah Faisal Sahab, and Haji Yusuf Sahab (and Patron on request); strictly hidden from teachers and peers.",
      why: "Upholds the self-respect (Izzat-e-Nafs) of deserving families so no capable boy ever misses Hifz, Tajweed, or N.I.O.S. Class 10 schooling due to financial hardship.",
      plainExplain: "Lets families going through financial difficulty request fee concession privately straight to Mufti Abu Hurairah Faisal Sahab and Haji Yusuf Sahab, completely hidden from teachers and classmates.",
      plainExplainUr: "مالی تنگی کی صورت میں والدین مکمل رازداری اور عزتِ نفس کے ساتھ براہِ راست مفتی ابو ہریرہ فیصل صاحب اور حاجی یوسف صاحب سے فیس معافی کی درخواست کر سکتے ہیں جس کا علم اساتذہ یا طلبہ کو ہرگز نہیں ہوتا۔"
    }
  }
};
