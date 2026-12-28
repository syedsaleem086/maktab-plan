/* ==========================================================================
   MAKTAB & JAMIA ENTERPRISE PLATFORM - COMPLETE DATA ARCHITECTURE & ROADMAP
   28 PostgreSQL RLS Tables | 6 Domains | 20-Day Build Plan | 31 Upgrades
   Vanilla ES6 - Attaches cleanly to window.MAKTAB_DB
   ========================================================================== */

window.MAKTAB_DB = {
  meta: {
    version: "2.0.0",
    totalDomains: 6,
    totalTables: 28,
    totalUpgrades: 31,
    totalSprints: 5,
    totalDays: 20,
    databaseEngine: "PostgreSQL 16 + Row-Level Security (RLS) + PowerSync SQLite WAL"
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
      summary: "Manages Jamia branches, staff, students, families, admissions waitlists, and strict Islamic Purdah data visibility rules.",
      tables: [
        {
          table: "tenants_branches",
          title: "Jamia & Branch Master Registry",
          titleUr: "جامعہ اور شاخوں کا مرکزی ریکارڈ",
          portals: ["admin"],
          plainSummary: "Stores each Jamia, campus, or neighborhood Maktab branch with its Hijri calendar offset, timezone, free-tier status, and branch clone source.",
          dbRule: "Root RLS tenant key (tenant_id) + Copy Branch template cloning + Free 0-30 student community tier flag",
          fields: [
            { col: "id", label: "Branch ID", type: "UUIDv7", req: true, sample: "0194f1a0-7b2c-7000-8001-000000000001", rule: "Primary tenant isolation key used across all 28 tables" },
            { col: "branch_code", label: "Short Branch Code", type: "VARCHAR(24)", req: true, sample: "JMU-HYD-01", rule: "Unique uppercase code printed on QR cards and receipts" },
            { col: "name_en", label: "Branch Name (English)", type: "TEXT", req: true, sample: "Jamia Darul Uloom - Main Campus", rule: "Displayed on English reports and OBv3 Sanads" },
            { col: "name_ur", label: "Branch Name (Urdu)", type: "TEXT", req: true, sample: "جامعہ دارالعلوم - مرکزی کیمپس", rule: "Rendered in Nastaleeq RTL headers and WhatsApp slips" },
            { col: "hijri_offset_days", label: "Moon Sighting Offset", type: "SMALLINT", req: true, sample: "0", rule: "Allows -2 to +2 day Hilal committee adjustment per city" },
            { col: "tier_plan", label: "Subscription Tier", type: "ENUM", req: true, sample: "free_0_30", rule: "Values: free_0_30, maktab_pro, jamia_enterprise" }
          ],
          sqlPreview: "CREATE TABLE tenants_branches (\n  id UUID PRIMARY KEY,\n  branch_code VARCHAR(24) UNIQUE NOT NULL,\n  name_en TEXT NOT NULL,\n  name_ur TEXT NOT NULL,\n  hijri_offset_days SMALLINT NOT NULL DEFAULT 0 CHECK (hijri_offset_days BETWEEN -2 AND 2),\n  tier_plan TEXT NOT NULL DEFAULT 'free_0_30',\n  cloned_from_branch_id UUID REFERENCES tenants_branches(id),\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        },
        {
          table: "users_staff_profiles",
          title: "Ustad, Mufti, Safeer & Admin Accounts",
          titleUr: "اساتذہ، مفتیان، سفراء اور عملے کا ریکارڈ",
          portals: ["admin", "ustad", "safeer"],
          plainSummary: "Holds login details, gender section assignment, teaching qualifications, and safe role-switch permissions for every teacher and staff member.",
          dbRule: "RLS branch scope + Gender-wing isolation + Moodle-style Switch Role To audit log",
          fields: [
            { col: "id", label: "Staff User ID", type: "UUIDv7", req: true, sample: "0194f1a0-9100-7000-8002-000000000014", rule: "Unique identity linked to mobile device and audit logs" },
            { col: "tenant_id", label: "Branch ID", type: "UUIDv7", req: true, sample: "0194f1a0-7b2c-7000-8001-000000000001", rule: "Enforces strict multi-branch Row-Level Security" },
            { col: "full_name_ur", label: "Full Name (Urdu)", type: "TEXT", req: true, sample: "مولانا حذیفہ ندوی", rule: "Shown on attendance, Hifz slips, and timetables" },
            { col: "role_code", label: "Primary Role", type: "ENUM", req: true, sample: "ustad_hifz", rule: "super_admin, nazim, ustad_hifz, ustad_alim, safeer, warden, mumtahin" },
            { col: "gender_wing", label: "Campus Wing", type: "ENUM", req: true, sample: "baneen", rule: "baneen (boys), banaat (girls), shared_admin; drives Purdah RLS" },
            { col: "phone_e164", label: "WhatsApp / Login Phone", type: "VARCHAR(20)", req: true, sample: "+919848011223", rule: "OTP login and staff alert routing; masked in Purdah views" }
          ],
          sqlPreview: "CREATE TABLE users_staff_profiles (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  full_name_en TEXT NOT NULL,\n  full_name_ur TEXT NOT NULL,\n  role_code TEXT NOT NULL,\n  gender_wing TEXT NOT NULL CHECK (gender_wing IN ('baneen','banaat','shared_admin')),\n  phone_e164 VARCHAR(20) NOT NULL,\n  is_active BOOLEAN NOT NULL DEFAULT TRUE\n);"
        },
        {
          table: "students_enrollment",
          title: "Student Master & Purdah-Safe Record",
          titleUr: "طلبہ و طالبات کا مرکزی رجسٹر",
          portals: ["admin", "ustad", "parent"],
          plainSummary: "The single source of truth for every student: admission number, gender wing, Zakat/Sayyid eligibility status, RFID/QR card UID, and hostel flag.",
          dbRule: "RLS Purdah photo lock for Banaat + Sayyid/Hashimi Zakat hard block + Rs. 30 NFC/QR card binding",
          fields: [
            { col: "id", label: "Student ID", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000105", rule: "Offline-safe sortable ID synced to Ustad tablets" },
            { col: "gr_number", label: "Admission / GR Number", type: "VARCHAR(32)", req: true, sample: "1447-HIFZ-0105", rule: "Unique per branch; printed on Sanads and ID cards" },
            { col: "full_name_ur", label: "Student Name (Urdu)", type: "TEXT", req: true, sample: "عبدالرحمٰن بن زید", rule: "Official display name in register and certificates" },
            { col: "gender_wing", label: "Baneen / Banaat Wing", type: "ENUM", req: true, sample: "baneen", rule: "Strictly controls photo visibility and teacher access" },
            { col: "is_sayyid_hashimi", label: "Sayyid / Hashimi Lineage", type: "BOOLEAN", req: true, sample: "false", rule: "If TRUE, database hard-blocks any Zakat Tamleek disbursement" },
            { col: "nfc_qr_uid", label: "Smart Card NFC/QR UID", type: "VARCHAR(64)", req: false, sample: "QR-JMU-0105-A9F2", rule: "Supports Rs. 30 offline QR/NFC attendance and library scans" },
            { col: "program_track", label: "Study Track", type: "ENUM", req: true, sample: "hifz_fulltime", rule: "qaida, nazirah, hifz_fulltime, hifz_parttime, darse_nizami" }
          ],
          sqlPreview: "CREATE TABLE students_enrollment (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  gr_number VARCHAR(32) NOT NULL,\n  full_name_en TEXT NOT NULL,\n  full_name_ur TEXT NOT NULL,\n  gender_wing TEXT NOT NULL CHECK (gender_wing IN ('baneen','banaat')),\n  is_sayyid_hashimi BOOLEAN NOT NULL DEFAULT FALSE,\n  nfc_qr_uid VARCHAR(64),\n  program_track TEXT NOT NULL,\n  UNIQUE (tenant_id, gr_number)\n);"
        },
        {
          table: "guardians_contacts",
          title: "Parent, Wali & Emergency Contact Ledger",
          titleUr: "والدین، سرپرست اور رابطہ ریکارڈ",
          portals: ["admin", "parent"],
          plainSummary: "Links parents and authorized pickup guardians to one or more siblings, storing WhatsApp language preference and annual safeguarding consent.",
          dbRule: "Sibling family linking + Annual digital consent expiry + Purdah mother-contact masking from male staff",
          fields: [
            { col: "id", label: "Guardian ID", type: "UUIDv7", req: true, sample: "0194f1a1-2200-7000-8004-000000000088", rule: "One guardian account views all enrolled children" },
            { col: "student_id", label: "Linked Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000105", rule: "Foreign key linking family to student record" },
            { col: "relation_type", label: "Relationship", type: "ENUM", req: true, sample: "father", rule: "father, mother, elder_brother, legal_wali, pickup_driver" },
            { col: "whatsapp_e164", label: "WhatsApp Number", type: "VARCHAR(20)", req: true, sample: "+919000112233", rule: "Receives Hifz slips, fee links, and car-line codes" },
            { col: "preferred_lang", label: "Report Language", type: "ENUM", req: true, sample: "ur", rule: "ur, en, ar, hi, roman_ur for bilingual parent messages" },
            { col: "consent_valid_until", label: "Annual Consent Expiry", type: "DATE", req: true, sample: "2027-04-30", rule: "Auto-prompts parent renewal every Shawwal term" }
          ],
          sqlPreview: "CREATE TABLE guardians_contacts (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  relation_type TEXT NOT NULL,\n  full_name TEXT NOT NULL,\n  whatsapp_e164 VARCHAR(20) NOT NULL,\n  preferred_lang VARCHAR(12) NOT NULL DEFAULT 'ur',\n  consent_valid_until DATE NOT NULL\n);"
        },
        {
          table: "admissions_waitlist",
          title: "Admissions Pipeline, Shawwal Intake & Waitlist",
          titleUr: "داخلہ درخواستیں اور انتظار فہرست",
          portals: ["admin", "parent"],
          plainSummary: "Tracks incoming admission applications, Quran reading entrance test scores, seat waitlists, and one-click conversion into active students.",
          dbRule: "Zero-loss waitlist queue + Entrance assessment score + Rollback-safe Excel bulk import batch_id",
          fields: [
            { col: "id", label: "Application ID", type: "UUIDv7", req: true, sample: "0194f1a1-3300-7000-8005-000000000219", rule: "Tracks applicant from inquiry to enrollment" },
            { col: "applicant_name", label: "Applicant Full Name", type: "TEXT", req: true, sample: "Bilal Ahmed Qureshi", rule: "Copied directly to students_enrollment on approval" },
            { col: "target_hijri_year", label: "Admission Year (Hijri)", type: "VARCHAR(16)", req: true, sample: "1447-1448", rule: "Aligns with Shawwal new-year admissions cycle" },
            { col: "entrance_score", label: "Oral Interview Score", type: "SMALLINT", req: false, sample: "88", rule: "Scored 0-100 by entrance Mufti or senior Qari" },
            { col: "stage_status", label: "Pipeline Stage", type: "ENUM", req: true, sample: "waitlisted", rule: "applied, interview_set, waitlisted, offered, enrolled, declined" },
            { col: "import_batch_id", label: "Excel Import Batch", type: "UUIDv7", req: false, sample: "0194f1a1-0000-7000-9000-000000000003", rule: "Enables QuietByte-style one-click rollback of faulty imports" }
          ],
          sqlPreview: "CREATE TABLE admissions_waitlist (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  applicant_name TEXT NOT NULL,\n  target_hijri_year VARCHAR(16) NOT NULL,\n  entrance_score SMALLINT CHECK (entrance_score BETWEEN 0 AND 100),\n  stage_status TEXT NOT NULL DEFAULT 'applied',\n  import_batch_id UUID,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        },
        {
          table: "purdah_access_views",
          title: "Gender-Strict Purdah & Role Masking Policy",
          titleUr: "پردہ تحفظ اور معلومات کی حد بندی پالیسی",
          portals: ["admin"],
          plainSummary: "Defines database-level column masking rules so male staff never see Banaat photos, female teacher phones, or mother contact numbers.",
          dbRule: "PostgreSQL SECURITY BARRIER views + Field-level redaction + Immutable read-access audit trail",
          fields: [
            { col: "id", label: "Policy ID", type: "UUIDv7", req: true, sample: "0194f1a1-4400-7000-8006-000000000007", rule: "Enforced directly inside PostgreSQL RLS policies" },
            { col: "viewer_wing", label: "Viewer Campus Wing", type: "ENUM", req: true, sample: "baneen", rule: "Applies policy based on logged-in staff gender_wing" },
            { col: "target_table", label: "Protected Table", type: "VARCHAR(64)", req: true, sample: "students_enrollment", rule: "Table guarded by SECURITY BARRIER masking view" },
            { col: "masked_columns", label: "Hidden Columns List", type: "TEXT[]", req: true, sample: "{photo_url,mother_phone,home_address}", rule: "Returns NULL or '***PURDAH***' to unauthorized wings" },
            { col: "allow_switch_role", label: "Allow Support Preview", type: "BOOLEAN", req: true, sample: "false", rule: "Blocks Switch-Role preview from bypassing Banaat Purdah" }
          ],
          sqlPreview: "CREATE TABLE purdah_access_views (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  viewer_wing TEXT NOT NULL,\n  target_table VARCHAR(64) NOT NULL,\n  masked_columns TEXT[] NOT NULL,\n  allow_switch_role BOOLEAN NOT NULL DEFAULT FALSE\n);"
        }
      ]
    },

    /* ======================================================================
       DOMAIN 2: HIFZ FSRS-6 & DARS-E-NIZAMI (6 TABLES)
       ====================================================================== */
    {
      id: "hifz",
      name: "Hifz FSRS-6 & Dars-e-Nizami",
      nameUr: "حفظ، گردان اور درسِ نظامی",
      color: "#0F766E",
      summary: "Powers daily 4-minute Sabaq/Sabqi/Manzil logging, tap-to-pin Mushaf mistakes, FSRS-6 retention scheduling, Qaida progress, and Alim course Kitab pacing.",
      tables: [
        {
          table: "hifz_daily_logs",
          title: "Daily Hifz Sabaq, Sabqi & Manzil Log",
          titleUr: "روزانہ سبق، سبقی اور منزل ریکارڈ",
          portals: ["ustad", "parent", "admin"],
          plainSummary: "Stores every child's daily recitation lines, mistakes pinned on Ayahs, peer listener (Saami), Urdu voice note summary, and 5-minute Undo grace timer.",
          dbRule: "1:5:20 Cognitive Load guard + NotifyAfterUtc 5-min grace + Backdated silent edit (no parent spam)",
          fields: [
            { col: "id", label: "Hifz Log ID", type: "UUIDv7", req: true, sample: "0194f1a2-5010-7000-8007-000000001021", rule: "Offline-safe sortable ID generated on Ustad phone" },
            { col: "student_id", label: "Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000105", rule: "Links daily entry to student Hifz ledger" },
            { col: "log_date", label: "Recitation Date", type: "DATE", req: true, sample: "2026-12-28", rule: "Past dates trigger silent backdated edit without WhatsApp ping" },
            { col: "sabaq_lines", label: "New Sabaq (Lines)", type: "SMALLINT", req: true, sample: "15", rule: "Standard 15-line Indo-Pak Mushaf; warns if Sabqi/Manzil ratio breaks 1:5:20" },
            { col: "sabqi_pages", label: "Sabqi (Pages)", type: "NUMERIC(4,1)", req: true, sample: "5.0", rule: "Recent 7-day pages revised today" },
            { col: "manzil_quarters", label: "Manzil (Rub / Quarters)", type: "SMALLINT", req: true, sample: "4", rule: "4 quarters = 1 full Para revised" },
            { col: "notify_after_utc", label: "5-Min Undo Grace Time", type: "TIMESTAMPTZ", req: true, sample: "2026-12-28T07:35:00Z", rule: "Holds WhatsApp parent alert for 5 minutes so Ustad can fix typos" }
          ],
          sqlPreview: "CREATE TABLE hifz_daily_logs (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  ustad_id UUID NOT NULL REFERENCES users_staff_profiles(id),\n  log_date DATE NOT NULL,\n  sabaq_lines SMALLINT NOT NULL DEFAULT 0,\n  sabqi_pages NUMERIC(4,1) NOT NULL DEFAULT 0,\n  manzil_quarters SMALLINT NOT NULL DEFAULT 0,\n  quality_grade SMALLINT CHECK (quality_grade BETWEEN 1 AND 5),\n  notify_after_utc TIMESTAMPTZ NOT NULL\n);"
        },
        {
          table: "hifz_mushaf_mistakes",
          title: "Mushaf Word/Ayah Mistake Pins & Tajweed Tags",
          titleUr: "مصحف پر لفظ و آیت کی غلطیوں کے نشانات",
          portals: ["ustad", "parent"],
          plainSummary: "Records exact taps on the 15-line Quran page showing whether a child made a memory slip, Harakat (Zabar/Zer) error, or Tajweed mistake.",
          dbRule: "15-line Indo-Pak page+line+word coordinate pin + Auto-clear after 3 consecutive clean recitations",
          fields: [
            { col: "id", label: "Mistake Pin ID", type: "UUIDv7", req: true, sample: "0194f1a2-5510-7000-8008-000000004412", rule: "Pinned directly on AlQuran Neo Mushaf view" },
            { col: "hifz_log_id", label: "Parent Daily Log", type: "UUIDv7", req: true, sample: "0194f1a2-5010-7000-8007-000000001021", rule: "Connects error pin to the exact recitation session" },
            { col: "mushaf_page", label: "15-Line Page Number", type: "SMALLINT", req: true, sample: "214", rule: "Valid 1 to 611 in standard South Asian 15-line Mushaf" },
            { col: "surah_ayah_word", label: "Surah:Ayah:Word", type: "VARCHAR(24)", req: true, sample: "10:42:07", rule: "Pinpoints the exact Arabic word highlighted in red/amber" },
            { col: "mistake_type", label: "Error Category", type: "ENUM", req: true, sample: "harakat_slip", rule: "memory_blank, harakat_slip, tajweed_madd, mutashabihat_mix" },
            { col: "clean_streak", label: "Clean Recitation Streak", type: "SMALLINT", req: true, sample: "1", rule: "Auto-marks resolved when student reads word cleanly 3 times" }
          ],
          sqlPreview: "CREATE TABLE hifz_mushaf_mistakes (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  hifz_log_id UUID NOT NULL REFERENCES hifz_daily_logs(id),\n  mushaf_page SMALLINT NOT NULL CHECK (mushaf_page BETWEEN 1 AND 611),\n  surah_ayah_word VARCHAR(24) NOT NULL,\n  mistake_type TEXT NOT NULL,\n  clean_streak SMALLINT NOT NULL DEFAULT 0\n);"
        },
        {
          table: "hifz_fsrs_memory",
          title: "FSRS-6 Per-Para Forgetting Curve & Review Schedule",
          titleUr: "ایف ایس آر ایس یادداشت اور گردان شیڈول",
          portals: ["ustad", "admin"],
          plainSummary: "Calculates scientifically when each memorized Para or Rub is about to fade in a student's memory so the Ustad assigns the right Manzil automatically.",
          dbRule: "FSRS-6 stability & difficulty parameters per student-quarter + Auto-triggers weak-Para revision before new Sabaq",
          fields: [
            { col: "id", label: "Memory Card ID", type: "UUIDv7", req: true, sample: "0194f1a2-6010-7000-8009-000000000902", rule: "One row per memorized Rub (1/4 Para) per student" },
            { col: "student_id", label: "Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000105", rule: "Personalized memory curve per child" },
            { col: "juz_quarter_code", label: "Para & Quarter", type: "VARCHAR(12)", req: true, sample: "J12-Q3", rule: "Covers J01-Q1 through J30-Q4 (120 quarters total)" },
            { col: "stability_days", label: "Memory Stability (Days)", type: "NUMERIC(6,2)", req: true, sample: "14.50", rule: "Days until recall probability drops to 90%" },
            { col: "difficulty_score", label: "Para Difficulty (1-10)", type: "NUMERIC(4,2)", req: true, sample: "6.20", rule: "Higher for heavy Mutashabihat Surahs like Yunus or Hud" },
            { col: "next_due_date", label: "Next Manzil Due Date", type: "DATE", req: true, sample: "2026-12-30", rule: "Sorts Ustad's daily Manzil queue automatically" }
          ],
          sqlPreview: "CREATE TABLE hifz_fsrs_memory (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  juz_quarter_code VARCHAR(12) NOT NULL,\n  stability_days NUMERIC(6,2) NOT NULL DEFAULT 1.0,\n  difficulty_score NUMERIC(4,2) NOT NULL DEFAULT 5.0,\n  next_due_date DATE NOT NULL,\n  UNIQUE (student_id, juz_quarter_code)\n);"
        },
        {
          table: "qaida_noorani_progress",
          title: "Multi-Qaida & Nazirah Lesson Progress",
          titleUr: "قاعدہ اور ناظرہ سبق کی رفتار",
          portals: ["ustad", "parent"],
          plainSummary: "Supports Noorani Qaida, Yassarnal Quran, and Baghdadi Qaida lesson tracking plus Makharij fluency badges for young Maktab beginners.",
          dbRule: "Multi-curriculum syllabus template + Makharij competency checkpoints + Seamless graduation into Hifz",
          fields: [
            { col: "id", label: "Progress ID", type: "UUIDv7", req: true, sample: "0194f1a2-6610-7000-8010-000000000311", rule: "Tracks beginner progress before full Hifz starts" },
            { col: "student_id", label: "Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000240", rule: "Student enrolled in Qaida or Nazirah class" },
            { col: "qaida_edition", label: "Qaida Syllabus", type: "ENUM", req: true, sample: "noorani_17", rule: "noorani_17, yassarnal_quran, baghdadi, madani_qaida" },
            { col: "current_takhti", label: "Current Takhti / Lesson", type: "SMALLINT", req: true, sample: "11", rule: "Tracks Takhti number and line position" },
            { col: "makharij_badge", label: "Makharij Readiness", type: "ENUM", req: true, sample: "proficient", rule: "learning, needs_drill, proficient, ready_for_nazirah" },
            { col: "updated_at", label: "Last Checked", type: "TIMESTAMPTZ", req: true, sample: "2026-12-28T06:15:00Z", rule: "Syncs to parent Maktab progress card" }
          ],
          sqlPreview: "CREATE TABLE qaida_noorani_progress (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  qaida_edition TEXT NOT NULL,\n  current_takhti SMALLINT NOT NULL,\n  makharij_badge TEXT NOT NULL DEFAULT 'learning',\n  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        },
        {
          table: "darse_nizami_books",
          title: "Dars-e-Nizami Kitab Pacing & Syllabus Tracker",
          titleUr: "درسِ نظامی کتابوں کی رفتار اور نصاب",
          portals: ["ustad", "admin"],
          plainSummary: "Monitors page-by-page syllabus completion across all 8 Alimiyyah years (Ula to Dawrah-e-Hadith) so no Kitab falls behind before Shaban exams.",
          dbRule: "Auto-compares pages taught vs. Hijri term days left + Alerts Nazim-e-Talimat if pacing drops >15%",
          fields: [
            { col: "id", label: "Kitab Pacing ID", type: "UUIDv7", req: true, sample: "0194f1a2-7010-7000-8011-000000000054", rule: "One row per Kitab per class section per Hijri year" },
            { col: "darjah_level", label: "Darjah (Year)", type: "ENUM", req: true, sample: "dawrah_hadith", rule: "ula, thaniyah, thalithah, rabiah, khamisah, sadisah, sabiah, dawrah_hadith" },
            { col: "kitab_name_ur", label: "Kitab Name (Urdu/Arabic)", type: "TEXT", req: true, sample: "صحیح البخاری - جلد اول", rule: "Classic Dars-e-Nizami textbook title" },
            { col: "total_pages", label: "Target Syllabus Pages", type: "INTEGER", req: true, sample: "540", rule: "Total pages planned before annual Shaban exams" },
            { col: "pages_completed", label: "Pages Taught So Far", type: "INTEGER", req: true, sample: "312", rule: "Updated weekly by Ustadh-e-Kitab" },
            { col: "pacing_status", label: "Syllabus Health", type: "ENUM", req: true, sample: "on_track", rule: "ahead, on_track, behind_15pct, critical_lag" }
          ],
          sqlPreview: "CREATE TABLE darse_nizami_books (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  darjah_level TEXT NOT NULL,\n  kitab_name_ur TEXT NOT NULL,\n  ustad_id UUID NOT NULL REFERENCES users_staff_profiles(id),\n  total_pages INTEGER NOT NULL CHECK (total_pages > 0),\n  pages_completed INTEGER NOT NULL DEFAULT 0,\n  pacing_status TEXT NOT NULL DEFAULT 'on_track'\n);"
        },
        {
          table: "hifz_saami_quizzes",
          title: "Peer Listener (Saami) & Ayah Continuation Quizzes",
          titleUr: "سامع ریکارڈ اور آیت تسلسل کوئز",
          portals: ["ustad", "parent", "student"],
          plainSummary: "Logs partner listening sessions (Saami) and quick random-Ayah continuation drills ('Take Quiz') to test true Hifz strength beyond rote order.",
          dbRule: "Verifies peer Saami reciprocity + Feeds quiz accuracy directly into FSRS-6 Para stability",
          fields: [
            { col: "id", label: "Quiz / Saami ID", type: "UUIDv7", req: true, sample: "0194f1a2-7710-7000-8012-000000000612", rule: "Tracks both classmate Saami rounds and Ustad spot quizzes" },
            { col: "student_id", label: "Reciting Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000105", rule: "Student being tested or reciting Manzil" },
            { col: "saami_student_id", label: "Peer Listener (Saami)", type: "UUIDv7", req: false, sample: "0194f1a1-1010-7000-8003-000000000118", rule: "Classmate who listened; NULL when Ustad runs spot quiz" },
            { col: "tested_juz", label: "Para Number", type: "SMALLINT", req: true, sample: "12", rule: "Para 1 to 30 sampled in drill" },
            { col: "prompts_passed", label: "Random Ayahs Passed", type: "SMALLINT", req: true, sample: "4", rule: "Out of total_prompts (e.g. 4 of 5 Ayahs continued cleanly)" },
            { col: "total_prompts", label: "Total Quiz Prompts", type: "SMALLINT", req: true, sample: "5", rule: "Minimum 3 random Ayahs for formal Para-test readiness" }
          ],
          sqlPreview: "CREATE TABLE hifz_saami_quizzes (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  saami_student_id UUID REFERENCES students_enrollment(id),\n  tested_juz SMALLINT NOT NULL CHECK (tested_juz BETWEEN 1 AND 30),\n  prompts_passed SMALLINT NOT NULL,\n  total_prompts SMALLINT NOT NULL CHECK (total_prompts > 0),\n  conducted_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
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
      summary: "Runs clash-free timetables with Salah DND, fast attendance with duplicate protection, blind exam grading, QR Sanads, library 3-way gate, and Shawwal rollover.",
      tables: [
        {
          table: "attendance_sessions",
          title: "Daily Class & Salah Attendance + Duplicate Guard",
          titleUr: "روزانہ حاضری، نماز ریکارڈ اور ڈپلیکیٹ تحفظ",
          portals: ["ustad", "parent", "admin"],
          plainSummary: "Captures morning, afternoon, and Jamaat Salah attendance in seconds via swipe or Rs. 30 QR card, preventing accidental double-marking.",
          dbRule: "Unique (student_id, attendance_date, session_code) constraint + RosarioSIS Delete Duplicate utility + Teacher Completion Audit",
          fields: [
            { col: "id", label: "Attendance ID", type: "UUIDv7", req: true, sample: "0194f1a3-1010-7000-8013-000000008801", rule: "Synced offline-first from classroom tablet" },
            { col: "student_id", label: "Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000105", rule: "Enrolled student marked in this session" },
            { col: "attendance_date", label: "Date", type: "DATE", req: true, sample: "2026-12-28", rule: "Indexed with Hijri date mapping for monthly reports" },
            { col: "session_code", label: "Session Slot", type: "ENUM", req: true, sample: "fajr_hifz", rule: "fajr_hifz, morning_class, zuhr_jamaat, asr_maktab, maghrib_revision" },
            { col: "status", label: "Presence Status", type: "ENUM", req: true, sample: "present", rule: "present, absent, late, excused_leave, sickbay" },
            { col: "capture_method", label: "How Marked", type: "ENUM", req: true, sample: "qr_card", rule: "swipe_ui, qr_card, nfc_tap, voice_batch" }
          ],
          sqlPreview: "CREATE TABLE attendance_sessions (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  attendance_date DATE NOT NULL,\n  session_code TEXT NOT NULL,\n  status TEXT NOT NULL,\n  capture_method TEXT NOT NULL DEFAULT 'swipe_ui',\n  UNIQUE (tenant_id, student_id, attendance_date, session_code)\n);"
        },
        {
          table: "timetable_slots",
          title: "GiST Clash-Free Timetable & RoomFinder Schedule",
          titleUr: "بغیر تصادم ٹائم ٹیبل اور کمرہ شیڈول",
          portals: ["admin", "ustad"],
          plainSummary: "Schedules every period, classroom, and substitute teacher while mathematically blocking double-booked rooms or overlapping Salah times.",
          dbRule: "PostgreSQL GiST EXCLUDE USING constraint prevents Ustad/Room double-booking + Auto-Mute DND broadcast",
          fields: [
            { col: "id", label: "Slot ID", type: "UUIDv7", req: true, sample: "0194f1a3-2010-7000-8014-000000000122", rule: "Powers daily Info Center and RoomFinder" },
            { col: "room_code", label: "Classroom / Masjid Hall", type: "VARCHAR(32)", req: true, sample: "MASJID-SAHN-02", rule: "Checked by GiST exclusion so two classes never share a hall" },
            { col: "ustad_id", label: "Assigned Ustad", type: "UUIDv7", req: true, sample: "0194f1a0-9100-7000-8002-000000000014", rule: "Cannot be booked in two rooms during overlapping time_range" },
            { col: "weekday_num", label: "Day of Week", type: "SMALLINT", req: true, sample: "6", rule: "0=Sun..6=Sat (Friday holiday default configurable per Jamia)" },
            { col: "time_range", label: "Start-End Window", type: "INT4RANGE", req: true, sample: "[480,540)", rule: "Minutes since midnight; enables instant GiST overlap rejection" },
            { col: "auto_mute_dnd", label: "Salah / Class Auto-DND", type: "BOOLEAN", req: true, sample: "true", rule: "Triggers BetterUntis-style phone mute during Dars and Salah" }
          ],
          sqlPreview: "CREATE TABLE timetable_slots (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  room_code VARCHAR(32) NOT NULL,\n  ustad_id UUID NOT NULL REFERENCES users_staff_profiles(id),\n  weekday_num SMALLINT NOT NULL CHECK (weekday_num BETWEEN 0 AND 6),\n  time_range INT4RANGE NOT NULL,\n  auto_mute_dnd BOOLEAN NOT NULL DEFAULT TRUE,\n  EXCLUDE USING gist (tenant_id WITH =, room_code WITH =, weekday_num WITH =, time_range WITH &&)\n);"
        },
        {
          table: "exams_blind_grading",
          title: "Blind Mumtahin Oral & Written Exam Marks",
          titleUr: "خفیہ ممتحن امتحانی نمبر اور رزلٹ",
          portals: ["admin", "ustad", "parent"],
          plainSummary: "Hides student names behind secret roll codes during Wifaq-style oral and written exams so external examiners (Mumtahin) grade with 100% fairness.",
          dbRule: "Anonymous secret_code masking during grading + RosarioSIS Anomalous Grades auto-flag (>25% jump/drop)",
          fields: [
            { col: "id", label: "Exam Entry ID", type: "UUIDv7", req: true, sample: "0194f1a3-3010-7000-8015-000000000774", rule: "Immutable once locked by Examination Controller" },
            { col: "secret_roll_code", label: "Blind Secret Code", type: "VARCHAR(24)", req: true, sample: "EX-1447-B904", rule: "Only code visible to Mumtahin until result publication" },
            { col: "student_id", label: "Student (Hidden to Grader)", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000105", rule: "Unmasked only after Controller publishes results" },
            { col: "exam_mode", label: "Exam Type", type: "ENUM", req: true, sample: "oral_hifz_dour", rule: "oral_hifz_dour, written_kitab, tajweed_practical" },
            { col: "marks_obtained", label: "Score", type: "NUMERIC(5,2)", req: true, sample: "94.50", rule: "Validated against max_marks; flags anomalies >25% vs prior term" },
            { col: "anomaly_flag", label: "Anomalous Score Flag", type: "BOOLEAN", req: true, sample: "false", rule: "Triggers Nazim double-check before transcript release" }
          ],
          sqlPreview: "CREATE TABLE exams_blind_grading (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  secret_roll_code VARCHAR(24) NOT NULL,\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  exam_mode TEXT NOT NULL,\n  marks_obtained NUMERIC(5,2) NOT NULL,\n  max_marks NUMERIC(5,2) NOT NULL DEFAULT 100,\n  anomaly_flag BOOLEAN NOT NULL DEFAULT FALSE\n);"
        },
        {
          table: "sanads_certificates",
          title: "OBv3 QR-Verified Sanads, Ijazah & Transcripts",
          titleUr: "کیو آر تصدیق شدہ اسناد اور اجازت نامے",
          portals: ["admin", "parent", "student"],
          plainSummary: "Issues tamper-proof Hifz Sanads, Hadith Ijazah chains, and bilingual mark sheets with a public QR code any employer or university can verify.",
          dbRule: "Open Badges v3 JSON-LD + Ed25519 digital signature + HarfBuzz RTL Nastaleeq PDF generator",
          fields: [
            { col: "id", label: "Sanad ID", type: "UUIDv7", req: true, sample: "0194f1a3-4010-7000-8016-000000000039", rule: "Permanent public verification handle" },
            { col: "student_id", label: "Graduating Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000105", rule: "Recipient of Sanad or term report" },
            { col: "credential_type", label: "Certificate Type", type: "ENUM", req: true, sample: "sanad_hifz_quran", rule: "sanad_hifz_quran, sanad_alimiyyah, ijazah_riwayah, transfer_tc" },
            { col: "obv3_payload", label: "OBv3 Signed JSON", type: "JSONB", req: true, sample: "{\"type\":\"OpenBadgeCredential\",\"issuer\":\"JMU\"}", rule: "Cryptographically signed credential payload" },
            { col: "verify_hash", label: "QR Verification Hash", type: "VARCHAR(64)", req: true, sample: "8f4c2a19e0b7...91d3", rule: "Scanned by phone camera to prove authenticity instantly" },
            { col: "revoked_reason", label: "Revocation Note", type: "TEXT", req: false, sample: "NULL", rule: "Allows clerical reissue without deleting history" }
          ],
          sqlPreview: "CREATE TABLE sanads_certificates (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  credential_type TEXT NOT NULL,\n  obv3_payload JSONB NOT NULL,\n  verify_hash VARCHAR(64) UNIQUE NOT NULL,\n  issued_at TIMESTAMPTZ NOT NULL DEFAULT now(),\n  revoked_reason TEXT\n);"
        },
        {
          table: "kutub_khana_books",
          title: "Library Book Catalog & 3-Way Issue/Return Gate",
          titleUr: "کتب خانہ ریکارڈ اور سہ رخی اجراء نظام",
          portals: ["admin", "ustad", "student"],
          plainSummary: "Tracks Waqf library books issued to Alim students for the whole year and blocks transfer certificates until all borrowed Kutub are returned.",
          dbRule: "3-Way Clearance Gate (Library + Hostel + Accounts) required before TC/Sanad release",
          fields: [
            { col: "id", label: "Book Copy ID", type: "UUIDv7", req: true, sample: "0194f1a3-5010-7000-8017-000000002210", rule: "Unique barcode per physical volume in Kutub Khana" },
            { col: "barcode_acc_no", label: "Accession Barcode", type: "VARCHAR(32)", req: true, sample: "KK-HD-04412", rule: "Scanned during Shawwal issue and Shaban return rush" },
            { col: "kitab_title_ur", label: "Book Title & Volume", type: "TEXT", req: true, sample: "تفسیر جلالین - جلد ثانی", rule: "Searchable in Urdu, Arabic, and English" },
            { col: "issued_to_student_id", label: "Current Borrower", type: "UUIDv7", req: false, sample: "0194f1a1-1010-7000-8003-000000000105", rule: "NULL when safely on library shelf" },
            { col: "due_hijri_date", label: "Return Due Date", type: "DATE", req: false, sample: "2027-02-15", rule: "Usually set to 15 Shaban annual book clearance" },
            { col: "condition_grade", label: "Book Condition", type: "ENUM", req: true, sample: "good", rule: "new, good, binding_repair, damaged, lost_compensated" }
          ],
          sqlPreview: "CREATE TABLE kutub_khana_books (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  barcode_acc_no VARCHAR(32) NOT NULL,\n  kitab_title_ur TEXT NOT NULL,\n  issued_to_student_id UUID REFERENCES students_enrollment(id),\n  due_hijri_date DATE,\n  condition_grade TEXT NOT NULL DEFAULT 'good',\n  UNIQUE (tenant_id, barcode_acc_no)\n);"
        },
        {
          table: "academic_year_rollover",
          title: "Shawwal Academic Rollover & Class Promotion Ledger",
          titleUr: "شوال تعلیمی سال تبدیلی اور ترقی ریکارڈ",
          portals: ["admin"],
          plainSummary: "Automates the annual post-Ramadan Shawwal transition: promotes passing students to the next Darjah, archives graduates, and resets fee schedules cleanly.",
          dbRule: "RosarioSIS-inspired Atomic Shawwal Rollover with dry-run preview and point-in-time snapshot",
          fields: [
            { col: "id", label: "Rollover Run ID", type: "UUIDv7", req: true, sample: "0194f1a3-6010-7000-8018-000000000004", rule: "Audit anchor for every annual year-end promotion" },
            { col: "from_hijri_year", label: "Closing Year", type: "VARCHAR(16)", req: true, sample: "1446-1447", rule: "Year being sealed into read-only archive" },
            { col: "to_hijri_year", label: "New Academic Year", type: "VARCHAR(16)", req: true, sample: "1447-1448", rule: "New Shawwal session opening for attendance and fees" },
            { col: "students_promoted", label: "Students Promoted", type: "INTEGER", req: true, sample: "412", rule: "Count of passing students advanced to next class" },
            { col: "clearance_blocked", label: "Pending Clearance Count", type: "INTEGER", req: true, sample: "9", rule: "Students held due to unreturned books or hostel keys" },
            { col: "run_status", label: "Execution State", type: "ENUM", req: true, sample: "committed", rule: "dry_run, committed, rolled_back" }
          ],
          sqlPreview: "CREATE TABLE academic_year_rollover (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  from_hijri_year VARCHAR(16) NOT NULL,\n  to_hijri_year VARCHAR(16) NOT NULL,\n  students_promoted INTEGER NOT NULL DEFAULT 0,\n  clearance_blocked INTEGER NOT NULL DEFAULT 0,\n  run_status TEXT NOT NULL DEFAULT 'dry_run',\n  executed_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        }
      ]
    },

    /* ======================================================================
       DOMAIN 4: SHARIAH FINANCE, ZAKAT & SAFEER (5 TABLES)
       ====================================================================== */
    {
      id: "finance",
      name: "Shariah Finance, Zakat & Safeer",
      nameUr: "شرعی مالیات، زکوٰۃ اور سفیر",
      color: "#B7791F",
      summary: "Enforces strict Shariah fund segregation between Zakat (Tamleek), Sadaqah/Waqf, tuition fees, Safeer field collections, and student prepaid canteen balances.",
      tables: [
        {
          table: "fee_invoices_ledgers",
          title: "Monthly Fee Invoices, Discounts & Auto-Receipts",
          titleUr: "ماہانہ فیس بل، رعایت اور خودکار رسیدیں",
          portals: ["admin", "parent"],
          plainSummary: "Generates family tuition and hostel fee slips with live bilingual preview before sending, supports sibling discounts, and auto-matches bank transfers.",
          dbRule: "Append-only double-entry ledger + Invoice Ninja preview-before-send + Automated Bank Matching Rules",
          fields: [
            { col: "id", label: "Invoice ID", type: "UUIDv7", req: true, sample: "0194f1a4-1010-7000-8019-000000003109", rule: "Immutable billing record linked to payment receipts" },
            { col: "student_id", label: "Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000105", rule: "Billed student (or consolidated family statement)" },
            { col: "billing_month", label: "Fee Month", type: "VARCHAR(16)", req: true, sample: "2026-12", rule: "Supports Gregorian or Hijri monthly fee cycles" },
            { col: "amount_minor", label: "Net Payable (Paise/Cents)", type: "BIGINT", req: true, sample: "150000", rule: "Stored in integer minor units to prevent floating-point errors" },
            { col: "payment_status", label: "Status", type: "ENUM", req: true, sample: "paid", rule: "draft_preview, sent, partial, paid, waived_scholarship" },
            { col: "bank_ref_matched", label: "Bank UTR / Match Rule", type: "VARCHAR(64)", req: false, sample: "UTR436219088712", rule: "Auto-reconciled via UPI/NEFT bank statement rule engine" }
          ],
          sqlPreview: "CREATE TABLE fee_invoices_ledgers (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  billing_month VARCHAR(16) NOT NULL,\n  amount_minor BIGINT NOT NULL CHECK (amount_minor >= 0),\n  payment_status TEXT NOT NULL DEFAULT 'draft_preview',\n  bank_ref_matched VARCHAR(64),\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        },
        {
          table: "zakat_tamleek_firewall",
          title: "Zakat Fund Ledger & Shariah Tamleek Compliance",
          titleUr: "زکوٰۃ فنڈ اور شرعی تملیک فائر وال",
          portals: ["admin"],
          plainSummary: "Physically separates Zakat from general funds, requires Mufti-approved Tamleek (ownership transfer) proof, and blocks Sayyid/Hashimi or building expenses.",
          dbRule: "DB TRIGGER hard-blocks Zakat payout if student.is_sayyid_hashimi = TRUE or expense_head IN ('construction','salary','electricity')",
          fields: [
            { col: "id", label: "Zakat Entry ID", type: "UUIDv7", req: true, sample: "0194f1a4-2010-7000-8020-000000000410", rule: "Strict append-only Shariah audit log (UPDATE/DELETE blocked)" },
            { col: "entry_direction", label: "Inflow / Tamleek Payout", type: "ENUM", req: true, sample: "tamleek_disbursement", rule: "donor_receipt or tamleek_disbursement only" },
            { col: "beneficiary_student_id", label: "Mustahiq Student", type: "UUIDv7", req: false, sample: "0194f1a1-1010-7000-8003-000000000188", rule: "Trigger verifies non-Sayyid + verified poverty assessment" },
            { col: "amount_minor", label: "Amount (Minor Units)", type: "BIGINT", req: true, sample: "250000", rule: "Tracked separately from Lillah/Waqf bank accounts" },
            { col: "tamleek_signed_url", label: "Signed Tamleek Voucher", type: "TEXT", req: false, sample: "s3://zakat-vault/1447/tmk-0410.pdf", rule: "Mandatory thumbprint or guardian signature proof of ownership" },
            { col: "mufti_approved_by", label: "Approving Mufti ID", type: "UUIDv7", req: true, sample: "0194f1a0-9100-7000-8002-000000000002", rule: "Shariah sign-off required before disbursement releases" }
          ],
          sqlPreview: "CREATE TABLE zakat_tamleek_firewall (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  entry_direction TEXT NOT NULL CHECK (entry_direction IN ('donor_receipt','tamleek_disbursement')),\n  beneficiary_student_id UUID REFERENCES students_enrollment(id),\n  amount_minor BIGINT NOT NULL CHECK (amount_minor > 0),\n  tamleek_signed_url TEXT,\n  mufti_approved_by UUID NOT NULL REFERENCES users_staff_profiles(id),\n  recorded_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        },
        {
          table: "sadaqah_waqf_funds",
          title: "Sadaqah, Lillah & Waqf Restricted Fund Accounts",
          titleUr: "صدقہ، للہ اور وقف فنڈز کا علیحدہ کھاتہ",
          portals: ["admin"],
          plainSummary: "Keeps donor-designated funds (Masjid construction, Matbakh food, Qurbani hides, or teacher salaries) locked to the exact Niyyah chosen by the donor.",
          dbRule: "Purpose-locked fund buckets + Automated donor 80G/charity PDF receipts via WhatsApp",
          fields: [
            { col: "id", label: "Fund Transaction ID", type: "UUIDv7", req: true, sample: "0194f1a4-3010-7000-8021-000000000991", rule: "Immutable donation and expense ledger" },
            { col: "fund_bucket", label: "Shariah Fund Head", type: "ENUM", req: true, sample: "matbakh_lillah", rule: "lillah_general, matbakh_lillah, masjid_waqf, qurbani_skins, library_waqf" },
            { col: "donor_name", label: "Donor Name", type: "TEXT", req: true, sample: "Haji Muhammad Salim", rule: "Supports 'Ahl-e-Khair (Anonymous)' when requested" },
            { col: "amount_minor", label: "Amount (Minor Units)", type: "BIGINT", req: true, sample: "1000000", rule: "Positive for receipt, negative for approved spend within same bucket" },
            { col: "receipt_no", label: "Official Receipt No.", type: "VARCHAR(32)", req: true, sample: "LIL-1447-00991", rule: "Sequential gap-free numbering for charity auditors" }
          ],
          sqlPreview: "CREATE TABLE sadaqah_waqf_funds (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  fund_bucket TEXT NOT NULL,\n  donor_name TEXT NOT NULL,\n  amount_minor BIGINT NOT NULL,\n  receipt_no VARCHAR(32) NOT NULL,\n  recorded_at TIMESTAMPTZ NOT NULL DEFAULT now(),\n  UNIQUE (tenant_id, receipt_no)\n);"
        },
        {
          table: "safeer_collections",
          title: "Safeer Field Receipts, Geo-Tag & Anti-Fraud Audit",
          titleUr: "سفیر فیلڈ وصولی، لوکیشن اور احتساب ریکارڈ",
          portals: ["safeer", "admin"],
          plainSummary: "Equips traveling Jamia fundraisers (Safeers) with offline digital receipt books that instantly WhatsApp donors and stop cash tampering or missing stubs.",
          dbRule: "Sequential offline receipt block + Instant donor WhatsApp confirmation + Cash handover reconciliation lock",
          fields: [
            { col: "id", label: "Collection ID", type: "UUIDv7", req: true, sample: "0194f1a4-4010-7000-8022-000000001420", rule: "Signed on Safeer phone even without mobile internet" },
            { col: "safeer_id", label: "Safeer Staff ID", type: "UUIDv7", req: true, sample: "0194f1a0-9100-7000-8002-000000000031", rule: "Tracks running cash-in-hand limit per Safeer" },
            { col: "donor_phone_e164", label: "Donor WhatsApp", type: "VARCHAR(20)", req: true, sample: "+919820055443", rule: "Receives instant verified receipt directly from Jamia server" },
            { col: "fund_type", label: "Zakat or Lillah", type: "ENUM", req: true, sample: "zakat", rule: "Auto-routes into zakat_tamleek_firewall or sadaqah_waqf_funds on deposit" },
            { col: "amount_minor", label: "Collected Amount", type: "BIGINT", req: true, sample: "500000", rule: "Cannot be edited after issue; cancellation requires Nazim OTP" },
            { col: "gps_city_stamp", label: "GPS / City Proof", type: "VARCHAR(64)", req: false, sample: "17.3850,78.4867 (Hyderabad)", rule: "Verifies field route during Ramadan fundraising drives" },
            { col: "deposited_status", label: "Treasury Handover", type: "ENUM", req: true, sample: "verified_at_treasury", rule: "cash_with_safeer, bank_deposited, verified_at_treasury" }
          ],
          sqlPreview: "CREATE TABLE safeer_collections (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  safeer_id UUID NOT NULL REFERENCES users_staff_profiles(id),\n  donor_phone_e164 VARCHAR(20) NOT NULL,\n  fund_type TEXT NOT NULL CHECK (fund_type IN ('zakat','lillah','sadaqah_fitr')),\n  amount_minor BIGINT NOT NULL CHECK (amount_minor > 0),\n  gps_city_stamp VARCHAR(64),\n  deposited_status TEXT NOT NULL DEFAULT 'cash_with_safeer'\n);"
        },
        {
          table: "canteen_prepaid_wallets",
          title: "Hostel Student Prepaid Pocket-Money & Canteen Wallet",
          titleUr: "دارالاقامہ طالب علم جیب خرچ اور کینٹین کھاتہ",
          portals: ["admin", "parent", "hostel"],
          plainSummary: "Lets parents deposit monthly pocket money digitally so hostel children buy books, stationery, or snacks via QR card without carrying loose cash.",
          dbRule: "RosarioSIS Prepaid Balance pattern + Parent daily spend cap + Zero overdraft constraint",
          fields: [
            { col: "id", label: "Wallet Txn ID", type: "UUIDv7", req: true, sample: "0194f1a4-5010-7000-8023-000000005102", rule: "Tracks every top-up and canteen/stationery purchase" },
            { col: "student_id", label: "Hostel Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000105", rule: "Tapped via Rs. 30 student QR/NFC card at canteen" },
            { col: "txn_type", label: "Top-Up or Purchase", type: "ENUM", req: true, sample: "canteen_debit", rule: "parent_topup, canteen_debit, stationery_debit, refund" },
            { col: "amount_minor", label: "Transaction Amount", type: "BIGINT", req: true, sample: "4500", rule: "Blocked if balance would drop below 0 or exceed daily cap" },
            { col: "running_balance_minor", label: "Remaining Balance", type: "BIGINT", req: true, sample: "35500", rule: "Visible live to parents in their app" }
          ],
          sqlPreview: "CREATE TABLE canteen_prepaid_wallets (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  txn_type TEXT NOT NULL,\n  amount_minor BIGINT NOT NULL,\n  running_balance_minor BIGINT NOT NULL CHECK (running_balance_minor >= 0),\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        }
      ]
    },

    /* ======================================================================
       DOMAIN 5: HOSTEL, SICK-BAY & MATBAKH (3 TABLES)
       ====================================================================== */
    {
      id: "hostel",
      name: "Hostel, Sick-Bay & Matbakh",
      nameUr: "دارالاقامہ، ڈسپنسری اور مطبخ",
      color: "#9A3412",
      summary: "Protects residential boarding students with live bed allocation, emergency fire muster roll-call, dispensary health records, and transparent Matbakh kitchen stock.",
      tables: [
        {
          table: "hostel_rooms_muster",
          title: "Dormitory Bed Allocation, Leave Pass & Fire Muster",
          titleUr: "دارالاقامہ کمرہ، رخصت پرچی اور ایمرجنسی گنتی",
          portals: ["admin", "hostel", "parent"],
          plainSummary: "Assigns every boarding student a room and bed, tracks parent-verified home leave passes (Rukhsat), and runs 60-second emergency night muster counts.",
          dbRule: "One-tap Night & Fire Muster count + Parent OTP gate pass verification before student leaves campus",
          fields: [
            { col: "id", label: "Hostel Record ID", type: "UUIDv7", req: true, sample: "0194f1a5-1010-7000-8024-000000000301", rule: "Tracks bed assignment and live on-campus presence" },
            { col: "student_id", label: "Boarding Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000105", rule: "Must be accounted for in every nightly Isha roll call" },
            { col: "room_bed_code", label: "Room & Bed", type: "VARCHAR(32)", req: true, sample: "DAR-2-R14-B03", rule: "Building, room, and bed number" },
            { col: "presence_state", label: "Live Campus State", type: "ENUM", req: true, sample: "in_hostel", rule: "in_hostel, approved_home_leave, sickbay, overdue_return" },
            { col: "leave_return_due", label: "Expected Return Time", type: "TIMESTAMPTZ", req: false, sample: "2027-01-03T18:00:00Z", rule: "Auto-alerts Warden and Parent if child is late returning" },
            { col: "last_muster_at", label: "Last Roll-Call Time", type: "TIMESTAMPTZ", req: true, sample: "2026-12-27T21:30:00Z", rule: "Used during fire drills or nightly Isha headcount" }
          ],
          sqlPreview: "CREATE TABLE hostel_rooms_muster (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  room_bed_code VARCHAR(32) NOT NULL,\n  presence_state TEXT NOT NULL DEFAULT 'in_hostel',\n  leave_return_due TIMESTAMPTZ,\n  last_muster_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        },
        {
          table: "sickbay_medical_logs",
          title: "Dispensary Visits, Medicines & Parent Alerts",
          titleUr: "ڈسپنسری معائنہ، دوا اور والدین کو اطلاع",
          portals: ["hostel", "admin", "parent"],
          plainSummary: "Logs fever checks, doctor referrals, food allergies, and medicines given in the Jamia sick-bay while automatically informing worried parents.",
          dbRule: "Allergy banner alert + Instant parent WhatsApp update for fever >101F or hospital referral",
          fields: [
            { col: "id", label: "Medical Visit ID", type: "UUIDv7", req: true, sample: "0194f1a5-2010-7000-8025-000000000119", rule: "Chronological health history for residential child" },
            { col: "student_id", label: "Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000105", rule: "Displays allergy warnings immediately on open" },
            { col: "symptom_summary", label: "Symptoms / Temperature", type: "TEXT", req: true, sample: "Mild fever 100.4F, seasonal cough", rule: "Plain language note recorded by Warden or Doctor" },
            { col: "medicine_given", label: "Treatment / Medicine", type: "TEXT", req: true, sample: "Paracetamol 500mg + warm water rest", rule: "Prevents accidental double-dosing across shifts" },
            { col: "severity_level", label: "Severity", type: "ENUM", req: true, sample: "monitor_sickbay", rule: "minor_return_class, monitor_sickbay, doctor_visit, hospital_urgent" },
            { col: "parent_notified", label: "Parent Informed", type: "BOOLEAN", req: true, sample: "true", rule: "Mandatory TRUE for monitor_sickbay and above" }
          ],
          sqlPreview: "CREATE TABLE sickbay_medical_logs (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID NOT NULL REFERENCES students_enrollment(id),\n  symptom_summary TEXT NOT NULL,\n  medicine_given TEXT NOT NULL,\n  severity_level TEXT NOT NULL,\n  parent_notified BOOLEAN NOT NULL DEFAULT FALSE,\n  visited_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        },
        {
          table: "matbakh_kitchen_stock",
          title: "Matbakh Ration Stock, Daily Meal Count & Wastage",
          titleUr: "مطبخ راشن اسٹاک، یومیہ خوراک اور بچت ریکارڈ",
          portals: ["hostel", "admin"],
          plainSummary: "Connects live hostel headcount to kitchen cooking quantities so rice, flour, and meat are never wasted or pilfered, and Zakat-funded meals are counted accurately.",
          dbRule: "Auto-pulls live headcount from hostel_rooms_muster + Low-stock alert + Donor ration receipt tagging",
          fields: [
            { col: "id", label: "Matbakh Entry ID", type: "UUIDv7", req: true, sample: "0194f1a5-3010-7000-8026-000000000845", rule: "Tracks daily stock in, stock out, and meals served" },
            { col: "item_name_ur", label: "Ration Item", type: "TEXT", req: true, sample: "چاول سونا مسوری (کلوگرام)", rule: "Standardized kitchen inventory item" },
            { col: "txn_kind", label: "Movement Type", type: "ENUM", req: true, sample: "daily_cook_issue", rule: "purchase_in, donor_gift_in, daily_cook_issue, wastage_audit" },
            { col: "quantity_kg_l", label: "Quantity (Kg / Litre)", type: "NUMERIC(8,2)", req: true, sample: "42.50", rule: "Compared against standard per-student gram formula" },
            { col: "students_fed_count", label: "Live Headcount Fed", type: "INTEGER", req: true, sample: "340", rule: "Auto-filled from hostel_rooms_muster in_hostel count" },
            { col: "fund_source", label: "Funding Bucket", type: "ENUM", req: true, sample: "matbakh_lillah", rule: "Separates Zakat-Tamleek boarders from general Lillah kitchen" }
          ],
          sqlPreview: "CREATE TABLE matbakh_kitchen_stock (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  item_name_ur TEXT NOT NULL,\n  txn_kind TEXT NOT NULL,\n  quantity_kg_l NUMERIC(8,2) NOT NULL,\n  students_fed_count INTEGER NOT NULL DEFAULT 0,\n  fund_source TEXT NOT NULL,\n  logged_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);"
        }
      ]
    },

    /* ======================================================================
       DOMAIN 6: SAFEGUARDING, EWS & OFFLINE SYNC (2 TABLES)
       ====================================================================== */
    {
      id: "safety",
      name: "Safeguarding, EWS & Offline Sync",
      nameUr: "تحفظ، خطرے کی گھنٹی اور آف لائن سنک",
      color: "#4C1D95",
      summary: "Protects children with smart car-line pickup, dropout Early Warning Signals (EWS), portal polls, and bulletproof offline PowerSync + WhatsApp delivery queues.",
      tables: [
        {
          table: "safeguarding_ews_alerts",
          title: "Child Safety, Car-Line Pickup & Early Warning Alerts",
          titleUr: "بچوں کا تحفظ، پک اپ گیٹ اور خطرے کی گھنٹی",
          portals: ["admin", "ustad", "parent"],
          plainSummary: "Combines child safeguarding incident tracking, MadrasahSync-style 'I'm Here' car-line pickup queues, and Early Warning alerts when a student risks dropping out.",
          dbRule: "EWS auto-triggers on 3 unexcused absences or 2-week Hifz stall + Geofenced Car-Line parent verification",
          fields: [
            { col: "id", label: "Alert / Gate ID", type: "UUIDv7", req: true, sample: "0194f1a6-1010-7000-8027-000000000512", rule: "Audited log for child safety and retention intervention" },
            { col: "student_id", label: "Student", type: "UUIDv7", req: true, sample: "0194f1a1-1010-7000-8003-000000000105", rule: "Child being picked up or flagged for supportive follow-up" },
            { col: "alert_category", label: "Category", type: "ENUM", req: true, sample: "ews_hifz_stall", rule: "carline_im_here, ews_absence_streak, ews_hifz_stall, safeguarding_concern, portal_poll" },
            { col: "severity_band", label: "Priority Level", type: "ENUM", req: true, sample: "amber_followup", rule: "info_gate, amber_followup, red_nazim_urgent" },
            { col: "action_note", label: "Resolution / Pickup Note", type: "TEXT", req: true, sample: "Father arrived at Gate 2; verified via pickup code 4821", rule: "Timestamped accountability note" },
            { col: "resolved_at", label: "Closed Timestamp", type: "TIMESTAMPTZ", req: false, sample: "2026-12-28T12:18:00Z", rule: "Remains pinned on Nazim dashboard until closed" }
          ],
          sqlPreview: "CREATE TABLE safeguarding_ews_alerts (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  student_id UUID REFERENCES students_enrollment(id),\n  alert_category TEXT NOT NULL,\n  severity_band TEXT NOT NULL,\n  action_note TEXT NOT NULL,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),\n  resolved_at TIMESTAMPTZ\n);"
        },
        {
          table: "sync_whatsapp_outbox",
          title: "Offline PowerSync Queue, 5-Min Undo & WhatsApp Delivery",
          titleUr: "آف لائن سنک، ۵ منٹ انڈو اور واٹس ایپ قطار",
          portals: ["admin", "ustad", "parent"],
          plainSummary: "Guarantees zero lost records during power cuts or poor Masjid Wi-Fi, holds parent messages for the 5-minute Undo window, and retries failed WhatsApp messages.",
          dbRule: "PowerSync SQLite WAL sync + HifzTracker Delivery Queue with exponential backoff + Idempotency key",
          fields: [
            { col: "id", label: "Outbox Job ID", type: "UUIDv7", req: true, sample: "0194f1a6-2010-7000-8028-000000009940", rule: "Idempotent delivery key prevents duplicate WhatsApp messages" },
            { col: "channel_type", label: "Channel", type: "ENUM", req: true, sample: "whatsapp_cloud", rule: "whatsapp_cloud, fcm_push, sms_fallback, powersync_wal" },
            { col: "recipient_e164", label: "Destination Phone", type: "VARCHAR(20)", req: true, sample: "+919000112233", rule: "Guardian or staff WhatsApp number" },
            { col: "template_key", label: "Message Template", type: "VARCHAR(48)", req: true, sample: "daily_hifz_slip_ur", rule: "Approved bilingual Meta WhatsApp template" },
            { col: "send_after_utc", label: "Undo Release Time", type: "TIMESTAMPTZ", req: true, sample: "2026-12-28T07:35:00Z", rule: "Can be cancelled cleanly within 5-10 min grace window" },
            { col: "delivery_state", label: "Queue Status", type: "ENUM", req: true, sample: "delivered", rule: "pending_grace, queued, sent, delivered, cancelled_undo, failed_retry" }
          ],
          sqlPreview: "CREATE TABLE sync_whatsapp_outbox (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL REFERENCES tenants_branches(id),\n  channel_type TEXT NOT NULL,\n  recipient_e164 VARCHAR(20) NOT NULL,\n  template_key VARCHAR(48) NOT NULL,\n  payload_json JSONB NOT NULL,\n  send_after_utc TIMESTAMPTZ NOT NULL,\n  delivery_state TEXT NOT NULL DEFAULT 'pending_grace'\n);"
        }
      ]
    }
  ],

  /* ==========================================================================
     20-DAY AI-ACCELERATED BUILD ROADMAP (5 SPRINTS)
     ========================================================================== */
  roadmap20Days: [
    {
      id: "gate-0",
      badge: "GATE 0",
      days: "Days 1-2",
      title: "Leadership Sign-Off & Design Lock",
      titleUr: "قیادت کی منظوری اور ڈیزائن حتمی شکل",
      goal: "Lock Shariah rules, Purdah policies, 15-line Mushaf standards, and pilot Jamia data before writing production code.",
      tracks: [
        { track: "Shariah & Purdah Lock", work: "Review Zakat Tamleek trigger rules, Sayyid/Hashimi block, and Banaat column-masking rules with Mufti Faisal." },
        { track: "Operations & Safeer Lock", work: "Confirm daily Hifz 4-minute swipe flow, Matbakh ration units, and Safeer receipt anti-fraud limits with Saleem Bhai & Ziya Bhai." },
        { track: "Pilot Data Template", work: "Prepare clean Excel migration sheets (students, Ustads, classes) and verify Nastaleeq & AlQuran Neo typography on low-end Android phones." }
      ],
      checklist: [
        { id: "g0-1", text: "Shariah sign-off on Zakat Tamleek firewall & Sayyid auto-block", owner: "Mufti Faisal" },
        { id: "g0-2", text: "Purdah access matrix approved for Baneen & Banaat wings", owner: "Mufti Faisal & Nazim" },
        { id: "g0-3", text: "Pilot branch roster, fee slabs, and Safeer rules finalized", owner: "Saleem Bhai & Ziya Bhai" },
        { id: "g0-4", text: "28-table PostgreSQL schema & UI wireframes frozen", owner: "Lead Engineer" }
      ]
    },
    {
      id: "sprint-1",
      badge: "SPRINT 1",
      days: "Days 3-8",
      title: "Core 4 Portals, 28-Table RLS, Purdah Views & Offline Sync",
      titleUr: "بنیادی ۴ پورٹلز، ۲۸ ٹیبلز، پردہ تحفظ اور آف لائن سنک",
      goal: "Stand up the full multi-branch foundation: PostgreSQL 16 RLS, PowerSync offline SQLite, true EN/UR RTL UI, and the 4 core portals.",
      tracks: [
        { track: "Database & Purdah RLS", work: "Deploy all 28 tables with UUIDv7 keys, tenant RLS policies, SECURITY BARRIER Purdah views, and night-verify Object-Lock backups." },
        { track: "Flutter Offline Core", work: "Build lightweight (<55 MB RAM, <450 ms cold start) Flutter shell with PowerSync SQLite WAL, SQLCipher encryption, and Android 15 Edge-to-Edge SafeArea." },
        { track: "4 Role Portals & Bilingual RTL", work: "Deliver Ustad, Parent, Admin, and Safeer logins with authentic Urdu/English RTL switching, Excel Migration + Rollback, and Switch-Role-To support mode." }
      ],
      checklist: [
        { id: "s1-1", text: "All 28 PostgreSQL RLS tables + Purdah masking views live and tested", owner: "Backend Track" },
        { id: "s1-2", text: "Offline PowerSync airplane-mode roundtrip verified with zero data loss", owner: "Mobile Track" },
        { id: "s1-3", text: "True EN/UR RTL layout + Nastaleeq line-height tested on Android 11-15", owner: "Frontend Track" },
        { id: "s1-4", text: "Excel bulk import wizard with one-click rollback verified on pilot sheet", owner: "Admin Track" }
      ]
    },
    {
      id: "sprint-2",
      badge: "SPRINT 2",
      days: "Days 9-12",
      title: "4-Min Swipe Hifz, Mushaf Pin, FSRS-6, Urdu Voice & WhatsApp Bot",
      titleUr: "۴ منٹ حفظ سوائپ، مصحف نشان، اردو آواز اور واٹس ایپ بوٹ",
      goal: "Ship the signature classroom experience: 4-minute daily Hifz logging, Mushaf mistake pinning, FSRS-6 retention engine, 64dp Urdu voice dictation, and 2-way WhatsApp.",
      tracks: [
        { track: "4-Min Hifz & Mushaf Pin", work: "Build swipe-to-log Sabaq/Sabqi/Manzil with 1:5:20 ratio guard, AlQuran Neo 15-line tap-to-pin mistakes, Saami peer logs, Take Quiz, and Multi-Qaida tracker." },
        { track: "FSRS-6 & 64dp Urdu Voice", work: "Wire per-Para FSRS-6 forgetting curve recommendations and a large 64dp press-and-hold Urdu Voice-to-Sabaq button for senior Ustads." },
        { track: "2-Way WhatsApp & 5-Min Undo", work: "Launch WhatsApp Cloud API outbox with 5-10 min Undo grace queue, silent backdated edits, Home Screen widgets, and Rs. 30 NFC/QR card scanning." }
      ],
      checklist: [
        { id: "s2-1", text: "Full 20-student Hifz class logged in under 4 minutes in timed Ustad trial", owner: "Mobile Track" },
        { id: "s2-2", text: "Mushaf word-pin saves cleanly and auto-clears after 3 clean recitations", owner: "Hifz Track" },
        { id: "s2-3", text: "64dp Urdu Voice-to-Sabaq accurately parses Para, lines, and grade", owner: "AI/Voice Track" },
        { id: "s2-4", text: "5-min Undo cancels parent WhatsApp cleanly; backdated edit sends zero spam", owner: "Messaging Track" }
      ]
    },
    {
      id: "sprint-3",
      badge: "SPRINT 3",
      days: "Days 13-16",
      title: "Shariah Zakat Firewall, Safeer Anti-Fraud, Hostel Muster & Matbakh",
      titleUr: "شرعی زکوٰۃ فائر وال، سفیر نظام، دارالاقامہ اور مطبخ",
      goal: "Deliver ironclad Shariah finance controls, field fundraiser accountability, and end-to-end residential hostel and kitchen management.",
      tracks: [
        { track: "Shariah Finance & Zakat", work: "Enable Zakat Tamleek firewall triggers, Sayyid/Hashimi hard block, Sadaqah/Waqf buckets, bilingual Invoice Preview, and automated Bank Matching rules." },
        { track: "Safeer Field App", work: "Ship offline Safeer receipt book with sequential numbering, GPS city stamp, instant donor WhatsApp verification, and treasury deposit lock." },
        { track: "Hostel, Sick-Bay & Matbakh", work: "Launch dormitory bed map, 60-second Fire/Night Muster, parent OTP Rukhsat passes, prepaid canteen wallet, dispensary alerts, and live Matbakh ration stock." }
      ],
      checklist: [
        { id: "s3-1", text: "Database trigger rejects Zakat payout to Sayyid student or electricity bill", owner: "Shariah QA" },
        { id: "s3-2", text: "Offline Safeer receipt syncs and triggers instant donor WhatsApp receipt", owner: "Safeer Track" },
        { id: "s3-3", text: "Hostel night muster updates Matbakh cooking headcount automatically", owner: "Hostel Track" },
        { id: "s3-4", text: "Prepaid student canteen wallet blocks overdraft and alerts parent", owner: "Finance Track" }
      ]
    },
    {
      id: "sprint-4",
      badge: "SPRINT 4",
      days: "Days 17-20",
      title: "Dars-e-Nizami, Blind Mumtahin, Kutub Khana, QR Sanads & Go-Live",
      titleUr: "درسِ نظامی، خفیہ ممتحن، کتب خانہ، اسناد اور لانچ",
      goal: "Complete Alimiyyah academic depth, verify zero UI/memory bugs on real Android 15 hardware via ADB, and launch the live pilot.",
      tracks: [
        { track: "Academics & Exams", work: "Deploy Dars-e-Nizami Kitab pacing, GiST clash-free Timetable + RoomFinder + Salah Auto-DND, Blind Mumtahin grading, Anomalous Grades flag, and Shawwal Rollover." },
        { track: "Kutub Khana & OBv3 Sanads", work: "Ship library barcode scanner, 3-Way Clearance Gate (Library + Hostel + Accounts), HarfBuzz RTL PDF generator, and QR-verifiable OBv3 Sanads." },
        { track: "ADB API 35 QA & Go-Live", work: "Run automated ADB checks on Android 15 (zero Edge-to-Edge overlap, zero BiDi flip, <60 MB RAM), Smart Car-Line 'I'm Here' test, and Ustad onboarding." }
      ],
      checklist: [
        { id: "s4-1", text: "Blind Mumtahin hides student names and flags >25% score anomalies", owner: "Academics Track" },
        { id: "s4-2", text: "OBv3 QR Sanad scans cleanly and renders crisp Nastaleeq + AlQuran Neo PDF", owner: "Credentials Track" },
        { id: "s4-3", text: "ADB Android 15 audit passes: 0 overlap, 0 Nastaleeq clipping, <500ms launch", owner: "QA Track" },
        { id: "s4-4", text: "Pilot Jamia live on production + nightly self-verifying backup confirmed", owner: "Launch Team" }
      ]
    }
  ],

  /* ==========================================================================
     6-CARD STEP-BY-STEP BUILD & DEPLOYMENT STACK
     ========================================================================== */
  buildStack: [
    {
      id: "stack-mobile",
      step: "01",
      name: "Mobile App (Ustad, Parent, Safeer)",
      nameUr: "موبائل ایپ (استاذ، والدین، سفیر)",
      layer: "Client Edge",
      stack: "Flutter 3.27 + PowerSync SQLite WAL + SQLCipher + AlQuran Neo Font",
      whyItMatters: "Runs smoothly on Rs. 7,000 Android phones with 100% offline classroom logging, <55 MB RAM usage, zero Android 15 overlap, and authentic Quranic/Nastaleeq typography.",
      setupSteps: [
        "Initialize Flutter with Material 3 SafeArea Edge-to-Edge enforcement and strict Directionality (RTL for Urdu/Arabic, LTR for English).",
        "Bundle PowerSync SDK with SQLite WAL mode + SQLCipher AES-256 encryption so Ustad Hifz logs and Safeer receipts work during power or Wi-Fi outages.",
        "Embed AlQuran Neo v5x1 for 15-line Mushaf pinning and Noto Nastaliq Urdu with 1.9x line-height to prevent diacritic clipping.",
        "Add Android AppWidgetProvider for Home Screen Today-Sabaq/Salah widgets and ZXing/NFC reader for Rs. 30 student smart cards."
      ],
      command: "flutter create maktab_app && flutter pub add powersync sqlite3_flutter_libs mobile_scanner nfc_manager"
    },
    {
      id: "stack-web",
      step: "02",
      name: "Admin Portal & Public Verification Web",
      nameUr: "ایڈمن پورٹل اور عوامی تصدیق ویب",
      layer: "Web & PDF Layer",
      stack: "Next.js 15 / Cloudflare Pages + Tailwind RTL + HarfBuzz WeasyPrint PDF",
      whyItMatters: "Gives Nazims a fast desktop command center for Shawwal rollovers, Excel imports, and finance reports, plus instant QR Sanad verification on any browser.",
      setupSteps: [
        "Scaffold Next.js (App Router) with logical CSS properties (ps-, pe-, ms-, me-) so toggling English and Urdu flips layouts cleanly without BiDi bugs.",
        "Build the public /verify/:hash route for OBv3 QR Sanads and donor receipts with edge caching.",
        "Deploy a dedicated HarfBuzz + Pango/WeasyPrint PDF microservice to generate razor-sharp Nastaleeq report cards, fee slips, and Ijazah Sanads.",
        "Add Live Invoice Preview modal and Excel Import dry-run diff table with one-click batch rollback."
      ],
      command: "npx create-next-app@latest maktab-admin --typescript --tailwind --app"
    },
    {
      id: "stack-backend",
      step: "03",
      name: "Backend API & PostgreSQL 16 RLS Core",
      nameUr: "بیک اینڈ سرور اور پوسٹگریس ڈیٹا بیس",
      layer: "Data & Business Rules",
      stack: "PostgreSQL 16 (RLS + GiST + btree_gist) + NestJS / FastAPI + PowerSync Service",
      whyItMatters: "Enforces Shariah Zakat firewalls, Purdah visibility, and timetable clash prevention directly inside the database so no app bug can ever violate policy.",
      setupSteps: [
        "Enable extensions uuid-ossp, btree_gist, and pgcrypto; run migrations for all 28 tables with tenant_id RLS policies enabled and FORCED.",
        "Install PostgreSQL triggers for Zakat Tamleek (blocking Sayyid beneficiaries and non-Tamleek expense heads) and GiST timetable room/Ustad overlap guards.",
        "Configure PowerSync sync_rules.yaml so each Ustad only downloads their assigned class and Banaat staff never sync Baneen records.",
        "Expose REST/GraphQL endpoints for FSRS-6 calculations, Shawwal rollover dry-run, and Blind Mumtahin grading."
      ],
      command: "psql \"$DATABASE_URL\" -c \"CREATE EXTENSION IF NOT EXISTS btree_gist;\" && npx prisma migrate deploy"
    },
    {
      id: "stack-whatsapp",
      step: "04",
      name: "WhatsApp Cloud API & Urdu Voice Engine",
      nameUr: "واٹس ایپ بوٹ اور اردو آواز انجن",
      layer: "Messaging & AI Voice",
      stack: "Meta WhatsApp Cloud API + Whisper/Gemini Urdu ASR + BullMQ 5-Min Undo Queue",
      whyItMatters: "Reaches 98% of parents without forcing app installs, protects Ustads from typo panic via a 5-minute Undo grace timer, and lets senior Ustads speak Sabaq in natural Urdu.",
      setupSteps: [
        "Register bilingual Meta WhatsApp Business templates (daily Hifz slip, fee reminder, Safeer receipt, car-line alert, sick-bay notice).",
        "Route all notifications through sync_whatsapp_outbox with send_after_utc = now() + 5 minutes; backdated edits set skip_notify = true.",
        "Wire the 64dp Urdu Voice-to-Sabaq button to transcribe short 5-second clips into structured JSON (student, Para, lines, grade) with offline queue fallback.",
        "Enable 2-way WhatsApp webhook replies so parents can type '1' for fee receipt, '2' for today's Hifz slip, or tap 'I'm Here' at pickup."
      ],
      command: "docker compose up -d redis whatsapp-worker voice-asr-gateway"
    },
    {
      id: "stack-security",
      step: "05",
      name: "Security, Purdah Masking & Self-Verifying Backups",
      nameUr: "سیکیورٹی، پردہ تحفظ اور خودکار بیک اپ",
      layer: "Governance & Resilience",
      stack: "PostgreSQL SECURITY BARRIER Views + Cloudflare R2 Object Lock + pgBackRest",
      whyItMatters: "Guarantees Islamic Purdah compliance by design and proves every single night that the Jamia's years of Hifz and Zakat records can actually be restored.",
      setupSteps: [
        "Create SECURITY BARRIER views over students_enrollment and guardians_contacts that redact Banaat photos and female phone numbers for Baneen logins.",
        "Configure pgBackRest WAL archiving + nightly full dumps encrypted with age/KMS to Cloudflare R2 with 30-day WORM Object Lock (ransomware-proof).",
        "Run a nightly automated restore-verification container that restores the latest backup to a temporary DB, runs row-count checksums, and alerts admins on pass/fail.",
        "Enforce immutable audit logging on Switch-Role-To sessions, Zakat disbursements, and Safeer receipt cancellations."
      ],
      command: "pgbackrest --stanza=maktab_prod --type=incr backup && ./scripts/verify_nightly_restore.sh"
    },
    {
      id: "stack-deploy",
      step: "06",
      name: "Local Dev & Cloudflare Pages Deployment",
      nameUr: "لوکل سیٹ اپ اور کلاؤڈ فلیئر ڈپلائمنٹ",
      layer: "DevOps & Hosting",
      stack: "Docker Compose Local + Cloudflare Pages (maktab-plan.pages.dev) + ADB CI",
      whyItMatters: "Lets engineers spin up the full 28-table stack on a laptop in 2 minutes and deploy static/edge updates globally in under 30 seconds.",
      setupSteps: [
        "Run local Postgres 16, PowerSync, and Admin preview with Docker Compose; seed sample Jamia data (Baneen + Banaat + Safeer + Zakat).",
        "Run automated ADB Android 15 emulator tests on every release to verify zero Edge-to-Edge overlap, zero BiDi flips, and <500 ms cold launch.",
        "Deploy the planning blueprint and web portals directly to Cloudflare Pages via Wrangler CLI.",
        "Use Cloudflare Zero Trust + SSL Strict mode for production Jamia admin domains."
      ],
      command: "npx wrangler pages deploy /mnt/mybackup/DEEN/public_html/maktab-plan --project-name=maktab-plan"
    }
  ],

  /* ==========================================================================
     ALL 31 ZERO-GAP COMPETITIVE UPGRADES
     ========================================================================== */
  upgrades31: [
    /* RosarioSIS Live Login Gems (1-7) */
    {
      id: "upg-01",
      domain: "academics",
      title: "Shawwal Academic Year Rollover",
      desc: "One-click post-Ramadan year transition that promotes passing students, archives graduates, and resets term fee ledgers with a dry-run safety preview.",
      source: "RosarioSIS Live Login",
      priority: "Critical"
    },
    {
      id: "upg-02",
      domain: "identity",
      title: "Copy Branch Setup & Policies",
      desc: "Clone classes, fee slabs, Qaida syllabi, and Purdah rules from a main Jamia campus to a new neighborhood Maktab branch in 10 seconds.",
      source: "RosarioSIS Live Login",
      priority: "High"
    },
    {
      id: "upg-03",
      domain: "academics",
      title: "Anomalous Grades Auto-Flag",
      desc: "Automatically highlights sudden >25% score jumps or drops during exam entry so Nazims catch clerical typos or grading mistakes before publishing.",
      source: "RosarioSIS Live Login",
      priority: "High"
    },
    {
      id: "upg-04",
      domain: "academics",
      title: "Teacher Completion Audit Dashboard",
      desc: "Shows the Nazim at a single glance which Ustads have finished today's attendance and Hifz logging by 10:30 AM and who needs a gentle reminder.",
      source: "RosarioSIS Live Login",
      priority: "Critical"
    },
    {
      id: "upg-05",
      domain: "academics",
      title: "One-Click Delete Duplicate Attendance",
      desc: "Database unique guards plus an admin cleanup tool that eliminates accidental double attendance rows caused by substitute teachers or offline sync retries.",
      source: "RosarioSIS Live Login",
      priority: "High"
    },
    {
      id: "upg-06",
      domain: "finance",
      title: "Prepaid Hostel Canteen Balance Wallet",
      desc: "Digital pocket-money balance topped up by parents so hostel students pay at the canteen or bookshop via QR card with daily spending caps and zero cash theft.",
      source: "RosarioSIS Live Login",
      priority: "Enterprise"
    },
    {
      id: "upg-07",
      domain: "safety",
      title: "Parent & Ustad Portal Polls",
      desc: "Run instant bilingual polls (e.g., Ramadan timings, Eid holiday buses, uniform sizes) right inside the portal and WhatsApp with live tallies.",
      source: "RosarioSIS Live Login",
      priority: "High"
    },

    /* Moodle 5.3 Live Login Gems (8-10) */
    {
      id: "upg-08",
      domain: "identity",
      title: "Switch Role To... Safe Support Preview",
      desc: "Lets Nazims or support staff temporarily preview what a Parent or Ustad sees to troubleshoot issues without sharing passwords, while keeping Banaat Purdah locked.",
      source: "Moodle 5.3 Live Login",
      priority: "Enterprise"
    },
    {
      id: "upg-09",
      domain: "hifz",
      title: "Granular AI Placements Toggle",
      desc: "Gives each Jamia clean per-module switches to enable or disable AI features (Urdu Voice-to-Sabaq, FSRS-6 tips, EWS summaries) based on Shariah board preference.",
      source: "Moodle 5.3 Live Login",
      priority: "Enterprise"
    },
    {
      id: "upg-10",
      domain: "hifz",
      title: "Tajweed & Shariah Competency Frameworks",
      desc: "Structured skill rubrics (Makharij, Madd rules, Wudu/Salah practicals, Adab) tracked alongside raw marks so parents see real tarbiyah growth.",
      source: "Moodle 5.3 Live Login",
      priority: "High"
    },

    /* HifzTracker .NET Decompile Gems (11-13) */
    {
      id: "upg-11",
      domain: "safety",
      title: "5-to-10 Minute Notification Undo Grace Timer",
      desc: "Holds outgoing parent WhatsApp/push alerts in NotifyAfterUtc for 5 minutes so an Ustad can fix a wrong student tap before parents get alarmed.",
      source: "HifzTracker .NET Decompile",
      priority: "Critical"
    },
    {
      id: "upg-12",
      domain: "hifz",
      title: "Backdated Silent Edit (No Parent Spam)",
      desc: "When an Ustad enters or corrects yesterday's Hifz or attendance register, the record updates cleanly without blasting confusing old alerts to parents.",
      source: "HifzTracker .NET Decompile",
      priority: "Critical"
    },
    {
      id: "upg-13",
      domain: "safety",
      title: "Retryable Delivery Queue with Dead-Letter Audit",
      desc: "Decouples classroom taps from external network delays, automatically retrying WhatsApp/FCM alerts with idempotency keys so zero slips are lost or duplicated.",
      source: "HifzTracker .NET Decompile",
      priority: "Critical"
    },

    /* BetterUntis Gems (14-16) */
    {
      id: "upg-14",
      domain: "academics",
      title: "Auto-Mute DND During Salah & Class Hours",
      desc: "Optionally silences Ustad and staff phones automatically during Jamaat Salah and scheduled Dars periods, restoring sound right after class ends.",
      source: "BetterUntis",
      priority: "High"
    },
    {
      id: "upg-15",
      domain: "academics",
      title: "Daily Info Center & Substitute Teacher Feed",
      desc: "A clean morning notice board showing room changes, substitute Ustads, visiting scholars, and Hijri holiday announcements without noisy group chats.",
      source: "BetterUntis",
      priority: "High"
    },
    {
      id: "upg-16",
      domain: "academics",
      title: "RoomFinder Free Classroom & Masjid Hall Locator",
      desc: "Instantly lists empty rooms or Masjid corners for extra Dour revision, parent meetings, or guest exams using the live GiST timetable.",
      source: "BetterUntis",
      priority: "Enterprise"
    },

    /* Maktab / Sudoor / QuranRev Gems (17-21) */
    {
      id: "upg-17",
      domain: "hifz",
      title: "Tap-to-Pin Mushaf Word/Ayah Mistakes",
      desc: "Ustads tap the exact word on the 15-line AlQuran Neo Mushaf to tag memory, Harakat, or Tajweed errors; pins auto-clear after 3 clean recitations.",
      source: "Maktab / Sudoor / QuranRev",
      priority: "Critical"
    },
    {
      id: "upg-18",
      domain: "hifz",
      title: "Peer Listener (Saami) Dual-Log Verification",
      desc: "Tracks paired student Manzil listening (Saami) so Ustads know both who recited and which classmate verified the Para before final hearing.",
      source: "Maktab / Sudoor / QuranRev",
      priority: "High"
    },
    {
      id: "upg-19",
      domain: "hifz",
      title: "Take Quiz (Random Ayah Continuation Drill)",
      desc: "Generates instant random Ayah prompts from a student's memorized Paras to test genuine retention and Mutashabihat mastery in 60 seconds.",
      source: "Maktab / Sudoor / QuranRev",
      priority: "High"
    },
    {
      id: "upg-20",
      domain: "hifz",
      title: "Multi-Qaida Curriculum Engine",
      desc: "Pre-loaded syllabus maps for Noorani Qaida, Yassarnal Quran, Baghdadi Qaida, and Madani Qaida so every neighborhood Maktab fits right in.",
      source: "Maktab / Sudoor / QuranRev",
      priority: "High"
    },
    {
      id: "upg-21",
      domain: "identity",
      title: "Free Forever 0-30 Student Community Maktab Tier",
      desc: "Removes the predatory PRO paywall found in competitor apps by giving small Masjid Maktabs (up to 30 children) full offline Hifz and attendance free forever.",
      source: "Maktab / Sudoor / QuranRev",
      priority: "Critical"
    },

    /* QuietByte Gems (22-24) */
    {
      id: "upg-22",
      domain: "identity",
      title: "Excel Bulk Migration Wizard + One-Click Rollback",
      desc: "Onboards a 1,000-student Jamia from legacy Excel registers in minutes with column preview, Urdu validation, and safe batch rollback if anything looks off.",
      source: "QuietByte",
      priority: "Critical"
    },
    {
      id: "upg-23",
      domain: "identity",
      title: "Annual Digital Parent Consent & Safeguarding Renewal",
      desc: "Auto-collects digital parent approval every Shawwal for medical care, hostel rules, pickup guardians, and photo Purdah preferences.",
      source: "QuietByte",
      priority: "High"
    },
    {
      id: "upg-24",
      domain: "safety",
      title: "Nightly Self-Verifying Object-Lock Backups",
      desc: "Backs up encrypted Jamia data to WORM Object-Lock storage and automatically test-restores it every night to prove zero backup corruption.",
      source: "QuietByte",
      priority: "Critical"
    },

    /* Invoice Ninja Gems (25-26) */
    {
      id: "upg-25",
      domain: "finance",
      title: "Live Bilingual Fee Invoice Preview Before Send",
      desc: "Lets accountants preview the exact Urdu/English fee slip with sibling discounts and arrears before clicking Send to hundreds of parents.",
      source: "Invoice Ninja",
      priority: "High"
    },
    {
      id: "upg-26",
      domain: "finance",
      title: "Automated Bank Reconciliation Matching Rules",
      desc: "Matches incoming UPI, NEFT, and bank statement rows to pending family invoices by GR number or parent phone, cutting manual entry by 80%.",
      source: "Invoice Ninja",
      priority: "Enterprise"
    },

    /* MadrasahSync Gem (27) */
    {
      id: "upg-27",
      domain: "safety",
      title: "Smart Car-Line 'I'm Here' Geofenced Pickup Gate",
      desc: "Parents tap 'I'm Here' when nearing the Maktab gate; the classroom screen calls the child in order and logs verified guardian handover cleanly.",
      source: "MadrasahSync",
      priority: "High"
    },

    /* 230-APK DEX Gems (28-29) */
    {
      id: "upg-28",
      domain: "hifz",
      title: "Home Screen Today-Sabaq & Salah Widgets",
      desc: "Glanceable Android/iOS home screen widgets showing a child's daily Sabaq lines, weak Para reminder, and next Jamaat Salah time without opening the app.",
      source: "230-APK DEX Study",
      priority: "High"
    },
    {
      id: "upg-29",
      domain: "identity",
      title: "Rs. 30 Offline NFC / QR Student Smart Cards",
      desc: "Affordable laminated PVC QR/NFC cards that power 1-second attendance, library book issue, hostel canteen wallet, and gate pickup even offline.",
      source: "230-APK DEX Study",
      priority: "Critical"
    },

    /* Signature Shariah & Senior Ustad Upgrades (30-31) */
    {
      id: "upg-30",
      domain: "finance",
      title: "Shariah Zakat Tamleek Firewall & Sayyid Auto-Block",
      desc: "Database-enforced segregation that blocks Zakat from paying construction or utility bills and rejects any payout to Sayyid/Hashimi students automatically.",
      source: "Jamia Shariah Audit",
      priority: "Critical"
    },
    {
      id: "upg-31",
      domain: "hifz",
      title: "64dp Urdu Voice-to-Sabaq Dictation",
      desc: "Oversized thumb-friendly Urdu microphone button so senior Hifz Ustads simply speak 'Abdur Rahman, Para 12, 15 satar, umdah' instead of typing tiny forms.",
      source: "Jamia Classroom Field Study",
      priority: "Critical"
    }
  ],

  /* ==========================================================================
     4 REAL EMPIRICAL COMPETITOR BUGS CAUGHT IN 230-APP ADB STUDY
     ========================================================================== */
  competitorBugs: [
    {
      id: "bug-maktab",
      app: "Maktab (Madrasa Management)",
      packageName: "com.maktab.madrasa",
      severity: "Critical",
      symptom: "BiDi exclamation flip + aggressive PRO paywall lock + single-device local-only storage.",
      evidence: "Live ADB inspection showed mixed RTL/LTR strings flipping punctuation ('!خوش آمدید' rendered backwards), core student limits locked behind paid paywalls, and total data loss if the Ustad's single phone breaks because there is no cloud sync.",
      ourFix: "True Unicode BiDi isolation (bdi/Directionality), Free Forever 0-30 student community Maktab tier, and encrypted PowerSync SQLite-to-PostgreSQL multi-device sync."
    },
    {
      id: "bug-quietbyte",
      app: "QuietByte Madrasa Parent",
      packageName: "com.quietbyte.madrasaparent",
      severity: "High",
      symptom: "Android 15 Edge-to-Edge status bar header overlap + Nastaleeq vertical line clipping.",
      evidence: "Captured live on Android 15 (API 35) emulator: top navigation buttons collided directly underneath the system clock/battery bar, while tight line-height sliced off Urdu Nastaleeq nuqtas and upper diacritics.",
      ourFix: "Mandatory Android 15 SafeArea inset enforcement verified by automated ADB screenshot checks + 1.9x generous Nastaleeq line-height with AlQuran Neo v5x1."
    },
    {
      id: "bug-hifztracker",
      app: "HifzTracker (.NET MAUI Blazor)",
      packageName: "com.hifztracker.app",
      severity: "High",
      symptom: "Heavy 156 MB RAM footprint and 1,042 ms cold start just to show a plain login screen.",
      evidence: "ADB dumpsys meminfo and ActivityTaskManager launch telemetry recorded 156 MB PSS memory and >1 second blank wait on an empty login page, causing sluggish performance on budget 2 GB RAM Ustad phones.",
      ourFix: "Native-compiled Flutter engine with lazy module loading targeting <55 MB RAM and <450 ms cold start on entry-level Android Go hardware."
    },
    {
      id: "bug-locale-illusion",
      app: "205 of 230 Madarsa APKs ('AndroidX Locale Illusion')",
      packageName: "205 / 230 Analyzed DEX Binaries",
      severity: "Critical",
      symptom: "Claim Urdu support in Play Store & AndroidManifest stubs, yet entire app UI remains English-only.",
      evidence: "Automated DEX and resources.arsc analysis of 230 Islamic school APKs proved 205 apps only inherited empty AndroidX/Material values-ur stubs with zero actual Urdu screen strings or RTL layouts.",
      ourFix: "100% first-class dual Urdu + English string catalogs audited in CI, authentic RTL navigation mirroring, and native Urdu voice dictation for classroom use."
    }
  ]
};
