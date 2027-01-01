/* Main Controller for Maktab Plan - Simple Visual Non-Technical Blueprint */
(function () {
  const I18N = {
    en: {
      brandTitle: 'Markazul Quran Was Sunnah - Offline Madrasa Plan',
      brandSub: 'Khanqah Darul Ehsan, Sulibele, Bengaluru 562129 &bull; Est. 2013',
      tabOverview: 'Our Offline Madrasa',
      tabDesigns: 'Try Live Screens',
      tabDatabase: 'Visual Field Designs',
      tabWorkflows: 'How Daily Life Works',
      tabBuild: '20-Day Launch Plan',
      tabResearch: 'Why Ours Is Best',
      heroTitle: 'Built Specifically for Our Physical Campus at Khanqah Darul Ehsan, Sulibele, Bengaluru',
      heroDesc: 'Updated directly from our 9-page Madrasa Introduction Booklet: 34 residential students (14 Hifz, 13 Nazirah & Qaida, 7 Tajweed) + Class 1-10 N.I.O.S. schooling, 10 Shawwal to 18 Ramadan calendar, Darul Iqamah & Matbakh (3 meals + evening fresh fruit), Weekly Anjuman, Dignified Needs Board (Hazrat Thanwi & Hazrat Hardoi ethos), and Phase 2 Alimiyyat/Ifta growth roadmap.',
      ctaFields: 'See Visual Field Designs',
      ctaScreens: 'Try Live Interactive Screens',
      ctaPlan: 'See 20-Day Plan',
      noStudentTitle: '100% Physical Offline Residential Madrasa (ZERO Student Mobile App)',
      noStudentDesc: 'Students live and study in-person at Khanqah Darul Ehsan without mobile phones. Both our operations (physical classrooms, Darul Iqamah, Matbakh, Library, Playground, Watchman/CCTV) AND our software (Offline-First Ustad app that works even when Sulibele mobile signal drops) are designed specifically for our offline campus.',
      fourPortalsHead: 'The 4 Parts of Our System (Click Any Picture to Try It Live)',
      fourPortalsSub: 'Every person only sees their own simple screen - clean, calm, and built for our physical campus.',
      storyHead: '6 Key Pillars of Markazul Quran Was Sunnah (Explained With Pictures)',
      storySub: 'Each picture explains one real part of daily campus life in 3 simple steps.',
      vfHead: 'Visual Field Designs (See How Every Form & Button Actually Looks)',
      vfSub: 'Instead of confusing technical field names, look at the actual visual picture and ready-to-use design tailored to Markazul Quran Was Sunnah.'
    },
    ur: {
      brandTitle: 'مدرسہ مرکز القرآن والسنہ - آف لائن اقامتی پلان',
      brandSub: 'خانقاہ دار الاحسان، سولی بیلے، ہوسکوٹے، بنگلور 562129 &bull; قیام 2013',
      tabOverview: 'ہمارا آف لائن مدرسہ',
      tabDesigns: 'لائیو اسکرین آزمائیں',
      tabDatabase: 'تصویری فیلڈ ڈیزائن',
      tabWorkflows: 'روزمرہ نظام کیسے چلے گا',
      tabBuild: '۲۰ روزہ تیاری کا پلان',
      tabResearch: 'یہ نظام سب سے بہتر کیوں ہے',
      heroTitle: 'خانقاہ دار الاحسان، سولی بیلے (بنگلور) کے ہمارے اقامتی مدرسے کے لیے خاص ڈیزائن',
      heroDesc: 'مدرسہ مرکز القرآن والسنہ کے ۹ صفحات کے تعارفی کتابچے کے عین مطابق: ۳۴ اقامتی طلبہ (۱۴ حفظ، ۱۳ ناظرہ و قاعدہ، ۷ تجوید) اور N.I.O.S دسویں تک عصری تعلیم، ۱۰ شوال تا ۱۸ رمضان تعلیمی سال، دارالاقامہ و مطبخ (تین وقت کھانا اور شام میں تازہ پھل)، ہفتہ وار انجمن، اور حضرت تھانوی و ہردوئی رحمہما اللہ کے اصول کے مطابق باوقار ضروریات بورڈ۔',
      ctaFields: 'تصویری فیلڈ ڈیزائن دیکھیں',
      ctaScreens: 'لائیو اسکرین آزمائیں',
      ctaPlan: '۲۰ دن کا پلان دیکھیں',
      noStudentTitle: 'مکمل آف لائن اقامتی مدرسہ (طلبہ کا کوئی موبائل ایپ نہیں)',
      noStudentDesc: 'طلبہ مدرسے میں بالمشافہ رہ کر بغیر موبائل فون کے تعلیم حاصل کرتے ہیں۔ یہ نظام ہمارے فزیکل کیمپس (دارالاقامہ، مطبخ، لائبریری، کھیل کا میدان، ۲۴ گھنٹے چوکیدار و کیمرے) کے لیے بنایا گیا ہے اور کمزور انٹرنیٹ میں بھی آف لائن کام کرتا ہے۔',
      fourPortalsHead: 'نظام کے ۴ حصے (کسی بھی تصویر پر کلک کر کے آزمائیں)',
      fourPortalsSub: 'ہر فرد کو صرف اپنی ضرورت کی سادہ اور محفوظ اسکرین نظر آتی ہے۔',
      storyHead: 'مرکز القرآن والسنہ کے ۶ بنیادی ستون (آسان تصویروں میں)',
      storySub: 'ہر تصویر میں مدرسے کے روزمرہ نظام کو صرف ۳ آسان مراحل میں سمجھایا گیا ہے۔',
      vfHead: 'تصویری فیلڈ ڈیزائن (ہر فارم اور بٹن اصل میں کیسا دکھے گا)',
      vfSub: 'مشکل کمپیوٹر ناموں کے بجائے مدرسہ مرکز القرآن والسنہ کے لیے تیار کردہ ہر فارم کا صاف ڈیزائن دیکھیں۔'
    }
  };

  const PORTAL_DESIGN_IMG = {
    public: 'assets/designs/01_public_design.jpg',
    admin: 'assets/designs/02_admin_design.jpg',
    ustad: 'assets/designs/03_ustad_design.jpg',
    parent: 'assets/designs/04_parent_design.jpg'
  };

  /* Visual, Non-Technical Field Design Showcase (Pictures + Real Mini Visual Widgets, Zero Code Names!) */
  const VISUAL_FIELD_SECTIONS = [
    {
      id: 'public',
      badge: 'PART 1: PUBLIC WEBSITE (NO LOGIN NEEDED)',
      title: 'Public Home Page, Online Admission & Shariah Donations',
      titleUr: 'پبلک ویب سائٹ، آن لائن داخلہ اور شرعی عطیات',
      img: 'assets/designs/01_public_design.jpg',
      summary: 'Any parent or donor visits the website without creating a password. They can view prayer times, apply for admission, donate to separate Zakat / Lillah / Waqf boxes, or check any paper receipt using its QR code.',
      summaryUr: 'کوئی بھی والدین یا مخیر حضرات بغیر پاس ورڈ کے ویب سائٹ کھول کر اوقاتِ نماز دیکھ سکتے ہیں، آن لائن داخلہ فارم بھر سکتے ہیں، یا اپنی رسید کی تصدیق کر سکتے ہیں۔',
      cards: [
        {
          title: 'Admission Form (Boys & Girls Purdah Switch)',
          titleUr: 'داخلہ فارم (بنین اور بنات پردہ بٹن)',
          desc: 'Parent types child name, birth date, picks Boys or Girls wing, and enters their WhatsApp number. Picking Girls automatically turns on strict Purdah privacy.',
          descUr: 'والدین بچے کا نام، تاریخِ پیدائش اور واٹس ایپ نمبر لکھتے ہیں۔ بنات منتخب کرتے ہی سخت پردہ تحفظ خودکار آن ہو جاتا ہے۔',
          visual: `
            <div style="display:grid;gap:6px;font-size:12px;">
              <div style="border:1px solid #CBD5E1;border-radius:7px;padding:6px 9px;color:#334155;">&#128100; Bilal Ahmad Qasmi</div>
              <div style="display:flex;gap:6px;">
                <span style="flex:1;background:#0B4F3E;color:#fff;text-align:center;padding:5px;border-radius:20px;font-weight:700;">Boys Wing</span>
                <span style="flex:1;background:#F1F5F9;color:#475569;text-align:center;padding:5px;border-radius:20px;font-weight:700;">Girls (Purdah)</span>
              </div>
              <div style="border:1px solid #CBD5E1;border-radius:7px;padding:6px 9px;color:#065F46;background:#ECFDF5;">&#128241; WhatsApp Verified: +91 98765...</div>
            </div>`
        },
        {
          title: 'Dignified Transparent Needs Board (Zero Begging)',
          titleUr: 'باوقار ضروریات بورڈ (بغیر سوال شفاف اعلان)',
          desc: 'Following Hazrat Thanwi & Hazrat Hardoi (RA): no aggressive soliciting. Well-wishers see genuine campus needs (Projector, Printing Machine, Mustahiq Welfare) with separate Zakat/Lillah bank accounts.',
          descUr: 'حضرت تھانویؒ و ہردوئیؒ کے اصول کے مطابق: صرف مدرسے کی حقیقی ضروریات (پروجیکٹر، پرنٹنگ مشین، مستحق طلبہ) شفاف انداز میں پیش کی جاتی ہیں۔',
          visual: `
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;font-size:11.5px;">
              <div style="background:#FFFBEB;border:1.5px solid #C6922E;border-radius:8px;padding:8px 4px;"><b style="color:#784B00;display:block;">Zakat</b><span style="font-size:10px;color:#475569;">Mustahiq A</span></div>
              <div style="background:#ECFDF5;border:1.5px solid #0B4F3E;border-radius:8px;padding:8px 4px;"><b style="color:#0B4F3E;display:block;">Needs List</b><span style="font-size:10px;color:#475569;">Projector/Print</span></div>
              <div style="background:#EFF6FF;border:1.5px solid #1E3A8A;border-radius:8px;padding:8px 4px;"><b style="color:#1E3A8A;display:block;">Future Labs</b><span style="font-size:10px;color:#475569;">Waqf Bank C</span></div>
            </div>`
        },
        {
          title: 'Instant QR Receipt & Certificate Checker',
          titleUr: 'کیو آر رسید اور سند کی فوری تصدیق',
          desc: 'Donors scan the QR code on a paper receipt to confirm their exact Rs. 5,000 reached Jamia safely. Stops collector fraud completely.',
          descUr: 'مخیر حضرات رسید پر موجود کیو آر کوڈ اسکین کر کے فوری تصدیق کر سکتے ہیں کہ پوری رقم جامعہ میں جمع ہوئی ہے۔',
          visual: `
            <div style="background:#ECFDF5;border:1.5px solid #10B981;border-radius:8px;padding:9px;font-size:12px;">
              <div style="font-weight:800;color:#065F46;">&#10004; Authentic Jamia Receipt</div>
              <div style="color:#334155;margin-top:2px;">Rs. 5,000 &bull; Zakat Fund &bull; Bank A Verified</div>
            </div>`
        }
      ]
    },
    {
      id: 'admin',
      badge: 'PART 2: MOHTAMIM & OFFICE DASHBOARD',
      title: 'Mohtamim Command Screen, Zakat Protection & Hostel Kitchen Sync',
      titleUr: 'مہتمم اور دفتر کا مرکزی ڈیش بورڈ، زکوٰۃ تحفظ اور مطبخ',
      img: 'assets/designs/02_admin_design.jpg',
      summary: 'Mufti Sahab and office staff see the whole Jamia on one calm screen: daily attendance, protected Zakat fund, exact hostel headcount, automatic kitchen meal count, and collector cash safety.',
      summaryUr: 'مہتمم صاحب ایک ہی سادہ اسکرین پر روزانہ حاضری، محفوظ زکوٰۃ فنڈ، ہاسٹل طلبہ کی تعداد اور مطبخ کے کھانے کی درست گنتی دیکھ سکتے ہیں۔',
      cards: [
        {
          title: 'Automatic Zakat Protection Shield',
          titleUr: 'خودکار شرعی زکوٰۃ حفاظتی شیلڈ',
          desc: 'Allows Zakat only for eligible non-Sayyid students with signed Tamleek permission. Automatically blocks salaries, bills, and building expenses.',
          descUr: 'زکوٰۃ صرف مستحق غیر سید طلبہ (تملیک کے ساتھ) کے لیے کھلتی ہے۔ تنخواہ یا عمارت کے خرچ پر خودکار پابندی لگ جاتی ہے۔',
          visual: `
            <div style="display:grid;gap:6px;font-size:11.5px;">
              <div style="background:#ECFDF5;color:#065F46;padding:6px 8px;border-radius:7px;font-weight:700;">&#10004; Allowed: Mustahiq Student Food &amp; Books</div>
              <div style="background:#FEF2F2;color:#991B1B;padding:6px 8px;border-radius:7px;font-weight:700;">&#10006; Blocked: Sayyid Student / Salary / Building</div>
            </div>`
        },
        {
          title: '34-Student Darul Iqamah -> 3 Meals + Evening Fruit Sync',
          titleUr: '۳۴ اقامتی طلبہ، ۳ وقت کھانا اور شام میں تازہ پھل',
          desc: 'When any hostel student leaves with parent OTP, the Bawarchi kitchen screen automatically adjusts meals, evening fresh fruit, and weekly Biryani counts. Zero food waste!',
          descUr: 'جب کوئی طالب علم رخصت پر جائے تو باورچی خانے میں ۳ وقت کے کھانے اور شام کے تازہ پھل کی گنتی خودکار درست ہو جاتی ہے۔',
          visual: `
            <div style="display:flex;align-items:center;justify-content:space-between;background:#FFFBEB;border:1px solid #FDE68A;border-radius:8px;padding:9px;font-size:12px;">
              <div><b style="color:#0B4F3E;font-size:15px;">34</b><div style="font-size:10.5px;color:#475569;">Residential Boys</div></div>
              <span style="font-weight:800;color:#784B00;">&rarr;</span>
              <div style="text-align:right;"><b style="color:#784B00;font-size:14px;">3 Meals + Fruit</b><div style="font-size:10.5px;color:#475569;">Auto Bawarchi Sync</div></div>
            </div>`
        },
        {
          title: 'Medical-Duty Ustad, Madrasa Vehicle & 24/7 Watchman',
          titleUr: 'طبی ذمہ دار استاد، مدرسے کی گاڑی اور ۲۴ گھنٹے چوکیدار',
          desc: 'Logs first-aid medicines on campus, Madrasa vehicle trips to nearby Sulibele/Hoskote clinic with instant parent alert, laundry caretaker schedule, and 24/7 Watchman gate log.',
          descUr: 'فوری ادویات، کلینک یا اسپتال لے جانے کے لیے مدرسے کی گاڑی کا ریکارڈ اور چوکیدار کی حاضری محفوظ رہتی ہے۔',
          visual: `
            <div style="background:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px;padding:8px;font-size:11.5px;">
              <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b>Watchman + CCTV: Active</b><span style="color:#045B40;font-weight:800;">34/34 Safe</span></div>
              <div style="color:#475569;font-size:11px;">First-Aid Stock OK &bull; Clinic Vehicle Ready &bull; Laundry Roster OK</div>
            </div>`
        }
      ]
    },
    {
      id: 'ustad',
      badge: 'PART 3: USTAD (TEACHER) MOBILE APP',
      title: 'Elder-Friendly 4-Minute Class Entry, Mushaf Taps & Big Urdu Voice Mic',
      titleUr: 'اساتذہ کے لیے ۴ منٹ حاضری، مصحف پر غلطی کا نشان اور بڑا اردو مائیک',
      img: 'assets/designs/03_ustad_design.jpg',
      summary: 'Built especially for elder Qari Sahabs who dislike typing. Big green/red buttons, tap directly on a Quran word to mark a mistake, speak in Urdu into one giant button, and enjoy a 5-minute Undo safety bar.',
      summaryUr: 'بزرگ قاری صاحبان کے لیے بغیر ٹائپنگ آسان ایپ: بڑے بٹن، قرآن کے لفظ پر ٹچ کر کے غلطی کا نشان، ایک بڑے اردو مائیک سے اندراج، اور ۵ منٹ کی واپسی مہلت۔',
      cards: [
        {
          title: 'Big 1-Tap Morning Attendance Pills',
          titleUr: 'بڑے ایک ٹچ حاضری بٹن',
          desc: 'One tap switches a student between Present (Green) and Absent (Red). Phone automatically silences itself during class and Salah.',
          descUr: 'صرف ایک ٹچ سے حاضر (سبز) یا غیر حاضر (سرخ) لگائیں۔ درس اور نماز کے وقت فون خودکار خاموش ہو جاتا ہے۔',
          visual: `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 0;font-size:12.5px;">
              <b>Bilal Ahmad</b>
              <div style="display:flex;gap:5px;">
                <span style="background:#059669;color:#fff;padding:4px 11px;border-radius:99px;font-weight:800;font-size:11.5px;">&#10004; Present</span>
                <span style="background:#FEE2E2;color:#991B1B;padding:4px 10px;border-radius:99px;font-weight:700;font-size:11.5px;">&#10006; Absent</span>
              </div>
            </div>`
        },
        {
          title: 'Tap Any Quran Word to Mark a Mistake',
          titleUr: 'قرآن کے لفظ پر ٹچ کر کے غلطی نشان زد کریں',
          desc: 'No writing needed! Ustad taps the exact word on the 15-Line Mushaf: Red = Memory slip, Gold = Tajweed, Blue = Hint given.',
          descUr: 'لکھنے کی ضرورت نہیں! استاد مصحف کے عین اس لفظ پر ٹچ کریں: سرخ (یادداشت)، سنہری (تجوید)، نیلا (لقمہ)۔',
          visual: `
            <div class="arabic" style="background:#FFFDF7;border:1.5px solid #FDE68A;border-radius:8px;padding:6px;text-align:center;font-size:21px;">
              تَبٰرَكَ <span style="background:#FEE2E2;border:1px solid #EF4444;border-radius:6px;padding:0 5px;">الَّذِیْ</span> بِیَدِهِ <span style="background:#FEF3C7;border:1px solid #D97706;border-radius:6px;padding:0 5px;">الْمُلْكُ</span>
            </div>`
        },
        {
          title: 'Big Urdu Voice Button + 5-Minute Undo Bar',
          titleUr: 'بڑا اردو آواز بٹن اور ۵ منٹ کی واپسی مہلت',
          desc: 'Hold the big green mic and speak naturally in Urdu. After saving, a 5-minute Undo bar prevents accidental taps from worrying parents.',
          descUr: 'بڑا سبز مائیک دبا کر اردو میں سبق بول دیں۔ محفوظ کرنے کے بعد ۵ منٹ تک غلطی درست کرنے کا Undo بٹن رہتا ہے۔',
          visual: `
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="width:44px;height:44px;border-radius:50%;background:#0B4F3E;border:2.5px solid #E0B04B;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:11px;flex-shrink:0;">MIC</div>
              <div style="background:#0F172A;color:#fff;border-radius:8px;padding:7px 10px;font-size:11px;flex:1;display:flex;justify-content:space-between;align-items:center;">
                <span>Sends in 4:55</span>
                <span style="background:#E0B04B;color:#0F172A;padding:2px 7px;border-radius:5px;font-weight:800;">UNDO</span>
              </div>
            </div>`
        }
      ]
    },
    {
      id: 'parent',
      badge: 'PART 4: PARENT / WALI APP & WHATSAPP',
      title: 'Daily Urdu Voice Summary, 1-2-3-4 WhatsApp Bot & Safe Gate Pass',
      titleUr: 'والدین کے لیے روزانہ اردو آڈیو، آسان واٹس ایپ بوٹ اور محفوظ گیٹ پاس',
      img: 'assets/designs/04_parent_design.jpg',
      summary: 'Works even for parents who cannot read English or do not want to install an app! Parents tap Play to hear today\'s Hifz progress in Urdu, reply 1-2-3-4 on WhatsApp, approve Hostel Leave with a 4-digit code, or request confidential fee waiver.',
      summaryUr: 'جو والدین انگریزی نہ پڑھ سکیں یا ایپ انسٹال نہ کریں ان کے لیے بھی آسان: صرف پلے دبا کر اردو میں بچے کی رپورٹ سنیں یا واٹس ایپ پر ۱، ۲، ۳، ۴ لکھ کر جواب دیں۔',
      cards: [
        {
          title: '1-Tap "Suniye" Urdu Audio Progress Card',
          titleUr: 'ایک ٹچ "سنیے" اردو آڈیو رپورٹ',
          desc: 'Parent taps the big green Play button to listen to their child\'s daily Sabaq, attendance, and home revision tip in clear spoken Urdu.',
          descUr: 'والدین صرف سبز پلے بٹن دبا کر اپنے بچے کا آج کا سبق، حاضری اور گھر کی دہرائی کی ہدایت صاف اردو آواز میں سن لیتے ہیں۔',
          visual: `
            <div style="background:#ECFDF5;border:1.5px solid #A7F3D0;border-radius:8px;padding:8px 10px;display:flex;justify-content:space-between;align-items:center;font-size:12px;">
              <div><b style="color:#065F46;">Bilal: Para 29 (Mumtaz)</b><div style="font-size:10.5px;color:#047857;">Tap to listen in Urdu (0:24)</div></div>
              <span style="background:#0B4F3E;color:#fff;padding:5px 11px;border-radius:99px;font-weight:800;">&#9654; Play</span>
            </div>`
        },
        {
          title: 'Zero-Install WhatsApp 1-2-3-4 Replies',
          titleUr: 'بغیر ایپ انسٹال واٹس ایپ پر ۱-۲-۳-۴ جواب',
          desc: 'Parents simply tap or type 1 (Heard It), 2 (Listen Audio), 3 (Approve Leave), or 4 (Pay Fee). No password or training needed!',
          descUr: 'والدین صرف واٹس ایپ پر ۱ (سن لیا)، ۲ (آڈیو سنیں)، ۳ (رخصت منظوری) یا ۴ (فیس) دبا کر سارا کام کر لیتے ہیں۔',
          visual: `
            <div class="vf-wa-4grid">
              <div style="background:#D9FDD3;border:1px solid #86EFAC;border-radius:7px;padding:6px 2px;"><b>1</b><br/>Confirm</div>
              <div style="background:#D9FDD3;border:1px solid #86EFAC;border-radius:7px;padding:6px 2px;"><b>2</b><br/>Audio</div>
              <div style="background:#D9FDD3;border:1px solid #86EFAC;border-radius:7px;padding:6px 2px;"><b>3</b><br/>Leave</div>
              <div style="background:#D9FDD3;border:1px solid #86EFAC;border-radius:7px;padding:6px 2px;"><b>4</b><br/>Fee UPI</div>
            </div>`
        },
        {
          title: 'Golden Hostel Leave Pass (4-Digit Code + QR)',
          titleUr: 'ہاسٹل رخصت پاس (۴ ہندسوں کا خفیہ کوڈ)',
          desc: 'Gatekeeper scans the pass and checks the parent\'s 4-digit approval code before any hostel child steps outside. Instant safety peace of mind.',
          descUr: 'چوکیدار بچے کو باہر جانے سے پہلے والدین کا ۴ ہندسوں والا خفیہ کوڈ اور کیو آر پاس اسکین کرتا ہے۔ مکمل حفاظت کی ضمانت۔',
          visual: `
            <div style="background:linear-gradient(135deg,#C6922E,#E0B04B);color:#0F172A;border-radius:8px;padding:8px 11px;display:flex;justify-content:space-between;align-items:center;">
              <div><div style="font-size:10px;font-weight:800;text-transform:uppercase;">Hostel Gate Pass</div><b style="font-size:17px;letter-spacing:2px;">&#128274; 4829</b></div>
              <span style="background:#FFFFFF;padding:4px 7px;border-radius:6px;font-size:10.5px;font-weight:800;color:#0B4F3E;">QR READY</span>
            </div>`
        }
      ]
    }
  ];

  const CHECKS_STORAGE_KEY = 'maktab_plan_checks_v1';
  function safeLoadChecks() {
    try {
      if (typeof localStorage === 'undefined' || !localStorage) return new Set();
      const raw = localStorage.getItem(CHECKS_STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return new Set(parsed.filter(x => typeof x === 'string'));
      if (parsed && typeof parsed === 'object' && Array.isArray(parsed.checked)) {
        return new Set(parsed.checked.filter(x => typeof x === 'string'));
      }
    } catch (_) { }
    return new Set();
  }
  function safeSaveChecks(setObj) {
    try {
      if (typeof localStorage === 'undefined' || !localStorage) return false;
      localStorage.setItem(CHECKS_STORAGE_KEY, JSON.stringify([...setObj]));
      return true;
    } catch (_) {
      return false;
    }
  }

  let curLang = 'en';
  let curWfId = null;
  let curWfStep = 0;
  let curVfFilter = 'all';
  let curDbDomain = 'all';
  let curDbPortal = 'all';
  let devDbOpen = false;
  let expandedTables = new Set(['students_enrollment', 'hifz_daily_logs', 'zakat_tamleek_firewall']);
  let checkedItems = safeLoadChecks();

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function humanizeFieldSlug(slug) {
    const map = {
      'hifz_logs.student_id': 'Student Name',
      'hifz_logs.sabaq_surah_ayah': 'Today\'s New Sabaq',
      'hifz_logs.sabqi_grade': 'Recent Revision Grade',
      'hifz_logs.manzil_juz': 'Old Revision Para',
      'hifz_logs.mushaf_mistake_pins': 'Tapped Mushaf Mistakes',
      'hifz_logs.notify_after_utc': '5-Minute Undo Wait Timer',
      'hifz_logs.is_backdated': 'Silent Past Edit Check',
      'fsrs_cards.stability_days': 'Memory Strength Score',
      'fsrs_cards.next_due_date': 'Next Suggested Revision Day',
      'whatsapp_outbox.audio_url': 'Spoken Urdu Audio Summary',
      'whatsapp_outbox.parent_ack_code': 'Parent "Sun Liya" Reply (1)'
    };
    if (map[slug]) return map[slug];
    const last = String(slug || '').split('.').pop();
    return last.replace(/_/g, ' ').replace(/\b\w/g, m => m.toUpperCase());
  }

  function switchTab(tabId) {
    document.querySelectorAll('#mainTabs .tab-btn').forEach(b => {
      const isActive = b.getAttribute('data-tab') === tabId;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + tabId));
    const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function syncStickyHeaderVars() {
    const topbar = document.querySelector('.topbar');
    const nav = document.querySelector('.nav-strip');
    if (topbar) document.documentElement.style.setProperty('--topbar-h', topbar.offsetHeight + 'px');
    if (nav) document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
  }

  function applyLang() {
    const isUr = curLang === 'ur';
    document.documentElement.lang = isUr ? 'ur' : 'en';
    document.documentElement.dir = isUr ? 'rtl' : 'ltr';
    document.body.classList.toggle('lang-ur', isUr);
    const dict = I18N[curLang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) {
        el.innerHTML = dict[k];
        el.classList.toggle('ur-text', isUr);
      }
    });
    const btnLang = document.getElementById('btnLang');
    if (btnLang) {
      btnLang.classList.toggle('active', isUr);
      btnLang.setAttribute('aria-pressed', isUr ? 'true' : 'false');
    }
    renderOverview();
    renderVisualFieldDesigns();
    renderWorkflows();
    renderBuildPlan();
    if (window.MAKTAB_PROTOTYPE) window.MAKTAB_PROTOTYPE.render();
    requestAnimationFrame(syncStickyHeaderVars);
  }

  /* TAB 1: SIMPLE VISUAL OVERVIEW + REAL MARKAZUL QURAN PROFILE */
  function renderOverview() {
    const isUr = curLang === 'ur';
    const profileEl = document.getElementById('madrasaProfileGrid');
    if (profileEl) {
      profileEl.innerHTML = `
        <div class="card" style="border-top:4px solid var(--emerald);">
          <span class="badge-tag em">${isUr ? 'تعارف اور انتظامیہ (قیام 2013)' : 'IDENTITY & SHURA (EST. 2013)'}</span>
          <h3 style="margin:8px 0 6px;font-size:16px;color:var(--emerald-dark);" class="${isUr ? 'urdu' : ''}">${isUr ? 'مدرسہ مرکز القرآن والسنہ (اقامتی کیمپس)' : 'Madrasa Markazul Quran Was Sunnah'}</h3>
          <div style="font-size:12.6px;color:var(--muted);" class="${isUr ? 'urdu' : ''}">
            ${isUr
              ? '<b>بانی و سرپرست:</b> حضرت مولانا سید محمد طلحہ صاحب قاسمی نقشبندی مجددی دامت برکاتہم<br/><b>مرکزی ٹیم:</b> مفتی ابو ہریرہ فیصل صاحب، حاجی یوسف صاحب، مفتی محمد صہیب صاحب، مولانا زبیر احمد صاحب، حضرت مولانا عبدالباسط صاحب، جناب شہباز بھائی<br/><b>پتہ:</b> خانقاہ دار الاحسان، قبا کالونی، گڈپا ہلی، سولی بیلے، ہوسکوٹے، بنگلور 562129'
              : '<b>Patron:</b> Hazrat Maulana Syed Muhammad Talha Sahab Qasmi Naqshbandi Mujaddidi (D.B.)<br/><b>Core Shura:</b> Mufti Abu Hurairah Faisal Sahab, Haji Yusuf Sahab, Mufti Muhammad Suhaib Sahab, Maulana Zubair Ahmad Sahab, Hazrat Maulana Abdul Basit Sahab &amp; Janab Shahbaz Bhai.<br/><b>Campus:</b> Khanqah Darul Ehsan, Quba Colony, Giddappanahalli, Sulibele, Hoskote, Bengaluru 562129.'}
          </div>
        </div>
        <div class="card" style="border-top:4px solid var(--gold);">
          <span class="badge-tag gold">${isUr ? 'موجودہ تعلیمی و اقامتی نظام' : 'CURRENT OFFLINE CAMPUS (34 STUDENTS)'}</span>
          <h3 style="margin:8px 0 6px;font-size:16px;color:var(--emerald-dark);" class="${isUr ? 'urdu' : ''}">${isUr ? 'دینی تعلیم + N.I.O.S دسویں + مکمل اقامتی سہولیات' : 'Deeni + N.I.O.S. Class 1-10 & Physical Facilities'}</h3>
          <div style="font-size:12.6px;color:var(--muted);" class="${isUr ? 'urdu' : ''}">
            ${isUr
              ? '<b>طلبہ (34) + فارغین (~50):</b> ۱۴ حفظ، ۱۳ ناظرہ و نورانی قاعدہ، ۷ تجوید + دسویں تک N.I.O.S اسکولنگ<br/><b>امتحانات:</b> ماہانہ عمومی جائزہ (سینئر استاد) + ششماہی اور سالانہ<br/><b>سہولیات:</b> علیحدہ بستر، ۳ وقت کھانا + شام تازہ پھل + ہفتہ وار بریانی، لائبریری، دھلائی و استری، میڈیکل گاڑی، ۲۴ گھنٹے چوکیدار و کیمرے، ہفتہ وار انجمن، اسپورٹس و سالانہ دورہ۔'
              : '<b>34 Enrolled + ~50 Alumni:</b> 14 Hifz, 13 Nazirah/Qaida, 7 Tajweed + daily Class 1-10 N.I.O.S. modern schooling.<br/><b>Calendar &amp; Exams:</b> 10 Shawwal - 18 Ramadan (11 months); Monthly General Review by Senior Ustad + Half-Yearly &amp; Annual exams.<br/><b>Campus Care:</b> Individual bedding, 3 meals + evening fresh fruit + weekly Biryani, Urdu/English library, laundry caretaker, medical-duty Ustad &amp; vehicle, 24/7 watchman/CCTV, Weekly Anjuman &amp; Sports Day.'}
          </div>
        </div>
        <div class="card" style="border-top:4px solid var(--blue);">
          <span class="badge-tag blue">${isUr ? 'باوقار تعاون اور مستقبل کے منصوبے' : 'DIGNIFIED ETHOS & PHASE 2 VISION'}</span>
          <h3 style="margin:8px 0 6px;font-size:16px;color:var(--emerald-dark);" class="${isUr ? 'urdu' : ''}">${isUr ? 'حضرت تھانویؒ و ہردوئیؒ کا اصول اور اعلیٰ تعلیم کا ہدف' : 'Hazrat Thanwi/Hardoi Ethos & Future Growth'}</h3>
          <div style="font-size:12.6px;color:var(--muted);" class="${isUr ? 'urdu' : ''}">
            ${isUr
              ? '<b>مالی تعاون:</b> بغیر سوال و تکلف صرف ضروریات (پروجیکٹر، پرنٹنگ مشین، مستحق طلبہ) کا شفاف اعلان۔ واٹس ایپ: 7760490593 / 7666341815<br/><b>مستقبل کے منصوبے (فیز ۲):</b> عالمیت مع گریجویشن، افتاء، تخصص فی التفسیر والحدیث، عربی و انگریزی ادب، تقابل ادیان، کمپیوٹر لیب، سائنس لیب اور ریسرچ سینٹر۔'
              : '<b>Voluntary Cooperation (Zero Begging):</b> Simply display genuine campus needs (Projector, Printing Machine, Mustahiq Welfare) for sincere well-wishers via Bank IFSC &amp; WhatsApp (7760490593 / 7666341815).<br/><b>Phase 2 Built-In Ready:</b> Alimiyyat + University Graduation, Ifta, Takhassus fil Tafsir &amp; Hadith, Arabic/English Lit, Comparative Religion, Computer &amp; Science Labs.'}
          </div>
        </div>
      `;
    }

    const portals = window.MAKTAB_PORTALS.portals;
    document.getElementById('overviewPortalsGrid').innerHTML = portals.map(p => `
      <div class="portal-card" role="button" tabindex="0" data-open-portal="${esc(p.id)}">
        <img src="${esc(PORTAL_DESIGN_IMG[p.id] || '')}" alt="${esc(p.name)} Visual Design" class="portal-card-thumb" width="1344" height="756" loading="lazy" decoding="async" />
        <div class="portal-card-inner">
          <div>
            <span class="portal-badge">${esc(p.badge)} &bull; ${p.device === 'web' ? 'Web Screen' : 'Mobile App'}</span>
            <h3 class="${isUr ? 'urdu' : ''}">${esc(isUr ? p.nameUr : p.name)}</h3>
            <div class="${isUr ? 'urdu' : ''}" style="font-size:11.5px;font-weight:700;color:var(--gold-text);margin-bottom:6px;">${esc(isUr ? p.audienceUr : p.audience)}</div>
            <p class="${isUr ? 'urdu' : ''}">${esc(isUr ? p.summaryUr : p.summary)}</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--line);">
            <span class="badge-tag em">${p.screens.length} Live Screens</span>
            <span class="${isUr ? 'urdu' : ''}" style="font-size:12.5px;font-weight:800;color:var(--emerald);">${isUr ? 'آزمائیں' : 'Try Live ->'}</span>
          </div>
        </div>
      </div>
    `).join('');

    const stories = window.MAKTAB_WORKFLOWS.storyCards;
    document.getElementById('overviewStoryGrid').innerHTML = stories.map(st => `
      <article class="story-card">
        <img src="${esc(st.img)}" alt="${esc(st.title)}" class="story-img" width="1344" height="756" loading="lazy" decoding="async" />
        <div class="story-body">
          <span class="story-tag">${esc(st.tag)}</span>
          <h3 class="${isUr ? 'urdu' : ''}">${esc(isUr ? st.titleUr : st.title)}</h3>
          <p style="font-size:13px;color:var(--muted);margin:0 0 6px;" class="${isUr ? 'urdu' : ''}">${esc(isUr ? st.oneLinerUr : st.oneLiner)}</p>
          <ol class="story-steps ${isUr ? 'urdu' : ''}">
            ${(isUr ? st.steps3Ur : st.steps3).map(s => `<li>${esc(s)}</li>`).join('')}
          </ol>
          <div style="margin-top:auto;">
            <button type="button" class="btn btn-outline btn-sm" data-story-jump="${esc(st.jumpTab)}" data-story-portal="${esc(st.jumpPortal || '')}">
              ${isUr ? 'لائیو ڈیزائن دیکھیں' : 'Try This Live ->'}
            </button>
          </div>
        </div>
      </article>
    `).join('');
  }

  /* TAB 3: VISUAL FIELD DESIGNS (PICTURES + ACTUAL FORM MOCKUPS, ZERO JARGON!) */
  function renderVisualFieldDesigns() {
    const isUr = curLang === 'ur';
    const filters = [
      { id: 'all', label: isUr ? 'تمام ۴ حصے' : 'All 4 Portals' },
      { id: 'public', label: isUr ? '۱. پبلک ویب سائٹ' : '1. Public' },
      { id: 'admin', label: isUr ? '۲. مہتمم / دفتر' : '2. Mohtamim' },
      { id: 'ustad', label: isUr ? '۳. استاد ایپ' : '3. Ustad' },
      { id: 'parent', label: isUr ? '۴. والدین / واٹس ایپ' : '4. Parent' }
    ];

    document.getElementById('vfGroupPills').innerHTML = filters.map(f => `
      <button type="button" class="pill-btn ${curVfFilter === f.id ? 'active' : ''}" data-vf-filter="${f.id}">${esc(f.label)}</button>
    `).join('');

    const list = curVfFilter === 'all' ? VISUAL_FIELD_SECTIONS : VISUAL_FIELD_SECTIONS.filter(s => s.id === curVfFilter);

    document.getElementById('visualFieldGallery').innerHTML = list.map(sec => `
      <section class="vf-section">
        <div class="vf-banner-grid">
          <img src="${esc(sec.img)}" alt="${esc(sec.title)}" class="vf-design-photo" width="1344" height="756" loading="lazy" decoding="async" />
          <div>
            <span class="portal-badge">${esc(sec.badge)}</span>
            <h3 style="margin:4px 0 8px;font-size:21px;color:var(--emerald-dark);" class="${isUr ? 'urdu' : ''}">${esc(isUr ? sec.titleUr : sec.title)}</h3>
            <p style="margin:0 0 14px;font-size:14px;color:var(--muted);" class="${isUr ? 'urdu' : ''}">${esc(isUr ? sec.summaryUr : sec.summary)}</p>
            <button type="button" class="btn btn-emerald btn-sm" data-open-portal="${esc(sec.id)}">
              ${isUr ? 'اس اسکرین کو خود کلک کر کے آزمائیں' : 'Try This Portal Interactively ->'}
            </button>
          </div>
        </div>
        <div class="vf-cards-grid">
          ${sec.cards.map(c => `
            <div class="vf-card">
              <div class="vf-visual-box">${c.visual}</div>
              <div class="vf-card-title ${isUr ? 'urdu' : ''}">${esc(isUr ? c.titleUr : c.title)}</div>
              <div class="vf-card-desc ${isUr ? 'urdu' : ''}">${esc(isUr ? c.descUr : c.desc)}</div>
            </div>
          `).join('')}
        </div>
      </section>
    `).join('');
  }

  /* TAB 4: HOW DAILY LIFE WORKS (NON-TECHNICAL WORKFLOWS + ZAKAT TESTER) */
  function renderWorkflows() {
    const isUr = curLang === 'ur';
    const wfs = window.MAKTAB_WORKFLOWS.workflows;
    if (!curWfId) curWfId = wfs[0].id;
    const wf = wfs.find(w => w.id === curWfId) || wfs[0];
    if (curWfStep >= wf.steps.length) curWfStep = 0;

    document.getElementById('wfSelectorPills').innerHTML = wfs.map((w, idx) => `
      <button type="button" class="pill-btn ${w.id === wf.id ? 'active' : ''} ${isUr ? 'urdu' : ''}" data-wf-id="${esc(w.id)}">
        ${idx + 1}. ${esc(isUr ? w.titleUr : w.title)}
      </button>
    `).join('');

    const activeStep = wf.steps[curWfStep];
    document.getElementById('wfStage').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
        <h3 style="margin:0;color:var(--emerald-dark);" class="${isUr ? 'urdu' : ''}">${esc(isUr ? wf.titleUr : wf.title)}</h3>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-outline btn-sm" id="btnWfPrev">&larr; Previous Step</button>
          <button type="button" class="btn btn-emerald btn-sm" id="btnWfNext">Next Step &rarr;</button>
        </div>
      </div>

      <div class="wf-steps-row">
        ${wf.steps.map((s, idx) => `
          <div class="wf-step-card ${idx === curWfStep ? 'active' : ''}" role="button" tabindex="0" aria-pressed="${idx === curWfStep ? 'true' : 'false'}" data-wf-step="${idx}">
            <div class="wf-step-num">${s.stepNum}</div>
            <div style="font-size:11px;font-weight:800;color:var(--gold-text);text-transform:uppercase;">${esc(s.actor)}</div>
            <div class="${isUr ? 'urdu' : ''}" style="font-size:13px;font-weight:800;margin-top:3px;color:var(--ink);">${esc(isUr ? s.titleUr : s.title)}</div>
          </div>
        `).join('')}
      </div>

      <div class="grid-2" style="margin-top:12px;">
        <div class="spec-item" style="background:var(--emerald-soft);border-color:var(--emerald-border);">
          <div class="spec-key">Step ${activeStep.stepNum} in Plain Words (${esc(activeStep.actorBadge)})</div>
          <div class="spec-val ${isUr ? 'urdu' : ''}" style="font-size:14.5px;margin-top:4px;">${esc(isUr ? activeStep.plainWhatUr : activeStep.plainWhat)}</div>
          <div style="margin-top:10px;">
            <div class="spec-key">Information Used in This Step</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
              ${activeStep.fieldsUsed.map(c => `<span class="badge-tag em">${esc(humanizeFieldSlug(c))}</span>`).join('')}
            </div>
          </div>
        </div>
        <div class="spec-item">
          <div class="spec-key">Automatic Safety Rule</div>
          <div class="spec-val" style="margin-bottom:10px;">${esc(activeStep.systemRule)}</div>
          <div class="spec-key" style="color:#92400E;">What Happens Immediately</div>
          <div class="spec-val"><b>${esc(activeStep.outcome)}</b></div>
        </div>
      </div>
    `;
  }

  function updateZakatFirewall() {
    const fund = document.getElementById('fwFund').value;
    const target = document.getElementById('fwTarget').value;
    const isSayyid = document.getElementById('fwSayyid').checked;
    const hasTamleek = document.getElementById('fwTamleek').checked;
    const out = document.getElementById('fwResult');

    let allowed = true;
    let reason = '';

    if (fund === 'zakat' || fund === 'fitrana') {
      if (target === 'ustad_salary') {
        allowed = false;
        reason = 'STOPPED BY SHARIAH LOCK: Zakat or Fitrana money (Bank A) can NEVER pay teacher salaries or electricity bills. Please choose Lillah / General Chanda (Bank B) instead.';
      } else if (target === 'construction') {
        allowed = false;
        reason = 'STOPPED BY SHARIAH LOCK: Zakat cannot be used for building construction because there is no personal ownership (Tamleek). Please use the Building / Waqf Fund (Bank C) or Lillah (Bank B).';
      } else if (isSayyid) {
        allowed = false;
        reason = 'STOPPED BY SHARIAH LOCK: This student is marked Sayyid / Banu Hashim, so Zakat is not permitted. The app will automatically use Lillah Scholarship (Bank B) instead.';
      } else if (!hasTamleek) {
        allowed = false;
        reason = 'STOPPED BY SHARIAH LOCK: No signed Tamleek permission form is on file yet. Please record the guardian\'s signed Tamleek form first.';
      } else {
        allowed = true;
        reason = 'APPROVED (100% Hanafi Shariah Compliant): Zakat payout from Bank A to this eligible Mustahiq student with active Tamleek permission is safe and recorded permanently.';
      }
    } else if (fund === 'waqf') {
      if (target === 'construction') {
        allowed = true;
        reason = 'APPROVED (Waqf Bank C): Classroom or Masjid building construction is allowed from the Building / Waqf fund with office approval.';
      } else {
        allowed = false;
        reason = 'STOPPED (Waqf Rule): Building / Waqf funds are reserved for construction and property upkeep, not routine daily payouts.';
      }
    } else {
      allowed = true;
      reason = 'APPROVED (Lillah Bank B): General Lillah / Chanda safely covers teacher salaries, scholarships (including Sayyid students), kitchen, and daily campus needs.';
    }

    out.className = 'fw-result ' + (allowed ? 'allow' : 'block');
    out.setAttribute('aria-live', allowed ? 'polite' : 'assertive');
    out.textContent = reason;
  }

  /* OPTIONAL DEVELOPER DATABASE REFERENCE (HIDDEN BY DEFAULT!) */
  function renderDatabase() {
    if (!devDbOpen) return;
    const domains = window.MAKTAB_DB.domains;
    const q = (document.getElementById('dbSearch').value || '').trim().toLowerCase();

    document.getElementById('dbDomainPills').innerHTML =
      `<button type="button" class="pill-btn ${curDbDomain === 'all' ? 'active' : ''}" data-db-domain="all">All 6 Domains (28)</button>` +
      domains.map(d => `<button type="button" class="pill-btn ${curDbDomain === d.id ? 'active' : ''}" data-db-domain="${d.id}">${esc(d.name)} (${d.tables.length})</button>`).join('');

    const portals = ['all', 'public', 'admin', 'ustad', 'parent'];
    document.getElementById('dbPortalPills').innerHTML =
      '<span style="font-size:12px;font-weight:800;color:var(--muted);align-self:center;">Filter by Portal:</span>' +
      portals.map(p => `<button type="button" class="screen-btn ${curDbPortal === p ? 'active' : ''}" data-db-portal="${p}">${p === 'all' ? 'All Portals' : p.toUpperCase()}</button>`).join('');

    let matchedTables = [];
    domains.forEach(d => {
      if (curDbDomain !== 'all' && d.id !== curDbDomain) return;
      d.tables.forEach(t => {
        if (curDbPortal !== 'all' && !(t.portals || []).includes(curDbPortal)) return;
        const hay = (
          t.table + ' ' + t.title + ' ' + t.plainSummary + ' ' + t.dbRule + ' ' +
          t.fields.map(f => `${f.col} ${f.label} ${f.type} ${f.sample} ${f.rule}`).join(' ')
        ).toLowerCase();
        if (!q || hay.includes(q)) matchedTables.push({ domain: d, table: t });
      });
    });

    document.getElementById('dbCountBadge').textContent = `${matchedTables.length} Matching Table${matchedTables.length === 1 ? '' : 's'}`;
    const wrap = document.getElementById('dbTablesContainer');
    if (!matchedTables.length) {
      wrap.innerHTML = '<div class="card">No tables matched your search.</div>';
      return;
    }

    wrap.innerHTML = matchedTables.map(({ domain, table: t }) => {
      const open = q.length > 0 || expandedTables.has(t.table);
      return `
        <div class="db-table-card">
          <div class="db-table-head" role="button" tabindex="0" aria-expanded="${open ? 'true' : 'false'}" data-toggle-table="${esc(t.table)}">
            <div>
              <span class="badge-tag em">${esc(domain.name)}</span>
              <span class="code-pill" style="margin-left:6px;">${esc(t.table)}</span>
              <strong style="margin-left:8px;font-size:14.5px;">${esc(t.title)}</strong>
              <div style="font-size:12.5px;color:var(--muted);margin-top:3px;">${esc(t.plainSummary)}</div>
            </div>
            <div style="display:flex;gap:6px;align-items:center;">
              <span class="badge-tag gold">${t.fields.length} Fields ${open ? '&#9650;' : '&#9660;'}</span>
            </div>
          </div>
          ${open ? `
            <div class="db-table-body">
              <div style="overflow-x:auto;">
                <table class="data-table">
                  <thead><tr><th>Field Label</th><th>Column</th><th>Type</th><th>Required</th><th>Sample</th><th>Rule</th></tr></thead>
                  <tbody>
                    ${t.fields.map(f => `
                      <tr>
                        <td><strong>${esc(f.label)}</strong></td>
                        <td class="ltr-keep"><code>${esc(f.col)}</code></td>
                        <td class="ltr-keep"><span class="badge-tag">${esc(f.type)}</span></td>
                        <td>${f.req ? '<span class="badge-tag red">Required</span>' : '<span class="badge-tag">Optional</span>'}</td>
                        <td>${esc(f.sample)}</td>
                        <td>${esc(f.rule)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
              <details style="margin-top:10px;">
                <summary style="cursor:pointer;font-size:12.5px;font-weight:700;color:var(--emerald);">View SQL Schema</summary>
                <pre class="sql-pre">${esc(t.sqlPreview)}</pre>
              </details>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  /* TAB 5: 20-DAY LAUNCH PLAN */
  function renderBuildPlan() {
    const stack = window.MAKTAB_DB.buildStack;
    document.getElementById('buildStackGrid').innerHTML = stack.map(s => `
      <div class="card">
        <span class="badge-tag em">${esc(s.layer)}</span>
        <h3 style="margin:8px 0 6px;font-size:15px;color:var(--emerald-dark);">${esc(s.title)}</h3>
        <p style="margin:0 0 8px;font-size:12.8px;color:var(--muted);">${esc(s.summary)}</p>
        <div class="code-pill" style="font-size:11px;white-space:normal;">${esc(s.tech)}</div>
      </div>
    `).join('');

    const sprints = window.MAKTAB_DB.roadmap20Days;
    let totalChecks = 0, doneChecks = 0;
    sprints.forEach(sp => sp.checklist.forEach(c => { totalChecks++; if (checkedItems.has(c.id)) doneChecks++; }));
    document.getElementById('buildProgressBadge').textContent = `${doneChecks} / ${totalChecks} Tasks Checked`;

    document.getElementById('buildRoadmapContainer').innerHTML = sprints.map(sp => `
      <div class="sprint-card">
        <span class="badge-tag gold">${esc(sp.badge)} &bull; ${esc(sp.days)}</span>
        <h3 style="margin:6px 0 3px;color:var(--emerald-dark);">${esc(sp.title)}</h3>
        <div style="font-size:13.5px;color:var(--muted);margin-bottom:10px;">${esc(sp.goal)}</div>
        <div class="grid-2">
          <div>
            <div style="font-size:11.5px;font-weight:800;color:var(--emerald);text-transform:uppercase;margin-bottom:6px;">What Gets Built in These Days</div>
            ${sp.tracks.map(tr => `
              <div style="background:#F8FAFC;border:1px solid var(--line);border-radius:8px;padding:8px 10px;margin-bottom:6px;font-size:12.8px;">
                <b>${esc(tr.track)}:</b> ${esc(tr.work)}
              </div>
            `).join('')}
          </div>
          <div>
            <div style="font-size:11.5px;font-weight:800;color:#92400E;text-transform:uppercase;margin-bottom:6px;">Approval &amp; Readiness Checklist (Click to Tick)</div>
            ${sp.checklist.map(c => {
              const done = checkedItems.has(c.id);
              return `
                <div class="check-item ${done ? 'done' : ''}" role="checkbox" tabindex="0" aria-checked="${done ? 'true' : 'false'}" data-check-id="${esc(c.id)}">
                  <input type="checkbox" tabindex="-1" aria-hidden="true" ${done ? 'checked' : ''} style="margin-top:3px;pointer-events:none;" />
                  <div style="font-size:12.8px;">
                    <strong>${esc(c.text)}</strong>
                    <div style="font-size:11px;color:var(--muted);">Responsible: ${esc(c.owner)}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `).join('');
  }

  /* TAB 6: WHY OURS IS BEST */
  function renderResearch() {
    const bugs = window.MAKTAB_DB.competitorBugs;
    document.getElementById('competitorBugsGrid').innerHTML = bugs.map(b => `
      <div class="card" style="border-left:4px solid var(--danger);">
        <span class="badge-tag red">MISTAKE IN OTHER APPS WE FIXED</span>
        <h3 style="margin:6px 0 4px;font-size:15px;">${esc(b.app)}</h3>
        <div style="font-size:13px;color:#7F1D1D;margin-bottom:6px;"><b>Problem We Found:</b> ${esc(b.bug)}</div>
        <div style="font-size:13px;color:#065F46;"><b>How Our App Solves It:</b> ${esc(b.fix)}</div>
      </div>
    `).join('');

    const q = (document.getElementById('upgSearch').value || '').trim().toLowerCase();
    const list = window.MAKTAB_DB.upgrades31.filter(u =>
      !q || (`${u.domain} ${u.title} ${u.desc} ${u.source}`).toLowerCase().includes(q)
    );
    document.getElementById('upgradesGrid').innerHTML = list.map((u, idx) => `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span class="badge-tag em">#${idx + 1} &bull; ${esc(u.domain)}</span>
          <span class="badge-tag ${u.priority === 'Critical' ? 'red' : 'gold'}">${esc(u.priority)}</span>
        </div>
        <h3 style="margin:0 0 6px;font-size:14.5px;color:var(--emerald-dark);">${esc(u.title)}</h3>
        <p style="margin:0 0 8px;font-size:12.8px;color:var(--muted);">${esc(u.desc)}</p>
        <div style="font-size:11.5px;color:var(--ink);"><b>Inspired by:</b> ${esc(u.source)}</div>
      </div>
    `).join('');
  }

  function wireGlobalEvents() {
    const tabsWrap = document.getElementById('mainTabs');
    tabsWrap.addEventListener('click', e => {
      const btn = e.target.closest('[data-tab]');
      if (btn) switchTab(btn.getAttribute('data-tab'));
    });
    tabsWrap.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
      const tabs = Array.from(tabsWrap.querySelectorAll('[role="tab"]'));
      const curIdx = tabs.indexOf(document.activeElement);
      if (curIdx < 0) return;
      e.preventDefault();
      const rtl = document.documentElement.dir === 'rtl';
      let nextIdx = curIdx;
      if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      else if (e.key === 'ArrowRight') nextIdx = (curIdx + (rtl ? -1 : 1) + tabs.length) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (curIdx + (rtl ? 1 : -1) + tabs.length) % tabs.length;
      tabs[nextIdx].focus();
      switchTab(tabs[nextIdx].getAttribute('data-tab'));
    });

    document.getElementById('btnToggleDevDb').addEventListener('click', () => {
      devDbOpen = !devDbOpen;
      document.getElementById('devDbSection').style.display = devDbOpen ? 'block' : 'none';
      const toggleBtn = document.getElementById('btnToggleDevDb');
      toggleBtn.setAttribute('aria-expanded', devDbOpen ? 'true' : 'false');
      toggleBtn.textContent = devDbOpen
        ? 'Hide Technical Database & SQL'
        : 'Show Technical Database & SQL (28 Tables)';
      if (devDbOpen) renderDatabase();
    });

    document.body.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const el = e.target && e.target.closest('[data-open-portal], [data-wf-step], [data-toggle-table], [data-check-id]');
      if (!el || /^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) return;
      e.preventDefault();
      el.click();
    });

    document.body.addEventListener('click', e => {
      const jump = e.target.closest('[data-jump-tab]');
      if (jump) { switchTab(jump.getAttribute('data-jump-tab')); return; }

      const openP = e.target.closest('[data-open-portal]');
      if (openP) {
        window.MAKTAB_PROTOTYPE.openPortal(openP.getAttribute('data-open-portal'));
        switchTab('designs');
        return;
      }

      const stJump = e.target.closest('[data-story-jump]');
      if (stJump) {
        const p = stJump.getAttribute('data-story-portal');
        if (p) window.MAKTAB_PROTOTYPE.openPortal(p);
        switchTab(stJump.getAttribute('data-story-jump'));
        return;
      }

      const vfBtn = e.target.closest('[data-vf-filter]');
      if (vfBtn) { curVfFilter = vfBtn.getAttribute('data-vf-filter'); renderVisualFieldDesigns(); return; }

      const wfBtn = e.target.closest('[data-wf-id]');
      if (wfBtn) { curWfId = wfBtn.getAttribute('data-wf-id'); curWfStep = 0; renderWorkflows(); return; }

      const wfStep = e.target.closest('[data-wf-step]');
      if (wfStep) { curWfStep = parseInt(wfStep.getAttribute('data-wf-step'), 10); renderWorkflows(); return; }

      if (e.target.id === 'btnWfPrev') {
        const wf = window.MAKTAB_WORKFLOWS.workflows.find(w => w.id === curWfId);
        curWfStep = (curWfStep - 1 + wf.steps.length) % wf.steps.length;
        renderWorkflows();
        return;
      }
      if (e.target.id === 'btnWfNext') {
        const wf = window.MAKTAB_WORKFLOWS.workflows.find(w => w.id === curWfId);
        curWfStep = (curWfStep + 1) % wf.steps.length;
        renderWorkflows();
        return;
      }

      const domBtn = e.target.closest('[data-db-domain]');
      if (domBtn) { curDbDomain = domBtn.getAttribute('data-db-domain'); renderDatabase(); return; }

      const porBtn = e.target.closest('[data-db-portal]');
      if (porBtn) { curDbPortal = porBtn.getAttribute('data-db-portal'); renderDatabase(); return; }

      const tblHead = e.target.closest('[data-toggle-table]');
      if (tblHead) {
        const name = tblHead.getAttribute('data-toggle-table');
        if (expandedTables.has(name)) expandedTables.delete(name);
        else expandedTables.add(name);
        renderDatabase();
        return;
      }

      const chk = e.target.closest('[data-check-id]');
      if (chk) {
        const cid = chk.getAttribute('data-check-id');
        if (checkedItems.has(cid)) checkedItems.delete(cid);
        else checkedItems.add(cid);
        safeSaveChecks(checkedItems);
        renderBuildPlan();
        return;
      }
    });

    document.getElementById('btnLang').addEventListener('click', () => {
      curLang = curLang === 'en' ? 'ur' : 'en';
      applyLang();
    });

    document.getElementById('btnBara').addEventListener('click', e => {
      const isBara = document.body.classList.toggle('bara-font');
      e.target.classList.toggle('active', isBara);
      e.target.setAttribute('aria-pressed', isBara ? 'true' : 'false');
      requestAnimationFrame(syncStickyHeaderVars);
    });

    ['fwFund', 'fwTarget', 'fwSayyid', 'fwTamleek'].forEach(id => {
      document.getElementById(id).addEventListener('change', updateZakatFirewall);
    });

    document.getElementById('dbSearch').addEventListener('input', renderDatabase);
    document.getElementById('upgSearch').addEventListener('input', renderResearch);
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
        if (!reg) return;
        if (reg.waiting) {
          try { reg.waiting.postMessage({ type: 'SKIP_WAITING' }); } catch (_) { }
        }
      }).catch(() => { });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    wireGlobalEvents();
    renderOverview();
    renderVisualFieldDesigns();
    window.MAKTAB_PROTOTYPE.init();
    renderWorkflows();
    updateZakatFirewall();
    renderBuildPlan();
    renderResearch();
    syncStickyHeaderVars();
    window.addEventListener('resize', syncStickyHeaderVars);
    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(syncStickyHeaderVars);
      const topbar = document.querySelector('.topbar');
      const nav = document.querySelector('.nav-strip');
      if (topbar) ro.observe(topbar);
      if (nav) ro.observe(nav);
    }
    registerServiceWorker();
  });
})();
