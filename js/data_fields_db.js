/* ==========================================================================
   MADRASA MARKAZUL QURAN WAS SUNNAH - DATA ARCHITECTURE & 20-DAY ROADMAP
   Offline Residential Campus (Founded 2013) | Khanqah Darul Ehsan, Quba Colony,
   Giddappanahalli, Sulibele, Taluka Hoskote, Bengaluru 562129, India
   28 PostgreSQL RLS Tables | 6 Domains | 20-Day Build Plan | 31 Upgrades
   Vanilla ES6 - Attaches cleanly to window.MAKTAB_DB
   ========================================================================== */

window.MAKTAB_DB = {
  meta: {
    version: "2.1.0-mqws",
    institution: "Madrasa Markazul Quran Was Sunnah",
    institutionUr: "مدرسہ مرکز القرآن والسنۃ، سلی بیلے، بنگلورو",
    foundedYear: 2013,
    campusAddress: "Khanqah Darul Ehsan, Quba Colony, Giddappanahalli, Sulibele, Taluka Hoskote, Bengaluru 562129, India",
    academicCalendar: "10 Shawwal - 18 Ramadan",
    officialWhatsApp: "+917760490593",
    currentStrength: "34 residential students (14 Hifz, 13 Nazirah/Qaida, 7 Tajweed) + ~50 Alumni Archive",
    totalDomains: 6,
    totalTables: 28,
    totalUpgrades: 31,
    totalSprints: 5,
    totalDays: 20,
    databaseEngine: "PostgreSQL 16 + Row-Level Security (RLS) + PowerSync SQLite WAL (Offline-First for Sulibele Campus)"
  },

  domains: [
    /* ======================================================================
       DOMAIN 1: IDENTITY, PURDAH & WAITLIST (6 TABLES)
       ====================================================================== */
    {
      id: "identity",
      name: "Identity, Purdah & Waitlist",
      nameUr: "شناخت، پردہ اور داخلہ",
      color: "#0B4F3E",
      summary: "Manages Madrasa Markazul Quran Was Sunnah (Sulibele, Bengaluru 562129), campus leadership and staff, 34 residential students, ~50 alumni since 2013, parents, Shawwal admissions, and strict Islamic Purdah data visibility.",
      tables: [
        {
          table: "tenants_branches",
          title: "Madrasa Campus & Phase 2 Wing Registry",
          titleUr: "مدرسہ کیمپس اور توسیعی شعبوں کا مرکزی ریکارڈ",
          portals: ["public", "admin"],
          plainSummary: "Stores Madrasa Markazul Quran Was Sunnah (founded 2013 at Khanqah Darul Ehsan, Sulibele, Bengaluru 562129), its 10 Shawwal - 18 Ramadan calendar, Hilal offset, and Phase 2 expansion flags for Alimiyyat, Ifta, Takhassus, Graduation, and Computer/Science Labs.",
          dbRule: "Root RLS tenant key (tenant_id) + 10 Shawwal - 18 Ramadan calendar config + Phase 2 Expansion Readiness flags",
          fields: [
            { col: "id", label: "Campus ID", type: "UUIDv7", req: true, sample: "0194f1a0-7b2c-7000-8001-000000000001", rule: "Primary tenant isolation key used across all 28 tables" },
            { col: "branch_code", label: "Short Campus Code", type: "VARCHAR(24)", req: true, sample: "MQWS-BLR-01", rule: "Unique uppercase code printed on QR cards, Sanads, and voluntary receipts" },
            { col: "name_en", label: "Madrasa Name & Address (English)", type: "TEXT", req: true, sample: "Madrasa Markazul Quran Was Sunnah, Khanqah Darul Ehsan, Quba Colony, Giddappanahalli, Sulibele, Taluka Hoskote, Bengaluru 562129", rule: "Displayed on Annual Reports, N.I.O.S. records, and QR Sanads" },
            { col: "name_ur", label: "Madrasa Name (Urdu)", type: "TEXT", req: true, sample: "مدرسہ مرکز القرآن والسنۃ، خانقاہ دارالاحسان، سلی بیلے، بنگلورو ۵۶۲۱۲۹", rule: "Rendered in Nastaleeq RTL headers and Urdu WhatsApp slips (7760490593)" },
            { col: "hijri_offset_days", label: "Bengaluru Hilal Offset", type: "SMALLINT", req: true, sample: "0", rule: "Supports -2 to +2 day moon-sighting adjustment for 10 Shawwal - 18 Ramadan term" },
            { col: "tier_plan", label: "Campus Stage & Expansion Mode", type: "ENUM", req: true, sample: "residential_phase1_phase2_ready", rule: "Phase 1 (Hifz/Nazirah/Tajweed/NIOS 1-10) ready to activate Phase 2 (Alimiyyat, Ifta, Takhassus, Graduation, Computer/Science Lab)" }
          ],
          sqlPreview: "CREATE TABLE tenants_branches (\n  id UUID PRIMARY KEY,\n  branch_code VARCHAR(24) UNIQUE NOT NULL,\n  name_en TEXT NOT NULL,\n  name_ur TEXT NOT NULL,\n  hijri_offset_days SMALLINT NOT NULL DEFAULT 0 CHECK (hijri_offset_days BETWEEN -2 AND 2),\n  tier_plan TEXT NOT NULL DEFAULT 'residential_phase1_phase2_ready',\n  cloned_from_branch_id UUID REFERENCES tenants_branches(id),\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        },
        {
          table: "users_staff_profiles",
          title: "Leadership, Ustads, Caretaker & Watchman Profiles",
          titleUr: "قیادت، اساتذہ، نگران، میڈیکل استاذ اور چوکیدار کا ریکارڈ",
          portals: ["admin", "ustad"],
          plainSummary: "Holds verified accounts for Shariah leadership, Hifz/Nazirah/Tajweed and N.I.O.S. Ustads, Senior Reviewing Ustad, Medical-Duty Ustad, Darul Iqamah Caretaker (laundry/bedding), and 24/7 Watchman.",
          dbRule: "RLS campus scope + Role-scoped permissions + Switch-Role-To audit log without bypassing Purdah",
          fields: [
            { col: "id", label: "Staff User ID", type: "UUIDv7", req: true, sample: "0194f1a0-9100-7000-8002-000000000001", rule: "Unique identity linked to offline campus tablet and audit trail" },
            { col: "tenant_id", label: "Campus ID", type: "UUIDv7", req: true, sample: "0194f1a0-7b2c-7000-8001-000000000001", rule: "Scoped to Madrasa Markazul Quran Was Sunnah (MQWS-BLR-01)" },
            { col: "full_name_ur", label: "Full Name (Urdu)", type: "TEXT", req: true, sample: "مفتی ابو ہریرہ فیصل صاحب / مفتی محمد صہیب صاحب", rule: "Displayed on Senior Reviewing Ustad inspection notes, reports, and timetables" },
            { col: "role_code", label: "Campus Role", type: "ENUM", req: true, sample: "senior_reviewing_ustad", rule: "shariah_lead, finance_admin, campus_needs_lead, ustad_hifz, ustad_nios, senior_reviewing_ustad, medical_duty_ustad, caretaker, watchman_24x7, advisory" },
            { col: "gender_wing", label: "Campus Wing", type: "ENUM", req: true, sample: "baneen", rule: "baneen (current residential campus), banaat (Phase 2 ready), shared_admin" },
            { col: "phone_e164", label: "Official WhatsApp / Login Phone", type: "VARCHAR(20)", req: true, sample: "+917760490593", rule: "OTP login and campus alert routing; family contacts masked in Purdah views" }
          ],
          sqlPreview: "CREATE TABLE users_staff_profiles (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  full_name_en TEXT NOT NULL,\n  full_name_ur TEXT NOT NULL,\n  role_code TEXT NOT NULL,\n  gender_wing TEXT NOT NULL CHECK (gender_wing IN ('baneen','banaat','shared_admin')),\n  phone_e164 VARCHAR(20) NOT NULL,\n  is_active BOOLEAN NOT NULL DEFAULT TRUE\n);"
        },
        {
          table: "students_enrollment",
          title: "34 Residential Students & ~50 Alumni Master Register",
          titleUr: "۳۴ مقیم طلبہ اور ۵۰ فضلاء (سابقہ طلبہ) کا مرکزی رجسٹر",
          portals: ["admin", "ustad", "parent"],
          plainSummary: "Single source of truth for all 34 residential students (14 Hifz, 13 Nazirah/Qaida, 7 Tajweed) plus ~50 Alumni since 2013, storing N.I.O.S. Class 1-10 level, Hanafi Zakat/Sayyid status, and Rs. 30 QR card UID (zero student phones).",
          dbRule: "No student phone logins + Sayyid/Hashimi Hanafi Zakat hard block + Rs. 30 offline QR card + Alumni archive status",
          fields: [
            { col: "id", label: "Student ID", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000014", rule: "Offline-safe sortable ID synced to Sulibele campus Ustad phones" },
            { col: "gr_number", label: "Admission / GR Number", type: "VARCHAR(32)", req: true, sample: "1447-MQWS-H14", rule: "Unique campus register number (active 34 + ~50 alumni since 2013)" },
            { col: "full_name_ur", label: "Student Name (Urdu)", type: "TEXT", req: true, sample: "محمد عبداللہ بن زید (حفظ + این آئی او ایس جماعت ۷)", rule: "Official display name on Monthly Review slips, Sanads, and Darul Iqamah bed tags" },
            { col: "gender_wing", label: "Campus Wing", type: "ENUM", req: true, sample: "baneen", rule: "Current residential Baneen campus; Phase 2 ready for future wing isolation" },
            { col: "is_sayyid_hashimi", label: "Sayyid / Hashimi Lineage", type: "BOOLEAN", req: true, sample: "false", rule: "If TRUE, database hard-blocks any Hanafi Zakat Tamleek disbursement" },
            { col: "nfc_qr_uid", label: "Student QR Card UID (Zero Phones)", type: "VARCHAR(64)", req: false, sample: "QR-MQWS-0014-BLR", rule: "Rs. 30 laminated offline QR card for attendance, library, and clinic logs" },
            { col: "program_track", label: "Deeni & N.I.O.S. Track", type: "ENUM", req: true, sample: "hifz_plus_nios_class_7", rule: "14 hifz, 13 nazirah_qaida, 7 tajweed paired with nios_class_1_to_10; Phase 2 ready for alimiyyat, ifta, takhassus, graduation; alumni_archive" }
          ],
          sqlPreview: "CREATE TABLE students_enrollment (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  gr_number VARCHAR(32) NOT NULL,\n  full_name_en TEXT NOT NULL,\n  full_name_ur TEXT NOT NULL,\n  gender_wing TEXT NOT NULL CHECK (gender_wing IN ('baneen','banaat')),\n  is_sayyid_hashimi BOOLEAN NOT NULL DEFAULT FALSE,\n  nfc_qr_uid VARCHAR(64),\n  program_track TEXT NOT NULL,\n  UNIQUE (tenant_id, gr_number)\n);"
        },
        {
          table: "guardians_contacts",
          title: "Parent, Wali & Excursion Consent Ledger",
          titleUr: "والدین، سرپرست، واٹس ایپ اور سالانہ اجازت نامہ ریکارڈ",
          portals: ["admin", "parent"],
          plainSummary: "Links parents and approved pickup guardians to residential students, storing Urdu/English WhatsApp preferences (synced with 7760490593) and annual Sports Day, Medical Vehicle, and Annual Excursion consent.",
          dbRule: "Sibling family linking + 10 Shawwal annual consent renewal + Purdah family phone masking",
          fields: [
            { col: "id", label: "Guardian ID", type: "UUIDv7", req: true, sample: "0194f1a1-2200-7000-8004-000000000021", rule: "One parent profile receives updates for all enrolled sons" },
            { col: "student_id", label: "Linked Residential Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000014", rule: "Foreign key linking family to active residential student" },
            { col: "relation_type", label: "Authorized Relation", type: "ENUM", req: true, sample: "father", rule: "father, elder_brother, legal_wali, authorized_visitor_gate" },
            { col: "whatsapp_e164", label: "Parent WhatsApp Number", type: "VARCHAR(20)", req: true, sample: "+919845011223", rule: "Receives Monthly Review slips, Medical Vehicle notices, and Gate OTP from 7760490593" },
            { col: "preferred_lang", label: "Report Language", type: "ENUM", req: true, sample: "ur", rule: "ur, en, kn, hi, roman_ur for Bengaluru/Karnataka families" },
            { col: "consent_valid_until", label: "Annual Consent & Excursion Expiry", type: "DATE", req: true, sample: "2027-03-10", rule: "Covers clinic transport, Sports Day, and Annual Excursion; renews every 10 Shawwal" }
          ],
          sqlPreview: "CREATE TABLE guardians_contacts (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  relation_type TEXT NOT NULL,\n  full_name TEXT NOT NULL,\n  whatsapp_e164 VARCHAR(20) NOT NULL,\n  preferred_lang VARCHAR(12) NOT NULL DEFAULT 'ur',\n  consent_valid_until DATE NOT NULL\n);"
        },
        {
          table: "admissions_waitlist",
          title: "10 Shawwal Admissions, Entrance Test & Bed Waitlist",
          titleUr: "۱۰ شوال داخلہ درخواستیں، جائزہ اور نشست انتظار فہرست",
          portals: ["public", "admin", "parent"],
          plainSummary: "Tracks incoming residential admission inquiries for the 10 Shawwal - 18 Ramadan session, oral Quran/Qaida evaluation by Senior Ustad, Darul Iqamah bed availability, and rollback-safe Excel import.",
          dbRule: "10 Shawwal residential intake queue + Oral & N.I.O.S. placement score + Rollback-safe Excel import batch_id",
          fields: [
            { col: "id", label: "Application ID", type: "UUIDv7", req: true, sample: "0194f1a1-3300-7000-8005-000000000042", rule: "Tracks child from Sulibele campus inquiry to Darul Iqamah bed assignment" },
            { col: "applicant_name", label: "Applicant Full Name", type: "TEXT", req: true, sample: "Muhammad Anas (Age 10, Hoskote)", rule: "Converts to students_enrollment on Mufti Faisal Sahab approval" },
            { col: "target_hijri_year", label: "Session (10 Shawwal - 18 Ramadan)", type: "VARCHAR(16)", req: true, sample: "1447-1448", rule: "Aligned to annual Shawwal reopening after Ramadan break" },
            { col: "entrance_score", label: "Oral Recitation & N.I.O.S. Placement", type: "SMALLINT", req: false, sample: "86", rule: "Scored 0-100 to place in Hifz, Nazirah/Qaida, or Tajweed + N.I.O.S. Class 1-10" },
            { col: "stage_status", label: "Admission Stage", type: "ENUM", req: true, sample: "waitlisted", rule: "applied, interview_set, waitlisted_bed, offered, enrolled, declined" },
            { col: "import_batch_id", label: "Excel Import Batch", type: "UUIDv7", req: false, sample: "0194f1a1-0000-7000-9000-000000000001", rule: "Used for initial 34 students + ~50 alumni import with one-click rollback" }
          ],
          sqlPreview: "CREATE TABLE admissions_waitlist (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  applicant_name TEXT NOT NULL,\n  target_hijri_year VARCHAR(16) NOT NULL,\n  entrance_score SMALLINT CHECK (entrance_score BETWEEN 0 AND 100),\n  stage_status TEXT NOT NULL DEFAULT 'applied',\n  import_batch_id UUID,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        },
        {
          table: "purdah_access_views",
          title: "Islamic Purdah, Family Privacy & Role Masking Policy",
          titleUr: "پردہ تحفظ، عائلی رازداری اور معلومات کی حد بندی پالیسی",
          portals: ["admin"],
          plainSummary: "Enforces database-level masking so mother phone numbers, family hardship notes, Zakat eligibility details, and future Phase 2 wing photos stay strictly shielded from unauthorized staff.",
          dbRule: "PostgreSQL SECURITY BARRIER views + Family & Zakat dignity redaction + Immutable read-access audit",
          fields: [
            { col: "id", label: "Policy ID", type: "UUIDv7", req: true, sample: "0194f1a1-4400-7000-8006-000000000007", rule: "Enforced directly inside PostgreSQL RLS policies" },
            { col: "viewer_wing", label: "Viewer Scope / Role", type: "ENUM", req: true, sample: "baneen", rule: "Controls visibility across watchman, caretaker, ustad, finance, and future Phase 2 wings" },
            { col: "target_table", label: "Protected Table", type: "VARCHAR(64)", req: true, sample: "guardians_contacts", rule: "Table guarded by SECURITY BARRIER masking view" },
            { col: "masked_columns", label: "Hidden Columns List", type: "TEXT[]", req: true, sample: "{mother_phone,home_address,zakat_hardship_note,photo_url}", rule: "Protects family dignity and Islamic Purdah automatically" },
            { col: "allow_switch_role", label: "Allow Support Preview", type: "BOOLEAN", req: true, sample: "false", rule: "Blocks Switch-Role support preview from exposing masked family/Purdah fields" }
          ],
          sqlPreview: "CREATE TABLE purdah_access_views (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  viewer_wing TEXT NOT NULL,\n  target_table VARCHAR(64) NOT NULL,\n  masked_columns TEXT[] NOT NULL,\n  allow_switch_role BOOLEAN NOT NULL DEFAULT FALSE\n);"
        }
      ]
    },

    /* ======================================================================
       DOMAIN 2: HIFZ FSRS-6, N.I.O.S. & ANJUMAN (6 TABLES)
       ====================================================================== */
    {
      id: "hifz",
      name: "Hifz FSRS-6, N.I.O.S. & Phase 2",
      nameUr: "حفظ، ناظرہ، تجوید، این آئی او ایس اور فیز ۲",
      color: "#0F766E",
      summary: "Powers daily 4-minute Sabaq/Sabqi/Manzil for 14 Hifz, 13 Nazirah/Qaida, and 7 Tajweed students, N.I.O.S. Class 1-10 tracking, Senior Reviewing Ustad monthly notes, Weekly Anjuman, and Phase 2 Alimiyyat/Ifta/Lab readiness.",
      tables: [
        {
          table: "hifz_daily_logs",
          title: "Daily Hifz Sabaq, Sabqi & Manzil + Review Sign-Off",
          titleUr: "روزانہ سبق، سبقی، منزل اور سینئر استاذ جائزہ ریکارڈ",
          portals: ["ustad", "parent", "admin"],
          plainSummary: "Logs daily 15-line Sabaq, Sabqi, and Manzil for Markazul Quran Was Sunnah's 14 Hifz students, records Senior Reviewing Ustad inspection remarks, and holds WhatsApp slips for a 5-minute Undo window.",
          dbRule: "1:5:20 Cognitive Load guard + NotifyAfterUtc 5-min grace + Backdated silent edit + Monthly General Review roll-up",
          fields: [
            { col: "id", label: "Hifz Log ID", type: "UUIDv7", req: true, sample: "0194f1a2-5010-7000-8007-000000001021", rule: "Generated offline on Ustad phone inside Sulibele campus" },
            { col: "student_id", label: "Hifz Student (1 of 14)", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000014", rule: "Links daily recitation to student's Hifz and Monthly Review sheet" },
            { col: "log_date", label: "Recitation Date", type: "DATE", req: true, sample: "2026-12-28", rule: "Backdated edits update silently without spamming parent WhatsApp" },
            { col: "sabaq_lines", label: "New Sabaq (15-Line Mushaf)", type: "SMALLINT", req: true, sample: "15", rule: "Standard South Asian 15-line Mushaf; guards 1:5:20 Sabaq/Sabqi/Manzil balance" },
            { col: "sabqi_pages", label: "Sabqi (Pages)", type: "NUMERIC(4,1)", req: true, sample: "5.0", rule: "Recent pages revised before advancing new Sabaq" },
            { col: "manzil_quarters", label: "Manzil (Rub / Quarters)", type: "SMALLINT", req: true, sample: "4", rule: "4 quarters = 1 full Para heard by Ustad or peer Saami" },
            { col: "notify_after_utc", label: "5-Min Undo Grace Time", type: "TIMESTAMPTZ", req: true, sample: "2026-12-28T07:35:00Z", rule: "Holds Urdu WhatsApp update (7760490593) for 5 minutes so Ustad can fix typos" }
          ],
          sqlPreview: "CREATE TABLE hifz_daily_logs (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  ustad_id UUID NOT NULL REFERENCES users_staff_profiles(id),\n  log_date DATE NOT NULL,\n  sabaq_lines SMALLINT NOT NULL DEFAULT 0,\n  sabqi_pages NUMERIC(4,1) NOT NULL DEFAULT 0,\n  manzil_quarters SMALLINT NOT NULL DEFAULT 0,\n  quality_grade SMALLINT CHECK (quality_grade BETWEEN 1 AND 5),\n  notify_after_utc TIMESTAMPTZ NOT NULL\n);"
        },
        {
          table: "hifz_mushaf_mistakes",
          title: "15-Line Mushaf Word Pins & Tajweed Error Tags",
          titleUr: "۱۵ سطری مصحف پر لفظ کی غلطی اور تجوید نشانات",
          portals: ["ustad", "parent"],
          plainSummary: "Lets Hifz and Tajweed Ustads tap exact words on the AlQuran Neo 15-line Mushaf to pin memory blanks, Harakat slips, or Hanafi Madd/Makharij errors for the 14 Hifz and 7 Tajweed students.",
          dbRule: "15-line Indo-Pak page+line+word pin + Auto-clear after 3 consecutive clean recitations",
          fields: [
            { col: "id", label: "Mistake Pin ID", type: "UUIDv7", req: true, sample: "0194f1a2-5510-7000-8008-000000004412", rule: "Pinned directly on AlQuran Neo v5x1 Mushaf canvas" },
            { col: "hifz_log_id", label: "Daily Session Log", type: "UUIDv7", req: true, sample: "0194f1a2-5010-7000-8007-000000001021", rule: "Links word-level correction to the daily Hifz or Tajweed hearing" },
            { col: "mushaf_page", label: "15-Line Page Number", type: "SMALLINT", req: true, sample: "214", rule: "Valid 1 to 611 in Indo-Pak 15-line Mushaf" },
            { col: "surah_ayah_word", label: "Surah:Ayah:Word", type: "VARCHAR(24)", req: true, sample: "10:42:07", rule: "Pinpoints exact word highlighted for next-day drill" },
            { col: "mistake_type", label: "Error Category", type: "ENUM", req: true, sample: "tajweed_madd", rule: "memory_blank, harakat_slip, tajweed_madd, makhraj_slip, mutashabihat_mix" },
            { col: "clean_streak", label: "Clean Recitation Streak", type: "SMALLINT", req: true, sample: "2", rule: "Auto-resolves once student recites word cleanly 3 times" }
          ],
          sqlPreview: "CREATE TABLE hifz_mushaf_mistakes (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  hifz_log_id UUID NOT NULL REFERENCES hifz_daily_logs(id),\n  mushaf_page SMALLINT NOT NULL CHECK (mushaf_page BETWEEN 1 AND 611),\n  surah_ayah_word VARCHAR(24) NOT NULL,\n  mistake_type TEXT NOT NULL,\n  clean_streak SMALLINT NOT NULL DEFAULT 0\n);"
        },
        {
          table: "hifz_fsrs_memory",
          title: "FSRS-6 Per-Para Forgetting Curve & Monthly Review Prep",
          titleUr: "ایف ایس آر ایس یادداشت، منزل شیڈول اور ماہانہ جائزہ تیاری",
          portals: ["ustad", "admin"],
          plainSummary: "Forecasts which memorized Paras are fading for each of the 14 Hifz students so daily Manzil is assigned scientifically before the Senior Reviewing Ustad's Monthly General Review.",
          dbRule: "FSRS-6 stability & difficulty per student-quarter + Auto-highlights weak Paras for Senior Reviewing Ustad inspection",
          fields: [
            { col: "id", label: "Memory Card ID", type: "UUIDv7", req: true, sample: "0194f1a2-6010-7000-8009-000000000902", rule: "One row per memorized Rub (1/4 Para) per Hifz student" },
            { col: "student_id", label: "Hifz Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000014", rule: "Personalized memory retention curve per child" },
            { col: "juz_quarter_code", label: "Para & Quarter", type: "VARCHAR(12)", req: true, sample: "J12-Q3", rule: "Covers J01-Q1 through J30-Q4 (120 quarters total)" },
            { col: "stability_days", label: "Memory Stability (Days)", type: "NUMERIC(6,2)", req: true, sample: "14.50", rule: "Days until recall probability drops below 90%" },
            { col: "difficulty_score", label: "Para Difficulty (1-10)", type: "NUMERIC(4,2)", req: true, sample: "6.20", rule: "Flags heavy Mutashabihat Surahs for extra pre-exam revision" },
            { col: "next_due_date", label: "Next Manzil Due Date", type: "DATE", req: true, sample: "2026-12-30", rule: "Auto-orders the Ustad's morning Manzil queue" }
          ],
          sqlPreview: "CREATE TABLE hifz_fsrs_memory (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  juz_quarter_code VARCHAR(12) NOT NULL,\n  stability_days NUMERIC(6,2) NOT NULL DEFAULT 1.0,\n  difficulty_score NUMERIC(4,2) NOT NULL DEFAULT 5.0,\n  next_due_date DATE NOT NULL,\n  UNIQUE (student_id, juz_quarter_code)\n);"
        },
        {
          table: "qaida_noorani_progress",
          title: "13 Nazirah/Qaida & 7 Tajweed Fluency Tracker",
          titleUr: "۱۳ ناظرہ / قاعدہ اور ۷ تجوید طلبہ کی رفتار",
          portals: ["ustad", "parent"],
          plainSummary: "Tracks daily Takhti progress for the 13 Nazirah/Qaida students and Makharij, Ghunnah, Madd, and Qira'at drills for the 7 Tajweed students with clean readiness sign-off into Hifz.",
          dbRule: "Multi-Qaida + Tajweed rubric checkpoints + Seamless graduation from Qaida -> Nazirah -> Tajweed -> Hifz",
          fields: [
            { col: "id", label: "Progress ID", type: "UUIDv7", req: true, sample: "0194f1a2-6610-7000-8010-000000000311", rule: "Tracks all 13 Nazirah/Qaida and 7 Tajweed residential learners" },
            { col: "student_id", label: "Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000023", rule: "Enrolled in Nazirah/Qaida or Tajweed section" },
            { col: "qaida_edition", label: "Syllabus Track", type: "ENUM", req: true, sample: "noorani_17", rule: "noorani_17, yassarnal_quran, nazirah_30_para, tajweed_hafs_hadar" },
            { col: "current_takhti", label: "Current Takhti / Para", type: "SMALLINT", req: true, sample: "14", rule: "Takhti number (1-17) for Qaida or Para number (1-30) for Nazirah/Tajweed" },
            { col: "makharij_badge", label: "Makharij & Tajweed Readiness", type: "ENUM", req: true, sample: "proficient", rule: "learning, needs_drill, proficient, ready_for_hifz" },
            { col: "updated_at", label: "Last Checked", type: "TIMESTAMPTZ", req: true, sample: "2026-12-28T06:45:00Z", rule: "Feeds into Monthly General Review and parent Urdu WhatsApp report" }
          ],
          sqlPreview: "CREATE TABLE qaida_noorani_progress (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  qaida_edition TEXT NOT NULL,\n  current_takhti SMALLINT NOT NULL,\n  makharij_badge TEXT NOT NULL DEFAULT 'learning',\n  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        },
        {
          table: "darse_nizami_books",
          title: "N.I.O.S. Class 1-10 Subjects & Phase 2 Expansion Syllabus",
          titleUr: "این آئی او ایس (جماعت ۱ تا ۱۰) اور فیز ۲ عالمیت/افتاء/لیب نصاب",
          portals: ["ustad", "admin", "parent"],
          plainSummary: "Tracks active N.I.O.S. Class 1-10 subjects (English, Mathematics, Science, Social Studies, Urdu/Hindi, Computer Basics) alongside Phase 2 expansion readiness for Alimiyyat, Ifta, Takhassus, Graduation, and Computer/Science Lab.",
          dbRule: "Active N.I.O.S. Class 1-10 chapter pacing + Phase 2 dormant templates ready for Alimiyyat, Ifta, Takhassus, Graduation & Labs",
          fields: [
            { col: "id", label: "Subject / Kitab ID", type: "UUIDv7", req: true, sample: "0194f1a2-7010-7000-8011-000000000054", rule: "One row per N.I.O.S. subject (Phase 1) or Alimiyyat/Ifta Kitab (Phase 2)" },
            { col: "darjah_level", label: "N.I.O.S. Class or Phase 2 Wing", type: "ENUM", req: true, sample: "nios_class_08", rule: "nios_class_01..nios_class_10 (Active); phase2_alimiyyat, phase2_ifta, phase2_takhassus, phase2_graduation, phase2_comp_sci_lab" },
            { col: "kitab_name_ur", label: "Subject / Textbook Title", type: "TEXT", req: true, sample: "N.I.O.S. Class 8 - English, Mathematics & Science (بنیادی عصری تعلیم)", rule: "Supports both N.I.O.S. modern books and Phase 2 Dars-e-Nizami/Ifta texts" },
            { col: "total_pages", label: "Target Chapters / Pages", type: "INTEGER", req: true, sample: "180", rule: "Syllabus target before Annual Exam (18 Ramadan)" },
            { col: "pages_completed", label: "Completed So Far", type: "INTEGER", req: true, sample: "126", rule: "Updated weekly by N.I.O.S. / Subject Ustad" },
            { col: "pacing_status", label: "Syllabus Health", type: "ENUM", req: true, sample: "on_track", rule: "ahead, on_track, behind_15pct, phase2_planned" }
          ],
          sqlPreview: "CREATE TABLE darse_nizami_books (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  darjah_level TEXT NOT NULL,\n  kitab_name_ur TEXT NOT NULL,\n  ustad_id UUID NOT NULL REFERENCES users_staff_profiles(id),\n  total_pages INTEGER NOT NULL CHECK (total_pages > 0),\n  pages_completed INTEGER NOT NULL DEFAULT 0,\n  pacing_status TEXT NOT NULL DEFAULT 'on_track'\n);"
        },
        {
          table: "hifz_saami_quizzes",
          title: "Weekly Anjuman (Qira'at/Na'at/Taqreer), Saami & Spot Quizzes",
          titleUr: "ہفتہ وار انجمن (قراءت، نعت، تقریر)، سامع اور کوئز ریکارڈ",
          portals: ["ustad", "parent", "admin"],
          plainSummary: "Captures Weekly Anjuman stage participation (Qira'at, Na'at, Urdu/English Taqreer), peer Manzil listening (Saami), and random-Ayah spot checks used to build confident residential students.",
          dbRule: "Tracks Weekly Anjuman stage rotation across all 34 students + Saami reciprocity + Feeds FSRS-6 Para stability",
          fields: [
            { col: "id", label: "Anjuman / Saami ID", type: "UUIDv7", req: true, sample: "0194f1a2-7710-7000-8012-000000000612", rule: "Unified log for Weekly Anjuman stage turns, Saami rounds, and Ayah quizzes" },
            { col: "student_id", label: "Participating Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000014", rule: "Ensures every residential student gets regular Weekly Anjuman turns" },
            { col: "saami_student_id", label: "Peer Saami / Judge Ustad", type: "UUIDv7", req: false, sample: "0194f1a1-1010-7000-8003-000000000009", rule: "Classmate Saami for Hifz; NULL during Weekly Anjuman Qira'at/Na'at/Taqreer" },
            { col: "tested_juz", label: "Para / Anjuman Category Code", type: "SMALLINT", req: true, sample: "12", rule: "1-30 for Para quiz; 91=Qira'at, 92=Na'at, 93=Urdu/English Taqreer" },
            { col: "prompts_passed", label: "Score / Clean Prompts", type: "SMALLINT", req: true, sample: "5", rule: "Ayahs continued cleanly or Weekly Anjuman confidence grade (1-5)" },
            { col: "total_prompts", label: "Total Prompts / Max Grade", type: "SMALLINT", req: true, sample: "5", rule: "Summarized in Monthly General Review and Annual Report" }
          ],
          sqlPreview: "CREATE TABLE hifz_saami_quizzes (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  saami_student_id UUID REFERENCES students_enrollment(id),\n  tested_juz SMALLINT NOT NULL CHECK (tested_juz BETWEEN 1 AND 99),\n  prompts_passed SMALLINT NOT NULL,\n  total_prompts SMALLINT NOT NULL CHECK (total_prompts > 0),\n  conducted_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        }
      ]
    },

    /* ======================================================================
       DOMAIN 3: TIMETABLE, EXAMS & KUTUB KHANA (6 TABLES)
       ====================================================================== */
    {
      id: "academics",
      name: "Timetable, Exams & Kutub Khana",
      nameUr: "ٹائم ٹیبل، امتحانات اور کتب خانہ",
      color: "#1E3A8A",
      summary: "Manages daily residential timetable (Hifz, N.I.O.S., Weekly Anjuman, Sports Day), Monthly General Review + Half-Yearly + Annual exams with Senior Reviewing Ustad notes, Urdu/English library, and 10 Shawwal - 18 Ramadan rollover.",
      tables: [
        {
          table: "attendance_sessions",
          title: "Daily Class, Salah, Anjuman & Sports Day Attendance",
          titleUr: "روزانہ حاضری، نماز، ہفتہ وار انجمن اور اسپورٹس ڈے ریکارڈ",
          portals: ["ustad", "parent", "admin"],
          plainSummary: "Captures Fajr Hifz, morning N.I.O.S. Class 1-10, 5-time Jamaat Salah, Weekly Anjuman, and Sports Day attendance offline on the Sulibele campus via swipe or Rs. 30 QR card.",
          dbRule: "Unique (student_id, attendance_date, session_code) constraint + Duplicate Attendance Guard + Teacher Completion Audit",
          fields: [
            { col: "id", label: "Attendance ID", type: "UUIDv7", req: true, sample: "0194f1a3-1010-7000-8013-000000008801", rule: "Saved offline in SQLite WAL even during rural power/network cuts" },
            { col: "student_id", label: "Residential Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000014", rule: "One of the 34 residential students" },
            { col: "attendance_date", label: "Date", type: "DATE", req: true, sample: "2026-12-28", rule: "Mapped to 10 Shawwal - 18 Ramadan Hijri calendar" },
            { col: "session_code", label: "Daily / Weekly Slot", type: "ENUM", req: true, sample: "fajr_hifz", rule: "fajr_hifz, morning_nios_1_10, zuhr_jamaat, asr_tajweed_nazirah, weekly_anjuman, sports_day" },
            { col: "status", label: "Presence Status", type: "ENUM", req: true, sample: "present", rule: "present, absent, home_leave_otp, clinic_vehicle_visit" },
            { col: "capture_method", label: "How Marked", type: "ENUM", req: true, sample: "qr_card", rule: "swipe_ui, qr_card, voice_batch" }
          ],
          sqlPreview: "CREATE TABLE attendance_sessions (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  attendance_date DATE NOT NULL,\n  session_code TEXT NOT NULL,\n  status TEXT NOT NULL,\n  capture_method TEXT NOT NULL DEFAULT 'swipe_ui',\n  UNIQUE (tenant_id, student_id, attendance_date, session_code)\n);"
        },
        {
          table: "timetable_slots",
          title: "GiST Clash-Free Campus Timetable, Anjuman & Sports Schedule",
          titleUr: "بغیر تصادم کیمپس ٹائم ٹیبل، انجمن اور اسپورٹس شیڈول",
          portals: ["admin", "ustad"],
          plainSummary: "Schedules Hifz/Nazirah/Tajweed Halqahs, N.I.O.S. Class 1-10 periods, Weekly Anjuman, Sports Day, and Salah Auto-DND without room or Ustad overlaps, ready for Phase 2 Computer/Science Labs.",
          dbRule: "PostgreSQL GiST EXCLUDE USING prevents room/Ustad clashes + Salah Auto-DND + Phase 2 Lab slot support",
          fields: [
            { col: "id", label: "Slot ID", type: "UUIDv7", req: true, sample: "0194f1a3-2010-7000-8014-000000000122", rule: "Powers daily Sulibele campus Info Center and substitute Ustad view" },
            { col: "room_code", label: "Campus Hall / Ground", type: "VARCHAR(32)", req: true, sample: "KHANQAH-MASJID-HALQAH-1", rule: "Masjid Halqahs, N.I.O.S. Classrooms, Sports Ground, and future Phase 2 Computer/Science Lab" },
            { col: "ustad_id", label: "Assigned Ustad", type: "UUIDv7", req: true, sample: "0194f1a0-9100-7000-8002-000000000004", rule: "Blocked mathematically from double-booking two sessions at once" },
            { col: "weekday_num", label: "Day of Week", type: "SMALLINT", req: true, sample: "4", rule: "0=Sun..6=Sat (includes Thursday Weekly Anjuman & scheduled Sports Day)" },
            { col: "time_range", label: "Start-End Window", type: "INT4RANGE", req: true, sample: "[600,660)", rule: "Minutes since midnight (e.g. 10:00 AM - 11:00 AM N.I.O.S. period)" },
            { col: "auto_mute_dnd", label: "Salah / Halqah Auto-DND", type: "BOOLEAN", req: true, sample: "true", rule: "Silences Ustad phones during Jamaat Salah and Quran recitation periods" }
          ],
          sqlPreview: "CREATE TABLE timetable_slots (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  room_code VARCHAR(32) NOT NULL,\n  ustad_id UUID NOT NULL REFERENCES users_staff_profiles(id),\n  weekday_num SMALLINT NOT NULL CHECK (weekday_num BETWEEN 0 AND 6),\n  time_range INT4RANGE NOT NULL,\n  auto_mute_dnd BOOLEAN NOT NULL DEFAULT TRUE,\n  EXCLUDE USING gist (tenant_id WITH =, room_code WITH =, weekday_num WITH =, time_range WITH &&)\n);"
        },
        {
          table: "exams_blind_grading",
          title: "Monthly General Review, Half-Yearly & Annual Exams + Senior Ustad Notes",
          titleUr: "ماہانہ عمومی جائزہ، ششماہی و سالانہ امتحانات اور سینئر استاذ ریمارکس",
          portals: ["admin", "ustad", "parent"],
          plainSummary: "Records Monthly General Reviews (with Senior Reviewing Ustad inspection notes), Half-Yearly exams, and Annual exams across Hifz/Nazirah/Tajweed and N.I.O.S. Class 1-10 with fair blind grading and anomaly flags.",
          dbRule: "Monthly General Review inspection notes + Half-Yearly/Annual blind secret_code + >25% Anomalous Grade auto-flag",
          fields: [
            { col: "id", label: "Exam / Review ID", type: "UUIDv7", req: true, sample: "0194f1a3-3010-7000-8015-000000000774", rule: "Locked after review sign-off by Mufti Abu Hurairah Faisal Sahab" },
            { col: "secret_roll_code", label: "Roll / Review Code", type: "VARCHAR(24)", req: true, sample: "MQWS-1447-MGR-014", rule: "Identifies Monthly General Review, Half-Yearly, or Annual blind exam slip" },
            { col: "student_id", label: "Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000014", rule: "Hidden during external Half-Yearly/Annual Mumtahin grading" },
            { col: "exam_mode", label: "Assessment Cycle", type: "ENUM", req: true, sample: "monthly_general_review", rule: "monthly_general_review, half_yearly_oral_written, annual_exam_ramadan, nios_board_mock" },
            { col: "marks_obtained", label: "Score + Senior Ustad Note", type: "NUMERIC(5,2)", req: true, sample: "93.50", rule: "Paired with Senior Reviewing Ustad Urdu/English inspection remarks in audit payload" },
            { col: "anomaly_flag", label: "Anomalous Score Flag", type: "BOOLEAN", req: true, sample: "false", rule: "Flags sudden >25% jump/drop for immediate academic follow-up" }
          ],
          sqlPreview: "CREATE TABLE exams_blind_grading (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  secret_roll_code VARCHAR(24) NOT NULL,\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  exam_mode TEXT NOT NULL,\n  marks_obtained NUMERIC(5,2) NOT NULL,\n  max_marks NUMERIC(5,2) NOT NULL DEFAULT 100,\n  senior_ustad_notes TEXT,\n  anomaly_flag BOOLEAN NOT NULL DEFAULT FALSE\n);"
        },
        {
          table: "sanads_certificates",
          title: "QR-Verified Sanads, ~50 Alumni Archive & Annual Report Summary",
          titleUr: "کیو آر تصدیق شدہ اسناد، ۵۰ فضلاء ریکارڈ اور سالانہ رپورٹ",
          portals: ["public", "admin", "parent"],
          plainSummary: "Issues tamper-proof QR Hifz and Tajweed Sanads, N.I.O.S. progress cards, digital certificates for ~50 Alumni since 2013, and printable Annual Report summaries for well-wishers and parents.",
          dbRule: "Open Badges v3 JSON-LD + Ed25519 signature + HarfBuzz RTL Nastaleeq & AlQuran Neo PDF generator",
          fields: [
            { col: "id", label: "Sanad / Archive ID", type: "UUIDv7", req: true, sample: "0194f1a3-4010-7000-8016-000000000050", rule: "Permanent public QR verification handle for graduates since 2013" },
            { col: "student_id", label: "Student / Alumni Record", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000014", rule: "Links to active student or ~50 Alumni Archive member" },
            { col: "credential_type", label: "Document Type", type: "ENUM", req: true, sample: "sanad_hifz_quran", rule: "sanad_hifz_quran, sanad_tajweed, nios_progress_card, alumni_archive_cert, annual_report_summary, phase2_alimiyyat_ifta" },
            { col: "obv3_payload", label: "Signed Credential JSON", type: "JSONB", req: true, sample: "{\"type\":\"OpenBadgeCredential\",\"issuer\":\"Madrasa Markazul Quran Was Sunnah\"}", rule: "Cryptographically signed credential payload" },
            { col: "verify_hash", label: "QR Verification Hash", type: "VARCHAR(64)", req: true, sample: "8f4c2a19e0b7mqws91d3", rule: "Scanned by any phone camera to confirm authenticity" },
            { col: "revoked_reason", label: "Clerical Reissue Note", type: "TEXT", req: false, sample: "NULL", rule: "Tracks corrections without erasing historical archive" }
          ],
          sqlPreview: "CREATE TABLE sanads_certificates (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  credential_type TEXT NOT NULL,\n  obv3_payload JSONB NOT NULL,\n  verify_hash VARCHAR(64) UNIQUE NOT NULL,\n  issued_at TIMESTAMPTZ NOT NULL DEFAULT now(),\n  revoked_reason TEXT\n);"
        },
        {
          table: "kutub_khana_books",
          title: "Physical Urdu & English Library + 3-Way Clearance Gate",
          titleUr: "اردو و انگریزی کتب خانہ اور سہ رخی کلیئرنس نظام",
          portals: ["admin", "ustad"],
          plainSummary: "Catalogs the Madrasa's physical Urdu and English Library (Quranic commentary, Seerah, Islamic etiquette, N.I.O.S. Class 1-10 guides, and future Phase 2 Alimiyyat/Ifta volumes) with QR card checkout.",
          dbRule: "Physical Urdu/English barcode shelf tracking + 3-Way Clearance Gate (Library + Darul Iqamah Bedding + Accounts) before 18 Ramadan break",
          fields: [
            { col: "id", label: "Book Copy ID", type: "UUIDv7", req: true, sample: "0194f1a3-5010-7000-8017-000000000412", rule: "Unique accession barcode per physical volume on campus" },
            { col: "barcode_acc_no", label: "Library Accession Code", type: "VARCHAR(32)", req: true, sample: "MQWS-LIB-UR-0412", rule: "UR (Urdu), EN (English), AR (Arabic/Phase 2), NIOS (Class 1-10)" },
            { col: "kitab_title_ur", label: "Book Title (Urdu / English)", type: "TEXT", req: true, sample: "تعلیم الاسلام + N.I.O.S. Science Companion (Urdu/English Shelf)", rule: "Searchable in both Urdu and English by Ustads and Librarian" },
            { col: "issued_to_student_id", label: "Current Borrower", type: "UUIDv7", req: false, sample: "0194f1a1-1010-7000-8003-000000000014", rule: "Scanned via student Rs. 30 QR card; NULL when on shelf" },
            { col: "due_hijri_date", label: "Return Due Date", type: "DATE", req: false, sample: "2027-02-25", rule: "Cleared prior to 18 Ramadan closing and annual holiday" },
            { col: "condition_grade", label: "Book Condition", type: "ENUM", req: true, sample: "good", rule: "new, good, binding_repair, damaged, replaced" }
          ],
          sqlPreview: "CREATE TABLE kutub_khana_books (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  barcode_acc_no VARCHAR(32) NOT NULL,\n  kitab_title_ur TEXT NOT NULL,\n  issued_to_student_id UUID REFERENCES students_enrollment(id),\n  due_hijri_date DATE,\n  condition_grade TEXT NOT NULL DEFAULT 'good',\n  UNIQUE (tenant_id, barcode_acc_no)\n);"
        },
        {
          table: "academic_year_rollover",
          title: "10 Shawwal - 18 Ramadan Rollover & Annual Report Ledger",
          titleUr: "۱۰ شوال تا ۱۸ رمضان تعلیمی سال تبدیلی اور سالانہ رپورٹ",
          portals: ["admin"],
          plainSummary: "Automates the 10 Shawwal - 18 Ramadan academic rollover: promotes students across Hifz/Nazirah/Tajweed and N.I.O.S. Class 1-10, moves Huffaz into the ~50+ Alumni Archive, and generates the Annual Report Summary.",
          dbRule: "Atomic 10 Shawwal rollover with dry-run preview + Annual Report stats export + Phase 2 promotion support",
          fields: [
            { col: "id", label: "Rollover Run ID", type: "UUIDv7", req: true, sample: "0194f1a3-6010-7000-8018-000000000014", rule: "Audit anchor for every annual session since 2013" },
            { col: "from_hijri_year", label: "Closing Session (Ends 18 Ramadan)", type: "VARCHAR(16)", req: true, sample: "1446-1447", rule: "Archived cleanly into read-only Annual Report history" },
            { col: "to_hijri_year", label: "Opening Session (Starts 10 Shawwal)", type: "VARCHAR(16)", req: true, sample: "1447-1448", rule: "Opens fresh attendance, Monthly Reviews, and N.I.O.S. term" },
            { col: "students_promoted", label: "Students Promoted / Graduated", type: "INTEGER", req: true, sample: "34", rule: "Tracks promotions across Hifz, Nazirah/Qaida, Tajweed, and N.I.O.S." },
            { col: "clearance_blocked", label: "Pending Library/Bedding Clearance", type: "INTEGER", req: true, sample: "2", rule: "Highlights unreturned library books or Caretaker bedding items before Ramadan break" },
            { col: "run_status", label: "Execution State", type: "ENUM", req: true, sample: "committed", rule: "dry_run, committed, rolled_back" }
          ],
          sqlPreview: "CREATE TABLE academic_year_rollover (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  from_hijri_year VARCHAR(16) NOT NULL,\n  to_hijri_year VARCHAR(16) NOT NULL,\n  students_promoted INTEGER NOT NULL DEFAULT 0,\n  clearance_blocked INTEGER NOT NULL DEFAULT 0,\n  run_status TEXT NOT NULL DEFAULT 'dry_run',\n  executed_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        }
      ]
    },

    /* ======================================================================
       DOMAIN 4: SHARIAH FINANCE, DIGNIFIED NEEDS BOARD & ZAKAT (5 TABLES)
       ====================================================================== */
    {
      id: "finance",
      name: "Shariah Finance, Needs Board & Zakat",
      nameUr: "شرعی مالیات، ضروریات بورڈ اور حنفی زکوٰۃ فائر وال",
      color: "#B7791F",
      summary: "Enforces Hanafi Zakat Tamleek segregation, powers the Transparent Needs Board (Hazrat Thanwi/Hardoi principle with voluntary Bank IFSC and zero begging), and maintains auditable accounts under Haji Yusuf Sahab.",
      tables: [
        {
          table: "fee_invoices_ledgers",
          title: "Parent Contribution / Fee Slips & Bank UTR Matching",
          titleUr: "فیس / تعاون رسیدیں اور بینک یو ٹی آر مطابقت",
          portals: ["admin", "parent"],
          plainSummary: "Manages modest residential fee contributions or full scholarship waivers for deserving families, with live bilingual preview and automated Bank IFSC/UTR matching under Haji Yusuf Sahab.",
          dbRule: "Append-only double-entry ledger + Bilingual slip preview + Automated UPI/NEFT UTR matching",
          fields: [
            { col: "id", label: "Ledger Slip ID", type: "UUIDv7", req: true, sample: "0194f1a4-1010-7000-8019-000000003109", rule: "Immutable billing or scholarship record" },
            { col: "student_id", label: "Residential Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000014", rule: "Linked to parent account for transparent history" },
            { col: "billing_month", label: "Hijri / Calendar Month", type: "VARCHAR(16)", req: true, sample: "2026-12", rule: "Aligned to 10 Shawwal - 18 Ramadan academic months" },
            { col: "amount_minor", label: "Net Payable (Paise)", type: "BIGINT", req: true, sample: "0", rule: "0 for sponsored/Zakat-eligible students; integer minor units avoid rounding bugs" },
            { col: "payment_status", label: "Status", type: "ENUM", req: true, sample: "waived_scholarship", rule: "draft_preview, sent, partial, paid, waived_scholarship" },
            { col: "bank_ref_matched", label: "Bank UTR / IFSC Ref", type: "VARCHAR(64)", req: false, sample: "UTR436219088712", rule: "Auto-matched against Madrasa bank statement" }
          ],
          sqlPreview: "CREATE TABLE fee_invoices_ledgers (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  billing_month VARCHAR(16) NOT NULL,\n  amount_minor BIGINT NOT NULL CHECK (amount_minor >= 0),\n  payment_status TEXT NOT NULL DEFAULT 'draft_preview',\n  bank_ref_matched VARCHAR(64),\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        },
        {
          table: "zakat_tamleek_firewall",
          title: "Hanafi Zakat Tamleek Firewall & Sayyid Auto-Block",
          titleUr: "حنفی زکوٰۃ تملیک فائر وال اور سادات خودکار تحفظ",
          portals: ["admin"],
          plainSummary: "Physically segregates Zakat from Lillah/construction funds, requires Mufti Abu Hurairah Faisal Sahab's Hanafi Tamleek sign-off, and hard-blocks Sayyid/Hashimi recipients or campus electricity/building expenses.",
          dbRule: "PostgreSQL TRIGGER hard-blocks Zakat payout if student.is_sayyid_hashimi = TRUE or expense_head IN ('construction','salary','electricity','vehicle_fuel')",
          fields: [
            { col: "id", label: "Zakat Entry ID", type: "UUIDv7", req: true, sample: "0194f1a4-2010-7000-8020-000000000410", rule: "Strict append-only Hanafi Shariah audit log (UPDATE/DELETE blocked)" },
            { col: "entry_direction", label: "Receipt or Tamleek Payout", type: "ENUM", req: true, sample: "tamleek_disbursement", rule: "voluntary_zakat_receipt or tamleek_disbursement only" },
            { col: "beneficiary_student_id", label: "Mustahiq Residential Student", type: "UUIDv7", req: false, sample: "0194f1a1-1010-7000-8003-000000000018", rule: "DB trigger verifies non-Sayyid + documented Hanafi poverty check" },
            { col: "amount_minor", label: "Amount (Paise)", type: "BIGINT", req: true, sample: "250000", rule: "Kept in dedicated Zakat account, never mixed with Lillah/building" },
            { col: "tamleek_signed_url", label: "Signed Tamleek Voucher", type: "TEXT", req: false, sample: "s3://mqws-zakat-vault/1447/tmk-0410.pdf", rule: "Guardian/student ownership transfer proof (Tamleek) archived for audit" },
            { col: "mufti_approved_by", label: "Approving Shariah Lead", type: "UUIDv7", req: true, sample: "0194f1a0-9100-7000-8002-000000000001", rule: "Mufti Abu Hurairah Faisal Sahab sign-off required before disbursement" }
          ],
          sqlPreview: "CREATE TABLE zakat_tamleek_firewall (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  entry_direction TEXT NOT NULL CHECK (entry_direction IN ('voluntary_zakat_receipt','tamleek_disbursement')),\n  beneficiary_student_id UUID REFERENCES students_enrollment(id),\n  amount_minor BIGINT NOT NULL CHECK (amount_minor > 0),\n  tamleek_signed_url TEXT,\n  mufti_approved_by UUID NOT NULL REFERENCES users_staff_profiles(id),\n  recorded_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        },
        {
          table: "sadaqah_waqf_funds",
          title: "Transparent Needs Board (مدرسے کی ضروریات) & Voluntary Bank IFSC Ledger",
          titleUr: "مدرسے کی ضروریات بورڈ (اصولِ تھانوی و ہردوئی) اور رضاکارانہ بینک کھاتہ",
          portals: ["public", "admin"],
          plainSummary: "Implements the Hazrat Thanwi (rah) / Hardoi principle of dignity: transparently displays real campus needs (Matbakh rations, bedding, N.I.O.S. books, library, Phase 2 Computer/Science Lab) with voluntary Bank IFSC info and strictly ZERO begging or solicitation.",
          dbRule: "Zero-solicitation dignity board + Purpose-locked Niyyah buckets + Voluntary Bank IFSC receipt audit under Haji Yusuf Sahab & Mufti Suhaib Sahab",
          fields: [
            { col: "id", label: "Need / Fund Entry ID", type: "UUIDv7", req: true, sample: "0194f1a4-3010-7000-8021-000000000991", rule: "Immutable record linking public campus need to voluntary fulfillment" },
            { col: "fund_bucket", label: "Campus Need / Niyyah Head", type: "ENUM", req: true, sample: "matbakh_3meals_fruit", rule: "matbakh_3meals_fruit, darul_iqamah_bedding, nios_books_library, medical_vehicle_upkeep, phase2_lab_expansion, lillah_general" },
            { col: "donor_name", label: "Well-Wisher (Voluntary)", type: "TEXT", req: true, sample: "Ahl-e-Khair (Voluntary Bank IFSC Transfer - Zero Solicitation)", rule: "No donor leaderboards or pressure; supports anonymous Ahl-e-Khair" },
            { col: "amount_minor", label: "Amount (Paise)", type: "BIGINT", req: true, sample: "500000", rule: "Positive for voluntary Bank IFSC/office receipt, negative for verified campus spend" },
            { col: "receipt_no", label: "Official Audit Receipt No.", type: "VARCHAR(32)", req: true, sample: "MQWS-LIL-1447-00191", rule: "Sequential gap-free receipt auto-sent via WhatsApp 7760490593" }
          ],
          sqlPreview: "CREATE TABLE sadaqah_waqf_funds (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  fund_bucket TEXT NOT NULL,\n  donor_name TEXT NOT NULL,\n  amount_minor BIGINT NOT NULL,\n  receipt_no VARCHAR(32) NOT NULL,\n  recorded_at TIMESTAMPTZ NOT NULL DEFAULT now(),\n  UNIQUE (tenant_id, receipt_no)\n);"
        },
        {
          table: "safeer_collections",
          title: "Voluntary Office & Trustee Handover Receipts (Zero Begging)",
          titleUr: "دفتر و ذمہ داران کی رضاکارانہ وصولی اور امانت ریکارڈ (بغیر سوال)",
          portals: ["admin"],
          plainSummary: "Strict anti-fraud receipt log ONLY for unsolicited voluntary contributions handed in at the Sulibele campus office or to authorized trustees (zero door-to-door begging), with instant WhatsApp verification from 7760490593.",
          dbRule: "Unsolicited voluntary receipts only (Hazrat Thanwi/Hardoi ethos) + Instant donor WhatsApp confirmation + Haji Yusuf Sahab treasury lock",
          fields: [
            { col: "id", label: "Receipt Record ID", type: "UUIDv7", req: true, sample: "0194f1a4-4010-7000-8022-000000000142", rule: "Offline-signed digital receipt book for campus office and trustees" },
            { col: "safeer_id", label: "Receiving Trustee / Office Staff", type: "UUIDv7", req: true, sample: "0194f1a0-9100-7000-8002-000000000002", rule: "Tracks exact custody until deposited into Madrasa bank account" },
            { col: "donor_phone_e164", label: "Well-Wisher WhatsApp", type: "VARCHAR(20)", req: true, sample: "+919845099887", rule: "Receives instant verified receipt directly from +917760490593" },
            { col: "fund_type", label: "Shariah Head", type: "ENUM", req: true, sample: "lillah", rule: "zakat (routes to Hanafi Tamleek firewall), lillah, sadaqah_fitr, needs_board_item" },
            { col: "amount_minor", label: "Voluntary Amount (Paise)", type: "BIGINT", req: true, sample: "300000", rule: "Cannot be edited after issue; cancellation requires Finance Admin OTP" },
            { col: "gps_city_stamp", label: "Campus / Handover Stamp", type: "VARCHAR(64)", req: false, sample: "13.1297,77.7955 (Sulibele Campus Office)", rule: "Audits campus office vs. bank deposit handover" },
            { col: "deposited_status", label: "Treasury Verification", type: "ENUM", req: true, sample: "verified_at_treasury", rule: "office_custody, bank_ifsc_deposited, verified_at_treasury" }
          ],
          sqlPreview: "CREATE TABLE safeer_collections (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  safeer_id UUID NOT NULL REFERENCES users_staff_profiles(id),\n  donor_phone_e164 VARCHAR(20) NOT NULL,\n  fund_type TEXT NOT NULL CHECK (fund_type IN ('zakat','lillah','sadaqah_fitr','needs_board_item')),\n  amount_minor BIGINT NOT NULL CHECK (amount_minor > 0),\n  gps_city_stamp VARCHAR(64),\n  deposited_status TEXT NOT NULL DEFAULT 'office_custody'\n);"
        },
        {
          table: "canteen_prepaid_wallets",
          title: "Residential Student Pocket-Money, Stationery & Excursion Ledger",
          titleUr: "مقیم طلبہ کا جیب خرچ، اسٹیشنری اور تفریحی سفر کھاتہ",
          portals: ["admin", "parent", "hostel"],
          plainSummary: "Safeguards pocket money deposited by parents for notebooks, N.I.O.S. exam stationery, toiletries, Sports Day, and Annual Excursion expenses so children never carry loose cash in the dormitory.",
          dbRule: "Prepaid trust balance + Parent spending cap + Zero overdraft constraint + Caretaker item receipt",
          fields: [
            { col: "id", label: "Wallet Txn ID", type: "UUIDv7", req: true, sample: "0194f1a4-5010-7000-8023-000000005102", rule: "Tracks every parent deposit and verified student purchase" },
            { col: "student_id", label: "Residential Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000014", rule: "Logged via Rs. 30 QR card (no student phones or loose cash)" },
            { col: "txn_type", label: "Entry Type", type: "ENUM", req: true, sample: "stationery_debit", rule: "parent_topup, stationery_debit, nios_exam_fee, excursion_share, refund" },
            { col: "amount_minor", label: "Transaction Amount (Paise)", type: "BIGINT", req: true, sample: "8500", rule: "Blocked if balance drops below 0 or exceeds parent cap" },
            { col: "running_balance_minor", label: "Remaining Balance (Paise)", type: "BIGINT", req: true, sample: "41500", rule: "Shared clearly in parent monthly WhatsApp summary" }
          ],
          sqlPreview: "CREATE TABLE canteen_prepaid_wallets (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  txn_type TEXT NOT NULL,\n  amount_minor BIGINT NOT NULL,\n  running_balance_minor BIGINT NOT NULL CHECK (running_balance_minor >= 0),\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        }
      ]
    },

    /* ======================================================================
       DOMAIN 5: DARUL IQAMAH, MEDICAL VEHICLE & MATBAKH (3 TABLES)
       ====================================================================== */
    {
      id: "hostel",
      name: "Darul Iqamah, Medical & Matbakh",
      nameUr: "دارالاقامہ، میڈیکل گاڑی اور مطبخ",
      color: "#9A3412",
      summary: "Cares for all 34 residential students with Darul Iqamah bed & Caretaker laundry/bedding logs, Medical-Duty Ustad & Madrasa Vehicle clinic trips, and Matbakh 3 meals + evening fresh fruit + weekly Biryani.",
      tables: [
        {
          table: "hostel_rooms_muster",
          title: "Darul Iqamah Beds, Caretaker Laundry/Bedding & Night Muster",
          titleUr: "دارالاقامہ بستر، نگران کپڑے/بستر دھلائی اور رات کی حاضری",
          portals: ["admin", "hostel", "parent"],
          plainSummary: "Assigns beds for all 34 residential students, tracks Caretaker weekly laundry and clean bedding swaps, verifies 24/7 Watchman gate OTP for home leave (Rukhsat), and runs nightly Isha headcounts.",
          dbRule: "Nightly Isha headcount (34/34) + Caretaker laundry/bedding rotation stamp + Parent OTP gate pass with 24/7 Watchman",
          fields: [
            { col: "id", label: "Darul Iqamah Record ID", type: "UUIDv7", req: true, sample: "0194f1a5-1010-7000-8024-000000000014", rule: "Tracks bed, clean bedding/laundry status, and live campus presence" },
            { col: "student_id", label: "Residential Student (1 of 34)", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000014", rule: "Accounted for in every nightly Isha muster at Sulibele campus" },
            { col: "room_bed_code", label: "Room, Bed & Bedding Kit", type: "VARCHAR(32)", req: true, sample: "IQAMAH-R02-B06 (Linen Clean)", rule: "Includes Caretaker weekly laundry and clean bedding checklist status" },
            { col: "presence_state", label: "Live Campus State", type: "ENUM", req: true, sample: "in_hostel", rule: "in_hostel, approved_home_leave_otp, clinic_vehicle_trip, excursion_group, overdue_return" },
            { col: "leave_return_due", label: "Expected Return Time", type: "TIMESTAMPTZ", req: false, sample: "2027-01-03T18:00:00Z", rule: "Auto-alerts Campus Lead and Parent if return is delayed" },
            { col: "last_muster_at", label: "Last Isha Muster / Laundry Check", type: "TIMESTAMPTZ", req: true, sample: "2026-12-27T21:15:00Z", rule: "Logged offline every night by Darul Iqamah Warden/Caretaker" }
          ],
          sqlPreview: "CREATE TABLE hostel_rooms_muster (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  room_bed_code VARCHAR(32) NOT NULL,\n  presence_state TEXT NOT NULL DEFAULT 'in_hostel',\n  leave_return_due TIMESTAMPTZ,\n  last_muster_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        },
        {
          table: "sickbay_medical_logs",
          title: "Medical-Duty Ustad & Madrasa Vehicle Clinic Log",
          titleUr: "میڈیکل ڈیوٹی استاذ اور مدرسہ گاڑی کلینک لاگ",
          portals: ["hostel", "admin", "parent"],
          plainSummary: "Logs health checks by the Medical-Duty Ustad, fever/allergy monitoring, prescriptions, and every Madrasa Vehicle clinic or hospital trip (Sulibele / Hoskote / Bengaluru) with immediate parent WhatsApp updates.",
          dbRule: "Allergy alert banner + Madrasa Vehicle dispatch/return timestamps + Mandatory parent WhatsApp alert from 7760490593",
          fields: [
            { col: "id", label: "Medical & Clinic Trip ID", type: "UUIDv7", req: true, sample: "0194f1a5-2010-7000-8025-000000000119", rule: "Complete residential health and Madrasa Vehicle clinic history" },
            { col: "student_id", label: "Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000014", rule: "Displays food/medicine allergies immediately to Medical-Duty Ustad" },
            { col: "symptom_summary", label: "Symptoms & Clinic Visit Details", type: "TEXT", req: true, sample: "Fever 100.8F - Escorted by Medical-Duty Ustad in Madrasa Vehicle to Sulibele Clinic", rule: "Records symptoms, clinic name, and vehicle departure/return time" },
            { col: "medicine_given", label: "Doctor Prescription & Dose", type: "TEXT", req: true, sample: "Paracetamol 500mg + ORS + 24h rest in Darul Iqamah", rule: "Prevents missed or double doses across day/night duty shifts" },
            { col: "severity_level", label: "Care Level", type: "ENUM", req: true, sample: "madrasa_vehicle_clinic", rule: "campus_first_aid, monitor_rest, madrasa_vehicle_clinic, hoskote_hospital_urgent" },
            { col: "parent_notified", label: "Parent Informed on WhatsApp", type: "BOOLEAN", req: true, sample: "true", rule: "Mandatory TRUE whenever Madrasa Vehicle leaves campus for clinic" }
          ],
          sqlPreview: "CREATE TABLE sickbay_medical_logs (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  symptom_summary TEXT NOT NULL,\n  medicine_given TEXT NOT NULL,\n  severity_level TEXT NOT NULL,\n  parent_notified BOOLEAN NOT NULL DEFAULT FALSE,\n  visited_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        },
        {
          table: "matbakh_kitchen_stock",
          title: "Matbakh 3 Meals, Evening Fresh Fruit & Weekly Biryani Ledger",
          titleUr: "مطبخ ۳ وقت کھانا، شام کا تازہ پھل اور ہفتہ وار بریانی ریکارڈ",
          portals: ["hostel", "admin"],
          plainSummary: "Tracks daily hygienic kitchen rations for all 34 residential students plus staff: 3 nutritious daily meals, evening fresh fruit distribution, weekly Biryani schedule, and low-stock triggers linked to the Needs Board.",
          dbRule: "Auto-syncs live 34-student headcount + Tracks 3 meals, evening fresh fruit & weekly Biryani + Feeds transparent Needs Board when low",
          fields: [
            { col: "id", label: "Matbakh Entry ID", type: "UUIDv7", req: true, sample: "0194f1a5-3010-7000-8026-000000000845", rule: "Auditable ration stock-in, daily menu issue, and zero-wastage log" },
            { col: "item_name_ur", label: "Ration / Meal Item", type: "TEXT", req: true, sample: "سونا مسوری چاول، شام کا تازہ پھل (کیلا/سیب) اور جمعہ کی بریانی", rule: "Covers daily 3 meals, evening fresh fruit, and weekly Biryani supplies" },
            { col: "txn_kind", label: "Stock / Meal Movement", type: "ENUM", req: true, sample: "daily_3meals_fruit_issue", rule: "purchase_in, voluntary_needs_gift_in, daily_3meals_fruit_issue, weekly_biryani_issue, wastage_audit" },
            { col: "quantity_kg_l", label: "Quantity (Kg / Dozen / Litre)", type: "NUMERIC(8,2)", req: true, sample: "14.50", rule: "Right-sized for 34 residential students + resident Ustads/staff" },
            { col: "students_fed_count", label: "Live Headcount Fed", type: "INTEGER", req: true, sample: "34", rule: "Pulled live from hostel_rooms_muster in_hostel headcount" },
            { col: "fund_source", label: "Shariah Funding Bucket", type: "ENUM", req: true, sample: "matbakh_lillah", rule: "Keeps Hanafi Zakat-Tamleek boarder food strictly separate from general Lillah" }
          ],
          sqlPreview: "CREATE TABLE matbakh_kitchen_stock (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  item_name_ur TEXT NOT NULL,\n  txn_kind TEXT NOT NULL,\n  quantity_kg_l NUMERIC(8,2) NOT NULL,\n  students_fed_count INTEGER NOT NULL DEFAULT 34,\n  fund_source TEXT NOT NULL,\n  logged_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        }
      ]
    },

    /* ======================================================================
       DOMAIN 6: 24/7 GATE, SAFEGUARDING & OFFLINE SYNC (2 TABLES)
       ====================================================================== */
    {
      id: "safety",
      name: "24/7 Gate, Safety & Offline Sync",
      nameUr: "چوبیس گھنٹے گیٹ تحفظ، سی سی ٹی وی اور آف لائن سنک",
      color: "#4C1D95",
      summary: "Secures the Sulibele residential campus with 24/7 Watchman & CCTV gate OTP logs, Sports Day & Annual Excursion consents, Early Warning Signals, and rural offline-first PowerSync + Urdu WhatsApp Bot (7760490593).",
      tables: [
        {
          table: "safeguarding_ews_alerts",
          title: "24/7 Watchman & CCTV Gate Log, Excursion Consent & EWS",
          titleUr: "۲۴/۷ چوکیدار و سی سی ٹی وی گیٹ لاگ، تفریحی سفر اجازت اور خطرے کی گھنٹی",
          portals: ["admin", "ustad", "parent", "hostel"],
          plainSummary: "Logs every campus entry/exit verified by the 24/7 Watchman under CCTV coverage with parent gate OTP, tracks Sports Day & Annual Excursion consents, and alerts leadership on Hifz/N.I.O.S. stalls or repeated clinic visits.",
          dbRule: "24/7 Watchman + CCTV clip ref + Parent OTP gate verification + EWS trigger on 2-week Hifz/NIOS stall or >2 clinic trips/month",
          fields: [
            { col: "id", label: "Gate / Safety Log ID", type: "UUIDv7", req: true, sample: "0194f1a6-1010-7000-8027-000000000512", rule: "Timestamped accountability log for 24/7 Watchman and Mufti Suhaib Sahab" },
            { col: "student_id", label: "Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000014", rule: "Child exiting with approved Wali, attending excursion, or flagged for care" },
            { col: "alert_category", label: "Safety / Gate Category", type: "ENUM", req: true, sample: "watchman_cctv_gate_otp", rule: "watchman_cctv_gate_otp, excursion_sports_consent, ews_hifz_nios_stall, frequent_clinic_alert, safeguarding_note" },
            { col: "severity_band", label: "Priority Level", type: "ENUM", req: true, sample: "info_gate", rule: "info_gate, amber_followup, red_leadership_urgent" },
            { col: "action_note", label: "Watchman / CCTV / Resolution Note", type: "TEXT", req: true, sample: "24/7 Watchman verified Father at Main Gate (CCTV Cam-01) via OTP 4821 for weekend Rukhsat", rule: "Records CCTV camera ID, OTP verification, or Ustad follow-up action" },
            { col: "resolved_at", label: "Closed / Returned Timestamp", type: "TIMESTAMPTZ", req: false, sample: "2026-12-28T17:40:00Z", rule: "Remains pinned on Campus Dashboard until student safely returns or issue closes" }
          ],
          sqlPreview: "CREATE TABLE safeguarding_ews_alerts (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID REFERENCES students_enrollment(id),\n  alert_category TEXT NOT NULL,\n  severity_band TEXT NOT NULL,\n  action_note TEXT NOT NULL,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),\n  resolved_at TIMESTAMPTZ\n);"
        },
        {
          table: "sync_whatsapp_outbox",
          title: "Sulibele Offline PowerSync Queue & Urdu WhatsApp Bot (7760490593)",
          titleUr: "سلی بیلے آف لائن سنک قطار اور اردو واٹس ایپ بوٹ (7760490593)",
          portals: ["admin", "ustad", "parent"],
          plainSummary: "Guarantees zero lost records during Sulibele/Hoskote rural power or mobile signal drops, holds Urdu/English WhatsApp slips (7760490593) for 5-minute Undo, and delivers Monthly Reviews, Photo Gallery links, and Clinic updates reliably.",
          dbRule: "PowerSync SQLite WAL offline sync + 5-min Undo grace queue + Exponential backoff retry + Idempotency key",
          fields: [
            { col: "id", label: "Outbox Job ID", type: "UUIDv7", req: true, sample: "0194f1a6-2010-7000-8028-000000009940", rule: "Idempotent key guarantees zero duplicate WhatsApp slips after signal returns" },
            { col: "channel_type", label: "Delivery Channel", type: "ENUM", req: true, sample: "whatsapp_cloud", rule: "whatsapp_cloud, fcm_push, sms_fallback, powersync_wal" },
            { col: "recipient_e164", label: "Parent / Staff WhatsApp", type: "VARCHAR(20)", req: true, sample: "+919845011223", rule: "Dispatched from official Madrasa number +917760490593" },
            { col: "template_key", label: "Urdu / English Template", type: "VARCHAR(48)", req: true, sample: "monthly_review_anjuman_ur", rule: "daily_hifz_nios_ur, monthly_review_anjuman_ur, medical_vehicle_alert, watchman_gate_otp, photo_gallery_digest" },
            { col: "send_after_utc", label: "5-Min Undo Release Time", type: "TIMESTAMPTZ", req: true, sample: "2026-12-28T07:35:00Z", rule: "Allows Ustad to cancel or edit within 5 minutes before parent sees message" },
            { col: "delivery_state", label: "Queue Status", type: "ENUM", req: true, sample: "delivered", rule: "pending_grace, queued_offline, sent, delivered, cancelled_undo, failed_retry" }
          ],
          sqlPreview: "CREATE TABLE sync_whatsapp_outbox (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  channel_type TEXT NOT NULL,\n  recipient_e164 VARCHAR(20) NOT NULL,\n  template_key VARCHAR(48) NOT NULL,\n  payload_json JSONB NOT NULL,\n  send_after_utc TIMESTAMPTZ NOT NULL,\n  delivery_state TEXT NOT NULL DEFAULT 'pending_grace'\n);"
        }
      ]
    }
  ],

  /* ==========================================================================
     20-DAY AI-ACCELERATED BUILD ROADMAP (5 SPRINTS) - REAL LEADERSHIP OWNERS
     ========================================================================== */
  roadmap20Days: [
    {
      id: "gate-0",
      badge: "GATE 0",
      days: "Days 1-2",
      title: "Leadership Sign-Off, Shariah Lock & Campus Baseline",
      titleUr: "قیادت کی منظوری، شرعی اصول اور کیمپس بنیاد کی توثیق",
      goal: "Secure formal sign-off from Madrasa Markazul Quran Was Sunnah leadership on Hanafi Zakat Tamleek rules, dignified Needs Board policy (Hazrat Thanwi/Hardoi principle), dual Hifz+N.I.O.S. workflow, and offline Sulibele campus UX before coding.",
      tracks: [
        { track: "Academic, Shariah & Advisory Lock", work: "Review Hanafi Zakat Tamleek triggers, Sayyid auto-block, 10 Shawwal - 18 Ramadan curriculum, and Senior Reviewing Ustad inspection rubric with Mufti Abu Hurairah Faisal Sahab and Hazrat Maulana Abdul Basit Sahab." },
        { track: "Finance, Campus & Needs Board Lock", work: "Confirm voluntary Bank IFSC accounting with Haji Yusuf Sahab, and approve Darul Iqamah bedding/laundry, Matbakh (3 meals + evening fruit + weekly Biryani), Medical Vehicle log, and Dignified Needs Board (zero begging) with Mufti Muhammad Suhaib Sahab." },
        { track: "Tech & Visual Design Lock", work: "Verify Nastaleeq & AlQuran Neo typography, zero-student-phone Rs. 30 QR card layout, offline Sulibele sync flow, and WhatsApp Bot (7760490593) screens with Janab Shahbaz Bhai, Saleem Bhai & Ziya Bhai." }
      ],
      checklist: [
        { id: "g0-1", text: "Academic & Shariah Sign-off: Hanafi Zakat Tamleek firewall, 10 Shawwal - 18 Ramadan calendar & Senior Ustad review rubric", owner: "Mufti Abu Hurairah Faisal Sahab" },
        { id: "g0-2", text: "Finance & Admin Sign-off: Voluntary Bank IFSC ledger, scholarship waivers & Matbakh ration audit controls", owner: "Haji Yusuf Sahab" },
        { id: "g0-3", text: "Campus & Needs Sign-off: Dignified Needs Board (Hazrat Thanwi/Hardoi principle), Darul Iqamah & Medical Vehicle workflow", owner: "Mufti Muhammad Suhaib Sahab" },
        { id: "g0-4", text: "Tech & Visual Design Sign-off: 28-table schema, Urdu/English RTL screens, offline Sulibele UX & 7760490593 WhatsApp templates", owner: "Janab Shahbaz Bhai, Saleem Bhai & Ziya Bhai" },
        { id: "g0-5", text: "Advisory Review: Spiritual Tarbiyah ethos, zero-solicitation dignity standard & Phase 2 Alimiyyat/Ifta/Labs alignment", owner: "Hazrat Maulana Abdul Basit Sahab" }
      ]
    },
    {
      id: "sprint-1",
      badge: "SPRINT 1",
      days: "Days 3-8",
      title: "Offline-First Core, 34 Students + ~50 Alumni Import & 10 Shawwal Calendar",
      titleUr: "آف لائن بنیادی نظام، ۳۴ طلبہ + ۵۰ فضلاء ڈیٹا اور ۱۰ شوال کیلنڈر",
      goal: "Build rock-solid offline-first architecture for the Sulibele/Hoskote rural campus, import all 34 active residential students and ~50 alumni since 2013, and configure the 10 Shawwal - 18 Ramadan Hijri calendar.",
      tracks: [
        { track: "Offline-First Rural Campus Core", work: "Deploy all 28 PostgreSQL 16 RLS tables with PowerSync SQLite WAL + SQLCipher so Ustads, Caretaker, and 24/7 Watchman work seamlessly through Sulibele/Hoskote power or mobile network drops." },
        { track: "34 Students + ~50 Alumni Archive", work: "Run rollback-safe Excel import for all 34 residential students (14 Hifz, 13 Nazirah/Qaida, 7 Tajweed) with N.I.O.S. Class 1-10 tags, plus the ~50 Alumni digital archive since 2013 and Rs. 30 QR cards." },
        { track: "10 Shawwal - 18 Ramadan & Bilingual RTL", work: "Configure Bengaluru Hilal offset, 10 Shawwal - 18 Ramadan academic terms, authentic Urdu Nastaleeq + English RTL switching, and Purdah family-contact masking." }
      ],
      checklist: [
        { id: "s1-1", text: "Offline-first PowerSync airplane-mode roundtrip verified for Sulibele/Hoskote rural connectivity", owner: "Janab Shahbaz Bhai, Saleem Bhai & Ziya Bhai" },
        { id: "s1-2", text: "All 34 active residential students (14 Hifz / 13 Nazirah & Qaida / 7 Tajweed) imported with zero errors", owner: "Mufti Abu Hurairah Faisal Sahab & Office" },
        { id: "s1-3", text: "~50 Alumni Archive (2013-2026) digitized with searchable graduation year and QR record", owner: "Haji Yusuf Sahab & Tech Team" },
        { id: "s1-4", text: "10 Shawwal - 18 Ramadan calendar, Hijri offset & Rs. 30 QR student cards printed and tested", owner: "Mufti Muhammad Suhaib Sahab" }
      ]
    },
    {
      id: "sprint-2",
      badge: "SPRINT 2",
      days: "Days 9-12",
      title: "Hifz/Nazirah/Tajweed + N.I.O.S. Class 1-10, Senior Ustad Review & WhatsApp Bot",
      titleUr: "حفظ، ناظرہ، تجوید، این آئی او ایس، سینئر استاذ جائزہ اور واٹس ایپ بوٹ",
      goal: "Ship daily 4-minute Quran logging, N.I.O.S. Class 1-10 dual-curriculum tracking, Senior Reviewing Ustad Monthly General Review notes, Weekly Anjuman stage logs, and the Urdu WhatsApp Bot (7760490593).",
      tracks: [
        { track: "Hifz, Nazirah/Qaida, Tajweed & Mushaf Pin", work: "Build 4-min swipe Sabaq/Sabqi/Manzil with 1:5:20 guard, 15-line AlQuran Neo word-pinning, FSRS-6 Manzil queue, 64dp Urdu Voice-to-Sabaq, and Qaida/Nazirah/Tajweed competency rubrics." },
        { track: "N.I.O.S. Class 1-10 & Senior Ustad Review", work: "Enable N.I.O.S. Class 1-10 weekly chapter & mock test tracker alongside the Senior Reviewing Ustad Monthly General Review inspection form (strengths, weak Paras, Tajweed & Tarbiyah remarks)." },
        { track: "Weekly Anjuman & Urdu WhatsApp Bot (7760490593)", work: "Launch Weekly Anjuman (Qira'at, Na'at, Taqreer) rotation log and connect official WhatsApp 7760490593 with 5-minute Undo grace timer and silent backdated edits." }
      ],
      checklist: [
        { id: "s2-1", text: "14 Hifz, 13 Nazirah/Qaida & 7 Tajweed daily sessions logged in under 4 minutes per Halqah", owner: "Mufti Abu Hurairah Faisal Sahab & Ustads" },
        { id: "s2-2", text: "N.I.O.S. Class 1-10 subjects & chapter pacing live for every residential student", owner: "N.I.O.S. Ustads & Tech Team" },
        { id: "s2-3", text: "Senior Reviewing Ustad Monthly General Review inspection notes generate crisp Urdu/English PDFs", owner: "Senior Reviewing Ustad" },
        { id: "s2-4", text: "Weekly Anjuman (Qira'at/Na'at/Taqreer) log & Urdu WhatsApp Bot (7760490593) with 5-min Undo verified", owner: "Janab Shahbaz Bhai, Saleem Bhai & Ziya Bhai" }
      ]
    },
    {
      id: "sprint-3",
      badge: "SPRINT 3",
      days: "Days 13-16",
      title: "Dignified Needs Board, Hanafi Zakat Firewall, Darul Iqamah, Matbakh & 24/7 Gate",
      titleUr: "مدرسے کی ضروریات بورڈ، زکوٰۃ فائر وال، دارالاقامہ، مطبخ اور ۲۴/۷ گیٹ",
      goal: "Deliver the zero-begging Needs Board (Hazrat Thanwi/Hardoi principle), Hanafi Zakat Tamleek triggers, Caretaker laundry/bedding, Matbakh meals/fruit/Biryani, Medical Vehicle clinic log, and 24/7 Watchman CCTV Gate OTP.",
      tracks: [
        { track: "Dignified Needs Board & Hanafi Zakat Firewall", work: "Launch public Transparent Needs Board (مدرسے کی ضروریات) displaying verified needs with voluntary Bank IFSC details and zero solicitation, paired with PostgreSQL Hanafi Zakat Tamleek & Sayyid auto-block triggers." },
        { track: "Darul Iqamah Bedding & Matbakh Meals", work: "Ship 34-bed dormitory muster, Caretaker weekly laundry/clean bedding checklist, and Matbakh stock/menu log for 3 daily meals, evening fresh fruit, and weekly Biryani linked to live headcount." },
        { track: "Medical Vehicle Clinic Log & 24/7 Watchman OTP", work: "Enable Medical-Duty Ustad sick-bay & Madrasa Vehicle clinic trip log (instant parent WhatsApp alert) plus 24/7 Watchman & CCTV main-gate parent OTP verification for Rukhsat." }
      ],
      checklist: [
        { id: "s3-1", text: "Needs Board (Hazrat Thanwi/Hardoi principle + Bank IFSC, zero begging) & Hanafi Zakat Sayyid block verified", owner: "Mufti Abu Hurairah Faisal Sahab & Haji Yusuf Sahab" },
        { id: "s3-2", text: "Darul Iqamah 34-bed muster & Caretaker weekly laundry/bedding log active on campus", owner: "Mufti Muhammad Suhaib Sahab & Caretaker" },
        { id: "s3-3", text: "Matbakh 3 daily meals + evening fresh fruit + weekly Biryani ration tracker synced to headcount", owner: "Haji Yusuf Sahab & Matbakh In-charge" },
        { id: "s3-4", text: "Medical-Duty Ustad Madrasa Vehicle clinic log & 24/7 Watchman CCTV Gate OTP tested end-to-end", owner: "Mufti Muhammad Suhaib Sahab & Watchman" }
      ]
    },
    {
      id: "sprint-4",
      badge: "SPRINT 4",
      days: "Days 17-20",
      title: "Half-Yearly/Annual Exams, Library, Sports/Excursion, Gallery & Phase 2 Readiness",
      titleUr: "ششماہی/سالانہ امتحانات، کتب خانہ، اسپورٹس/سفر، گیلری اور فیز ۲ تیاری",
      goal: "Complete Half-Yearly & Annual exams, physical Urdu/English Library, Sports Day & Annual Excursion consent, Photo Gallery, Annual Report Summary, ADB Android 15 audit, and Phase 2 Alimiyyat/Ifta/Labs readiness.",
      tracks: [
        { track: "Exams, Library & Annual Report", work: "Deploy Half-Yearly & Annual blind exam grading (Quran + N.I.O.S. Class 1-10), Physical Urdu/English Library QR checkout with 3-way clearance, and one-click bilingual Annual Report Summary PDF." },
        { track: "Sports Day, Excursion Consent & Photo Gallery", work: "Launch Sports Day & Annual Excursion digital parent consent via WhatsApp 7760490593, moderated campus Photo Gallery (Purdah-safe), and 10 Shawwal - 18 Ramadan rollover dry-run." },
        { track: "ADB API 35 QA & Phase 2 Expansion Readiness", work: "Run automated Android 15 QA (0 Edge-to-Edge overlap, 0 Nastaleeq clipping, <55 MB RAM) and verify dormant Phase 2 modules ready to flip on for Alimiyyat, Ifta, Takhassus, Graduation, and Computer/Science Lab." }
      ],
      checklist: [
        { id: "s4-1", text: "Half-Yearly & Annual exam sheets + Physical Urdu/English Library QR checkout verified", owner: "Mufti Abu Hurairah Faisal Sahab & Ustads" },
        { id: "s4-2", text: "Sports Day & Annual Excursion digital consent + moderated campus Photo Gallery live", owner: "Mufti Muhammad Suhaib Sahab & Design Team" },
        { id: "s4-3", text: "Annual Report Summary PDF + Phase 2 Alimiyyat, Ifta, Takhassus, Graduation & Computer/Science Lab readiness verified", owner: "Hazrat Maulana Abdul Basit Sahab & Leadership" },
        { id: "s4-4", text: "ADB Android 15 audit passes (<55 MB RAM, 0 overlap) & Sulibele campus goes live with nightly backup verify", owner: "Janab Shahbaz Bhai, Saleem Bhai & Ziya Bhai" }
      ]
    }
  ],

  /* ==========================================================================
     6-CARD STEP-BY-STEP BUILD & DEPLOYMENT STACK
     Includes both (name/whyItMatters/stack) and (title/summary/tech) aliases
     ========================================================================== */
  buildStack: [
    {
      id: "stack-mobile",
      step: "01",
      name: "Offline-First Campus Mobile App (Ustad, Caretaker, Watchman)",
      title: "Offline-First Campus Mobile App (Ustad, Caretaker, Watchman)",
      nameUr: "آف لائن کیمپس موبائل ایپ (استاذ، نگران، چوکیدار)",
      layer: "Sulibele Campus Edge",
      stack: "Flutter 3.27 + PowerSync SQLite WAL + SQLCipher + AlQuran Neo v5x1",
      tech: "Flutter 3.27 + PowerSync SQLite WAL + SQLCipher + AlQuran Neo v5x1",
      whyItMatters: "Built for Sulibele/Hoskote rural connectivity on budget Android phones: 100% offline Hifz/N.I.O.S. logging, Caretaker bedding checks, Medical Vehicle trips, and 24/7 Watchman OTP with <55 MB RAM and zero student phones.",
      summary: "Built for Sulibele/Hoskote rural connectivity on budget Android phones: 100% offline Hifz/N.I.O.S. logging, Caretaker bedding checks, Medical Vehicle trips, and 24/7 Watchman OTP with <55 MB RAM and zero student phones.",
      setupSteps: [
        "Initialize Flutter with Material 3 SafeArea Edge-to-Edge enforcement and strict Directionality (RTL Urdu/Arabic, LTR English).",
        "Bundle PowerSync SDK with SQLite WAL + SQLCipher AES-256 so Sulibele campus logs never fail during rural power or Wi-Fi outages.",
        "Embed AlQuran Neo v5x1 for 15-line Mushaf pinning and Noto Nastaliq Urdu with 1.9x line-height for Senior Reviewing Ustad reports.",
        "Add Rs. 30 QR card scanner for attendance, Urdu/English library checkout, and clinic logs (zero student smartphones)."
      ],
      command: "flutter create mqws_campus_app && flutter pub add powersync sqlite3_flutter_libs mobile_scanner"
    },
    {
      id: "stack-web",
      step: "02",
      name: "Public Needs Board, Admin Command & Annual Report Web",
      title: "Public Needs Board, Admin Command & Annual Report Web",
      nameUr: "ضروریات بورڈ، ایڈمن پورٹل اور سالانہ رپورٹ ویب",
      layer: "Web & HarfBuzz PDF",
      stack: "Next.js 15 / Cloudflare Pages + Tailwind RTL + HarfBuzz WeasyPrint PDF",
      tech: "Next.js 15 / Cloudflare Pages + Tailwind RTL + HarfBuzz WeasyPrint PDF",
      whyItMatters: "Hosts the dignified Transparent Needs Board (Hazrat Thanwi/Hardoi principle + voluntary Bank IFSC), Photo Gallery, ~50 Alumni QR verification, and HarfBuzz Urdu/English Annual Reports.",
      summary: "Hosts the dignified Transparent Needs Board (Hazrat Thanwi/Hardoi principle + voluntary Bank IFSC), Photo Gallery, ~50 Alumni QR verification, and HarfBuzz Urdu/English Annual Reports.",
      setupSteps: [
        "Scaffold Next.js with logical RTL/LTR CSS properties so English and Urdu Nastaleeq toggle cleanly with zero BiDi punctuation flips.",
        "Publish the Transparent Needs Board (مدرسے کی ضروریات) with voluntary Bank IFSC details and zero solicitation/begging language.",
        "Build /verify/:hash for QR Sanads, ~50 Alumni Archive records, and voluntary receipts with edge caching.",
        "Deploy HarfBuzz + WeasyPrint microservice for crisp Urdu/English Monthly General Reviews, Half-Yearly/Annual mark sheets, and Annual Report Summaries."
      ],
      command: "npx create-next-app@latest mqws-web-portal --typescript --tailwind --app"
    },
    {
      id: "stack-backend",
      step: "03",
      name: "PostgreSQL 16 RLS, Hanafi Zakat Firewall & GiST Timetable",
      title: "PostgreSQL 16 RLS, Hanafi Zakat Firewall & GiST Timetable",
      nameUr: "پوسٹگریس ڈیٹا بیس، حنفی زکوٰۃ فائر وال اور ٹائم ٹیبل",
      layer: "Data & Shariah Rules",
      stack: "PostgreSQL 16 (RLS + GiST + Triggers) + FastAPI/NestJS + PowerSync",
      tech: "PostgreSQL 16 (RLS + GiST + Triggers) + FastAPI/NestJS + PowerSync",
      whyItMatters: "Enforces Hanafi Zakat Tamleek, Sayyid/Hashimi blocking, Purdah masking, GiST clash-free Hifz+N.I.O.S. timetables, and Phase 2 Alimiyyat/Ifta/Labs schema directly inside the database.",
      summary: "Enforces Hanafi Zakat Tamleek, Sayyid/Hashimi blocking, Purdah masking, GiST clash-free Hifz+N.I.O.S. timetables, and Phase 2 Alimiyyat/Ifta/Labs schema directly inside the database.",
      setupSteps: [
        "Enable uuid-ossp, btree_gist, and pgcrypto; deploy all 28 tables with FORCED Row-Level Security.",
        "Install PostgreSQL triggers for Hanafi Zakat Tamleek (hard-blocking Sayyid beneficiaries and construction/electricity/fuel expenses).",
        "Configure PowerSync sync_rules.yaml so Sulibele Ustads, Caretaker, Medical-Duty Ustad, and Watchman only sync their scoped data.",
        "Expose APIs for FSRS-6 Manzil scheduling, Senior Reviewing Ustad Monthly Reviews, and 10 Shawwal - 18 Ramadan rollover."
      ],
      command: "psql \"$DATABASE_URL\" -c \"CREATE EXTENSION IF NOT EXISTS btree_gist;\" && npx prisma migrate deploy"
    },
    {
      id: "stack-whatsapp",
      step: "04",
      name: "Urdu WhatsApp Bot (7760490593) & 64dp Voice-to-Sabaq",
      title: "Urdu WhatsApp Bot (7760490593) & 64dp Voice-to-Sabaq",
      nameUr: "اردو واٹس ایپ بوٹ (7760490593) اور اردو آواز انجن",
      layer: "Parent Messaging & Voice",
      stack: "Meta WhatsApp Cloud API (7760490593) + Urdu ASR + BullMQ 5-Min Undo",
      tech: "Meta WhatsApp Cloud API (7760490593) + Urdu ASR + BullMQ 5-Min Undo",
      whyItMatters: "Connects residential parents across Karnataka/India via familiar Urdu/English WhatsApp without forcing app installs, backed by a 5-minute Undo grace timer and 64dp Urdu voice dictation for senior Ustads.",
      summary: "Connects residential parents across Karnataka/India via familiar Urdu/English WhatsApp without forcing app installs, backed by a 5-minute Undo grace timer and 64dp Urdu voice dictation for senior Ustads.",
      setupSteps: [
        "Connect official Madrasa number +917760490593 with approved Urdu/English templates (Hifz+N.I.O.S. slip, Monthly Review, Medical Vehicle alert, Watchman Gate OTP, Excursion consent).",
        "Route every parent slip through sync_whatsapp_outbox with a 5-minute Undo hold; backdated edits stay silent.",
        "Wire the 64dp Urdu Voice-to-Sabaq button so senior Ustads speak Para, lines, and grade naturally with offline queue fallback.",
        "Enable 2-way WhatsApp replies so parents tap '1' for Monthly Review PDF, '2' for Annual Excursion consent, or '3' for Gate Pickup OTP."
      ],
      command: "docker compose up -d redis whatsapp-7760490593-worker voice-asr-gateway"
    },
    {
      id: "stack-security",
      step: "05",
      name: "Purdah Shield, 24/7 CCTV Gate Audit & Self-Verifying Backups",
      title: "Purdah Shield, 24/7 CCTV Gate Audit & Self-Verifying Backups",
      nameUr: "پردہ تحفظ، ۲۴/۷ سی سی ٹی وی گیٹ آڈٹ اور خودکار بیک اپ",
      layer: "Safeguarding & Resilience",
      stack: "PostgreSQL SECURITY BARRIER + Cloudflare R2 Object Lock + pgBackRest",
      tech: "PostgreSQL SECURITY BARRIER + Cloudflare R2 Object Lock + pgBackRest",
      whyItMatters: "Protects family privacy, logs every 24/7 Watchman CCTV gate handover, and automatically test-restores encrypted backups every night so 13+ years of Madrasa records (since 2013) can never be lost.",
      summary: "Protects family privacy, logs every 24/7 Watchman CCTV gate handover, and automatically test-restores encrypted backups every night so 13+ years of Madrasa records (since 2013) can never be lost.",
      setupSteps: [
        "Apply SECURITY BARRIER views redacting mother phone numbers, home addresses, and Zakat hardship notes from non-authorized staff.",
        "Configure pgBackRest WAL archiving + encrypted nightly dumps to Cloudflare R2 with 30-day WORM Object Lock.",
        "Run an automated nightly restore-verification job that proves backup integrity and alerts Haji Yusuf Sahab & Tech Team.",
        "Maintain immutable audit logs on Hanafi Zakat disbursements, Medical Vehicle trips, and 24/7 Watchman Gate OTP releases."
      ],
      command: "pgbackrest --stanza=mqws_prod --type=incr backup && ./scripts/verify_nightly_restore.sh"
    },
    {
      id: "stack-deploy",
      step: "06",
      name: "Local Dev, ADB Android 15 QA & Cloudflare Pages Launch",
      title: "Local Dev, ADB Android 15 QA & Cloudflare Pages Launch",
      nameUr: "لوکل سیٹ اپ، اینڈرائیڈ ۱۵ آڈٹ اور کلاؤڈ فلیئر لانچ",
      layer: "DevOps & Phase 2 Ready",
      stack: "Docker Compose + ADB API 35 QA + Cloudflare Pages (maktab-plan.pages.dev)",
      tech: "Docker Compose + ADB API 35 QA + Cloudflare Pages (maktab-plan.pages.dev)",
      whyItMatters: "Verifies zero UI bugs on real Android 15 hardware, deploys fast edge portals for Markazul Quran Was Sunnah, and keeps Phase 2 Alimiyyat/Ifta/Computer & Science Lab modules ready to switch on without rebuilding.",
      summary: "Verifies zero UI bugs on real Android 15 hardware, deploys fast edge portals for Markazul Quran Was Sunnah, and keeps Phase 2 Alimiyyat/Ifta/Computer & Science Lab modules ready to switch on without rebuilding.",
      setupSteps: [
        "Spin up local Postgres 16 + PowerSync seeded with Markazul Quran Was Sunnah's 34 residential students and ~50 alumni archive.",
        "Run automated ADB Android 15 tests verifying 0 Edge-to-Edge overlap, 0 Nastaleeq clipping, and <450 ms cold start.",
        "Deploy the visual blueprint and web portals to Cloudflare Pages via Wrangler CLI.",
        "Keep Phase 2 feature flags (Alimiyyat, Ifta, Takhassus, Graduation, Computer/Science Lab) pre-migrated and ready for future expansion."
      ],
      command: "npx wrangler pages deploy /mnt/mybackup/DEEN/public_html/maktab-plan --project-name=maktab-plan"
    }
  ],

  /* ==========================================================================
     ALL 31 ZERO-GAP COMPETITIVE UPGRADES
     Tailored to Markazul Quran Was Sunnah: Offline Residential Campus,
     N.I.O.S. Class 1-10 Dual-Curriculum, Dignified Needs Board (Zero Soliciting),
     Senior Ustad Monthly Review, Weekly Anjuman & Medical Vehicle Tracking
     ========================================================================== */
  upgrades31: [
    /* RosarioSIS Live Login Gems (1-7) */
    {
      id: "upg-01",
      domain: "academics",
      title: "10 Shawwal - 18 Ramadan Academic Rollover & Alumni Archive",
      desc: "One-click post-Ramadan rollover promoting the 34 residential students across Hifz, Nazirah/Qaida, Tajweed, and N.I.O.S. Class 1-10 while archiving Huffaz into the ~50+ Alumni registry since 2013.",
      source: "RosarioSIS + MQWS Calendar",
      priority: "Critical"
    },
    {
      id: "upg-02",
      domain: "identity",
      title: "Phase 2 Expansion Blueprint & Wing Cloning (Alimiyyat / Ifta / Labs)",
      desc: "Pre-wired wing and curriculum templates so Markazul Quran Was Sunnah can activate Phase 2 Alimiyyat, Ifta, Takhassus, Graduation, and Computer/Science Lab modules in seconds without rebuilding.",
      source: "RosarioSIS + MQWS Phase 2",
      priority: "High"
    },
    {
      id: "upg-03",
      domain: "academics",
      title: "Anomalous Grades Auto-Flag (Monthly Review, Half-Yearly & Annual)",
      desc: "Highlights sudden >25% score jumps or drops across Quran oral exams and N.I.O.S. Class 1-10 papers so the Senior Reviewing Ustad catches grading slips or student struggles early.",
      source: "RosarioSIS + Senior Ustad Review",
      priority: "High"
    },
    {
      id: "upg-04",
      domain: "academics",
      title: "Ustad & Caretaker Daily Completion Audit Dashboard",
      desc: "Shows Mufti Abu Hurairah Faisal Sahab and Mufti Muhammad Suhaib Sahab at one glance whether Fajr Hifz, N.I.O.S. attendance, Isha muster, and Caretaker bedding checks are completed.",
      source: "RosarioSIS + Sulibele Campus Ops",
      priority: "Critical"
    },
    {
      id: "upg-05",
      domain: "academics",
      title: "One-Click Delete Duplicate Attendance (Rural Offline Sync Guard)",
      desc: "Database unique guards plus cleanup utility that eliminate accidental duplicate rows when Sulibele campus phones reconnect after a rural network outage.",
      source: "RosarioSIS + Offline Residential Core",
      priority: "High"
    },
    {
      id: "upg-06",
      domain: "finance",
      title: "Cashless Residential Pocket-Money, Stationery & Excursion Wallet",
      desc: "Prepaid trust ledger managed via Rs. 30 student QR cards so residential boys buy N.I.O.S. notebooks, toiletries, or Sports Day/Annual Excursion items with zero loose cash or phones in Darul Iqamah.",
      source: "RosarioSIS + Residential Darul Iqamah",
      priority: "Enterprise"
    },
    {
      id: "upg-07",
      domain: "safety",
      title: "Parent WhatsApp Polls, Sports Day & Annual Excursion Consent",
      desc: "Collects instant bilingual parent approvals via WhatsApp (7760490593) for Sports Day, Annual Excursions, Ramadan travel buses, and uniform sizes with live tallies.",
      source: "RosarioSIS + MQWS Parent Care",
      priority: "High"
    },

    /* Moodle 5.3 Live Login Gems (8-10) */
    {
      id: "upg-08",
      domain: "identity",
      title: "Switch Role To... Safe Support Preview (Purdah Locked)",
      desc: "Lets leadership or tech support preview Ustad, Caretaker, or Parent views to troubleshoot quickly without sharing passwords, while keeping family phones and Zakat hardship notes masked.",
      source: "Moodle 5.3 + Purdah Policy",
      priority: "Enterprise"
    },
    {
      id: "upg-09",
      domain: "hifz",
      title: "Granular Shariah-Controlled AI & Voice Switches",
      desc: "Gives Mufti Abu Hurairah Faisal Sahab clean per-module switches to enable or disable Urdu Voice-to-Sabaq, FSRS-6 Manzil suggestions, or EWS alerts based on Madrasa policy.",
      source: "Moodle 5.3 + Shariah Governance",
      priority: "Enterprise"
    },
    {
      id: "upg-10",
      domain: "hifz",
      title: "Dual-Curriculum Rubrics: Tajweed, Tarbiyah, N.I.O.S. & Senior Ustad Review",
      desc: "Combines structured Makharij/Adab rubrics, N.I.O.S. Class 1-10 mastery, and Senior Reviewing Ustad Monthly General Review inspection notes on one unified parent progress card.",
      source: "Moodle 5.3 + Dual-Curriculum MQWS",
      priority: "Critical"
    },

    /* HifzTracker .NET Decompile Gems (11-13) */
    {
      id: "upg-11",
      domain: "safety",
      title: "5-to-10 Minute Notification Undo Grace Timer (WhatsApp 7760490593)",
      desc: "Holds outgoing Urdu/English WhatsApp slips in NotifyAfterUtc for 5 minutes so an Ustad can correct a wrong student tap before worried residential parents receive it.",
      source: "HifzTracker .NET Decompile",
      priority: "Critical"
    },
    {
      id: "upg-12",
      domain: "hifz",
      title: "Backdated Silent Edit (Zero Parent Spam)",
      desc: "When an Ustad updates yesterday's Hifz, N.I.O.S., or Weekly Anjuman log after a Sulibele power outage, records sync cleanly without blasting confusing old alerts to parents.",
      source: "HifzTracker .NET Decompile",
      priority: "Critical"
    },
    {
      id: "upg-13",
      domain: "safety",
      title: "Rural Offline PowerSync Queue + Retryable WhatsApp Outbox",
      desc: "Decouples Sulibele campus classroom taps from patchy rural internet, automatically retrying WhatsApp 7760490593 messages with idempotency keys so zero slips are lost or duplicated.",
      source: "HifzTracker + Sulibele Offline Core",
      priority: "Critical"
    },

    /* BetterUntis Gems (14-16) */
    {
      id: "upg-14",
      domain: "academics",
      title: "Auto-Mute DND During 5-Time Jamaat Salah & Quran Halqahs",
      desc: "Automatically silences Ustad and staff phones during Khanqah Darul Ehsan Jamaat Salah and Hifz/Tajweed hours, restoring sound cleanly after session end.",
      source: "BetterUntis + Khanqah Adab",
      priority: "High"
    },
    {
      id: "upg-15",
      domain: "academics",
      title: "Daily Campus Info Center: Weekly Anjuman, Matbakh Menu & Medical Duty",
      desc: "Clean morning campus board showing Weekly Anjuman (Qira'at/Na'at/Taqreer) schedule, Matbakh 3 meals + evening fresh fruit + weekly Biryani menu, and who is today's Medical-Duty Ustad.",
      source: "BetterUntis + Residential Campus Life",
      priority: "High"
    },
    {
      id: "upg-16",
      domain: "academics",
      title: "Campus Space & Future Phase 2 Lab Scheduler",
      desc: "Tracks Masjid Halqahs, N.I.O.S. classrooms, Urdu/English Library, Sports Ground, and future Phase 2 Computer & Science Labs with clash-free GiST slot checks.",
      source: "BetterUntis + Phase 2 Labs",
      priority: "Enterprise"
    },

    /* Maktab / Sudoor / QuranRev Gems (17-21) */
    {
      id: "upg-17",
      domain: "hifz",
      title: "Tap-to-Pin 15-Line Mushaf Mistakes (AlQuran Neo Hanafi Madd)",
      desc: "Ustads tap the exact word on the 15-line Mushaf for our 14 Hifz and 7 Tajweed students to pin memory, Harakat, or Tajweed errors; pins auto-clear after 3 clean recitations.",
      source: "Maktab / Sudoor / QuranRev",
      priority: "Critical"
    },
    {
      id: "upg-18",
      domain: "hifz",
      title: "Peer Listener (Saami) & Weekly Anjuman Stage Rotation Log",
      desc: "Logs paired Manzil listening (Saami) and guarantees all 34 residential students get regular Weekly Anjuman stage turns in Qira'at, Na'at, and Urdu/English Taqreer.",
      source: "Maktab / Sudoor + Weekly Anjuman",
      priority: "High"
    },
    {
      id: "upg-19",
      domain: "hifz",
      title: "Senior Reviewing Ustad Spot Quiz (Random Ayah Drill)",
      desc: "Generates instant random Ayah continuation prompts across memorized Paras during the Senior Reviewing Ustad's Monthly General Review to test genuine retention.",
      source: "QuranRev + Monthly General Review",
      priority: "High"
    },
    {
      id: "upg-20",
      domain: "hifz",
      title: "Multi-Qaida, Nazirah & N.I.O.S. Class 1-10 Unified Track",
      desc: "Seamlessly connects Noorani Qaida and Nazirah (13 students), Tajweed (7 students), Hifz (14 students), and N.I.O.S. Class 1-10 modern subjects on one simple screen.",
      source: "Maktab + MQWS Dual-Curriculum",
      priority: "Critical"
    },
    {
      id: "upg-21",
      domain: "identity",
      title: "Zero-Paywall Community Mission & Self-Hosted Campus Ownership",
      desc: "Eliminates predatory per-student SaaS paywalls so Madrasa Markazul Quran Was Sunnah owns 100% of its data, alumni archive, and future Phase 2 growth forever.",
      source: "Anti-Paywall Open Architecture",
      priority: "Critical"
    },

    /* QuietByte Gems (22-24) */
    {
      id: "upg-22",
      domain: "identity",
      title: "Excel Bulk Migration Wizard + Rollback (34 Students & ~50 Alumni)",
      desc: "Imports all 34 active residential records and ~50 Alumni records since 2013 in minutes with Urdu validation, diff preview, and safe one-click batch rollback.",
      source: "QuietByte + MQWS Onboarding",
      priority: "Critical"
    },
    {
      id: "upg-23",
      domain: "hostel",
      title: "Medical-Duty Ustad & Madrasa Vehicle Clinic Trip Tracker",
      desc: "Logs every health check, allergy banner, medicine dose, and Madrasa Vehicle clinic trip (Sulibele/Hoskote/Bengaluru) with automatic Urdu WhatsApp reassurance to parents.",
      source: "QuietByte + MQWS Medical Care",
      priority: "Critical"
    },
    {
      id: "upg-24",
      domain: "safety",
      title: "Nightly Self-Verifying Object-Lock Backups (13+ Years Protected)",
      desc: "Encrypts all Madrasa academic, alumni, and financial ledgers to WORM Object-Lock storage and test-restores them automatically every night to prove zero corruption.",
      source: "QuietByte + Resilience Audit",
      priority: "Critical"
    },

    /* Invoice Ninja Gems (25-26) */
    {
      id: "upg-25",
      domain: "finance",
      title: "Dignified Transparent Needs Board (مدرسے کی ضروریات - Zero Begging)",
      desc: "Built on the Hazrat Thanwi (rah) / Hardoi principle: transparently shares genuine campus needs (Matbakh 3 meals/fruit/Biryani, Caretaker bedding, N.I.O.S. books, Phase 2 Labs) with voluntary Bank IFSC info and strictly zero soliciting.",
      source: "Hazrat Thanwi/Hardoi Ethos + Invoice Ninja",
      priority: "Critical"
    },
    {
      id: "upg-26",
      domain: "finance",
      title: "Automated Bank IFSC/UTR Matching & Annual Report Summary PDF",
      desc: "Reconciles voluntary Bank IFSC/UPI transfers under Haji Yusuf Sahab automatically and compiles clean, auditable Annual Report summaries in Urdu and English.",
      source: "Invoice Ninja + MQWS Finance",
      priority: "Enterprise"
    },

    /* MadrasahSync Gem (27) */
    {
      id: "upg-27",
      domain: "safety",
      title: "24/7 Watchman & CCTV Gate OTP Verification + Photo Gallery",
      desc: "Verifies every visiting parent or Wali at the Sulibele main gate via 24/7 Watchman OTP logged with CCTV camera reference, plus a Purdah-safe campus Photo Gallery for parents.",
      source: "MadrasahSync + Sulibele 24/7 Gate",
      priority: "Critical"
    },

    /* 230-APK DEX Gems (28-29) */
    {
      id: "upg-28",
      domain: "hifz",
      title: "Home Screen Today-Sabaq, N.I.O.S. & Khanqah Salah Widgets",
      desc: "Glanceable phone widgets for Ustads and Parents showing daily Sabaq, weak Para Manzil, N.I.O.S. period, and next Khanqah Darul Ehsan Jamaat Salah time.",
      source: "230-APK DEX Study",
      priority: "High"
    },
    {
      id: "upg-29",
      domain: "identity",
      title: "Rs. 30 Offline QR Student Smart Cards (Zero Student Phones)",
      desc: "Laminated PVC QR cards replace smartphones completely on campus, powering 1-second attendance, Urdu/English Library checkout, Caretaker laundry tags, and clinic logs offline.",
      source: "230-APK DEX Study + Zero-Phone Rule",
      priority: "Critical"
    },

    /* Signature Shariah & Senior Ustad Upgrades (30-31) */
    {
      id: "upg-30",
      domain: "finance",
      title: "Hanafi Zakat Tamleek Firewall & Sayyid/Hashimi Auto-Block",
      desc: "Database-enforced Shariah firewall approved by Mufti Abu Hurairah Faisal Sahab that blocks Zakat from construction, electricity, or vehicle bills and rejects payouts to Sayyid/Hashimi students automatically.",
      source: "MQWS Hanafi Shariah Audit",
      priority: "Critical"
    },
    {
      id: "upg-31",
      domain: "hifz",
      title: "64dp Urdu Voice-to-Sabaq & Senior Ustad Monthly Inspection Dictation",
      desc: "Oversized thumb-friendly Urdu microphone button so Ustads and the Senior Reviewing Ustad speak Sabaq progress or Monthly General Review notes naturally instead of typing tiny forms.",
      source: "MQWS Classroom Field Study",
      priority: "Critical"
    }
  ],

  /* ==========================================================================
     4 REAL EMPIRICAL COMPETITOR BUGS CAUGHT IN 230-APP ADB STUDY
     Includes both (symptom/ourFix) and (bug/fix) aliases for full compatibility
     ========================================================================== */
  competitorBugs: [
    {
      id: "bug-maktab",
      app: "Maktab (Madrasa Management)",
      packageName: "com.maktab.madrasa",
      severity: "Critical",
      symptom: "BiDi exclamation flip + aggressive PRO paywall lock + single-device local-only storage.",
      bug: "Mixed Urdu/English punctuation renders backwards, core student counts lock behind paid paywalls, and all Madrasa data is lost if one Ustad phone breaks because there is no offline-to-cloud sync.",
      evidence: "Live ADB inspection showed mixed RTL/LTR strings flipping punctuation ('!خوش آمدید' rendered backwards), core student limits locked behind paid paywalls, and total data loss if the Ustad's single phone breaks because there is no cloud sync.",
      ourFix: "True Unicode BiDi isolation, zero-paywall ownership for Markazul Quran Was Sunnah (all 34 residential students + ~50 alumni + Phase 2), and encrypted PowerSync SQLite-to-PostgreSQL multi-device sync built for Sulibele rural reliability.",
      fix: "True Unicode BiDi isolation, zero-paywall campus ownership for all 34 students + ~50 alumni + Phase 2 growth, and encrypted PowerSync offline-to-cloud sync built for Sulibele rural reliability."
    },
    {
      id: "bug-quietbyte",
      app: "QuietByte Madrasa Parent",
      packageName: "com.quietbyte.madrasaparent",
      severity: "High",
      symptom: "Android 15 Edge-to-Edge status bar header overlap + Nastaleeq vertical line clipping.",
      bug: "On Android 15 (API 35), top navigation buttons collide under the phone clock/battery bar while tight line-height slices off Urdu Nastaleeq nuqtas and Quranic diacritics.",
      evidence: "Captured live on Android 15 (API 35) emulator: top navigation buttons collided directly underneath the system clock/battery bar, while tight line-height sliced off Urdu Nastaleeq nuqtas and upper diacritics.",
      ourFix: "Mandatory Android 15 SafeArea inset enforcement verified by automated ADB checks + generous 1.9x Noto Nastaliq Urdu line-height and AlQuran Neo v5x1 for clear Monthly Reviews and Mushaf pinning.",
      fix: "Mandatory Android 15 SafeArea insets verified via ADB + generous 1.9x Noto Nastaliq Urdu line-height and AlQuran Neo v5x1 for crystal-clear Monthly Reviews and Mushaf pinning."
    },
    {
      id: "bug-hifztracker",
      app: "HifzTracker (.NET MAUI Blazor)",
      packageName: "com.hifztracker.app",
      severity: "High",
      symptom: "Heavy 156 MB RAM footprint and 1,042 ms cold start just to show a plain login screen.",
      bug: "Consumes 156 MB RAM and takes over 1 second just to show a blank login screen, causing lag and crashes on budget 2 GB RAM Ustad and Watchman phones.",
      evidence: "ADB dumpsys meminfo and ActivityTaskManager launch telemetry recorded 156 MB PSS memory and >1 second blank wait on an empty login page, causing sluggish performance on budget 2 GB RAM Ustad phones.",
      ourFix: "Native-compiled Flutter engine with lazy loading targeting <55 MB RAM and <450 ms cold start so Sulibele campus Ustads, Caretaker, and 24/7 Watchman get instant taps on any phone.",
      fix: "Native-compiled Flutter engine targeting <55 MB RAM and <450 ms cold start so Sulibele Ustads, Caretaker, and 24/7 Watchman get instant offline taps on any budget Android phone."
    },
    {
      id: "bug-locale-illusion",
      app: "205 of 230 Madarsa APKs ('AndroidX Locale Illusion')",
      packageName: "205 / 230 Analyzed DEX Binaries",
      severity: "Critical",
      symptom: "Claim Urdu support in Play Store & AndroidManifest stubs, yet entire app UI remains English-only.",
      bug: "205 out of 230 Islamic school apps claim Urdu support in the Play Store, yet contain empty AndroidX stubs with zero real Urdu screens or RTL layouts.",
      evidence: "Automated DEX and resources.arsc analysis of 230 Islamic school APKs proved 205 apps only inherited empty AndroidX/Material values-ur stubs with zero actual Urdu screen strings or RTL layouts.",
      ourFix: "100% authentic Urdu + English bilingual screens, RTL navigation, Urdu WhatsApp Bot (7760490593), and 64dp Urdu Voice-to-Sabaq tailored for Markazul Quran Was Sunnah.",
      fix: "100% authentic Urdu + English bilingual screens, true RTL navigation, Urdu WhatsApp Bot (7760490593), and 64dp Urdu Voice-to-Sabaq built for Markazul Quran Was Sunnah."
    }
  ]
};
