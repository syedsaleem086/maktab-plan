/* Interactive 4-Portal Live Prototype & Field X-Ray Inspector */
(function () {
  const state = {
    portalId: 'ustad',
    screenId: 'ustad_hifz',
    fieldId: 'ust_hifz_mushaf_pin',
    xrayOn: true,
    // Interactive live mockup states
    rollStatus: { bilal: 'Present', hamza: 'Present', yusuf: 'Absent' },
    autoMute: true,
    mushafTags: {},
    undoQueued: false,
    undoSec: 295,
    voiceSimulated: false,
    selectedChild: 'bilal',
    audioPlaying: false,
    waHistory: [],
    chhuttiApproved: false,
    carlineArrived: false,
    donFund: 'Zakat (Bank A)',
    verCode: 'JAE-2026-ZKT-04821',
    verChecked: false,
    musterChecked: false,
    adminRolePreview: 'Mohtamim (Full Admin)'
  };

  function getLang() {
    return document.body.classList.contains('lang-ur') ? 'ur' : 'en';
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function renderPortalToolbar() {
    const portals = window.MAKTAB_PORTALS.portals;
    const isUr = getLang() === 'ur';
    const pWrap = document.getElementById('protoPortalPills');
    pWrap.innerHTML = portals.map(p => `
      <button class="pill-btn ${p.id === state.portalId ? 'active' : ''}" data-select-portal="${p.id}">
        ${esc(p.badge)}: ${esc(isUr ? p.nameUr : p.name)}
      </button>
    `).join('');

    const curPortal = portals.find(p => p.id === state.portalId) || portals[0];
    if (!curPortal.screens.some(s => s.id === state.screenId)) {
      state.screenId = curPortal.screens[0].id;
    }

    const sWrap = document.getElementById('protoScreenPills');
    sWrap.innerHTML = curPortal.screens.map(s => `
      <button class="screen-btn ${s.id === state.screenId ? 'active' : ''}" data-select-screen="${s.id}">
        ${esc(isUr ? s.nameUr : s.name)}
      </button>
    `).join('');

    const xrayBtn = document.getElementById('btnXray');
    xrayBtn.textContent = state.xrayOn
      ? (isUr ? 'کلک کرنے والے حصے: نمایاں ہیں' : 'Highlight Clickable Parts: ON')
      : (isUr ? 'کلک کرنے والے حصے: سادہ منظر' : 'Highlight Clickable Parts: OFF');
    xrayBtn.classList.toggle('off', !state.xrayOn);

    const stage = document.getElementById('protoDeviceStage');
    stage.classList.toggle('xray-on', state.xrayOn);
  }

  function screenInnerHtml() {
    switch (state.screenId) {
      /* ================= PORTAL 1: PUBLIC HOME ================= */
      case 'pub_home':
        return `
          <div style="background:linear-gradient(135deg,#07392C,#0B4F3E);color:#fff;padding:14px 16px;border-radius:12px;margin-bottom:10px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <div style="display:flex;align-items:center;gap:10px;">
                <img src="assets/logo.jpg" alt="Logo" style="width:36px;height:36px;border-radius:8px;border:1.5px solid #E0B04B;"/>
                <div>
                  <div style="font-weight:800;font-size:15px;">Jamia Al-Ehsan Islamic Seminary</div>
                  <div style="font-size:11.5px;color:#A7F3D0;">17 Rajab 1448 AH &bull; 28 Dec 2026 &bull; Admissions Open (Shawwal)</div>
                </div>
              </div>
              <span class="badge-tag gold">NO LOGIN NEEDED</span>
            </div>
            <div data-field="pub_prayer_strip" style="margin-top:10px;background:rgba(255,255,255,0.12);border-radius:8px;padding:8px 10px;display:flex;justify-content:space-between;font-size:11.5px;flex-wrap:wrap;gap:6px;">
              <span><b>Fajr:</b> 5:35 AM</span><span><b>Zuhr:</b> 1:15 PM</span><span><b>Asr:</b> 4:25 PM</span><span><b>Maghrib:</b> 5:52 PM</span><span><b>Isha:</b> 7:30 PM</span>
            </div>
          </div>
          <div class="kpi-mini-grid">
            <div class="kpi-mini" data-field="pub_adm_track"><b>4 Tracks</b><span>Qaida, Hifz, Nizami, Niswan</span></div>
            <div class="kpi-mini" data-field="pub_don_fund_type"><b>3 Bank Buckets</b><span>Zakat, Lillah, Waqf Split</span></div>
            <div class="kpi-mini" data-field="pub_ver_qr_code"><b>QR Verify</b><span>Check Any Receipt or Sanad</span></div>
          </div>
          <div class="mock-card" data-field="pub_adm_student_name">
            <div style="font-weight:800;color:#0B4F3E;font-size:13.5px;margin-bottom:4px;">Public Noticeboard (Read-Only)</div>
            <div style="font-size:12.5px;color:#475569;">&bull; Shawwal 1448 Hifz &amp; Dars-e-Nizami admission interviews begin 6 Shawwal.<br/>&bull; Parents: No student login exists. Use your registered Wali mobile OTP or WhatsApp Bot.</div>
          </div>
        `;

      case 'pub_admission':
        return `
          <div class="mock-card">
            <div style="font-weight:800;color:#0B4F3E;margin-bottom:8px;">Online Admission Application (Zero Paperwork)</div>
            <div class="mock-row" style="margin-bottom:8px;">
              <div data-field="pub_adm_student_name">
                <label class="mock-label">Student Full Name (EN + Urdu) *</label>
                <input class="mock-input" value="Bilal Ahmad Qasmi" readonly />
              </div>
              <div data-field="pub_adm_dob_gender">
                <label class="mock-label">Date of Birth &amp; Gender (Purdah Trigger) *</label>
                <input class="mock-input" value="2015-03-14 | Male (Boys Wing)" readonly />
              </div>
            </div>
            <div class="mock-row" style="margin-bottom:8px;">
              <div data-field="pub_adm_track">
                <label class="mock-label">Academic Track *</label>
                <select class="mock-input"><option>Hifz-ul-Quran (Residential)</option><option>Noorani Qaida / Nazirah</option><option>Dars-e-Nizami (Alim)</option><option>Niswan Wing (Girls Purdah)</option></select>
              </div>
              <div data-field="pub_adm_wali_phone">
                <label class="mock-label">Father / Wali WhatsApp Number *</label>
                <input class="mock-input" value="+91 98765 43210 (OTP Verified)" readonly />
              </div>
            </div>
            <div class="mock-row" style="margin-bottom:8px;">
              <div data-field="pub_adm_hostel_req">
                <label class="mock-label">Boarding / Hostel Seat Request</label>
                <input class="mock-input" value="Darul Iqamah Requested (Auto Waitlist Check)" readonly />
              </div>
              <div data-field="pub_adm_docs">
                <label class="mock-label">ID / Previous Madrasa TC Upload</label>
                <input class="mock-input" value="birth_cert.pdf (Purdah masked if Niswan)" readonly />
              </div>
            </div>
            <button class="btn btn-emerald btn-sm" data-field="pub_adm_wali_phone" type="button">Submit Application &amp; Send WhatsApp Tracking ID</button>
          </div>
        `;

      case 'pub_donate':
        return `
          <div class="mock-card">
            <div style="font-weight:800;color:#0B4F3E;margin-bottom:8px;">Shariah-Segregated Online Donation (AAOIFI FAS 39)</div>
            <div data-field="pub_don_fund_type" style="margin-bottom:10px;">
              <label class="mock-label">Choose Shariah Fund Bucket (Routes to Separate Physical Bank) *</label>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${['Zakat (Bank A)', 'Fitrana (Bank A)', 'Lillah (Bank B)', 'Waqf / Tameer (Bank C)'].map(f => `
                  <button type="button" class="pill-btn ${state.donFund === f ? 'active' : ''}" data-action="setDonFund" data-val="${esc(f)}" style="padding:6px 10px;font-size:12px;">${esc(f)}</button>
                `).join('')}
              </div>
              <div style="margin-top:6px;font-size:12px;color:#065F46;background:#ECFDF5;padding:6px 9px;border-radius:7px;">
                Active Routing: <b>${esc(state.donFund)}</b> &bull; Hard DB Firewall prevents cross-fund spending!
              </div>
            </div>
            <div class="mock-row" style="margin-bottom:8px;">
              <div data-field="pub_don_amount">
                <label class="mock-label">Amount (INR / USD / GBP) *</label>
                <input class="mock-input" value="Rs. 5,000" readonly />
              </div>
              <div data-field="pub_don_donor_phone">
                <label class="mock-label">Donor WhatsApp (Instant Receipt + 80G) *</label>
                <input class="mock-input" value="+91 98111 22334" readonly />
              </div>
            </div>
            <div data-field="pub_don_kafalat_autopay" style="background:#FFFBEB;border:1px solid #FDE68A;padding:9px 11px;border-radius:9px;font-size:12.5px;">
              <b>Monthly Kafalat Sponsor AutoPay (71% Retention):</b> Sponsor 1 Mustahiq student's food &amp; books (Rs. 2,500/mo) with dignified anonymized progress updates ("Your sponsored student finished Para 18!").
            </div>
          </div>
        `;

      case 'pub_verify':
        return `
          <div class="mock-card">
            <div style="font-weight:800;color:#0B4F3E;margin-bottom:6px;">Public Anti-Fraud QR Receipt &amp; Sanad Verifier</div>
            <div data-field="pub_ver_qr_code" style="margin-bottom:10px;">
              <label class="mock-label">Enter Receipt Serial / Sanad Code or Scan Paper QR</label>
              <div style="display:flex;gap:8px;">
                <input class="mock-input" value="${esc(state.verCode)}" readonly />
                <button type="button" class="btn btn-emerald btn-sm" data-action="verifyQr">Verify Now</button>
              </div>
            </div>
            <div data-field="pub_ver_result_hash" style="background:${state.verChecked ? '#ECFDF5' : '#F8FAFC'};border:1.5px solid ${state.verChecked ? '#10B981' : '#CBD5E1'};border-radius:10px;padding:12px;font-size:12.5px;">
              ${state.verChecked
                ? '<b style="color:#065F46;">VERIFIED AUTHENTIC (Ed25519 Signature Valid)</b><br/>Receipt #JAE-2026-ZKT-04821 &bull; Amount: <b>Rs. 5,000</b> &bull; Fund: <b>Zakat (Bank A)</b> &bull; Safeer: M. Tariq &bull; Deposited to Jamia Bank A.<br/><span style="color:#DC2626;font-size:11.5px;">Mismatch on your paper slip? Tap "Report Mismatch" -> alerts Mohtamim immediately.</span>'
                : 'Click <b>Verify Now</b> above to test instant cryptographic verification of any Safeer cash receipt or W3C Open Badges 3.0 Hifz/Alim Sanad.'}
            </div>
          </div>
        `;

      /* ================= PORTAL 2: ADMIN / MOHTAMIM ================= */
      case 'admin_kpi':
        return `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
            <div>
              <div style="font-weight:800;font-size:15px;color:#07392C;">Mohtamim Executive Cockpit (Jamia Al-Ehsan)</div>
              <div style="font-size:11.5px;color:#475569;">All Branches &bull; Live PowerSync Feed &bull; Zero Unreconciled Cash</div>
            </div>
            <div data-field="adm_switch_role">
              <select class="mock-input" style="font-size:12px;padding:5px 8px;" data-action="switchAdminRole">
                <option ${state.adminRolePreview === 'Mohtamim (Full Admin)' ? 'selected' : ''}>Switch Role: Mohtamim (Full Admin)</option>
                <option ${state.adminRolePreview === 'Preview as Hifz Ustad' ? 'selected' : ''}>Switch Role: Preview as Hifz Ustad</option>
                <option ${state.adminRolePreview === 'Preview as Parent/Wali' ? 'selected' : ''}>Switch Role: Preview as Parent/Wali</option>
              </select>
            </div>
          </div>
          <div class="kpi-mini-grid">
            <div class="kpi-mini" data-field="adm_kpi_attendance"><b>94.6%</b><span>Today Attendance (312/330)</span></div>
            <div class="kpi-mini" data-field="adm_kpi_zakat_pool"><b style="color:#B7791F;">Rs. 8.4L</b><span>Zakat Pool (Bank A Locked)</span></div>
            <div class="kpi-mini" data-field="adm_kpi_muster"><b style="color:#0F766E;">142 On-Site</b><span>Live Hostel Muster (6 Chhutti)</span></div>
          </div>
          <div class="mock-card" data-field="adm_ops_purdah_mask">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <b style="color:#0B4F3E;font-size:13px;">Niswan Wing Purdah Masking Status</b>
              <span class="badge-tag em">RLS ACTIVE</span>
            </div>
            <div style="font-size:12.5px;color:#475569;margin-top:4px;">Male admins see aggregate Niswan counts only (88 girls present). Photos, mobile numbers, and Ustadha voice notes are database-masked for Niswan Nazima only.</div>
          </div>
        `;

      case 'admin_zakat':
        return `
          <div class="mock-card">
            <div style="font-weight:800;color:#92400E;margin-bottom:8px;">Hanafi Zakat Tamleek Firewall &amp; Safeer Anti-Fraud</div>
            <div class="mock-row" style="margin-bottom:8px;">
              <div class="mock-card" style="margin:0;background:#FEF2F2;border-color:#FCA5A5;" data-field="adm_zak_sayyid_check">
                <b style="color:#991B1B;font-size:12.5px;">Hard Sayyid Block (DB Trigger)</b>
                <div style="font-size:12px;color:#7F1D1D;"><code>CHECK (NOT is_sayyid)</code> blocks Zakat/Fitrana vouchers to Sayyid students automatically.</div>
              </div>
              <div class="mock-card" style="margin:0;background:#ECFDF5;border-color:#A7F3D0;" data-field="adm_zak_tamleek_deed">
                <b style="color:#065F46;font-size:12.5px;">Tamleek Wakeel Deed Registry</b>
                <div style="font-size:12px;color:#064E3B;">Annual Shawwal signed Wakalah deed verified before any Zakat food/wazifa payout.</div>
              </div>
            </div>
            <div class="mock-card" style="margin-top:8px;" data-field="adm_zak_bank_bucket">
              <b style="font-size:12.5px;">Physical Bank Segregation (AAOIFI FAS 39):</b>
              <div style="font-size:12px;color:#475569;">Bank A (Zakat/Fitrana) &ne; Bank B (Lillah/Fees) &ne; Bank C (Waqf/Tameer). Maker &ne; Approver (&gt;Rs. 5,000).</div>
            </div>
            <div class="mock-row" style="margin-top:8px;">
              <div class="mock-card" style="margin:0;" data-field="adm_safeer_cash_cap">
                <b style="font-size:12.5px;">Safeer Cash Cap Auto-Lock</b>
                <div style="font-size:12px;color:#475569;">Safeer holding &gt;Rs. 25,000 or &gt;48h un-deposited cash is auto-locked from issuing new receipts.</div>
              </div>
              <div class="mock-card" style="margin:0;" data-field="adm_safeer_sms_lock">
                <b style="font-size:12.5px;">Instant Donor SMS Amount-Lock</b>
                <div style="font-size:12px;color:#475569;">Donor instantly receives WhatsApp showing exact cloud-logged Rs. amount + 1-tap mismatch report.</div>
              </div>
            </div>
          </div>
        `;

      case 'admin_hostel':
        return `
          <div class="mock-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <b style="color:#0B4F3E;">Darul Iqamah Life-Safety, Sick-Bay &amp; Matbakh Sync</b>
              <button type="button" class="btn btn-emerald btn-sm" data-action="toggleMuster">${state.musterChecked ? 'Muster Complete (142/142 Safe)' : 'Run 1-Tap Fire Muster Drill'}</button>
            </div>
            <div class="mock-row" style="margin-bottom:8px;">
              <div class="mock-card" style="margin:0;background:${state.musterChecked ? '#ECFDF5' : '#FFFBEB'};" data-field="adm_hos_fire_muster">
                <b style="font-size:12.5px;">Live Offline Fire Muster Roll</b>
                <div style="font-size:12px;color:#334155;">148 Enrolled - 6 Gate-Verified Chhutti = <b>142 On-Campus</b>. Works 100% offline during power cut.</div>
              </div>
              <div class="mock-card" style="margin:0;" data-field="adm_hos_matbakh_count">
                <b style="font-size:12.5px;">Auto Matbakh Kitchen Headcount</b>
                <div style="font-size:12px;color:#334155;">Cook receives exact dinner count (<b>142 + 12 Staff = 154 meals</b>) automatically - zero wasted rations!</div>
              </div>
            </div>
            <div class="mock-card" style="margin:0;" data-field="adm_hos_sickbay_mar">
              <b style="font-size:12.5px;color:#991B1B;">Sick-Bay Medication Administration Record (MAR Cooldown Lock)</b>
              <div style="font-size:12px;color:#475569;">Paracetamol 500mg given to Hamza at 10:00 AM -> Next dose hard-locked until 4:00 PM (prevents double-dosing across warden shift handover).</div>
            </div>
          </div>
        `;

      case 'admin_ops':
        return `
          <div class="mock-card">
            <div style="font-weight:800;color:#0B4F3E;margin-bottom:8px;">Enterprise Ops: Delivery Queue, Shawwal Rollover &amp; Exam Hygiene</div>
            <div class="mock-card" data-field="adm_ops_delivery_queue" style="background:#F8FAFC;">
              <b style="font-size:12.5px;">Parent Alert Delivery Queue Monitor (HifzTracker Gem)</b>
              <div style="font-size:12px;color:#475569;">Queued (5-min Grace): <b>4</b> &bull; Sent Today: <b>298</b> &bull; Failed (SMS Fallback Triggered): <b>2</b> &bull; Retry / Inspect LastError.</div>
            </div>
            <div class="mock-row">
              <div class="mock-card" style="margin:0;" data-field="adm_ops_shawwal_rollover">
                <b style="font-size:12.5px;">1-Click Shawwal Rollover (RosarioSIS Gem)</b>
                <div style="font-size:12px;color:#475569;">Promote passed Darjahs, archive graduates, copy branch setup &amp; renew annual consents in 1 wizard.</div>
              </div>
              <div class="mock-card" style="margin:0;" data-field="adm_ops_anomaly_guard">
                <b style="font-size:12.5px;">Anomalous Grades &amp; Teacher Completion</b>
                <div style="font-size:12px;color:#475569;">Flags sudden mark drops &amp; shows which Ustads have pending term marks before results release.</div>
              </div>
            </div>
          </div>
        `;

      /* ================= PORTAL 3: USTAD / TEACHER (PHONE) ================= */
      case 'ustad_roll':
        return `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <div>
              <div style="font-weight:800;font-size:14.5px;color:#07392C;">Hifz Halqa A &bull; Morning Roll</div>
              <div style="font-size:11.5px;color:#475569;">Tap once to cycle status (90-sec batch)</div>
            </div>
            <button type="button" class="badge-tag ${state.autoMute ? 'em' : ''}" data-field="ust_roll_automute" data-action="toggleAutoMute" style="border:none;cursor:pointer;">
              ${state.autoMute ? 'Auto-Mute ON' : 'Auto-Mute OFF'}
            </button>
          </div>
          <div data-field="ust_roll_nfc_tap" style="background:#EFF6FF;border:1px dashed #3B82F6;border-radius:9px;padding:8px 10px;font-size:12px;color:#1E3A8A;margin-bottom:10px;">
            <b>Rs.30 NFC / QR Card Ready:</b> Students tap physical ID card at door -> marks Present automatically (zero student phone!).
          </div>
          <div data-field="ust_roll_status">
            ${[
              { id: 'bilal', name: '1. Bilal Ahmad', meta: 'Para 18 &bull; Hostel' },
              { id: 'hamza', name: '2. Hamza Siddiqui', meta: 'Para 12 &bull; Day Scholar' },
              { id: 'yusuf', name: '3. Yusuf Patel', meta: 'Para 24 &bull; Day Scholar' }
            ].map(st => {
              const s = state.rollStatus[st.id];
              const bg = s === 'Present' ? '#ECFDF5' : s === 'Absent' ? '#FEF2F2' : '#FFFBEB';
              const col = s === 'Present' ? '#065F46' : s === 'Absent' ? '#991B1B' : '#92400E';
              return `
                <div class="mock-card" style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;margin-bottom:7px;">
                  <div><b style="font-size:13.5px;">${st.name}</b><div style="font-size:11px;color:#64748B;">${st.meta}</div></div>
                  <button type="button" data-action="cycleRoll" data-id="${st.id}" style="border:1.5px solid ${col};background:${bg};color:${col};font-weight:800;font-size:12px;padding:6px 12px;border-radius:8px;cursor:pointer;">${s}</button>
                </div>
              `;
            }).join('')}
          </div>
        `;

      case 'ustad_hifz': {
        const words = window.MAKTAB_WORKFLOWS.mushafSampleAyahs;
        return `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <div>
              <div style="font-weight:800;font-size:14.5px;color:#07392C;">Bilal Ahmad (1 of 14)</div>
              <div style="font-size:11px;color:#0F766E;">4-Min Swipe Halqa &bull; FSRS-6 Active</div>
            </div>
            <span class="badge-tag gold" data-field="ust_hifz_saami">Saami: Qari Zubair</span>
          </div>

          <div class="mock-row" style="margin-bottom:8px;">
            <div class="mock-card" style="margin:0;padding:8px;" data-field="ust_hifz_sabaq_range">
              <div class="mock-label">Sabaq (New)</div>
              <b style="font-size:13px;color:#0B4F3E;">Para 29 &bull; 8 Lines</b>
              <div style="font-size:10.5px;color:#059669;">1:5:20 Load OK</div>
            </div>
            <div class="mock-card" style="margin:0;padding:8px;" data-field="ust_hifz_sabqi_fsrs">
              <div class="mock-label">Sabqi + Manzil (FSRS-6)</div>
              <b style="font-size:13px;color:#1E3A8A;">Para 18 Due (88%)</b>
              <div style="font-size:10.5px;color:#475569;" data-field="ust_hifz_manzil_para">Mutashabihat: 2 flags</div>
            </div>
          </div>

          <div class="mock-card" data-field="ust_hifz_mushaf_pin" style="padding:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:11.5px;font-weight:800;color:#92400E;">TAP ANY WORD TO PIN MISTAKE (AlQuran Neo)</span>
              <span style="font-size:10.5px;color:#64748B;">Hifz / Tajweed / Luqma</span>
            </div>
            <div class="mushaf-box">
              ${words.map(w => {
                const tag = state.mushafTags[w.id] || '';
                const cls = tag ? `tag-${tag}` : '';
                return `<span class="ayah-word ${cls}" data-action="pinWord" data-id="${w.id}" title="Tap to pin Hifz/Tajweed/Luqma mistake">${w.arabic}</span>`;
              }).join(' ')}
            </div>
            <div style="font-size:11px;color:#475569;margin-top:6px;display:flex;gap:8px;justify-content:center;">
              <span style="color:#991B1B;">&#9632; Red: Hifz</span>
              <span style="color:#92400E;">&#9632; Gold: Tajweed</span>
              <span style="color:#1E3A8A;">&#9632; Blue: Luqma</span>
            </div>
          </div>

          <button type="button" class="btn btn-emerald" style="width:100%;" data-action="saveSabaq" data-field="ust_hifz_undo_grace">
            Save Sabaq &amp; Swipe Next Student ->
          </button>

          <div class="undo-bar" data-field="ust_hifz_undo_grace" style="${state.undoQueued ? '' : 'opacity:0.82;'}">
            <span>${state.undoQueued ? 'Queued for Parent WhatsApp (04:55 grace left)' : '5-Min Alert Grace Window protects against wrong taps'}</span>
            <button type="button" class="btn btn-gold btn-sm" data-action="undoSabaq">${state.undoQueued ? 'UNDO' : 'Test Undo'}</button>
          </div>
        `;
      }

      case 'ustad_voice':
        return `
          <div class="mock-card" style="text-align:center;padding:18px 14px;">
            <div style="font-weight:800;color:#07392C;margin-bottom:4px;">Zero-Typing Urdu / Arabic Voice-to-Sabaq</div>
            <div style="font-size:12px;color:#475569;margin-bottom:14px;">Designed for elder Qari Sahab (Age 55+) - giant 64dp mic button</div>
            <button type="button" data-action="simVoice" data-field="ust_voice_mic_btn"
              style="width:84px;height:84px;border-radius:50%;border:4px solid #E0B04B;background:${state.voiceSimulated ? '#DC2626' : '#0B4F3E'};color:#fff;font-size:13px;font-weight:800;cursor:pointer;box-shadow:0 8px 20px rgba(11,79,62,0.3);">
              ${state.voiceSimulated ? 'PARSED!' : 'HOLD\nURDU MIC'}
            </button>
            <div class="urdu" style="margin-top:12px;color:#0B4F3E;font-size:18px;">
              "بلال کا آج پارہ ۱۸، رکوع ۴، آٹھ سطر سبق، ایک تجوید غلطی، ماشاءاللہ ممتاز"
            </div>
          </div>
          <div class="mock-card" data-field="ust_voice_parsed_json" style="background:#ECFDF5;border-color:#A7F3D0;">
            <div style="font-size:11.5px;font-weight:800;color:#065F46;margin-bottom:4px;">AUTO-FILLED STRUCTURED RECORD (1-TAP CONFIRM):</div>
            <div style="font-size:12.5px;color:#0F172A;">
              <b>Student:</b> Bilal Ahmad &bull; <b>Para:</b> 18 (Ruku 4)<br/>
              <b>Sabaq:</b> 8 Lines &bull; <b>Mistakes:</b> 1 (Tajweed) &bull; <b>Grade:</b> Mumtaz
            </div>
          </div>
        `;

      case 'ustad_nizami':
        return `
          <div class="mock-card">
            <div style="font-weight:800;color:#07392C;margin-bottom:6px;">Dars-e-Nizami (Darjah Ula) - Kitab Pacing Radar</div>
            <div class="mock-card" data-field="ust_niz_kitab_page" style="background:#F8FAFC;">
              <div style="display:flex;justify-content:space-between;"><b>Quduri (Fiqh)</b><span class="badge-tag em">Page 142 / 240</span></div>
              <div style="font-size:12px;color:#475569;margin-top:3px;">Today's Dars: Kitab-uz-Zakat, Bab Masarif-uz-Zakat</div>
            </div>
            <div class="mock-card" data-field="ust_niz_pacing_radar" style="background:#FFFBEB;border-color:#FDE68A;">
              <div style="display:flex;justify-content:space-between;"><b>Hidayat-un-Nahw</b><span class="badge-tag red">Behind 11%</span></div>
              <div style="font-size:12px;color:#92400E;margin-top:3px;">82 teaching days left until Sha'ban Wafaq exams -> Recommended pace: 2.3 pages/day.</div>
            </div>
            <div class="mock-card" data-field="ust_niz_takrar_pair" style="margin-bottom:0;">
              <b style="font-size:12.5px;">Evening Takrar &amp; Mutala'ah Pair Check</b>
              <div style="font-size:12px;color:#475569;">Verified 16/18 student pairs completed Maghrib-to-Isha Takrar revision.</div>
            </div>
          </div>
        `;

      /* ================= PORTAL 4: PARENT / WALI (PHONE) ================= */
      case 'parent_today': {
        const isBilal = state.selectedChild === 'bilal';
        return `
          <div data-field="par_child_switcher" style="display:flex;gap:6px;margin-bottom:10px;">
            <button type="button" class="pill-btn ${isBilal ? 'active' : ''}" data-action="setChild" data-val="bilal" style="flex:1;padding:7px;font-size:12px;">Bilal (Hifz, Para 18)</button>
            <button type="button" class="pill-btn ${!isBilal ? 'active' : ''}" data-action="setChild" data-val="amina" style="flex:1;padding:7px;font-size:12px;">Amina (Niswan Purdah)</button>
          </div>
          <div class="mock-card" data-field="par_today_sabaq_card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <b style="color:#0B4F3E;font-size:14px;">${isBilal ? "Bilal's Today Progress" : "Amina's Today Progress (Mother-Only)"}</b>
              <span class="badge-tag em">Present 7:48 AM</span>
            </div>
            <div style="font-size:12.5px;color:#334155;margin-top:6px;">
              ${isBilal
                ? '<b>Sabaq:</b> Para 29, 8 lines (Mumtaz)<br/><b>Sabqi:</b> 100% &bull; <b>Manzil:</b> Para 18 (1 Tajweed pin)<br/><b>Home Tip:</b> Listen to Surah Al-Mulk verses 1-5 after Maghrib.'
                : '<b>Noorani Qaida:</b> Takhti 11 (Jazm) Completed!<br/><b>Purdah Shield:</b> Photo disabled; Ustadha voice note plays only on Mother device.'}
            </div>
          </div>
          <div class="mock-card" data-field="par_urdu_suniye_audio" style="background:#ECFDF5;border-color:#A7F3D0;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <div>
                <b style="color:#065F46;font-size:13px;">Suniye (1-Tap Urdu Audio Summary)</b>
                <div style="font-size:11.5px;color:#064E3B;">80-90% completion for low-literacy parents (Dost RCT)</div>
              </div>
              <button type="button" class="btn btn-emerald btn-sm" data-action="toggleAudio">${state.audioPlaying ? 'Pause' : 'Play 0:24'}</button>
            </div>
            ${state.audioPlaying ? '<div class="urdu" style="margin-top:8px;background:#fff;padding:8px;border-radius:8px;color:#07392C;">"السلام علیکم! آپ کے بیٹے بلال نے آج پارہ ۲۹ کی ۸ سطریں ممتاز درجے میں سنائیں۔ مغرب کے بعد سورۃ الملک کی دہرائی سن لیجیے۔"</div>' : ''}
          </div>
          <div class="mock-card" data-field="par_custom_threshold" style="margin-bottom:0;font-size:12px;">
            <b>Parent Alert Thresholds:</b> Alert me immediately if Attendance &lt; <b>85%</b> or Hifz Mistakes &gt; <b>3</b>.
          </div>
        `;
      }

      case 'parent_wa': {
        const replies = window.MAKTAB_WORKFLOWS.whatsappBotReplies;
        return `
          <div class="wa-chat">
            <div style="font-size:11.5px;font-weight:800;color:#075E54;margin-bottom:8px;">Jamia Al-Ehsan Official WhatsApp Bot (Zero App Install Needed!)</div>
            <div class="wa-bubble" data-field="par_wa_sun_liya_ack">
              <b>Assalamu Alaikum!</b> Bilal finished 8 lines Sabaq (Mumtaz) &amp; Para 18 Manzil today.<br/>
              Reply with a number:<br/>
              <b>1</b> = Sun Liya (Acknowledge) &bull; <b>2</b> = Approve Chhutti OTP<br/>
              <b>3</b> = Urdu Audio &bull; <b>4</b> = Pay Fee UPI &bull; <b>5</b> = Ustad Callback
            </div>
            ${state.waHistory.map(m => `
              <div class="wa-bubble user"><b>You:</b> ${esc(m.userMsg)}</div>
              <div class="wa-bubble">${esc(m.botReply)}<div style="font-size:11px;color:#065F46;margin-top:4px;"><b>DB Effect:</b> ${esc(m.systemEffect)}</div></div>
            `).join('')}
            <div data-field="par_wa_reply_buttons" style="display:flex;gap:5px;flex-wrap:wrap;margin-top:8px;">
              ${Object.keys(replies).map(k => `
                <button type="button" class="btn btn-emerald btn-sm" data-action="waReply" data-val="${k}" style="font-size:11.5px;padding:5px 9px;">Reply ${k}</button>
              `).join('')}
            </div>
          </div>
        `;
      }

      case 'parent_pass':
        return `
          <div class="mock-card" data-field="par_chhutti_otp">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <b style="color:#0B4F3E;">Hostel Chhutti (Leave) OTP Gate Pass</b>
              <span class="badge-tag ${state.chhuttiApproved ? 'em' : 'gold'}">${state.chhuttiApproved ? 'OTP APPROVED' : 'PENDING WALI'}</span>
            </div>
            <div style="font-size:12.5px;color:#475569;margin:6px 0;">Bilal requests weekend leave (Fri Asr - Sun Maghrib). Gatekeeper CANNOT release student without Wali OTP + Authorized Guardian photo match.</div>
            <button type="button" class="btn btn-emerald btn-sm" data-action="approveChhutti">${state.chhuttiApproved ? 'OTP #4829 Active -> Matbakh Deducted' : 'Approve Leave & Generate Gate OTP'}</button>
          </div>
          <div class="mock-card" data-field="par_carline_im_here" style="margin-bottom:0;">
            <b style="color:#1E3A8A;">Day-Scholar Smart Car-Line ("I'm Here" Queue)</b>
            <div style="font-size:12.5px;color:#475569;margin:6px 0;">Arrived outside Madrasa gate for pickup? Tap once -> sends your car/gate token straight to the Halqa dismissal screen (MadrasahSync gem).</div>
            <button type="button" class="btn btn-outline btn-sm" data-action="toggleCarline">${state.carlineArrived ? 'Queued at Gate B (#3) - Ustad Notified!' : 'Tap: I Am At Gate Now'}</button>
          </div>
        `;

      case 'parent_fees':
        return `
          <div class="mock-card" data-field="par_fee_upi_link">
            <div style="display:flex;justify-content:space-between;"><b>Monthly Tuition &amp; Hostel Challan</b><span class="badge-tag gold">Rs. 2,500 Due</span></div>
            <div style="font-size:12px;color:#475569;margin:6px 0;">3-Copy QR Challan &bull; Sibling Discount (-15% auto-applied) &bull; Split installment allowed.</div>
            <button type="button" class="btn btn-emerald btn-sm">Pay via 1-Tap UPI / Download PDF Receipt</button>
          </div>
          <div class="mock-card" data-field="par_canteen_balance" style="background:#FEF2F2;border-color:#FCA5A5;">
            <b style="color:#991B1B;font-size:13px;">Hostel Canteen / Matbakh Pocket Account (RosarioSIS Gem)</b>
            <div style="font-size:12px;color:#7F1D1D;margin-top:3px;">Warning: Bilal's pocket-money balance is Rs. 45 (below Rs. 100 minimum). Top up cashless Rs. 500 via UPI so child carries zero cash!</div>
          </div>
          <div class="mock-card" data-field="par_muafi_private_req" style="margin-bottom:0;background:#ECFDF5;border-color:#A7F3D0;">
            <b style="color:#065F46;font-size:13px;">Confidential Fee Muafi / Zakat Wazifa Request</b>
            <div style="font-size:12px;color:#064E3B;margin-top:3px;">100% private to Mohtamim only. Ustad and classmates NEVER know which child has fee waiver or Kafalat sponsorship.</div>
          </div>
        `;
    }
    return '';
  }

  function renderDeviceFrame() {
    const portals = window.MAKTAB_PORTALS.portals;
    const curPortal = portals.find(p => p.id === state.portalId) || portals[0];
    const stage = document.getElementById('protoDeviceStage');
    const inner = screenInnerHtml();

    if (curPortal.device === 'web') {
      const url = state.portalId === 'public' ? 'https://jamia-alehsan.org/' + state.screenId : 'https://admin.jamia-alehsan.org/' + state.screenId;
      stage.innerHTML = `
        <div class="web-frame">
          <div class="web-chrome">
            <div class="dots"><span></span><span></span><span></span></div>
            <div class="url-pill">${esc(url)}</div>
            <span class="badge-tag em" style="font-size:10px;">Web Portal</span>
          </div>
          <div class="screen-body">${inner}</div>
        </div>
      `;
    } else {
      stage.innerHTML = `
        <div class="phone-frame">
          <div class="phone-status">
            <span>9:12 AM &bull; Offline-First WAL</span>
            <span>Android 15 Safe Area &bull; 100%</span>
          </div>
          <div class="screen-body">${inner}</div>
        </div>
      `;
    }

    // Highlight active field element inside device
    const activeEl = stage.querySelector(`[data-field="${state.fieldId}"]`);
    if (activeEl) activeEl.classList.add('field-active');
  }

  function renderInspector() {
    const fields = window.MAKTAB_PORTALS.fields;
    const isUr = getLang() === 'ur';
    const screenFields = Object.values(fields).filter(f => f.screen === state.screenId);
    if (!fields[state.fieldId] || fields[state.fieldId].screen !== state.screenId) {
      if (screenFields.length) state.fieldId = screenFields[0].id;
    }
    const f = fields[state.fieldId] || screenFields[0] || Object.values(fields)[0];
    const panel = document.getElementById('protoInspector');
    if (!f) {
      panel.innerHTML = '<p>Select any element on the screen to inspect its exact field specification.</p>';
      return;
    }

    const designImages = {
      public: 'assets/designs/01_public_design.jpg',
      admin: 'assets/designs/02_admin_design.jpg',
      ustad: 'assets/designs/03_ustad_design.jpg',
      parent: 'assets/designs/04_parent_design.jpg'
    };

    panel.innerHTML = `
      <div class="inspector-head">
        <div>
          <div style="font-size:11px;font-weight:800;color:var(--emerald);text-transform:uppercase;">${isUr ? 'آسان وضاحت (غیر تکنیکی)' : 'Easy Visual Explanation'}</div>
          <h3 style="margin:2px 0 0;font-size:16.5px;" class="${isUr ? 'urdu' : ''}">${esc(isUr ? f.labelUr : f.label)}</h3>
        </div>
        <span class="inspector-badge">${esc(f.required)}</span>
      </div>

      <img src="${designImages[state.portalId] || designImages.public}" alt="Visual Design Preview" style="width:100%;height:132px;object-fit:cover;border-radius:10px;border:1.5px solid var(--gold-border);margin-bottom:10px;" />

      <div style="background:var(--emerald-soft);border:1px solid var(--emerald-border);border-radius:10px;padding:11px 13px;margin-bottom:10px;font-size:14px;color:#065F46;" class="${isUr ? 'urdu' : ''}">
        <strong>${isUr ? 'یہ کیا کرتا ہے:' : 'What This Does:'}</strong> ${esc(isUr ? f.plainExplainUr : f.plainExplain)}
      </div>

      <div class="spec-grid">
        <div class="spec-item">
          <div class="spec-key">${isUr ? 'مثال (صارف کیا درج کرے گا)' : 'Simple Example (What You See / Enter)'}</div>
          <div class="spec-val"><b>${esc(f.example)}</b></div>
        </div>
        <div class="spec-item">
          <div class="spec-key">${isUr ? 'کون دیکھ سکتا ہے (پردہ اور حفاظت)' : 'Who Can See It (Privacy &amp; Purdah)'}</div>
          <div class="spec-val">${esc(f.visibility)}</div>
        </div>
        <div class="spec-item" style="background:var(--gold-soft);border-color:var(--gold-border);">
          <div class="spec-key" style="color:#92400E;">${isUr ? 'یہ کیوں ضروری ہے' : 'Why This Helps the Madrasa'}</div>
          <div class="spec-val">${esc(f.why)}</div>
        </div>
      </div>

      <div class="field-quick-list">
        <span style="width:100%;font-size:11.5px;font-weight:800;color:var(--muted);">${isUr ? 'اس اسکرین کے دیگر حصے دیکھیں:' : 'Click Other Parts of This Screen (' + screenFields.length + '):'}</span>
        ${screenFields.map(sf => `
          <button type="button" class="field-chip ${sf.id === f.id ? 'active' : ''}" data-pick-field="${sf.id}">${esc(isUr ? sf.labelUr : sf.label)}</button>
        `).join('')}
      </div>

      <details class="dev-inline-details">
        <summary>For Developers Only: Database Column &amp; Validation Rule</summary>
        <div style="margin-top:8px;">
          <div class="ltr-keep" style="margin-bottom:6px;"><span class="code-pill">${esc(f.dbTable)}.${esc(f.dbColumn)}</span></div>
          <div><b>Input Type:</b> ${esc(f.inputType)}</div>
          <div><b>Rule:</b> ${esc(f.validation)}</div>
        </div>
      </details>
    `;
  }

  function renderAll() {
    renderPortalToolbar();
    renderDeviceFrame();
    renderInspector();
  }

  function handleAction(action, el) {
    const val = el.getAttribute('data-val');
    const id = el.getAttribute('data-id');
    if (action === 'setDonFund') state.donFund = val;
    else if (action === 'verifyQr') state.verChecked = !state.verChecked;
    else if (action === 'toggleMuster') state.musterChecked = !state.musterChecked;
    else if (action === 'toggleAutoMute') state.autoMute = !state.autoMute;
    else if (action === 'cycleRoll') {
      const order = ['Present', 'Absent', 'Late', 'Excused'];
      const cur = state.rollStatus[id] || 'Present';
      state.rollStatus[id] = order[(order.indexOf(cur) + 1) % order.length];
    } else if (action === 'pinWord') {
      const order = ['', 'hifz', 'tajweed', 'luqma'];
      const cur = state.mushafTags[id] || '';
      state.mushafTags[id] = order[(order.indexOf(cur) + 1) % order.length];
    } else if (action === 'saveSabaq') state.undoQueued = true;
    else if (action === 'undoSabaq') state.undoQueued = !state.undoQueued;
    else if (action === 'simVoice') state.voiceSimulated = !state.voiceSimulated;
    else if (action === 'setChild') { state.selectedChild = val; state.audioPlaying = false; }
    else if (action === 'toggleAudio') state.audioPlaying = !state.audioPlaying;
    else if (action === 'waReply') {
      const rep = window.MAKTAB_WORKFLOWS.whatsappBotReplies[val];
      if (rep) state.waHistory = [rep];
    } else if (action === 'approveChhutti') state.chhuttiApproved = !state.chhuttiApproved;
    else if (action === 'toggleCarline') state.carlineArrived = !state.carlineArrived;
    renderAll();
  }

  function bindEvents() {
    document.getElementById('protoPortalPills').addEventListener('click', e => {
      const btn = e.target.closest('[data-select-portal]');
      if (!btn) return;
      state.portalId = btn.getAttribute('data-select-portal');
      const cur = window.MAKTAB_PORTALS.portals.find(p => p.id === state.portalId);
      if (cur && cur.screens.length) state.screenId = cur.screens[0].id;
      renderAll();
    });

    document.getElementById('protoScreenPills').addEventListener('click', e => {
      const btn = e.target.closest('[data-select-screen]');
      if (!btn) return;
      state.screenId = btn.getAttribute('data-select-screen');
      renderAll();
    });

    document.getElementById('btnXray').addEventListener('click', () => {
      state.xrayOn = !state.xrayOn;
      renderAll();
    });

    document.getElementById('protoDeviceStage').addEventListener('click', e => {
      const fieldEl = e.target.closest('[data-field]');
      if (fieldEl) {
        state.fieldId = fieldEl.getAttribute('data-field');
      }
      const actEl = e.target.closest('[data-action]');
      if (actEl) {
        handleAction(actEl.getAttribute('data-action'), actEl);
        return;
      }
      if (fieldEl) renderAll();
    });

    document.getElementById('protoInspector').addEventListener('click', e => {
      const chip = e.target.closest('[data-pick-field]');
      if (!chip) return;
      state.fieldId = chip.getAttribute('data-pick-field');
      renderAll();
    });
  }

  window.MAKTAB_PROTOTYPE = {
    init: function () {
      bindEvents();
      renderAll();
    },
    render: renderAll,
    openPortal: function (portalId) {
      state.portalId = portalId;
      const cur = window.MAKTAB_PORTALS.portals.find(p => p.id === portalId);
      if (cur && cur.screens.length) state.screenId = cur.screens[0].id;
      renderAll();
    }
  };
})();
