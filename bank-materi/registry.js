/**
 * REGISTRY BANK MATERI WAFA
 * Mengelola seluruh data materi per jilid/buku berdasarkan rentang halaman.
 * Setiap file jilid (misal bank-materi/wafa-1.js) mendaftarkan datanya ke window.WAFA_MATERI_BANK.
 */
(function (global) {
    'use strict';

    const store = global.WAFA_MATERI_BANK = global.WAFA_MATERI_BANK || {};
    const topicsStore = global.WAFA_TOPICS_BANK = global.WAFA_TOPICS_BANK || {};

    function normalizeBookKey(jilid) {
        const s = String(jilid || '').trim().toLowerCase();
        if (!s) return '';
        if (/^[1-5]$/.test(s)) return 'wafa-' + s;
        const wafaMatch = s.match(/wafa\s*(\d+)/i);
        if (wafaMatch) return 'wafa-' + wafaMatch[1];
        if (s.includes('tajwid')) return 'wafa-tajwid';
        if (s.includes('gharib') || s.includes('ghorib')) return 'wafa-gharib';
        const juzMatch = s.match(/juz\s*(\d+)/i);
        if (juzMatch) return 'juz-' + juzMatch[1];
        return s;
    }

    function registerBook(bookKey, entries, topics = null) {
        store[bookKey] = Array.isArray(entries) ? entries : [];
        if (Array.isArray(topics)) {
            topicsStore[bookKey] = topics;
        }
    }

    function getTopics(bookKey) {
        return topicsStore[bookKey] || [];
    }

    function lookup(jilid, hal) {
        const bookKey = normalizeBookKey(jilid);
        const pageNum = parseInt(String(hal || '').trim(), 10);
        if (!bookKey || isNaN(pageNum)) return null;

        const entries = store[bookKey];
        if (!entries || entries.length === 0) return null;

        return entries.find(item => pageNum >= item.halDari && pageNum <= item.halSampai) || null;
    }

    function buildP3Kegiatan(entry, method = 'BSK') {
        if (!entry) return null;
        const penjelasan = entry.p3Penjelasan || 'Setiap bacaan pada materi ini dibaca sesuai kaidah makhraj dan sifat hurufnya.';
        let pengulangan = entry.p3Pengulangan || 'Guru memberikan contoh bacaan 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.';

        if (method === 'BSP' && entry.p3PengulanganBsp) {
            pengulangan = entry.p3PengulanganBsp;
        }

        const lines = [
            'Penanaman Konsep',
            `a. Penjelasan : ${penjelasan}`,
            `b. Pengulangan : ${pengulangan}`
        ];

        if (method === 'BSK' && entry.p3LatihanBsk) {
            lines.push('Latihan:');
            lines.push(entry.p3LatihanBsk);
        }

        return lines.join('\n');
    }

    function buildQuranTajwidGharibRppFields({ jilid, hal, companionType = 'wafa-tajwid', hukum = '', isDrill = false }) {
        const isGharib = companionType === 'wafa-gharib';
        const jenisLabel = isGharib ? 'Gharib' : 'Tajwid';
        const juzMatch = String(jilid || '').match(/juz\s*(\d+)/i);
        const quranPart = juzMatch
            ? `Al Qur’an Juz ${juzMatch[1]}`
            : (!isDrill && hal && hal !== '...' ? `Al Qur’an Hal. ${hal}` : 'Al Qur’an');
        const hukumClean = (hukum || '').trim() || (isGharib ? 'Bacaan Gharib' : "Mad Thobi'i");
        const saranaPendamping = isGharib ? 'Al Qur’an\n\nWafa Gharib' : 'Al Qur’an\n\nWafa\nBT-6';

        if (isDrill) {
            return {
                'judul-rpp': 'Rencana Pelaksanaan Pembelajaran (RPP) Tilawah Al Qur’an',
                buku: isGharib ? 'Al Qur’an didampingi Wafa Gharib' : 'Al Qur’an didampingi Wafa Tajwid',
                materi: `${quranPart} dan Latihan ${jenisLabel}`,
                indikator: `Murid Dapat Membaca Al Qur’an Sesuai Dengan Bacaan ${jenisLabel} yang Telah Dipelajari`,
                'waktu-total': "50'",
                'p1-keg': "a. Guru mengucapkan salam pembuka\nb. Guru mengajak murid untuk berdo'a bersama",
                'p1-sarana': '-',
                'p1-waktu': "5'",
                'p2-keg': '-',
                'p2-sarana': '-',
                'p2-waktu': '-',
                'p3-keg': 'Penanaman Konsep\na. Penjelasan : -\nb. Pengulangan : -',
                'p3-sarana': '-',
                'p3-waktu': '-',
                'p4-keg': [
                    'Baca Simak Privat (BSP)',
                    '- Guru memanggil murid satu per satu untuk membaca al qur’an secara privat di hadapan guru.',
                    '- Murid yang tidak dipanggil mengerjakan tugas mandiri (menulis, murajaah, atau latihan lainnya).',
                    '- Guru menilai bacaan masing-masing murid di buku Prestasi dan memberikan umpan balik langsung.'
                ].join('\n'),
                'p4-sarana': saranaPendamping,
                'p4-waktu': "40'",
                'p5-keg': 'Guru mengajak murid kembali mengangkat tangan dan berdoa bersama, lalu menutup pembelajaran dengan salam.',
                'p5-sarana': '-',
                'p5-waktu': "5'"
            };
        }

        return {
            'judul-rpp': 'Rencana Pelaksanaan Pembelajaran (RPP) Tilawah Al Qur’an',
            buku: isGharib ? 'Al Qur’an didampingi Wafa Gharib' : 'Al Qur’an didampingi Wafa Tajwid',
            materi: `${quranPart} dan ${hukumClean}`,
            indikator: `Murid Dapat Membaca Al Qur’an Sesuai Dengan Bacaan ${jenisLabel} (${hukumClean})`,
            'waktu-total': "50'",
            'p1-keg': "a. Guru mengucapkan salam pembuka\nb. Guru mengajak murid untuk berdo'a bersama",
            'p1-sarana': '-',
            'p1-waktu': "5'",
            'p2-keg': '-',
            'p2-sarana': '-',
            'p2-waktu': "0'",
            'p3-keg': [
                'Penanaman Konsep',
                `a. Penjelasan: Guru mengadakan simulasi konsep cara bacaan ${hukumClean} dan contohnya, murid mengikuti dan menirukan bacaan guru.`,
                'b. Pengulangan:',
                `• Guru memberikan contoh hukum ${hukumClean} dan memberikan penekanan materi pada tulisan yang berwarna merah. Serta memberikan penjelasan terkait kesalahan dalam membaca hukum bacaan ${hukumClean}. Murid menyimak, mengikuti dan menirukan bacaan guru.`,
                '• Guru memberikan contoh bacaan al qur’an dengan irama hijaz pada halaman yang telah ditentukan. Murid mengikuti dan menirukan bacaan guru.'
            ].join('\n'),
            'p3-sarana': saranaPendamping,
            'p3-waktu': "15'",
            'p4-keg': [
                'Baca Simak Klasikal (BSK)',
                `a. Murid yang terpilih diminta membacakan latihan hukum bacaan ${hukumClean} pada ayat al qur’an yang telah ditentukan, murid yang lain menyimak`,
                '',
                'Baca Simak Privat (BSP)',
                'a. Murid membaca halaman al qur’an yang telah ditentukan bergantian',
                'b. Guru menilai bacaan al qur’an murid'
            ].join('\n'),
            'p4-sarana': '',
            'p4-waktu': "25'",
            'p5-keg': 'Guru mengajak murid kembali mengangkat tangan dan berdoa bersama, lalu menutup pembelajaran dengan salam.',
            'p5-sarana': '-',
            'p5-waktu': "5'"
        };
    }

    function buildDrillRppFields({ jilid, bukuDisplay, saranaBook }) {
        const bookKey = normalizeBookKey(jilid);
        const wafaNumMatch = bookKey.match(/^wafa-(\d+)$/);
        const judulRpp = wafaNumMatch
            ? `Rencana Pelaksanaan Pembelajaran (RPP) Wafa Buku Tilawah ${wafaNumMatch[1]}`
            : `Rencana Pelaksanaan Pembelajaran (RPP) Wafa Buku ${bukuDisplay}`;
        let indikator = 'Siswa mampu mengenal, memahami, dan membaca potongan ayat dengan benar sesuai materi yang telah diajarkan.';
        if (bookKey === 'wafa-1') {
            indikator = 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathah dengan benar sesuai materi yang telah diajarkan.';
        } else if (bookKey === 'wafa-2') {
            indikator = 'Siswa mampu mengenal, memahami, dan membaca rangkaian huruf bersambung yang telah dipelajari dengan benar.';
        }

        return {
            'judul-rpp': judulRpp,
            buku: bukuDisplay,
            materi: 'Latihan',
            indikator,
            'waktu-total': "50'",
            'p1-keg': "a. Guru mengucapkan salam pembuka\nb. Guru mengajak murid untuk berdo'a bersama",
            'p1-sarana': '-',
            'p1-waktu': "5'",
            'p2-keg': '-',
            'p2-sarana': '-',
            'p2-waktu': '-',
            'p3-keg': 'Penanaman Konsep\na. Penjelasan : -\nb. Pengulangan : -',
            'p3-sarana': '-',
            'p3-waktu': '-',
            'p4-keg': [
                'Baca Simak Privat (BSP)',
                '- Guru memanggil murid satu per satu untuk membaca secara privat di hadapan guru.',
                '- Murid yang tidak dipanggil mengerjakan tugas mandiri (menulis, mewarnai, atau latihan lainnya).',
                '- Guru menilai bacaan masing-masing murid di buku Prestasi dan memberikan umpan balik langsung.'
            ].join('\n'),
            'p4-sarana': saranaBook || bukuDisplay,
            'p4-waktu': "40'",
            'p5-keg': 'Guru mengajak murid kembali mengangkat tangan dan berdoa bersama, lalu menutup pembelajaran dengan salam.',
            'p5-sarana': '-',
            'p5-waktu': "5'"
        };
    }

    global.WafaBankMateri = {
        normalizeBookKey,
        registerBook,
        getTopics,
        lookup,
        buildP3Kegiatan,
        buildQuranTajwidGharibRppFields,
        buildDrillRppFields,
        getRegisteredBooks: () => Object.keys(store)
    };
})(window);
