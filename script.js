document.addEventListener('DOMContentLoaded', () => {
    // =========================================================
    // 1. KONSTANTA RUBRIK & DATA DEFAULT
    // =========================================================
    const BACA_RUBRIC = {
        '95': { letter: 'A+', salah: '0',  ket: 'Tegas membacanya / tepat makhrajnya dan jelas — Lulus/Lanjut/Lancar (L)' },
        '90': { letter: 'A',  salah: '-1', ket: 'Salah di 1 tempat, ditegur 1-3 kali & bisa memperbaiki — Lulus/Lanjut/Lancar (L)' },
        '85': { letter: 'B+', salah: '-2', ket: 'Salah di 2 tempat, ditegur 1-3 kali & bisa memperbaiki — Lulus/Lanjut/Lancar (L)' },
        '80': { letter: 'B',  salah: '-3', ket: 'Salah di 3 tempat, ditegur 1-3 kali & bisa memperbaiki — Lulus/Lanjut/Lancar (L)' },
        '75': { letter: 'C+', salah: '-4', ket: 'Salah di 4 tempat, ditegur 1-3 kali & bisa memperbaiki — Tahsin kembali / Kurang Lancar (KL)' },
        '70': { letter: 'C',  salah: '-5', ket: 'Salah di 5 tempat — Tahsin kembali (diulang) / Kurang Lancar (KL)' },
        '65': { letter: 'D',  salah: '-6', ket: 'Salah banyak / belum lancar / telat mikir — Tahsin kembali / Kurang Lancar (KL)' }
    };

    const TULIS_RUBRIC = {
        '85': { letter: 'B+', ket: 'Apabila tulisan rapi persis seperti tulisan buku (standar anak-anak)' },
        '80': { letter: 'B',  ket: 'Apabila tulisan rapi dan tidak ada coretan sedikit pun' },
        '75': { letter: 'B-', ket: 'Apabila ada coretan sedikit' },
        '70': { letter: 'C+', ket: 'Apabila tulisan masih banyak coretan, atau bekas tipe x' }
    };

    const DEFAULT_JILID_OPTIONS = [
        'Wafa 1', 'Wafa 2', 'Wafa 3', 'Wafa 4', 'Wafa 5',
        'Wafa Tajwid', 'Wafa Gharib',
        ...Array.from({ length: 30 }, (_, i) => `Al-Qur'an Juz ${i + 1}`)
    ];

    const DEFAULT_LOGO = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 50'><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='serif' font-size='13' fill='%23999'>LOGO WAFA</text></svg>";

    const BSK_PRESET = {
        p3Keg: "Penanaman Konsep\na. Penjelasan : Setiap ... membacanya ditekan, bukan ditahan atau didengungkan\nb. Pengulangan : Guru memberikan contoh bacaan ... 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.\nLatihan:\n- Baca Tiru 2 baris (guru ke murid) diulang diacak dan murid secara acak diberikan kesempatan membaca 1 baris\n- Baca Tiru 2 baris berikutnya (murid ke murid) diulang diacak 4 baris dan setiap murid diberikan kesempatan membaca 2 baris\n- Baca Tiru 3 baris berikutnya (murid ke murid dan guru menyimak) diulang diacak 7 baris dan setiap murid diberikan kesempatan membaca 4 baris",
        p3Sarana: "Wafa BT / Kartu peraga",
        p3Waktu: "10'",
        p4Keg: "Baca Simak Klasikal (BSK)\n- Murid membaca 4 baris acak, murid lain menyimak, Guru menilai bacaan murid di kartu Prestasi.\n- Pada saat murid membaca ada kesalahan, maka murid lain langsung memberikan kode kesalahannya dengan onomatope.",
        p4Sarana: "Buku Wafa",
        p4Waktu: "30'"
    };

    const BSP_PRESET = {
        p3Keg: "Penanaman Konsep\na. Penjelasan : Setiap ... membacanya ditekan, bukan ditahan atau didengungkan\nb. Pengulangan : Guru memberikan pengulangan materi sebentar tentang cara baca ... dan contoh-contohnya.",
        p3Sarana: "Buku Wafa",
        p3Waktu: "5'",
        p4Keg: "Baca Simak Privat (BSP)\n- Guru memanggil murid satu per satu untuk membaca secara privat di hadapan guru.\n- Murid yang tidak dipanggil mengerjakan tugas mandiri (menulis, mewarnai, atau latihan lainnya).\n- Guru menilai bacaan masing-masing murid di buku Prestasi dan memberikan umpan balik langsung.",
        p4Sarana: "Buku Wafa",
        p4Waktu: "35'"
    };

    const DEMO_TEACHERS = [
        'Nor Zajuli Ghani, S.Pd',
        'M. Hidayatullah, S.Pd',
        'M. Yasir, S.Pd',
        'Fitriatus Syaidah, S.Pd',
        'Sopia Azizah, S.Ag',
        'Ilhamnor, S.Pd'
    ];

    const DEMO_DATES = [
        'Senin, 13 Juli',
        'Selasa, 14 Juli',
        'Rabu, 15 Juli',
        'Kamis, 16 Juli'
    ];

    function buildDemoSheet(teacherName) {
        if (teacherName === 'Nor Zajuli Ghani, S.Pd') {
            return {
                sheetName: teacherName,
                dates: DEMO_DATES,
                jilidOptions: DEFAULT_JILID_OPTIONS,
                blocks: [
                    {
                        id: 'block_1',
                        label: 'Kelas 4',
                        tingkat: '4',
                        students: [
                            { rowIndex: 3, no: '1', nipd: '1280', nama: 'Arjuna Dzulfikar Alfatta Hidayatullah', kelas: '4A Dayak', latestJilid: 'Wafa 4', latestHal: '11', scoresByDate: {} },
                            { rowIndex: 4, no: '2', nipd: '1392', nama: 'Muhammad Zikri', kelas: '4A Dayak', latestJilid: 'Wafa 4', latestHal: '11', scoresByDate: {} },
                            { rowIndex: 5, no: '3', nipd: '1325', nama: 'Nurfi Aisy Firdausy', kelas: '4A Dayak', latestJilid: 'Wafa 4', latestHal: '12', scoresByDate: {} },
                            { rowIndex: 6, no: '4', nipd: '1303', nama: 'Ahmad Adi Jaya', kelas: '4B Betawi', latestJilid: 'Wafa 4', latestHal: '10', scoresByDate: {} },
                            { rowIndex: 7, no: '5', nipd: '1330', nama: 'Adia Hafidzah Quraini', kelas: '4C Baduy', latestJilid: 'Wafa 4', latestHal: '11', scoresByDate: {} },
                            { rowIndex: 8, no: '6', nipd: '1288', nama: 'Muhammad Husein Alkhalifi', kelas: '4C Baduy', latestJilid: 'Wafa 4', latestHal: '11', scoresByDate: {} },
                            { rowIndex: 9, no: '7', nipd: '1353', nama: 'Najiatul Husna Nabila', kelas: '4C Baduy', latestJilid: 'Wafa 4', latestHal: '12', scoresByDate: {} },
                            { rowIndex: 10, no: '8', nipd: '1393', nama: 'Hasan', kelas: '4D Madura', latestJilid: 'Wafa 3', latestHal: '24', scoresByDate: {} },
                            { rowIndex: 11, no: '9', nipd: '1292', nama: 'Muhammad Sabiqul Ihsan', kelas: '4D Madura', latestJilid: 'Wafa 4', latestHal: '11', scoresByDate: {} },
                            { rowIndex: 12, no: '10', nipd: '1375', nama: 'Nadia Azzahra', kelas: '4D Madura', latestJilid: 'Wafa 4', latestHal: '12', scoresByDate: {} }
                        ]
                    },
                    {
                        id: 'block_2',
                        label: 'Kelas 5',
                        tingkat: '5',
                        students: [
                            { rowIndex: 16, no: '1', nipd: '1229', nama: 'Dhea Zhafira', kelas: '5A Tengger', latestJilid: 'Wafa 5', latestHal: '18', scoresByDate: {} },
                            { rowIndex: 17, no: '2', nipd: '1194', nama: 'Muhammad Rizqy Ramadhani', kelas: '5A Tengger', latestJilid: 'Wafa 5', latestHal: '19', scoresByDate: {} }
                        ]
                    }
                ]
            };
        }
        return {
            sheetName: teacherName,
            dates: DEMO_DATES,
            jilidOptions: DEFAULT_JILID_OPTIONS,
            blocks: [
                {
                    id: 'block_1',
                    label: 'Halaqah Utama',
                    tingkat: '4',
                    students: [
                        { rowIndex: 3, no: '1', nipd: '1401', nama: 'Contoh Ananda 1', kelas: '4A Dayak', latestJilid: 'Wafa 4', latestHal: '1', scoresByDate: {} },
                        { rowIndex: 4, no: '2', nipd: '1402', nama: 'Contoh Ananda 2', kelas: '4A Dayak', latestJilid: 'Wafa 4', latestHal: '2', scoresByDate: {} }
                    ]
                }
            ]
        };
    }

    // =========================================================
    // 2. STATE APLIKASI & PENYIMPANAN LOKAL
    // =========================================================
    const STORAGE_KEYS = {
        settings: 'wafa_portal_settings',
        rppDocs: 'wafa_portal_rpp_docs',
        activeRppId: 'wafa_portal_active_rpp_id',
        rppRefs: 'wafa_portal_rpp_refs',
        demoData: 'wafa_portal_demo_sheets'
    };

    const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbyqNr6o_Ux_zqgvbehzKjR8gcrh6w_Bn07y8eZ9BUtBh2vUagIUsIgEGix2VXdvoVMQXg/exec';

    const defaultSettings = {
        gasUrl: DEFAULT_GAS_URL,
        explicitDemoMode: false,
        scoreFormat: 'number',
        tempat: 'Sungai Sandung',
        semester: '1',
        kepsekJabatan: 'Mengetahui,\nKepala SDIT Ihsanul Amal',
        kepsekNama: 'Aisatu Marhamah, S.Pd.I., Gr.',
        ttdGuru: '',
        ttdKepsek: '',
        logo: DEFAULT_LOGO
    };

    function safeJsonParse(raw, fallback) {
        try {
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    }

    let settings = Object.assign({}, defaultSettings, safeJsonParse(localStorage.getItem(STORAGE_KEYS.settings), {}));
    if (!settings.gasUrl && !settings.explicitDemoMode) {
        settings.gasUrl = DEFAULT_GAS_URL;
    }
    let rppDocs = safeJsonParse(localStorage.getItem(STORAGE_KEYS.rppDocs), null);
    let activeRppId = localStorage.getItem(STORAGE_KEYS.activeRppId) || '';
    let rppRefs = safeJsonParse(localStorage.getItem(STORAGE_KEYS.rppRefs), {});
    let demoSheetCache = safeJsonParse(localStorage.getItem(STORAGE_KEYS.demoData), {});

    // Runtime state (harus dideklarasikan sebelum fungsi helper/init memakainya)
    let teachers = [];
    let activeTeacher = null;
    let currentSheetData = null;
    let activeDate = '';
    let activeBlockId = 'ALL';
    let activeMethod = 'BSK';
    let activeModalStudent = null;
    let currentZoom = 1;

    const syncKeys = [
        'judul-rpp', 'buku', 'pertemuan', 'aspek', 'kelas', 'materi', 'semester', 'indikator', 'waktu-total',
        'p1-keg', 'p1-sarana', 'p1-waktu',
        'p2-keg', 'p2-sarana', 'p2-waktu',
        'p3-keg', 'p3-sarana', 'p3-waktu',
        'p4-keg', 'p4-sarana', 'p4-waktu',
        'p5-keg', 'p5-sarana', 'p5-waktu',
        'jabatan-1', 'jabatan-2', 'nama-1', 'nama-2'
    ];

    // Impor otomatis RPP lama dari versi sebelumnya jika arsip baru masih kosong
    if (!rppDocs) {
        rppDocs = {};
        const legacyProjects = safeJsonParse(localStorage.getItem('rpp_projects'), null);
        if (legacyProjects) {
            Object.values(legacyProjects).forEach(proj => {
                if (proj && proj.docs) {
                    Object.entries(proj.docs).forEach(([id, doc]) => {
                        rppDocs[id] = Object.assign({}, doc, {
                            'ttd-1': doc['ttd-1'] || '',
                            'ttd-2': doc['ttd-2'] || ''
                        });
                    });
                }
            });
        }
    }

    if (Object.keys(rppDocs).length === 0) {
        const initId = 'rpp_' + Date.now();
        rppDocs[initId] = createDefaultRppDoc('Contoh RPP Wafa 4');
        activeRppId = initId;
    }
    if (!rppDocs[activeRppId]) {
        activeRppId = Object.keys(rppDocs)[0];
    }

    saveRppState();

    // =========================================================
    // 3. HELPERS
    // =========================================================
    function saveSettings() {
        localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    }

    function saveRppState() {
        localStorage.setItem(STORAGE_KEYS.rppDocs, JSON.stringify(rppDocs));
        localStorage.setItem(STORAGE_KEYS.activeRppId, activeRppId);
        updateRppCounters();
    }

    function saveRppRefs() {
        localStorage.setItem(STORAGE_KEYS.rppRefs, JSON.stringify(rppRefs));
    }

    function showToast(message, isError = false) {
        const container = document.getElementById('toast-container');
        const el = document.createElement('div');
        el.className = 'toast-item' + (isError ? ' error' : '');
        el.textContent = message;
        container.appendChild(el);
        setTimeout(() => el.remove(), 3500);
    }

    function getInitials(name) {
        if (!name) return 'AN';
        const parts = name.trim().split(/\s+/);
        if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
        return (parts[0][0] + parts[1][0]).toUpperCase();
    }

    function formatIndonesianDate(dateStr) {
        if (!dateStr) return '';
        const parts = dateStr.split('-');
        if (parts.length !== 3) return dateStr;
        const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
        return `${parseInt(parts[2], 10)} ${months[parseInt(parts[1], 10) - 1]} ${parts[0]}`;
    }

    // Mengubah label kolom Sheet "Senin, 13 Juli" -> { raw: "2026-07-13", display: "13 Juli 2026" }
    function parseSheetDateLabel(label) {
        const monthsMap = {
            januari: '01', februari: '02', maret: '03', april: '04', mei: '05', juni: '06',
            juli: '07', agustus: '08', september: '09', oktober: '10', november: '11', desember: '12'
        };
        const clean = (label || '').replace(/^[^,]+,\s*/, '').trim();
        const match = clean.match(/^(\d{1,2})\s+([A-Za-z]+)(?:\s+(\d{4}))?/);
        const year = (match && match[3]) ? match[3] : String(new Date().getFullYear());
        if (match) {
            const day = String(parseInt(match[1], 10)).padStart(2, '0');
            const monthNum = monthsMap[match[2].toLowerCase()];
            if (monthNum) {
                const raw = `${year}-${monthNum}-${day}`;
                return { raw, display: formatIndonesianDate(raw) };
            }
        }
        return { raw: '', display: clean || label };
    }

    function normalizeScoreToNumeric(val, rubricObj) {
        const s = String(val || '').trim();
        if (!s) return '';
        if (rubricObj[s]) return s;
        for (const [numKey, info] of Object.entries(rubricObj)) {
            if (info.letter.toLowerCase() === s.toLowerCase()) return numKey;
        }
        return s;
    }

    function formatScoreForSheet(numVal, rubricObj) {
        const s = String(numVal || '').trim();
        if (!s) return '';
        if (settings.scoreFormat === 'letter' && rubricObj[s]) {
            return rubricObj[s].letter;
        }
        return s;
    }

    function formatJilidLabel(val) {
        const v = String(val || '').trim();
        if (!v) return '';
        if (/^[1-5]$/.test(v)) return `Wafa ${v}`;
        if (/^juz\s+\d+$/i.test(v)) return `Al-Qur'an ${v}`;
        return v;
    }

    function formatBukuTitle(jilid) {
        const j = String(jilid || '').trim();
        if (!j) return 'Tilawah Wafa ...';
        if (/^[1-5]$/.test(j)) return `Tilawah Wafa ${j}`;
        if (/^wafa\s+\d+$/i.test(j)) return 'Tilawah ' + j;
        if (/^juz\s+\d+$/i.test(j)) return `Al-Qur'an ${j}`;
        return j;
    }

    function createDefaultRppDoc(title = 'Dokumen RPP Baru', overrides = {}) {
        const todayRaw = new Date().toISOString().slice(0, 10);
        const tanggalStr = settings.tempat ? `${settings.tempat}, ${formatIndonesianDate(todayRaw)}` : formatIndonesianDate(todayRaw);
        const preset = overrides.method === 'BSP' ? BSP_PRESET : BSK_PRESET;

        const base = {
            title,
            'judul-rpp': 'Rencana Pelaksanaan Pembelajaran (RPP) Wafa Buku Tilawah 4',
            logo: settings.logo || DEFAULT_LOGO,
            buku: 'Tilawah Wafa 4',
            pertemuan: '1',
            aspek: 'Membaca',
            kelas: '4',
            materi: 'Halaman ...',
            semester: settings.semester || '1',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca materi sesuai target pertemuan.',
            'waktu-total': "50'",

            'p1-keg': "a. Guru mengucapkan salam pembuka\nb. Guru mengajak murid untuk berdo'a bersama",
            'p1-sarana': '-',
            'p1-waktu': "5'",

            'p2-keg': '-',
            'p2-sarana': '-',
            'p2-waktu': '-',

            'p3-keg': preset.p3Keg,
            'p3-sarana': preset.p3Sarana,
            'p3-waktu': preset.p3Waktu,

            'p4-keg': preset.p4Keg,
            'p4-sarana': preset.p4Sarana,
            'p4-waktu': preset.p4Waktu,

            'p5-keg': 'Guru mengajak murid kembali mengangkat tangan dan berdoa bersama, lalu menutup pembelajaran dengan salam.',
            'p5-sarana': '-',
            'p5-waktu': "5'",

            tempat: settings.tempat || 'Sungai Sandung',
            tanggal_raw: todayRaw,
            tanggal: tanggalStr,
            'jabatan-1': settings.kepsekJabatan || 'Mengetahui,\nKepala SDIT Ihsanul Amal',
            'jabatan-2': 'Guru Wafa',
            'nama-1': settings.kepsekNama || 'Aisatu Marhamah, S.Pd.I., Gr.',
            'nama-2': activeTeacher || 'Nor Zajuli Ghani, S.Pd.',
            'ttd-1': settings.ttdKepsek || '',
            'ttd-2': settings.ttdGuru || ''
        };

        return Object.assign(base, overrides);
    }

    function updateRppCounters() {
        const count = Object.keys(rppDocs).length;
        const dockBadge = document.getElementById('dock-rpp-count');
        const archiveCount = document.getElementById('rpp-archive-count');
        if (dockBadge) dockBadge.textContent = count;
        if (archiveCount) archiveCount.textContent = `${count} dokumen RPP tersimpan di perangkat ini`;
    }

    function resizeTextarea(el) {
        if (!el || !el.classList.contains('auto-resize')) return;
        el.style.height = 'auto';
        el.style.height = el.scrollHeight + 'px';
    }

    function updateConnectionBadge() {
        const pill = document.getElementById('connection-pill');
        const label = document.getElementById('connection-label');
        if (settings.gasUrl) {
            pill.classList.add('online');
            pill.classList.remove('demo');
            label.textContent = 'Terhubung Google Sheet';
        } else {
            pill.classList.remove('online');
            pill.classList.add('demo');
            label.textContent = 'Mode Demo Lokal';
        }
    }

    // =========================================================
    // 4. NAVIGASI ANTAR LAYAR
    // =========================================================
    function switchView(viewId) {
        document.querySelectorAll('.view-screen').forEach(v => v.classList.remove('active'));
        const target = document.getElementById(viewId);
        if (target) target.classList.add('active');

        const backBtn = document.getElementById('btn-back-teachers');
        const dock = document.getElementById('floating-dock');

        if (viewId === 'view-teachers') {
            backBtn.classList.add('hidden');
            dock.classList.add('hidden');
        } else {
            backBtn.classList.remove('hidden');
            dock.classList.remove('hidden');
        }

        document.querySelectorAll('.dock-btn[data-dock]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.dock === viewId);
        });

        if (viewId === 'view-rpp') {
            renderAllRppPages();
            updateRppSelector();
            loadRppSidebarFromActive();
            autoFitA4ZoomOnMobile();
        }
    }

    // =========================================================
    // 5. LAYER DATA GOOGLE APPS SCRIPT / DEMO
    // =========================================================
    async function loadTeacherList() {
        const grid = document.getElementById('teacher-grid');
        grid.innerHTML = '<p style="color:#94a3b8;font-size:13px;">Memuat daftar guru...</p>';

        if (settings.gasUrl) {
            try {
                const res = await fetch(`${settings.gasUrl}?action=sheets`);
                const json = await res.json();
                if (json.status === 'ok' && Array.isArray(json.sheets)) {
                    teachers = json.sheets.map(s => s.name);
                    renderTeacherGrid(teachers);
                    return;
                }
                showToast(json.message || 'Gagal membaca tab Google Sheet', true);
            } catch (err) {
                showToast('Gagal terhubung ke Google Sheet. Menampilkan mode demo.', true);
            }
        }

        teachers = DEMO_TEACHERS;
        renderTeacherGrid(teachers);
    }

    function renderTeacherGrid(list) {
        const grid = document.getElementById('teacher-grid');
        const q = (document.getElementById('search-teacher').value || '').toLowerCase();
        const filtered = list.filter(name => name.toLowerCase().includes(q));

        grid.innerHTML = '';
        if (filtered.length === 0) {
            grid.innerHTML = '<p style="color:#94a3b8;font-size:13px;">Nama guru tidak ditemukan.</p>';
            return;
        }

        filtered.forEach(name => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'teacher-pill-btn';
            btn.innerHTML = `
                <div class="avatar-gold">${getInitials(name)}</div>
                <div>
                    <div class="teacher-pill-name">${name}</div>
                    <div class="teacher-pill-sub">${settings.gasUrl ? 'Tab Google Sheet' : 'Data Demo Offline'}</div>
                </div>
            `;
            btn.addEventListener('click', () => openTeacherWorkspace(name));
            grid.appendChild(btn);
        });
    }

    async function openTeacherWorkspace(teacherName) {
        activeTeacher = teacherName;
        document.getElementById('active-teacher-title').textContent = teacherName;
        switchView('view-grading');

        const studentGrid = document.getElementById('student-grid');
        studentGrid.innerHTML = '<p style="color:#94a3b8;font-size:13px;">Memuat data ananda...</p>';

        if (settings.gasUrl) {
            try {
                const res = await fetch(`${settings.gasUrl}?action=sheetData&sheet=${encodeURIComponent(teacherName)}`);
                const json = await res.json();
                if (json.status === 'ok') {
                    currentSheetData = json;
                    initTeacherSessionControls();
                    return;
                }
                showToast(json.message || 'Gagal membaca data guru dari Sheet', true);
            } catch (err) {
                showToast('Koneksi gagal, memakai data lokal sementara.', true);
            }
        }

        if (!demoSheetCache[teacherName]) {
            demoSheetCache[teacherName] = buildDemoSheet(teacherName);
            localStorage.setItem(STORAGE_KEYS.demoData, JSON.stringify(demoSheetCache));
        }
        currentSheetData = demoSheetCache[teacherName];
        initTeacherSessionControls();
    }

    function initTeacherSessionControls() {
        const dateSelect = document.getElementById('session-date-select');
        dateSelect.innerHTML = '';

        const dates = (currentSheetData && currentSheetData.dates && currentSheetData.dates.length)
            ? currentSheetData.dates
            : DEMO_DATES;

        dates.forEach(d => {
            const opt = document.createElement('option');
            opt.value = d;
            opt.textContent = d;
            dateSelect.appendChild(opt);
        });

        // Pilih tanggal default secara cerdas: cocokkan tanggal hari ini, atau tanggal terakhir yang sudah terisi nilai
        const months = ['januari', 'februari', 'maret', 'april', 'mei', 'juni', 'juli', 'agustus', 'september', 'oktober', 'november', 'desember'];
        const now = new Date();
        const todayTag = `${now.getDate()} ${months[now.getMonth()]}`;
        let defaultDate = dates.find(d => d.toLowerCase().includes(todayTag));

        if (!defaultDate) {
            const filledDateSet = new Set();
            (currentSheetData.blocks || []).forEach(b => {
                b.students.forEach(s => {
                    Object.keys(s.scoresByDate || {}).forEach(dt => filledDateSet.add(dt));
                });
            });
            for (let i = dates.length - 1; i >= 0; i--) {
                if (filledDateSet.has(dates[i])) {
                    defaultDate = dates[i];
                    break;
                }
            }
        }

        activeDate = defaultDate || dates[0] || '';
        dateSelect.value = activeDate;

        // Populate Block Pills
        const blockRow = document.getElementById('block-pills-row');
        blockRow.innerHTML = '';
        const blocks = currentSheetData.blocks || [];

        if (blocks.length > 1) {
            const allBtn = document.createElement('button');
            allBtn.type = 'button';
            allBtn.className = 'block-pill active';
            allBtn.textContent = `Semua (${blocks.reduce((a, b) => a + b.students.length, 0)})`;
            allBtn.addEventListener('click', () => {
                activeBlockId = 'ALL';
                renderBlockPillsState();
                renderStudentGrid();
            });
            blockRow.appendChild(allBtn);

            blocks.forEach(b => {
                const pill = document.createElement('button');
                pill.type = 'button';
                pill.className = 'block-pill';
                pill.dataset.blockId = b.id;
                pill.textContent = `${b.label} (${b.students.length})`;
                pill.addEventListener('click', () => {
                    activeBlockId = b.id;
                    renderBlockPillsState();
                    renderStudentGrid();
                });
                blockRow.appendChild(pill);
            });
            activeBlockId = 'ALL';
        } else if (blocks.length === 1) {
            activeBlockId = blocks[0].id;
            const infoPill = document.createElement('span');
            infoPill.className = 'block-pill active';
            infoPill.textContent = `${blocks[0].label} (${blocks[0].students.length} Ananda)`;
            blockRow.appendChild(infoPill);
        }

        // Populate Jilid dropdown inside student modal
        const jilidSelect = document.getElementById('modal-jilid');
        jilidSelect.innerHTML = '<option value="">-- Pilih Jilid/Juz --</option>';
        const opts = (currentSheetData.jilidOptions && currentSheetData.jilidOptions.length)
            ? currentSheetData.jilidOptions
            : DEFAULT_JILID_OPTIONS;

        opts.forEach(val => {
            const opt = document.createElement('option');
            opt.value = val;
            opt.textContent = formatJilidLabel(val);
            jilidSelect.appendChild(opt);
        });

        renderStudentGrid();
    }

    function renderBlockPillsState() {
        document.querySelectorAll('#block-pills-row .block-pill').forEach(pill => {
            const id = pill.dataset.blockId || 'ALL';
            pill.classList.toggle('active', id === activeBlockId);
        });
    }

    function getVisibleStudents() {
        if (!currentSheetData || !currentSheetData.blocks) return [];
        const q = (document.getElementById('search-student').value || '').toLowerCase();
        const result = [];

        currentSheetData.blocks.forEach(block => {
            if (activeBlockId !== 'ALL' && block.id !== activeBlockId) return;
            block.students.forEach(st => {
                if (!q || st.nama.toLowerCase().includes(q) || st.kelas.toLowerCase().includes(q)) {
                    result.push({ block, student: st });
                }
            });
        });
        return result;
    }

    function getRefKey(blockId) {
        return `${activeTeacher}__${activeDate}__${blockId}`;
    }

    function renderStudentGrid() {
        const grid = document.getElementById('student-grid');
        const list = getVisibleStudents();
        grid.innerHTML = '';

        let filledCount = 0;
        const refNames = [];

        list.forEach(({ block, student }) => {
            const score = (student.scoresByDate && student.scoresByDate[activeDate]) || {};
            const hasTulis = Boolean(score.tulis);
            const hasBaca = Boolean(score.baca);
            const hasJilid = Boolean(score.jilid || score.hal);
            if (hasTulis || hasBaca || hasJilid) filledCount++;

            const isRef = rppRefs[getRefKey(block.id)] === String(student.rowIndex);
            if (isRef) refNames.push(`${student.nama} (${block.label})`);

            const summaryParts = [];
            if (hasBaca) summaryParts.push(`Baca: ${score.baca}`);
            if (hasTulis) summaryParts.push(`Tulis: ${score.tulis}`);
            if (score.jilid || score.hal) summaryParts.push(`${formatJilidLabel(score.jilid)} Hal. ${score.hal || '-'}`.trim());

            const fallbackPrev = (student.latestJilid || student.latestHal)
                ? `Terakhir: ${formatJilidLabel(student.latestJilid)} Hal. ${student.latestHal || '-'}`.trim()
                : 'Belum ada nilai tanggal ini';

            const card = document.createElement('div');
            card.className = 'student-card' + (isRef ? ' is-rpp-ref' : '');
            card.innerHTML = `
                <div class="avatar-gold">${getInitials(student.nama)}</div>
                <div class="student-card-body">
                    <div class="student-name-row">
                        <span class="student-name">${student.nama}</span>
                        <span class="student-class-tag">${student.kelas || block.label}</span>
                    </div>
                    <div class="student-meta-row">
                        <div class="student-dots">
                            <span class="dot ${hasTulis ? 'filled-tulis' : ''}" title="Nilai Tulis"></span>
                            <span class="dot ${hasBaca ? 'filled-baca' : ''}" title="Nilai Baca"></span>
                            <span class="dot ${hasJilid ? 'filled-jilid' : ''}" title="Jilid & Hal"></span>
                        </div>
                        <span class="student-summary-text ${summaryParts.length ? 'has-data' : ''}">
                            ${summaryParts.length ? summaryParts.join(' · ') : fallbackPrev}
                        </span>
                        ${isRef ? '<span class="rpp-star-badge">⭐ RPP</span>' : ''}
                    </div>
                </div>
            `;
            card.addEventListener('click', () => openStudentModal(block, student));
            grid.appendChild(card);
        });

        document.getElementById('stat-progress').textContent = `${filledCount} / ${list.length} Ananda`;
        document.getElementById('stat-rpp-student').textContent = refNames.length
            ? refNames.join(', ')
            : 'Belum dipilih (tap kartu ananda)';
    }

    // =========================================================
    // 6. BOTTOM-SHEET MODAL PENILAIAN ANANDA
    // =========================================================
    function openStudentModal(block, student) {
        activeModalStudent = { block, student };
        const existing = (student.scoresByDate && student.scoresByDate[activeDate]) || {};

        document.getElementById('modal-avatar').textContent = getInitials(student.nama);
        document.getElementById('modal-student-name').textContent = student.nama;
        document.getElementById('modal-student-meta').textContent = `${student.kelas || block.label} · NIPD ${student.nipd || '-'} · ${activeDate}`;

        const prevEl = document.getElementById('modal-prev-info');
        if (student.latestJilid || student.latestHal) {
            const prevJilidText = formatJilidLabel(student.latestJilid) || '-';
            prevEl.innerHTML = `
                <span>Capaian terakhir: <strong>${prevJilidText} Hal. ${student.latestHal || '-'}</strong></span>
                <button type="button" class="btn-next-hal-mini" id="btn-quick-next-hal">Lanjut +1 Hal</button>
            `;
            document.getElementById('btn-quick-next-hal').addEventListener('click', () => {
                const jilidSel = document.getElementById('modal-jilid');
                if (!jilidSel.value && student.latestJilid) {
                    ensureSelectOption(jilidSel, student.latestJilid);
                    jilidSel.value = student.latestJilid;
                }
                const nextHal = (parseInt(student.latestHal, 10) || 0) + 1;
                document.getElementById('modal-hal').value = String(nextHal);
            });
        } else {
            prevEl.textContent = 'Pertemuan lalu: Belum ada catatan';
        }

        // Set Baca & Tulis selections
        const bacaNum = normalizeScoreToNumeric(existing.baca, BACA_RUBRIC);
        const tulisNum = normalizeScoreToNumeric(existing.tulis, TULIS_RUBRIC);
        setBacaChipSelection(bacaNum);
        setTulisChipSelection(tulisNum);

        // Set Jilid & Hal (fallback hint ke latest jika kosong? biar guru sengaja pilih atau tekan +1, tapi jilid otomatis prefill jika sudah ada)
        const jilidSelect = document.getElementById('modal-jilid');
        const targetJilid = existing.jilid || student.latestJilid || '';
        if (targetJilid) ensureSelectOption(jilidSelect, targetJilid);
        jilidSelect.value = targetJilid;

        document.getElementById('modal-hal').value = existing.hal || '';
        document.getElementById('modal-is-rpp-ref').checked = rppRefs[getRefKey(block.id)] === String(student.rowIndex);

        document.getElementById('student-modal-backdrop').classList.remove('hidden');
    }

    function ensureSelectOption(selectEl, val) {
        const exists = Array.from(selectEl.options).some(o => o.value === val);
        if (!exists && val) {
            const opt = document.createElement('option');
            opt.value = val;
            opt.textContent = formatJilidLabel(val);
            selectEl.appendChild(opt);
        }
    }

    function setBacaChipSelection(val) {
        document.querySelectorAll('#chips-nilai-baca .rubric-chip').forEach(btn => {
            btn.classList.toggle('selected', btn.dataset.baca === val);
        });
        const badge = document.getElementById('badge-nilai-baca');
        const desc = document.getElementById('desc-nilai-baca');
        if (val && BACA_RUBRIC[val]) {
            badge.textContent = `${val} (${BACA_RUBRIC[val].letter} · ${BACA_RUBRIC[val].salah})`;
            desc.textContent = BACA_RUBRIC[val].ket;
        } else {
            badge.textContent = 'Belum diisi';
            desc.textContent = 'Pilih predikat baca sesuai ketepatan makhraj & jumlah kesalahan.';
        }
    }

    function setTulisChipSelection(val) {
        document.querySelectorAll('#chips-nilai-tulis .rubric-chip').forEach(btn => {
            btn.classList.toggle('selected', btn.dataset.tulis === val);
        });
        const badge = document.getElementById('badge-nilai-tulis');
        const desc = document.getElementById('desc-nilai-tulis');
        if (val && TULIS_RUBRIC[val]) {
            badge.textContent = `${val} (${TULIS_RUBRIC[val].letter})`;
            desc.textContent = TULIS_RUBRIC[val].ket;
        } else {
            badge.textContent = 'Belum diisi';
            desc.textContent = 'Pilih kerapian tulisan sesuai standar Wafa Menulis.';
        }
    }

    async function postRecordsToSheet(teacherName, dateHeader, records) {
        if (!settings.gasUrl || !records || records.length === 0) {
            return { status: 'local', updatedCount: records ? records.length : 0 };
        }
        const res = await fetch(settings.gasUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
                sheetName: teacherName,
                dateHeader: dateHeader,
                records: records
            }),
            redirect: 'follow'
        });
        return await res.json();
    }

    function saveModalStudent(goNext = false) {
        if (!activeModalStudent) return;
        const { block, student } = activeModalStudent;

        const selectedBaca = document.querySelector('#chips-nilai-baca .rubric-chip.selected');
        const selectedTulis = document.querySelector('#chips-nilai-tulis .rubric-chip.selected');

        const bacaRaw = selectedBaca ? selectedBaca.dataset.baca : '';
        const tulisRaw = selectedTulis ? selectedTulis.dataset.tulis : '';
        const jilid = document.getElementById('modal-jilid').value;
        const hal = document.getElementById('modal-hal').value.trim();

        const formattedScore = {
            tulis: formatScoreForSheet(tulisRaw, TULIS_RUBRIC),
            baca: formatScoreForSheet(bacaRaw, BACA_RUBRIC),
            jilid: jilid,
            hal: hal
        };

        if (!student.scoresByDate) student.scoresByDate = {};
        student.scoresByDate[activeDate] = formattedScore;

        if (jilid) student.latestJilid = jilid;
        if (hal) student.latestHal = hal;

        const refKey = getRefKey(block.id);
        if (document.getElementById('modal-is-rpp-ref').checked) {
            rppRefs[refKey] = String(student.rowIndex);
            saveRppRefs();
        } else if (rppRefs[refKey] === String(student.rowIndex)) {
            delete rppRefs[refKey];
            saveRppRefs();
        }

        if (!settings.gasUrl) {
            demoSheetCache[activeTeacher] = currentSheetData;
            localStorage.setItem(STORAGE_KEYS.demoData, JSON.stringify(demoSheetCache));
        } else if (formattedScore.tulis || formattedScore.baca || formattedScore.jilid || formattedScore.hal) {
            // Auto-simpan langsung ke Google Sheet di latar belakang setiap selesai menilai 1 ananda
            const teacherSnapshot = activeTeacher;
            const dateSnapshot = activeDate;
            const singleRecord = [{
                rowIndex: student.rowIndex,
                nipd: student.nipd,
                ...formattedScore
            }];
            postRecordsToSheet(teacherSnapshot, dateSnapshot, singleRecord)
                .then(json => {
                    if (json.status === 'ok') {
                        showToast(`${student.nama} tersimpan ke Sheet (${dateSnapshot}).`);
                    } else {
                        showToast(json.message || 'Gagal auto-simpan ke Sheet', true);
                    }
                })
                .catch(err => showToast('Gagal kirim ke Sheet: ' + err.message, true));
        }

        renderStudentGrid();

        if (goNext) {
            const visible = getVisibleStudents();
            const currentIdx = visible.findIndex(item => item.student.rowIndex === student.rowIndex);
            if (currentIdx !== -1 && currentIdx + 1 < visible.length) {
                const nextItem = visible[currentIdx + 1];
                openStudentModal(nextItem.block, nextItem.student);
                return;
            }
            showToast('Sudah sampai ananda terakhir di daftar.');
        }

        document.getElementById('student-modal-backdrop').classList.add('hidden');
        activeModalStudent = null;
    }

    // =========================================================
    // 7. KIRIM NILAI KE GOOGLE SHEET & BUAT RPP A4 OTOMATIS
    // =========================================================
    async function submitSessionAndGenerateRpp() {
        if (!currentSheetData || !activeTeacher) return;

        const visible = getVisibleStudents();
        const records = [];

        visible.forEach(({ student }) => {
            const score = student.scoresByDate && student.scoresByDate[activeDate];
            if (score && (score.tulis || score.baca || score.jilid || score.hal)) {
                records.push({
                    rowIndex: student.rowIndex,
                    nipd: student.nipd,
                    tulis: score.tulis || '',
                    baca: score.baca || '',
                    jilid: score.jilid || '',
                    hal: score.hal || ''
                });
            }
        });

        if (records.length === 0) {
            showToast('Belum ada nilai ananda yang diisi pada tanggal ini.', true);
            return;
        }

        // 1) Kirim ke Google Sheet jika URL terhubung
        if (settings.gasUrl) {
            try {
                showToast(`Mengirim ${records.length} nilai ke "${activeDate}"...`);
                const json = await postRecordsToSheet(activeTeacher, activeDate, records);
                if (json.status !== 'ok') {
                    showToast(json.message || 'Gagal menyimpan ke Google Sheet', true);
                    return;
                }
                showToast(`${json.updatedCount} nilai masuk ke kolom "${activeDate}"!`);
            } catch (err) {
                showToast('Gagal menghubungi Google Sheet: ' + err.message, true);
                return;
            }
        } else {
            demoSheetCache[activeTeacher] = currentSheetData;
            localStorage.setItem(STORAGE_KEYS.demoData, JSON.stringify(demoSheetCache));
            showToast(`Mode Demo: ${records.length} nilai disimpan secara lokal.`);
        }

        // 2) Buat atau perbarui RPP A4 per blok yang memiliki data
        const pertemuan = document.getElementById('session-pertemuan-input').value.trim() || '1';
        const parsedDate = parseSheetDateLabel(activeDate);
        const generatedIds = [];

        (currentSheetData.blocks || []).forEach(block => {
            if (activeBlockId !== 'ALL' && block.id !== activeBlockId) return;

            const refRowId = rppRefs[getRefKey(block.id)];
            let refEntry = block.students.find(s => String(s.rowIndex) === refRowId);
            if (!refEntry) {
                refEntry = block.students.find(s => {
                    const sc = s.scoresByDate && s.scoresByDate[activeDate];
                    return sc && (sc.jilid || sc.hal);
                });
            }
            if (!refEntry) return;

            const refScore = (refEntry.scoresByDate && refEntry.scoresByDate[activeDate]) || {};
            const jilid = refScore.jilid || refEntry.latestJilid || 'Wafa 4';
            const hal = refScore.hal || refEntry.latestHal || '...';
            const bukuDisplay = formatBukuTitle(jilid);
            const tingkatMatch = (refEntry.kelas || block.label || '').match(/(\d+)/);
            const kelasDisplay = tingkatMatch ? tingkatMatch[1] : (block.tingkat || '4');

            const docKey = `rpp_${activeTeacher.replace(/[^a-z0-9]/gi, '_')}_${block.id}_${activeDate.replace(/[^a-z0-9]/gi, '_')}`;
            const tanggalStr = settings.tempat
                ? `${settings.tempat}, ${parsedDate.display}`
                : parsedDate.display;

            rppDocs[docKey] = createDefaultRppDoc(
                `${block.label} · Pert. ${pertemuan} (${activeDate})`,
                {
                    method: activeMethod,
                    'judul-rpp': `Rencana Pelaksanaan Pembelajaran (RPP) Wafa Buku ${bukuDisplay}`,
                    buku: bukuDisplay,
                    pertemuan: pertemuan,
                    kelas: kelasDisplay,
                    materi: `Halaman ${hal}`,
                    indikator: `Siswa mampu mengenal, memahami, dan membaca ${bukuDisplay} halaman ${hal}.`,
                    tanggal_raw: parsedDate.raw,
                    tanggal: tanggalStr,
                    'nama-2': activeTeacher,
                    'ttd-1': settings.ttdKepsek || '',
                    'ttd-2': settings.ttdGuru || ''
                }
            );
            generatedIds.push(docKey);
        });

        if (generatedIds.length > 0) {
            activeRppId = generatedIds[0];
            saveRppState();
            showToast(`RPP A4 (${activeMethod}) otomatis dibuat! Buka tab RPP A4 untuk pratinjau/cetak.`);
        } else {
            showToast('Nilai tersimpan, namun belum ada Jilid/Halaman untuk membuat RPP.', true);
        }
    }

    // =========================================================
    // 8. ENGINE RPP A4 (TWO-WAY SYNC, TTD DIGITAL, CETAK PDF)
    // =========================================================
    function renderAllRppPages() {
        const container = document.getElementById('preview-container');
        const template = document.getElementById('paper-template');
        container.innerHTML = '';

        Object.keys(rppDocs).forEach(id => {
            const doc = rppDocs[id];
            const clone = template.content.cloneNode(true);
            const paperEl = clone.querySelector('.paper');
            paperEl.dataset.docId = id;

            // Logo
            paperEl.querySelector('.logo-preview').src = doc.logo || DEFAULT_LOGO;

            // Digital Signatures (TTD 1 Kepsek & TTD 2 Guru)
            ['1', '2'].forEach(slot => {
                const imgEl = paperEl.querySelector(`.out-ttd-${slot}`);
                const dataUrl = doc[`ttd-${slot}`];
                if (imgEl) {
                    if (dataUrl) {
                        imgEl.src = dataUrl;
                        imgEl.classList.remove('hidden');
                    } else {
                        imgEl.src = '';
                        imgEl.classList.add('hidden');
                    }
                }
            });

            // Sync Text Keys & Contenteditable
            syncKeys.forEach(key => {
                const el = paperEl.querySelector(`.out-${key}`);
                if (!el) return;
                el.textContent = doc[key] || '';

                el.addEventListener('input', e => {
                    const val = e.target.textContent;
                    rppDocs[id][key] = val;
                    saveRppState();
                    if (id === activeRppId) {
                        const inputEl = document.getElementById(`input-${key}`);
                        if (inputEl) {
                            inputEl.value = val;
                            if (inputEl.tagName === 'TEXTAREA') resizeTextarea(inputEl);
                        }
                    }
                });

                el.addEventListener('paste', e => {
                    e.preventDefault();
                    const text = (e.originalEvent || e).clipboardData.getData('text/plain');
                    document.execCommand('insertText', false, text);
                });
            });

            // Combined Date
            const outTanggal = paperEl.querySelector('.out-tanggal');
            if (outTanggal) {
                if (doc.tanggal && !doc.tempat) {
                    outTanggal.textContent = doc.tanggal;
                } else {
                    const formatted = formatIndonesianDate(doc.tanggal_raw);
                    outTanggal.textContent = `${doc.tempat || ''}, ${formatted}`.replace(/^, |^,$/, '');
                }
                outTanggal.addEventListener('input', e => {
                    rppDocs[id].tanggal = e.target.textContent;
                    saveRppState();
                });
            }

            paperEl.addEventListener('click', () => {
                if (activeRppId !== id) {
                    activeRppId = id;
                    saveRppState();
                    updateRppSelector();
                    loadRppSidebarFromActive();
                    updateActivePaperHighlight();
                }
            });

            paperEl.style.zoom = currentZoom;
            container.appendChild(clone);
        });

        updateActivePaperHighlight();
    }

    function updateActivePaperHighlight(scrollTo = false) {
        document.querySelectorAll('.paper.a4').forEach(paper => {
            const isActive = paper.dataset.docId === activeRppId;
            paper.classList.toggle('active', isActive);
            if (isActive && scrollTo) {
                paper.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }

    function updateRppSelector() {
        const sel = document.getElementById('rpp-doc-selector');
        sel.innerHTML = '';
        Object.keys(rppDocs).forEach(id => {
            const opt = document.createElement('option');
            opt.value = id;
            opt.textContent = rppDocs[id].title || 'Dokumen Tanpa Nama';
            opt.selected = id === activeRppId;
            sel.appendChild(opt);
        });
    }

    function loadRppSidebarFromActive() {
        const doc = rppDocs[activeRppId];
        if (!doc) return;

        document.getElementById('input-doc-title').value = doc.title || '';
        syncKeys.forEach(key => {
            const el = document.getElementById(`input-${key}`);
            if (el) {
                el.value = doc[key] || '';
                if (el.tagName === 'TEXTAREA') resizeTextarea(el);
            }
        });

        document.getElementById('input-tempat').value = doc.tempat || '';
        document.getElementById('input-tanggal_raw').value = doc.tanggal_raw || '';
    }

    function setupRppEditorBindings() {
        document.getElementById('rpp-doc-selector').addEventListener('change', e => {
            activeRppId = e.target.value;
            saveRppState();
            loadRppSidebarFromActive();
            updateActivePaperHighlight(true);
        });

        document.getElementById('input-doc-title').addEventListener('input', e => {
            rppDocs[activeRppId].title = e.target.value;
            saveRppState();
            const opt = document.querySelector(`#rpp-doc-selector option[value="${activeRppId}"]`);
            if (opt) opt.textContent = e.target.value;
        });

        syncKeys.forEach(key => {
            const el = document.getElementById(`input-${key}`);
            if (!el) return;
            el.addEventListener('input', e => {
                const val = e.target.value;
                rppDocs[activeRppId][key] = val;
                saveRppState();
                const paper = document.querySelector(`.paper.a4[data-doc-id="${activeRppId}"]`);
                if (paper) {
                    const out = paper.querySelector(`.out-${key}`);
                    if (out) out.textContent = val;
                }
            });
        });

        // Date Inputs
        const inputTempat = document.getElementById('input-tempat');
        const inputTgl = document.getElementById('input-tanggal_raw');
        function syncDateField() {
            const doc = rppDocs[activeRppId];
            doc.tempat = inputTempat.value;
            doc.tanggal_raw = inputTgl.value;
            const formatted = formatIndonesianDate(inputTgl.value);
            let combined = `${inputTempat.value}, ${formatted}`;
            if (!inputTempat.value) combined = formatted;
            if (!formatted) combined = inputTempat.value;
            doc.tanggal = combined;
            saveRppState();
            const paper = document.querySelector(`.paper.a4[data-doc-id="${activeRppId}"]`);
            if (paper) {
                const out = paper.querySelector('.out-tanggal');
                if (out) out.textContent = combined;
            }
        }
        inputTempat.addEventListener('input', syncDateField);
        inputTgl.addEventListener('input', syncDateField);

        // Logo & Digital TTD Upload
        function bindImageInput(inputId, docKey, selectorClass, isLogo = false) {
            const el = document.getElementById(inputId);
            if (!el) return;
            el.addEventListener('change', e => {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = ev => {
                    const dataUrl = ev.target.result;
                    rppDocs[activeRppId][docKey] = dataUrl;
                    saveRppState();
                    const paper = document.querySelector(`.paper.a4[data-doc-id="${activeRppId}"]`);
                    if (paper) {
                        const img = paper.querySelector(selectorClass);
                        if (img) {
                            img.src = dataUrl;
                            if (!isLogo) img.classList.remove('hidden');
                        }
                    }
                };
                reader.readAsDataURL(file);
            });
        }

        bindImageInput('logo-input', 'logo', '.logo-preview', true);
        bindImageInput('input-ttd-1', 'ttd-1', '.out-ttd-1');
        bindImageInput('input-ttd-2', 'ttd-2', '.out-ttd-2');

        ['1', '2'].forEach(slot => {
            document.getElementById(`btn-clear-ttd-${slot}`).addEventListener('click', () => {
                rppDocs[activeRppId][`ttd-${slot}`] = '';
                saveRppState();
                const paper = document.querySelector(`.paper.a4[data-doc-id="${activeRppId}"]`);
                if (paper) {
                    const img = paper.querySelector(`.out-ttd-${slot}`);
                    if (img) {
                        img.src = '';
                        img.classList.add('hidden');
                    }
                }
                showToast(`TTD Pihak ${slot === '1' ? 'Kepsek' : 'Guru'} dihapus dari RPP ini.`);
            });
        });

        // Apply-to-All buttons injection for every data-sync-label
        document.querySelectorAll('label[data-sync-label]').forEach(label => {
            const key = label.dataset.syncLabel;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn-apply-all';
            btn.title = 'Terapkan ke SEMUA dokumen RPP';
            btn.textContent = '📋 Terapkan Semua';
            btn.addEventListener('click', e => {
                e.preventDefault();
                if (!confirm(`Terapkan isian ini ke SEMUA (${Object.keys(rppDocs).length}) dokumen RPP?`)) return;
                const src = rppDocs[activeRppId];
                Object.keys(rppDocs).forEach(id => {
                    if (key === 'tempat' || key === 'tanggal_raw') {
                        rppDocs[id][key] = src[key];
                        const formatted = formatIndonesianDate(rppDocs[id].tanggal_raw);
                        let combined = `${rppDocs[id].tempat || ''}, ${formatted}`;
                        if (!rppDocs[id].tempat) combined = formatted;
                        if (!formatted) combined = rppDocs[id].tempat || '';
                        rppDocs[id].tanggal = combined;
                    } else {
                        rppDocs[id][key] = src[key];
                    }
                });
                saveRppState();
                renderAllRppPages();
                showToast('Berhasil diterapkan ke semua dokumen RPP.');
            });
            label.appendChild(btn);
        });

        // Presets BSK / BSP
        document.getElementById('btn-p4-bsk').addEventListener('click', () => applyPresetToActiveRpp(BSK_PRESET));
        document.getElementById('btn-p4-bsp').addEventListener('click', () => applyPresetToActiveRpp(BSP_PRESET));

        // New / Copy / Delete RPP
        document.getElementById('btn-rpp-new').addEventListener('click', () => {
            const id = 'rpp_' + Date.now();
            rppDocs[id] = createDefaultRppDoc(`RPP Baru ${Object.keys(rppDocs).length + 1}`);
            activeRppId = id;
            saveRppState();
            renderAllRppPages();
            updateRppSelector();
            loadRppSidebarFromActive();
            updateActivePaperHighlight(true);
        });

        document.getElementById('btn-rpp-copy').addEventListener('click', () => {
            const id = 'rpp_' + Date.now();
            const copy = JSON.parse(JSON.stringify(rppDocs[activeRppId]));
            copy.title = (copy.title || 'RPP') + ' (Salinan)';
            const pert = parseInt(copy.pertemuan, 10);
            if (!isNaN(pert)) copy.pertemuan = String(pert + 1);
            rppDocs[id] = copy;
            activeRppId = id;
            saveRppState();
            renderAllRppPages();
            updateRppSelector();
            loadRppSidebarFromActive();
            updateActivePaperHighlight(true);
        });

        document.getElementById('btn-rpp-delete').addEventListener('click', () => {
            if (Object.keys(rppDocs).length <= 1) {
                showToast('Tidak bisa menghapus dokumen RPP terakhir.', true);
                return;
            }
            if (!confirm(`Hapus RPP "${rppDocs[activeRppId].title}"?`)) return;
            delete rppDocs[activeRppId];
            activeRppId = Object.keys(rppDocs)[0];
            saveRppState();
            renderAllRppPages();
            updateRppSelector();
            loadRppSidebarFromActive();
        });

        // Find & Replace
        document.getElementById('btn-replace-all').addEventListener('click', () => {
            const findStr = document.getElementById('input-find').value;
            const replaceStr = document.getElementById('input-replace').value;
            if (!findStr) {
                showToast('Masukkan kata yang ingin dicari.', true);
                return;
            }
            if (!confirm(`Ganti semua "${findStr}" menjadi "${replaceStr}" di seluruh RPP?`)) return;
            const esc = findStr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(esc, 'g');
            let count = 0;

            Object.keys(rppDocs).forEach(id => {
                Object.keys(rppDocs[id]).forEach(k => {
                    if (typeof rppDocs[id][k] === 'string' && k !== 'logo' && k !== 'ttd-1' && k !== 'ttd-2') {
                        if (rppDocs[id][k].includes(findStr)) {
                            rppDocs[id][k] = rppDocs[id][k].replace(regex, replaceStr);
                            count++;
                        }
                    }
                });
            });

            if (count > 0) {
                saveRppState();
                renderAllRppPages();
                loadRppSidebarFromActive();
                showToast(`Berhasil mengganti pada ${count} bagian.`);
            } else {
                showToast(`Kata "${findStr}" tidak ditemukan.`, true);
            }
        });

        // Print
        document.getElementById('btn-print-current').addEventListener('click', () => {
            document.body.classList.add('print-only-active');
            window.print();
        });
        document.getElementById('btn-print-all').addEventListener('click', () => {
            document.body.classList.remove('print-only-active');
            window.print();
        });
        window.addEventListener('afterprint', () => {
            document.body.classList.remove('print-only-active');
        });

        // Zoom
        document.getElementById('btn-zoom-in').addEventListener('click', () => setZoom(currentZoom + 0.1));
        document.getElementById('btn-zoom-out').addEventListener('click', () => setZoom(currentZoom - 0.1));

        // Subtabs & Panel Toggle
        document.querySelectorAll('.rpp-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.rpp-tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.rpp-tab-pane').forEach(p => p.classList.remove('active'));
                btn.classList.add('active');
                const pane = document.getElementById(btn.dataset.rpptab);
                if (pane) {
                    pane.classList.add('active');
                    pane.querySelectorAll('textarea.auto-resize').forEach(resizeTextarea);
                }
            });
        });

        const panel = document.getElementById('rpp-editor-panel');
        document.getElementById('btn-open-rpp-panel').addEventListener('click', () => {
            if (window.innerWidth < 960) panel.classList.add('open-mobile');
            else panel.classList.toggle('collapsed-desktop');
        });
        document.getElementById('btn-toggle-rpp-panel').addEventListener('click', () => {
            panel.classList.remove('open-mobile');
            if (window.innerWidth >= 960) panel.classList.add('collapsed-desktop');
        });
    }

    function applyPresetToActiveRpp(preset) {
        const updates = {
            'input-p3-keg': preset.p3Keg,
            'input-p3-sarana': preset.p3Sarana,
            'input-p3-waktu': preset.p3Waktu,
            'input-p4-keg': preset.p4Keg,
            'input-p4-waktu': preset.p4Waktu
        };
        Object.entries(updates).forEach(([elId, val]) => {
            const el = document.getElementById(elId);
            if (el) {
                el.value = val;
                el.dispatchEvent(new Event('input'));
                if (el.tagName === 'TEXTAREA') resizeTextarea(el);
            }
        });
    }

    function setZoom(level) {
        currentZoom = Math.min(1.8, Math.max(0.35, Math.round(level * 100) / 100));
        document.getElementById('zoom-level').textContent = Math.round(currentZoom * 100) + '%';
        document.querySelectorAll('.paper.a4').forEach(p => {
            p.style.zoom = currentZoom;
        });
    }

    function autoFitA4ZoomOnMobile() {
        const stage = document.getElementById('preview-container');
        if (!stage) return;
        const availWidth = stage.clientWidth - 32;
        const a4Px = 794; // ~210mm at 96dpi
        if (availWidth > 0 && availWidth < a4Px) {
            setZoom(availWidth / a4Px);
        } else {
            setZoom(1);
        }
    }

    // =========================================================
    // 9. MODAL PENGATURAN & BACKUP JSON
    // =========================================================
    function openSettingsModal() {
        document.getElementById('setting-gas-url').value = settings.gasUrl || '';
        document.getElementById('setting-score-format').value = settings.scoreFormat || 'number';
        document.getElementById('setting-tempat').value = settings.tempat || '';
        document.getElementById('setting-semester').value = settings.semester || '1';
        document.getElementById('setting-kepsek-jabatan').value = settings.kepsekJabatan || '';
        document.getElementById('setting-kepsek-nama').value = settings.kepsekNama || '';
        document.getElementById('settings-modal-backdrop').classList.remove('hidden');
    }

    function setupSettingsBindings() {
        document.getElementById('btn-open-settings').addEventListener('click', openSettingsModal);
        document.getElementById('btn-close-settings').addEventListener('click', () => {
            saveSettingsFields();
            document.getElementById('settings-modal-backdrop').classList.add('hidden');
        });

        function saveSettingsFields() {
            settings.gasUrl = document.getElementById('setting-gas-url').value.trim();
            settings.explicitDemoMode = !settings.gasUrl;
            settings.scoreFormat = document.getElementById('setting-score-format').value;
            settings.tempat = document.getElementById('setting-tempat').value.trim();
            settings.semester = document.getElementById('setting-semester').value.trim();
            settings.kepsekJabatan = document.getElementById('setting-kepsek-jabatan').value;
            settings.kepsekNama = document.getElementById('setting-kepsek-nama').value;
            saveSettings();
            updateConnectionBadge();
        }

        document.getElementById('btn-test-gas').addEventListener('click', async () => {
            saveSettingsFields();
            if (!settings.gasUrl) {
                settings.gasUrl = DEFAULT_GAS_URL;
                settings.explicitDemoMode = false;
                document.getElementById('setting-gas-url').value = DEFAULT_GAS_URL;
                saveSettings();
                updateConnectionBadge();
            }
            try {
                const res = await fetch(`${settings.gasUrl}?action=sheets`);
                const json = await res.json();
                if (json.status === 'ok') {
                    showToast(`Terhubung ke "${json.spreadsheetTitle}" (${json.sheets.length} guru)!`);
                    document.getElementById('settings-modal-backdrop').classList.add('hidden');
                    loadTeacherList();
                } else {
                    showToast(json.message || 'Respon Apps Script tidak valid', true);
                }
            } catch (err) {
                showToast('Koneksi gagal: ' + err.message, true);
            }
        });

        document.getElementById('btn-reset-demo').addEventListener('click', () => {
            document.getElementById('setting-gas-url').value = '';
            settings.explicitDemoMode = true;
            saveSettingsFields();
            showToast('Beralih ke Mode Demo Lokal.');
            loadTeacherList();
        });

        function bindDefaultTtd(inputId, settingKey) {
            document.getElementById(inputId).addEventListener('change', e => {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = ev => {
                    settings[settingKey] = ev.target.result;
                    saveSettings();
                    showToast('Gambar tanda tangan default tersimpan!');
                };
                reader.readAsDataURL(file);
            });
        }
        bindDefaultTtd('setting-ttd-guru', 'ttdGuru');
        bindDefaultTtd('setting-ttd-kepsek', 'ttdKepsek');

        // Export Backup JSON
        document.getElementById('btn-export-backup').addEventListener('click', () => {
            const payload = {
                exportedAt: new Date().toISOString(),
                settings: settings,
                rppDocs: rppDocs,
                rppRefs: rppRefs
            };
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `backup_portal_wafa_${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            URL.revokeObjectURL(url);
            showToast('File cadangan berhasil diunduh.');
        });

        // Import Backup JSON
        document.getElementById('input-import-backup').addEventListener('change', e => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = ev => {
                try {
                    const parsed = JSON.parse(ev.target.result);
                    if (parsed.rppDocs) {
                        rppDocs = Object.assign({}, rppDocs, parsed.rppDocs);
                        activeRppId = Object.keys(rppDocs)[0];
                        saveRppState();
                    }
                    if (parsed.settings) {
                        settings = Object.assign({}, settings, parsed.settings);
                        saveSettings();
                        updateConnectionBadge();
                    }
                    renderAllRppPages();
                    updateRppSelector();
                    loadRppSidebarFromActive();
                    showToast('Data cadangan berhasil diimpor!');
                } catch (err) {
                    showToast('Format file cadangan tidak valid.', true);
                }
            };
            reader.readAsText(file);
        });
    }

    // =========================================================
    // 10. EVENT LISTENERS UTAMA & INISIALISASI
    // =========================================================
    function initEvents() {
        document.getElementById('btn-back-teachers').addEventListener('click', () => switchView('view-teachers'));
        document.getElementById('btn-refresh-sheets').addEventListener('click', loadTeacherList);
        document.getElementById('search-teacher').addEventListener('input', () => renderTeacherGrid(teachers));
        document.getElementById('btn-direct-rpp').addEventListener('click', () => switchView('view-rpp'));

        // Workspace events
        document.getElementById('session-date-select').addEventListener('change', e => {
            activeDate = e.target.value;
            renderStudentGrid();
        });
        document.getElementById('search-student').addEventListener('input', renderStudentGrid);

        document.getElementById('btn-pertemuan-minus').addEventListener('click', () => {
            const inp = document.getElementById('session-pertemuan-input');
            inp.value = String(Math.max(1, (parseInt(inp.value, 10) || 1) - 1));
        });
        document.getElementById('btn-pertemuan-plus').addEventListener('click', () => {
            const inp = document.getElementById('session-pertemuan-input');
            inp.value = String((parseInt(inp.value, 10) || 0) + 1);
        });

        document.querySelectorAll('#method-toggle .seg-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('#method-toggle .seg-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeMethod = btn.dataset.method;
            });
        });

        // Floating dock navigation
        document.querySelectorAll('.dock-btn[data-dock]').forEach(btn => {
            btn.addEventListener('click', () => switchView(btn.dataset.dock));
        });
        document.getElementById('btn-submit-session').addEventListener('click', submitSessionAndGenerateRpp);

        // Student Modal Events
        document.getElementById('btn-close-student-modal').addEventListener('click', () => {
            document.getElementById('student-modal-backdrop').classList.add('hidden');
            activeModalStudent = null;
        });

        document.querySelectorAll('#chips-nilai-baca .rubric-chip').forEach(btn => {
            btn.addEventListener('click', () => {
                const already = btn.classList.contains('selected');
                setBacaChipSelection(already ? '' : btn.dataset.baca);
            });
        });
        document.querySelectorAll('#chips-nilai-tulis .rubric-chip').forEach(btn => {
            btn.addEventListener('click', () => {
                const already = btn.classList.contains('selected');
                setTulisChipSelection(already ? '' : btn.dataset.tulis);
            });
        });

        document.getElementById('btn-hal-minus').addEventListener('click', () => {
            const inp = document.getElementById('modal-hal');
            inp.value = String(Math.max(1, (parseInt(inp.value, 10) || 1) - 1));
        });
        document.getElementById('btn-hal-plus').addEventListener('click', () => {
            const inp = document.getElementById('modal-hal');
            inp.value = String((parseInt(inp.value, 10) || 0) + 1);
        });

        document.getElementById('btn-save-student-close').addEventListener('click', () => saveModalStudent(false));
        document.getElementById('btn-save-student-next').addEventListener('click', () => saveModalStudent(true));

        // Auto-resize textareas
        document.querySelectorAll('textarea.auto-resize').forEach(ta => {
            ta.addEventListener('input', () => resizeTextarea(ta));
        });

        setupRppEditorBindings();
        setupSettingsBindings();
    }

    updateConnectionBadge();
    updateRppCounters();
    initEvents();
    loadTeacherList();
});
