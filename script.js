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

    const DEFAULT_LOGO = "data:image/png;base64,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";

    const BSK_PRESET = {
        p3Keg: "Penanaman Konsep\na. Penjelasan : Setiap ... membacanya ditekan, bukan ditahan atau didengungkan\nb. Pengulangan : Guru memberikan contoh bacaan ... 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.",
        p3Sarana: "Wafa BT-3\nKartu peraga",
        p3Waktu: "10'",
        p4Keg: "Baca Simak Klasikal (BSK)\n- Murid membaca 4 baris acak, murid lain menyimak, Guru menilai bacaan murid di kartu Prestasi.\n- Pada saat murid membaca ada kesalahan, maka murid lain langsung memberikan kode kesalahannya dengan onomatope.",
        p4Sarana: "Wafa BT-3",
        p4Waktu: "30'"
    };

    const BSP_PRESET = {
        p3Keg: "Penanaman Konsep\na. Penjelasan : Setiap ... membacanya ditekan, bukan ditahan atau didengungkan\nb. Pengulangan : Guru memberikan pengulangan materi sebentar tentang cara baca ... dan contoh-contohnya.",
        p3Sarana: "Wafa BT-4",
        p3Waktu: "5'",
        p4Keg: "Baca Simak Privat (BSP)\n- Guru memanggil murid satu per satu untuk membaca secara privat di hadapan guru.\n- Murid yang tidak dipanggil mengerjakan tugas mandiri (menulis, mewarnai, atau latihan lainnya).\n- Guru menilai bacaan masing-masing murid di buku Prestasi dan memberikan umpan balik langsung.",
        p4Sarana: "Wafa BT-4",
        p4Waktu: "35'"
    };

    const DRILL_PRESET = {
        materi: "Latihan",
        indikator: "Siswa mampu mengenal, memahami, dan membaca potongan ayat dengan benar sesuai materi yang telah diajarkan.",
        p2Waktu: "-",
        p3Keg: "Penanaman Konsep\na. Penjelasan : -\nb. Pengulangan : -",
        p3Sarana: "-",
        p3Waktu: "-",
        p4Keg: "Baca Simak Privat (BSP)\n- Guru memanggil murid satu per satu untuk membaca secara privat di hadapan guru.\n- Murid yang tidak dipanggil mengerjakan tugas mandiri (menulis, mewarnai, atau latihan lainnya).\n- Guru menilai bacaan masing-masing murid di buku Prestasi dan memberikan umpan balik langsung.",
        p4Waktu: "40'"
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
        companions: 'wafa_portal_companions',
        drills: 'wafa_portal_drills',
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

    function normalizeJabatanKepsek(str) {
        if (!str) return str;
        return String(str).replace(/Mengetahui,\s*(?!\n)([^\s\n])/g, 'Mengetahui,\n$1');
    }

    let settings = Object.assign({}, defaultSettings, safeJsonParse(localStorage.getItem(STORAGE_KEYS.settings), {}));
    if (!settings.gasUrl && !settings.explicitDemoMode) {
        settings.gasUrl = DEFAULT_GAS_URL;
    }
    if (settings.kepsekJabatan) {
        const fixedKepsek = normalizeJabatanKepsek(settings.kepsekJabatan);
        if (fixedKepsek !== settings.kepsekJabatan) {
            settings.kepsekJabatan = fixedKepsek;
            localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
        }
    }
    let rppDocs = safeJsonParse(localStorage.getItem(STORAGE_KEYS.rppDocs), null);
    let activeRppId = localStorage.getItem(STORAGE_KEYS.activeRppId) || '';
    let rppRefs = safeJsonParse(localStorage.getItem(STORAGE_KEYS.rppRefs), {});
    let sessionCompanions = safeJsonParse(localStorage.getItem(STORAGE_KEYS.companions), {});
    let sessionDrills = safeJsonParse(localStorage.getItem(STORAGE_KEYS.drills), {});
    let demoSheetCache = safeJsonParse(localStorage.getItem(STORAGE_KEYS.demoData), {});

    // Runtime state (harus dideklarasikan sebelum fungsi helper/init memakainya)
    let teachers = [];
    let activeTeacher = null;
    let currentSheetData = null;
    let activeDate = '';
    let activeBlockId = 'ALL';
    let activeMethod = 'BSK';
    let activeStatusFilter = 'ALL';
    let activeRppClassFilter = 'ALL';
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

    // Upgrade logo placeholder lama menjadi logo Wafa asli
    if (!settings.logo || settings.logo.includes('LOGO WAFA')) {
        settings.logo = DEFAULT_LOGO;
        localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    }
    Object.values(rppDocs).forEach(doc => {
        if (!doc.logo || doc.logo.includes('LOGO WAFA')) {
            doc.logo = DEFAULT_LOGO;
        }
        if (doc['jabatan-1']) {
            doc['jabatan-1'] = normalizeJabatanKepsek(doc['jabatan-1']);
        }
    });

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
        const cleaned = name.replace(/^[^A-Za-z0-9]+/, '').trim();
        const parts = (cleaned || name.trim()).split(/\s+/);
        if (parts.length === 1) return Array.from(parts[0]).slice(0, 2).join('').toUpperCase();
        return (Array.from(parts[0])[0] + Array.from(parts[1])[0]).toUpperCase();
    }

    function isSystemUtilitySheet(name) {
        const s = (name || '').trim();
        if (!s) return true;
        // Abaikan tab utilitas sekolah (berawalan emoji/simbol atau nama tab rekap/master)
        if (/^[^A-Za-z]/.test(s)) return true;
        return /^(data siswa|target|rumus|rekap|nilai per-kelas|contoh deskripsi|bank_materi|template|master)/i.test(s);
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
        const preset = overrides.method === 'DRILL'
            ? DRILL_PRESET
            : (overrides.method === 'BSP' ? BSP_PRESET : BSK_PRESET);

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
            'nama-2': activeTeacher || 'Nama Guru Wafa',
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
            label.textContent = 'Sheet Terhubung';
        } else {
            pill.classList.remove('online');
            pill.classList.add('demo');
            label.textContent = 'Mode Demo';
        }
    }

    // =========================================================
    // 4. NAVIGASI ANTAR LAYAR
    // =========================================================
    function switchView(viewId) {
        if (viewId === 'view-grading' && !activeTeacher) {
            showToast('Pilih nama guru terlebih dahulu untuk menilai ananda.');
            viewId = 'view-teachers';
        }

        document.querySelectorAll('.view-screen').forEach(v => v.classList.remove('active'));
        document.body.classList.remove('rpp-drawer-open');
        const rppPanel = document.getElementById('rpp-editor-panel');
        if (rppPanel) rppPanel.classList.remove('open-mobile');
        const target = document.getElementById(viewId);
        if (target) target.classList.add('active');

        const backBtn = document.getElementById('btn-back-teachers');
        const dock = document.getElementById('floating-dock');

        if (viewId === 'view-teachers') {
            backBtn.classList.add('hidden');
            dock.classList.add('hidden');
        } else if (viewId === 'view-rpp' && !activeTeacher) {
            backBtn.classList.remove('hidden');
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
    function renderSkeletonCards(container, count = 4) {
        container.innerHTML = Array.from({ length: count }, () => '<div class="skeleton-card"></div>').join('');
    }

    async function loadTeacherList() {
        const grid = document.getElementById('teacher-grid');
        renderSkeletonCards(grid, 4);

        if (settings.gasUrl) {
            try {
                const res = await fetch(`${settings.gasUrl}?action=sheets`);
                const json = await res.json();
                if (json.status === 'ok' && Array.isArray(json.sheets)) {
                    const allNames = json.sheets.map(s => s.name);
                    const filteredTeachers = allNames.filter(name => !isSystemUtilitySheet(name));
                    teachers = filteredTeachers.length > 0 ? filteredTeachers : allNames;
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
        renderSkeletonCards(studentGrid, 6);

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

    function getVisibleStudents(ignoreStatusFilter = false) {
        if (!currentSheetData || !currentSheetData.blocks) return [];
        const q = (document.getElementById('search-student').value || '').toLowerCase();
        const result = [];

        currentSheetData.blocks.forEach(block => {
            if (activeBlockId !== 'ALL' && block.id !== activeBlockId) return;
            block.students.forEach(st => {
                if (q && !st.nama.toLowerCase().includes(q) && !st.kelas.toLowerCase().includes(q)) return;
                if (!ignoreStatusFilter && activeStatusFilter !== 'ALL') {
                    const sc = (st.scoresByDate && st.scoresByDate[activeDate]) || {};
                    const graded = Boolean(sc.tulis || sc.baca || sc.jilid || sc.hal);
                    if (activeStatusFilter === 'GRADED' && !graded) return;
                    if (activeStatusFilter === 'UNGRADED' && graded) return;
                }
                result.push({ block, student: st });
            });
        });
        return result;
    }

    function getRefKey(blockId) {
        return `${activeTeacher}__${activeDate}__${blockId}`;
    }

    function getStudentDateKey(rowIndex) {
        return `${activeTeacher}__${activeDate}__${rowIndex}`;
    }

    function isStudentDrillOnActiveDate(student) {
        if (!student) return false;
        const sc = (student.scoresByDate && student.scoresByDate[activeDate]) || {};
        return Boolean(sc.isDrill || sessionDrills[getStudentDateKey(student.rowIndex)]);
    }

    function renderStudentGrid() {
        const grid = document.getElementById('student-grid');
        const allInScope = getVisibleStudents(true);
        const list = getVisibleStudents(false);
        grid.innerHTML = '';

        let filledCount = 0;
        const refNames = [];

        allInScope.forEach(({ block, student }) => {
            const score = (student.scoresByDate && student.scoresByDate[activeDate]) || {};
            if (score.tulis || score.baca || score.jilid || score.hal || isStudentDrillOnActiveDate(student)) filledCount++;
            if (rppRefs[getRefKey(block.id)] === String(student.rowIndex)) {
                refNames.push(`${student.nama} (${block.label})`);
            }
        });

        if (list.length === 0) {
            grid.innerHTML = '<p style="color:#94a3b8;font-size:13px;text-align:center;padding:24px;grid-column:1/-1;">Tidak ada ananda yang cocok dengan filter ini.</p>';
        }

        list.forEach(({ block, student }) => {
            const score = (student.scoresByDate && student.scoresByDate[activeDate]) || {};
            const isDrill = isStudentDrillOnActiveDate(student);
            const hasTulis = Boolean(score.tulis);
            const hasBaca = Boolean(score.baca);
            const hasJilid = Boolean(score.jilid || score.hal || isDrill);
            const isGraded = hasTulis || hasBaca || hasJilid;

            const isRef = rppRefs[getRefKey(block.id)] === String(student.rowIndex);

            const pillsHtml = [];
            if (hasBaca) pillsHtml.push(`<span class="score-pill baca">Baca: ${score.baca}</span>`);
            if (hasTulis) pillsHtml.push(`<span class="score-pill tulis">Tulis: ${score.tulis}</span>`);
            if (score.jilid || score.hal || isDrill) {
                const halLabel = isDrill ? 'Drill (Acak)' : `Hal. ${score.hal || '-'}`;
                pillsHtml.push(`<span class="score-pill jilid">${formatJilidLabel(score.jilid)} · ${halLabel}</span>`);
            }

            const fallbackPrev = (student.latestJilid || student.latestHal)
                ? `Terakhir: ${formatJilidLabel(student.latestJilid)} Hal. ${student.latestHal || '-'}`.trim()
                : 'Belum ada nilai — ketuk untuk isi';

            const dotsHtml = isGraded
                ? `<div class="student-dots">
                        <span class="dot ${hasTulis ? 'filled-tulis' : ''}" title="Nilai Tulis"></span>
                        <span class="dot ${hasBaca ? 'filled-baca' : ''}" title="Nilai Baca"></span>
                        <span class="dot ${hasJilid ? 'filled-jilid' : ''}" title="Jilid & Hal"></span>
                    </div>`
                : '';

            const card = document.createElement('div');
            card.className = 'student-card' + (isGraded ? ' has-graded' : '') + (isRef ? ' is-rpp-ref' : '');
            card.innerHTML = `
                <div class="avatar-gold">${getInitials(student.nama)}</div>
                <div class="student-card-body">
                    <div class="student-name-row">
                        <span class="student-name">${student.nama}</span>
                        <span class="student-class-tag">${student.kelas || block.label}</span>
                    </div>
                    <div class="student-meta-row">
                        ${dotsHtml}
                        ${pillsHtml.length
                            ? `<div class="score-pills-row">${pillsHtml.join('')}</div>`
                            : `<span class="student-summary-text">${fallbackPrev}</span>`}
                    </div>
                </div>
                <button type="button" class="btn-quick-star ${isRef ? 'active' : ''}" title="${isRef ? 'Hapus Acuan RPP' : 'Jadikan Acuan RPP Pertemuan Ini'}">★</button>
            `;

            card.querySelector('.btn-quick-star').addEventListener('click', e => {
                e.stopPropagation();
                const refKey = getRefKey(block.id);
                if (rppRefs[refKey] === String(student.rowIndex)) {
                    delete rppRefs[refKey];
                    showToast(`Acuan RPP untuk ${block.label} dibatalkan.`);
                } else {
                    rppRefs[refKey] = String(student.rowIndex);
                    showToast(`${student.nama} dipilih sebagai Acuan RPP (${block.label}).`);
                }
                saveRppRefs();
                renderStudentGrid();
            });

            card.addEventListener('click', () => openStudentModal(block, student));
            grid.appendChild(card);
        });

        document.getElementById('stat-progress').textContent = `${filledCount} / ${allInScope.length} Ananda`;
        document.getElementById('stat-rpp-student').textContent = refNames.length
            ? refNames.join(', ')
            : 'Belum dipilih';

        const pct = allInScope.length > 0 ? Math.round((filledCount / allInScope.length) * 100) : 0;
        const fillEl = document.getElementById('progress-fill');
        if (fillEl) fillEl.style.width = `${pct}%`;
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
                updateModalMateriPreview();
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
        document.getElementById('modal-is-drill').checked = isStudentDrillOnActiveDate(student);
        document.getElementById('modal-is-rpp-ref').checked = rppRefs[getRefKey(block.id)] === String(student.rowIndex);

        // Set companion Tajwid/Gharib state for Al-Qur'an students
        const savedComp = sessionCompanions[getRefKey(block.id)] || {};
        const compTypeSel = document.getElementById('modal-companion-type');
        const defaultType = /gharib/i.test(targetJilid) ? 'wafa-gharib' : (savedComp.type || 'wafa-tajwid');
        compTypeSel.value = defaultType;
        populateCompanionTopics(defaultType, savedComp.hukum || '');

        syncModalDrillState();
        updateModalMateriPreview();

        document.getElementById('student-modal-backdrop').classList.remove('hidden');
    }

    function syncModalDrillState() {
        const drillCb = document.getElementById('modal-is-drill');
        const halInput = document.getElementById('modal-hal');
        const compTopicSel = document.getElementById('modal-companion-topic');
        const stepper = halInput ? halInput.closest('.stepper-input') : null;
        if (!drillCb || !halInput) return;

        const isDrill = drillCb.checked;
        halInput.disabled = isDrill;
        halInput.placeholder = isDrill ? 'Drill (acak)' : '12';
        if (stepper) stepper.classList.toggle('is-disabled', isDrill);
        if (compTopicSel) compTopicSel.disabled = isDrill;
    }

    function isQuranOrCompanionJilid(jilid) {
        const s = String(jilid || '').trim().toLowerCase();
        return /juz\s*\d+|al-?qur|tajwid|gharib|ghorib/i.test(s);
    }

    function populateCompanionTopics(bookKey, preferredHukum = '') {
        const topicSel = document.getElementById('modal-companion-topic');
        if (!topicSel) return;
        topicSel.innerHTML = '';
        const topics = window.WafaBankMateri ? window.WafaBankMateri.getTopics(bookKey) : [];

        if (topics.length === 0) {
            const opt = document.createElement('option');
            opt.value = '';
            opt.textContent = bookKey === 'wafa-gharib' ? 'Materi Gharib belum ditambahkan' : 'Belum ada daftar materi';
            topicSel.appendChild(opt);
            return;
        }

        topics.forEach(t => {
            const opt = document.createElement('option');
            opt.value = t.hukum;
            opt.textContent = `${t.hukum} (Hal. ${t.hal})`;
            if (preferredHukum && t.hukum === preferredHukum) opt.selected = true;
            topicSel.appendChild(opt);
        });
    }

    function setSessionMethod(method) {
        activeMethod = method;
        document.querySelectorAll('#method-toggle .seg-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.method === method);
        });
    }

    function updateModalMateriPreview() {
        const box = document.getElementById('modal-materi-preview');
        const compBox = document.getElementById('modal-companion-box');
        const drillWrap = document.getElementById('modal-drill-toggle-wrap');
        const drillCb = document.getElementById('modal-is-drill');
        if (!box) return;
        const jilid = document.getElementById('modal-jilid').value;
        const hal = document.getElementById('modal-hal').value.trim();

        const useCompanion = isQuranOrCompanionJilid(jilid);
        if (compBox) {
            compBox.classList.toggle('hidden', !useCompanion);
        }
        if (drillWrap) {
            drillWrap.classList.remove('hidden');
        }

        const isDrill = Boolean(drillCb && drillCb.checked);

        if (useCompanion) {
            const compType = document.getElementById('modal-companion-type').value;
            const compHukum = document.getElementById('modal-companion-topic').value;
            const labelBuku = compType === 'wafa-gharib' ? 'Wafa Gharib' : 'Wafa Tajwid';
            const jenisLabel = compType === 'wafa-gharib' ? 'Gharib' : 'Tajwid';
            if (isDrill) {
                box.innerHTML = `🔁 <strong>Mode Drill ${labelBuku}:</strong> ${formatJilidLabel(jilid)} dan Latihan ${jenisLabel} (P3: -, P4: BSP 40').`;
                box.classList.remove('hidden');
                return;
            }
            if (compHukum) {
                box.innerHTML = `✨ <strong>Materi RPP Terdeteksi:</strong> ${formatJilidLabel(jilid)} &amp; ${compHukum} (${labelBuku})`;
                box.classList.remove('hidden');
                return;
            }
        }

        if (isDrill) {
            box.innerHTML = `🔁 <strong>Mode Drill Aktif:</strong> Pengulangan materi acak tanpa halaman khusus (RPP otomatis format <strong>Latihan</strong> · BSP 40').`;
            box.classList.remove('hidden');
            return;
        }

        const entry = (window.WafaBankMateri && jilid && hal) ? window.WafaBankMateri.lookup(jilid, hal) : null;
        const prevHalNum = activeModalStudent && activeModalStudent.student ? parseInt(activeModalStudent.student.latestHal, 10) : NaN;
        const currHalNum = parseInt(hal, 10);
        const suggestDrill = !useCompanion && ((prevHalNum >= 44) || currHalNum === 44);

        if (entry || suggestDrill) {
            let html = entry ? `✨ <strong>Materi RPP Terdeteksi:</strong> ${entry.materi}` : '';
            if (suggestDrill) {
                html += `<div class="drill-hint-row"><span>🔁 ${prevHalNum >= 44 ? 'Ananda sudah mencapai Hal. 44 (mengulang acak?)' : 'Sudah di Hal. 44 (tamat)'}.</span><button type="button" class="btn-inline-drill" id="btn-enable-drill-inline">Aktifkan Mode Drill</button></div>`;
            }
            box.innerHTML = html;
            box.classList.remove('hidden');
            const drillBtn = document.getElementById('btn-enable-drill-inline');
            if (drillBtn && drillCb) {
                drillBtn.addEventListener('click', () => {
                    drillCb.checked = true;
                    syncModalDrillState();
                    updateModalMateriPreview();
                    showToast('Mode Drill diaktifkan untuk ananda ini.');
                });
            }
        } else {
            box.textContent = '';
            box.classList.add('hidden');
        }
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
        const isDrill = Boolean(document.getElementById('modal-is-drill').checked);
        const hal = isDrill ? '' : document.getElementById('modal-hal').value.trim();

        const formattedScore = {
            tulis: formatScoreForSheet(tulisRaw, TULIS_RUBRIC),
            baca: formatScoreForSheet(bacaRaw, BACA_RUBRIC),
            jilid: jilid,
            hal: hal,
            isDrill: isDrill
        };

        if (!student.scoresByDate) student.scoresByDate = {};
        student.scoresByDate[activeDate] = formattedScore;

        if (jilid) student.latestJilid = jilid;
        if (hal) student.latestHal = hal;

        const studentDateKey = getStudentDateKey(student.rowIndex);
        if (isDrill) {
            sessionDrills[studentDateKey] = true;
        } else {
            delete sessionDrills[studentDateKey];
        }
        localStorage.setItem(STORAGE_KEYS.drills, JSON.stringify(sessionDrills));

        const refKey = getRefKey(block.id);
        if (isQuranOrCompanionJilid(jilid)) {
            sessionCompanions[refKey] = {
                type: document.getElementById('modal-companion-type').value,
                hukum: document.getElementById('modal-companion-topic').value
            };
            localStorage.setItem(STORAGE_KEYS.companions, JSON.stringify(sessionCompanions));
        }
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
                    return sc && (sc.jilid || sc.hal || isStudentDrillOnActiveDate(s));
                });
            }
            if (!refEntry) return;

            const refScore = (refEntry.scoresByDate && refEntry.scoresByDate[activeDate]) || {};
            const refIsDrill = isStudentDrillOnActiveDate(refEntry);
            const jilid = refScore.jilid || refEntry.latestJilid || 'Wafa 4';
            const hal = refScore.hal || refEntry.latestHal || '...';
            const bukuDisplay = formatBukuTitle(jilid);
            const tingkatMatch = (refEntry.kelas || block.label || '').match(/(\d+)/);
            const kelasDisplay = tingkatMatch ? tingkatMatch[1] : (block.tingkat || '4');

            const docKey = `rpp_${activeTeacher.replace(/[^a-z0-9]/gi, '_')}_${block.id}_${activeDate.replace(/[^a-z0-9]/gi, '_')}`;
            const tanggalStr = settings.tempat
                ? `${settings.tempat}, ${parsedDate.display}`
                : parsedDate.display;

            const jilidNumMatch = String(jilid).match(/(\d+)/);
            const saranaBook = jilidNumMatch ? `Wafa BT-${jilidNumMatch[1]}` : bukuDisplay;
            const bukuWithHal = (hal && hal !== '...') ? `${bukuDisplay} hal. ${hal}` : bukuDisplay;

            let rppOverrides;
            if (isQuranOrCompanionJilid(jilid) && window.WafaBankMateri) {
                const comp = sessionCompanions[getRefKey(block.id)] || {};
                const compType = comp.type || (/gharib/i.test(jilid) ? 'wafa-gharib' : 'wafa-tajwid');
                let hukumName = comp.hukum || '';
                if (!hukumName && hal && hal !== '...') {
                    const entryByPage = window.WafaBankMateri.lookup(compType, hal);
                    if (entryByPage) hukumName = entryByPage.hukum || entryByPage.materi;
                }
                const tajwidGharibFields = window.WafaBankMateri.buildQuranTajwidGharibRppFields({
                    jilid,
                    hal,
                    companionType: compType,
                    hukum: hukumName,
                    isDrill: refIsDrill
                });
                rppOverrides = Object.assign({
                    method: refIsDrill ? 'DRILL' : activeMethod,
                    pertemuan: pertemuan,
                    kelas: kelasDisplay,
                    tanggal_raw: parsedDate.raw,
                    tanggal: tanggalStr,
                    'nama-2': activeTeacher,
                    'ttd-1': settings.ttdKepsek || '',
                    'ttd-2': settings.ttdGuru || ''
                }, tajwidGharibFields);
            } else if (refIsDrill && window.WafaBankMateri) {
                const drillFields = window.WafaBankMateri.buildDrillRppFields({
                    jilid,
                    bukuDisplay,
                    saranaBook
                });
                rppOverrides = Object.assign({
                    method: 'DRILL',
                    pertemuan: pertemuan,
                    kelas: kelasDisplay,
                    tanggal_raw: parsedDate.raw,
                    tanggal: tanggalStr,
                    'nama-2': activeTeacher,
                    'ttd-1': settings.ttdKepsek || '',
                    'ttd-2': settings.ttdGuru || ''
                }, drillFields);
            } else {
                const detectedMateri = (window.WafaBankMateri && hal && hal !== '...')
                    ? window.WafaBankMateri.lookup(jilid, hal)
                    : null;

                const judulRppWafa = jilidNumMatch
                    ? `Rencana Pelaksanaan Pembelajaran (RPP) Wafa Buku Tilawah ${jilidNumMatch[1]}`
                    : `Rencana Pelaksanaan Pembelajaran (RPP) Wafa Buku ${bukuDisplay}`;

                rppOverrides = {
                    method: activeMethod,
                    'judul-rpp': judulRppWafa,
                    buku: bukuWithHal,
                    pertemuan: pertemuan,
                    kelas: kelasDisplay,
                    materi: detectedMateri ? detectedMateri.materi : `Halaman ${hal}`,
                    indikator: detectedMateri
                        ? detectedMateri.indikator
                        : `Siswa mampu mengenal, memahami, dan membaca ${bukuDisplay} halaman ${hal}.`,
                    'p3-sarana': activeMethod === 'BSK' ? `${saranaBook}\nKartu peraga` : saranaBook,
                    'p4-sarana': saranaBook,
                    tanggal_raw: parsedDate.raw,
                    tanggal: tanggalStr,
                    'nama-2': activeTeacher,
                    'ttd-1': settings.ttdKepsek || '',
                    'ttd-2': settings.ttdGuru || ''
                };

                if (detectedMateri && window.WafaBankMateri) {
                    rppOverrides['p3-keg'] = window.WafaBankMateri.buildP3Kegiatan(detectedMateri, activeMethod);
                }
            }

            rppDocs[docKey] = createDefaultRppDoc(
                `${block.label} · Pert. ${pertemuan} (${activeDate})`,
                rppOverrides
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
    // 8. ENGINE RPP A4 (TWO-WAY SYNC, FILTER KELAS, TTD, CETAK PDF)
    // =========================================================
    function getRppClassLabel(doc) {
        if (!doc) return 'Lainnya';
        const kelasRaw = String(doc.kelas || '').trim();
        if (kelasRaw) {
            const numMatch = kelasRaw.match(/^(\d+)/);
            if (numMatch) return `Kelas ${numMatch[1]}`;
            if (/^kelas\s+/i.test(kelasRaw)) return kelasRaw.replace(/^kelas\s+/i, 'Kelas ');
            return kelasRaw;
        }
        const titleMatch = String(doc.title || '').match(/^(Kelas\s+\d+)/i);
        if (titleMatch) return titleMatch[1].replace(/^kelas/i, 'Kelas');
        return 'Lainnya';
    }

    function getRppClassCounts() {
        const counts = {};
        Object.values(rppDocs).forEach(doc => {
            const label = getRppClassLabel(doc);
            counts[label] = (counts[label] || 0) + 1;
        });
        return counts;
    }

    function getFilteredRppEntries() {
        const entries = Object.entries(rppDocs);
        if (activeRppClassFilter === 'ALL') return entries;
        return entries.filter(([, doc]) => getRppClassLabel(doc) === activeRppClassFilter);
    }

    function renderRppClassFilters() {
        const counts = getRppClassCounts();
        const total = Object.keys(rppDocs).length;
        const classNames = Object.keys(counts).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

        if (activeRppClassFilter !== 'ALL' && !counts[activeRppClassFilter]) {
            activeRppClassFilter = 'ALL';
        }

        const pillsEl = document.getElementById('rpp-class-filter-pills');
        if (pillsEl) {
            pillsEl.innerHTML = '';
            const mkPill = (value, label) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'rpp-class-pill' + (activeRppClassFilter === value ? ' active' : '');
                btn.textContent = label;
                btn.addEventListener('click', () => {
                    activeRppClassFilter = value;
                    renderAllRppPages();
                    updateRppSelector();
                    loadRppSidebarFromActive();
                });
                pillsEl.appendChild(btn);
            };
            mkPill('ALL', `Semua (${total})`);
            classNames.forEach(cls => mkPill(cls, `${cls} (${counts[cls]})`));
        }

        const stageSel = document.getElementById('rpp-stage-class-filter');
        if (stageSel) {
            stageSel.innerHTML = '';
            const addOpt = (val, label) => {
                const opt = document.createElement('option');
                opt.value = val;
                opt.textContent = label;
                if (activeRppClassFilter === val) opt.selected = true;
                stageSel.appendChild(opt);
            };
            addOpt('ALL', `Semua Kelas (${total})`);
            classNames.forEach(cls => addOpt(cls, `${cls} (${counts[cls]})`));
        }

        const filteredCount = getFilteredRppEntries().length;
        const exportAllBtn = document.getElementById('btn-export-docx-all');
        const printAllBtn = document.getElementById('btn-print-all');
        if (exportAllBtn) {
            exportAllBtn.textContent = activeRppClassFilter === 'ALL'
                ? `📚 Unduh Semua (${filteredCount} .docx)`
                : `📚 Unduh ${activeRppClassFilter} (${filteredCount} .docx)`;
        }
        if (printAllBtn) {
            printAllBtn.textContent = activeRppClassFilter === 'ALL'
                ? '🖨️ Cetak / PDF Semua'
                : `🖨️ Cetak / PDF (${activeRppClassFilter})`;
        }
    }

    function renderAllRppPages() {
        const container = document.getElementById('preview-container');
        const template = document.getElementById('paper-template');
        container.innerHTML = '';

        renderRppClassFilters();
        const filteredEntries = getFilteredRppEntries();

        if (filteredEntries.length > 0 && !filteredEntries.some(([id]) => id === activeRppId)) {
            activeRppId = filteredEntries[0][0];
            localStorage.setItem(STORAGE_KEYS.activeRppId, activeRppId);
        }

        filteredEntries.forEach(([id, doc]) => {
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
                    const val = (e.target.innerText !== undefined) ? e.target.innerText : e.target.textContent;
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
        const filteredEntries = getFilteredRppEntries();
        filteredEntries.forEach(([id, doc]) => {
            const opt = document.createElement('option');
            opt.value = id;
            opt.textContent = doc.title || 'Dokumen Tanpa Nama';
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

        const stageClassFilter = document.getElementById('rpp-stage-class-filter');
        if (stageClassFilter) {
            stageClassFilter.addEventListener('change', e => {
                activeRppClassFilter = e.target.value || 'ALL';
                renderAllRppPages();
                updateRppSelector();
                loadRppSidebarFromActive();
            });
        }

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

        // Presets BSK / BSP / Drill
        document.getElementById('btn-p4-bsk').addEventListener('click', () => applyPresetToActiveRpp(BSK_PRESET));
        document.getElementById('btn-p4-bsp').addEventListener('click', () => applyPresetToActiveRpp(BSP_PRESET));
        document.getElementById('btn-p4-drill').addEventListener('click', () => applyPresetToActiveRpp(DRILL_PRESET));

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

        document.getElementById('btn-rpp-clear-all').addEventListener('click', () => {
            const count = Object.keys(rppDocs).length;
            if (!confirm(`Hapus bersih SEMUA (${count}) dokumen RPP di arsip perangkat ini dan mulai lembaran baru?\n\nPastikan Anda sudah mengunduh Word (.docx) atau PDF sebelumnya.`)) {
                return;
            }
            const freshId = 'rpp_' + Date.now();
            rppDocs = {};
            rppDocs[freshId] = createDefaultRppDoc('RPP Baru 1');
            activeRppId = freshId;
            activeRppClassFilter = 'ALL';
            saveRppState();
            renderAllRppPages();
            updateRppSelector();
            loadRppSidebarFromActive();
            showToast('Arsip RPP dibersihkan. Lembar baru siap digunakan!');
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

        // Ekspor Word (.docx)
        async function triggerDocxExport(docsToExport, filename) {
            if (!window.WafaDocxExporter) {
                showToast('Modul ekspor Word belum termuat.', true);
                return;
            }
            try {
                showToast('Menyiapkan file Word (.docx)...');
                await window.WafaDocxExporter.exportRppToDocx(docsToExport, filename);
                showToast(`File "${filename}" berhasil diunduh!`);
            } catch (err) {
                showToast('Gagal mengekspor Word: ' + err.message, true);
            }
        }

        const exportActiveWord = () => {
            const doc = rppDocs[activeRppId];
            if (!doc) return;
            const safeName = (doc.title || 'RPP_Wafa').replace(/[^a-zA-Z0-9_-]+/g, '_');
            triggerDocxExport([doc], `${safeName}.docx`);
        };

        document.getElementById('btn-export-docx-current').addEventListener('click', exportActiveWord);
        const mobileWordBtn = document.getElementById('btn-export-docx-mobile');
        if (mobileWordBtn) mobileWordBtn.addEventListener('click', exportActiveWord);

        document.getElementById('btn-export-docx-all').addEventListener('click', () => {
            const filteredList = getFilteredRppEntries().map(([, doc]) => doc);
            if (filteredList.length === 0) {
                showToast('Tidak ada RPP pada filter kelas ini.', true);
                return;
            }
            const safeTeacher = (activeTeacher || 'Semua_RPP_Wafa').replace(/[^a-zA-Z0-9_-]+/g, '_');
            const suffix = activeRppClassFilter === 'ALL'
                ? ''
                : '_' + activeRppClassFilter.replace(/[^a-zA-Z0-9_-]+/g, '_');
            triggerDocxExport(filteredList, `RPP_Wafa_${safeTeacher}${suffix}.docx`);
        });

        // Print (Cadangan PDF)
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
            if (window.innerWidth < 960) {
                panel.classList.add('open-mobile');
                document.body.classList.add('rpp-drawer-open');
            } else {
                panel.classList.toggle('collapsed-desktop');
            }
        });
        document.getElementById('btn-toggle-rpp-panel').addEventListener('click', () => {
            panel.classList.remove('open-mobile');
            document.body.classList.remove('rpp-drawer-open');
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
        if (preset.materi !== undefined) updates['input-materi'] = preset.materi;
        if (preset.indikator !== undefined) updates['input-indikator'] = preset.indikator;
        if (preset.p2Waktu !== undefined) updates['input-p2-waktu'] = preset.p2Waktu;
        Object.entries(updates).forEach(([elId, val]) => {
            if (val === undefined) return;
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
        const kepsekJabEl = document.getElementById('setting-kepsek-jabatan');
        kepsekJabEl.value = settings.kepsekJabatan || '';
        resizeTextarea(kepsekJabEl);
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
        document.getElementById('btn-back-teachers').addEventListener('click', () => {
            const isInRpp = document.getElementById('view-rpp').classList.contains('active');
            if (isInRpp && activeTeacher) {
                switchView('view-grading');
            } else {
                switchView('view-teachers');
            }
        });
        document.getElementById('btn-refresh-sheets').addEventListener('click', loadTeacherList);
        document.getElementById('search-teacher').addEventListener('input', () => renderTeacherGrid(teachers));
        document.getElementById('btn-direct-rpp').addEventListener('click', () => switchView('view-rpp'));

        // Workspace events
        const dateSelect = document.getElementById('session-date-select');
        dateSelect.addEventListener('change', e => {
            activeDate = e.target.value;
            renderStudentGrid();
        });
        document.getElementById('btn-date-prev').addEventListener('click', () => {
            if (dateSelect.selectedIndex > 0) {
                dateSelect.selectedIndex -= 1;
                activeDate = dateSelect.value;
                renderStudentGrid();
            }
        });
        document.getElementById('btn-date-next').addEventListener('click', () => {
            if (dateSelect.selectedIndex < dateSelect.options.length - 1) {
                dateSelect.selectedIndex += 1;
                activeDate = dateSelect.value;
                renderStudentGrid();
            }
        });
        document.getElementById('search-student').addEventListener('input', renderStudentGrid);

        document.querySelectorAll('#status-filter-pills .filter-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                document.querySelectorAll('#status-filter-pills .filter-chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                activeStatusFilter = chip.dataset.filter || 'ALL';
                renderStudentGrid();
            });
        });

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
                setSessionMethod(btn.dataset.method);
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

        document.getElementById('modal-jilid').addEventListener('change', e => {
            const val = e.target.value;
            const compTypeSel = document.getElementById('modal-companion-type');
            if (/gharib|ghorib/i.test(val) && compTypeSel.value !== 'wafa-gharib') {
                compTypeSel.value = 'wafa-gharib';
                populateCompanionTopics('wafa-gharib');
            } else if (/tajwid/i.test(val) && compTypeSel.value !== 'wafa-tajwid') {
                compTypeSel.value = 'wafa-tajwid';
                populateCompanionTopics('wafa-tajwid');
            }
            updateModalMateriPreview();
        });
        document.getElementById('modal-hal').addEventListener('input', updateModalMateriPreview);
        document.getElementById('modal-is-drill').addEventListener('change', () => {
            syncModalDrillState();
            updateModalMateriPreview();
        });
        document.getElementById('modal-companion-type').addEventListener('change', e => {
            populateCompanionTopics(e.target.value);
            updateModalMateriPreview();
        });
        document.getElementById('modal-companion-topic').addEventListener('change', updateModalMateriPreview);

        document.getElementById('btn-hal-minus').addEventListener('click', () => {
            const inp = document.getElementById('modal-hal');
            inp.value = String(Math.max(1, (parseInt(inp.value, 10) || 1) - 1));
            updateModalMateriPreview();
        });
        document.getElementById('btn-hal-plus').addEventListener('click', () => {
            const inp = document.getElementById('modal-hal');
            inp.value = String((parseInt(inp.value, 10) || 0) + 1);
            updateModalMateriPreview();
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
