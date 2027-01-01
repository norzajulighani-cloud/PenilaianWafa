/**
 * BANK MATERI BUKU WAFA GHARIB (HALAMAN 1 - 18)
 * Setiap item menyimpan: halDari, halSampai, hukum (nama singkat bacaan gharib), dan materi (deskripsi lengkap).
 */
(function (global) {
    'use strict';

    const WAFA_GHARIB_ENTRIES = [
        { halDari: 1,  halSampai: 1,  hukum: 'Isymam & Imalah', materi: 'Hukum Bacaan Isymam dan Hukum Bacaan Imalah' },
        { halDari: 2,  halSampai: 2,  hukum: "Tashil & Iltiqo'us Sakinain", materi: "Hukum Bacaan Tashil dan Iltiqo'us Sakinain" },
        { halDari: 3,  halSampai: 3,  hukum: 'Nun Wiqayah', materi: 'Hukum Bacaan Nun Wiqayah' },
        { halDari: 4,  halSampai: 6,  hukum: 'Sifrul Mustathil', materi: 'Hukum Bacaan Sifrul Mustathil' },
        { halDari: 7,  halSampai: 12, hukum: 'Sifrul Mustadir', materi: 'Hukum Bacaan Sifrul Mustadir' },
        { halDari: 13, halSampai: 14, hukum: 'Saktah', materi: 'Hukum Bacaan Saktah' },
        { halDari: 15, halSampai: 17, hukum: 'Badal atau Ibdal', materi: 'Hukum Bacaan Badal atau Ibdal' },
        { halDari: 18, halSampai: 18, hukum: 'Ayat-Ayat Sajadah & Doa Sujud Tilawah', materi: 'Ayat-Ayat Sajadah dan Doa Sujud Tilawah' }
    ];

    // Daftar topik rinci untuk dipilih langsung pada RPP Al-Qur'an didampingi Wafa Gharib
    const WAFA_GHARIB_TOPICS = [
        { id: 'gh-isymam', hal: 1, hukum: 'Isymam' },
        { id: 'gh-imalah', hal: 1, hukum: 'Imalah' },
        { id: 'gh-tashil', hal: 2, hukum: 'Tashil' },
        { id: 'gh-iltiqous-sakinain', hal: 2, hukum: "Iltiqo'us Sakinain" },
        { id: 'gh-nun-wiqayah', hal: 3, hukum: 'Nun Wiqayah' },
        { id: 'gh-sifrul-mustathil', hal: 4, hukum: 'Sifrul Mustathil' },
        { id: 'gh-sifrul-mustadir', hal: 7, hukum: 'Sifrul Mustadir' },
        { id: 'gh-saktah', hal: 13, hukum: 'Saktah' },
        { id: 'gh-badal-ibdal', hal: 15, hukum: 'Badal atau Ibdal' },
        { id: 'gh-ayat-sajadah', hal: 18, hukum: 'Ayat-Ayat Sajadah dan Doa Sujud Tilawah' }
    ];

    if (global.WafaBankMateri) {
        global.WafaBankMateri.registerBook('wafa-gharib', WAFA_GHARIB_ENTRIES, WAFA_GHARIB_TOPICS);
    }
})(window);
