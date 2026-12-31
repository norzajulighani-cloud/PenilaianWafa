/**
 * REGISTRY BANK MATERI WAFA
 * Mengelola seluruh data materi per jilid/buku berdasarkan rentang halaman.
 * Setiap file jilid (misal bank-materi/wafa-1.js) mendaftarkan datanya ke window.WAFA_MATERI_BANK.
 */
(function (global) {
    'use strict';

    const store = global.WAFA_MATERI_BANK = global.WAFA_MATERI_BANK || {};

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

    function registerBook(bookKey, entries) {
        store[bookKey] = Array.isArray(entries) ? entries : [];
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

    global.WafaBankMateri = {
        normalizeBookKey,
        registerBook,
        lookup,
        buildP3Kegiatan,
        getRegisteredBooks: () => Object.keys(store)
    };
})(window);
