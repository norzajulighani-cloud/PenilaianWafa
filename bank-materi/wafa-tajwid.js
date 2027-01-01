/**
 * BANK MATERI BUKU WAFA TAJWID (HALAMAN 1 - 45)
 * Setiap item menyimpan: halDari, halSampai, hukum (nama singkat hukum tajwid), dan materi (deskripsi lengkap).
 */
(function (global) {
    'use strict';

    const WAFA_TAJWID_ENTRIES = [
        { halDari: 1,  halSampai: 2,  hukum: 'Ghunnah (Mim & Nun Tasydid)', materi: 'Ghunnah pada Mim Tasydid dan Nun Tasydid' },
        { halDari: 3,  halSampai: 4,  hukum: 'Izhar Halqi', materi: 'Hukum Bacaan Izhar Halqi' },
        { halDari: 5,  halSampai: 6,  hukum: 'Idghom Bighunnah', materi: 'Hukum Bacaan Idghom Bighunnah' },
        { halDari: 7,  halSampai: 7,  hukum: 'Idghom Bilaghunnah', materi: 'Hukum Bacaan Idghom Bilaghunnah' },
        { halDari: 8,  halSampai: 8,  hukum: 'Iqlab', materi: 'Hukum Bacaan Iqlab' },
        { halDari: 9,  halSampai: 12, hukum: "Ikhfa'", materi: "Hukum Bacaan Ikhfa'" },
        { halDari: 13, halSampai: 13, hukum: 'Izhar Syafawi', materi: 'Hukum Bacaan Izhar Syafawi' },
        { halDari: 14, halSampai: 14, hukum: 'Idghom Mitsli', materi: 'Hukum Bacaan Idghom Mitsli' },
        { halDari: 15, halSampai: 16, hukum: "Ikhfa' Syafawi", materi: "Hukum Bacaan Ikhfa' Syafawi" },
        { halDari: 17, halSampai: 17, hukum: 'Idghom Mutamatsilain', materi: 'Hukum Bacaan Idghom Mutamatsilain' },
        { halDari: 18, halSampai: 19, hukum: 'Idghom Mutajanisain', materi: 'Hukum Bacaan Idghom Mutajanisain' },
        { halDari: 20, halSampai: 20, hukum: 'Idghom Mutaqorribain', materi: 'Hukum Bacaan Idghom Mutaqorribain' },
        { halDari: 21, halSampai: 22, hukum: 'Izhar Wajib', materi: 'Hukum Bacaan Izhar Wajib' },
        { halDari: 23, halSampai: 23, hukum: 'Idzhar Qomariyah', materi: "Alif Lam (Al Ta'rif): Idzhar Qomariyah" },
        { halDari: 24, halSampai: 24, hukum: 'Idghom Syamsiyah', materi: "Alif Lam (Al Ta'rif): Idghom Syamsiyah" },
        { halDari: 25, halSampai: 26, hukum: 'Lafadz Allah Tafkhim & Tarqiq', materi: 'Lafdzul Jalalah: Lafadz Allah Tafkhim & Tarqiq' },
        { halDari: 27, halSampai: 29, hukum: "Ro' Tafkhim", materi: "Hukum Bacaan Ro' Tafkhim" },
        { halDari: 30, halSampai: 30, hukum: "Ro' Tarqiq", materi: "Hukum Bacaan Ro' Tarqiq" },
        { halDari: 31, halSampai: 31, hukum: "Ro' Tafkhim atau Tarqiq", materi: "Hukum Bacaan Ro' yang boleh dibaca Tafkhim atau Tarqiq" },
        { halDari: 32, halSampai: 32, hukum: 'Qalqalah Sugra', materi: 'Hukum Bacaan Qalqalah Sugra' },
        { halDari: 33, halSampai: 35, hukum: 'Qalqalah Kubra', materi: 'Hukum Bacaan Qalqalah Kubra' },
        { halDari: 36, halSampai: 36, hukum: "Mad Thobi'i", materi: "Hukum Bacaan Mad Thobi'i" },
        { halDari: 37, halSampai: 37, hukum: 'Mad Wajib Muttashil', materi: 'Hukum Bacaan Mad Wajib Muttashil' },
        { halDari: 38, halSampai: 38, hukum: 'Mad Jaiz Munfashil', materi: 'Hukum Bacaan Mad Jaiz Munfashil' },
        { halDari: 39, halSampai: 39, hukum: "Mad 'Arid Lissukun", materi: "Hukum Bacaan Mad 'Arid Lissukun" },
        { halDari: 40, halSampai: 40, hukum: "Mad 'Iwadz", materi: "Hukum Bacaan Mad 'Iwadz" },
        { halDari: 41, halSampai: 41, hukum: 'Mad Shilah', materi: 'Hukum Bacaan Mad Shilah (Qoshiroh & Thowilah)' },
        { halDari: 42, halSampai: 42, hukum: 'Mad Badal & Mad Tamkin', materi: 'Hukum Bacaan Mad Badal & Mad Tamkin' },
        { halDari: 43, halSampai: 43, hukum: 'Mad Lin & Mad Lazim Harfiy Mutsaqqal', materi: 'Hukum Bacaan Mad Lin & Mad Lazim Harfiy Mutsaqqal' },
        { halDari: 44, halSampai: 44, hukum: 'Mad Lazim Harfiy Mukhaffaf & Kalimi Mutsaqqal', materi: 'Hukum Bacaan Mad Lazim Harfiy Mukhaffaf & Mad Lazim Kalimi Mutsaqqal' },
        { halDari: 45, halSampai: 45, hukum: 'Mad Lazim Kalimi Mukhaffaf & Mad Farqi', materi: 'Hukum Bacaan Mad Lazim Kalimi Mukhaffaf & Mad Farqi' }
    ];

    // Daftar topik rinci untuk dipilih langsung pada RPP Al-Qur'an didampingi Wafa Tajwid
    const WAFA_TAJWID_TOPICS = [
        { id: 'tj-ghunnah', hal: 1, hukum: 'Ghunnah (Mim & Nun Tasydid)' },
        { id: 'tj-izhar-halqi', hal: 3, hukum: 'Izhar Halqi' },
        { id: 'tj-idghom-bighunnah', hal: 5, hukum: 'Idghom Bighunnah' },
        { id: 'tj-idghom-bilaghunnah', hal: 7, hukum: 'Idghom Bilaghunnah' },
        { id: 'tj-iqlab', hal: 8, hukum: 'Iqlab' },
        { id: 'tj-ikhfa', hal: 9, hukum: "Ikhfa'" },
        { id: 'tj-izhar-syafawi', hal: 13, hukum: 'Izhar Syafawi' },
        { id: 'tj-idghom-mitsli', hal: 14, hukum: 'Idghom Mitsli' },
        { id: 'tj-ikhfa-syafawi', hal: 15, hukum: "Ikhfa' Syafawi" },
        { id: 'tj-mutamatsilain', hal: 17, hukum: 'Idghom Mutamatsilain' },
        { id: 'tj-mutajanisain', hal: 18, hukum: 'Idghom Mutajanisain' },
        { id: 'tj-mutaqorribain', hal: 20, hukum: 'Idghom Mutaqorribain' },
        { id: 'tj-izhar-wajib', hal: 21, hukum: 'Izhar Wajib' },
        { id: 'tj-qomariyah', hal: 23, hukum: 'Idzhar Qomariyah' },
        { id: 'tj-syamsiyah', hal: 24, hukum: 'Idghom Syamsiyah' },
        { id: 'tj-allah-tafkhim', hal: 25, hukum: 'Lafadz Allah Tafkhim' },
        { id: 'tj-allah-tarqiq', hal: 25, hukum: 'Lafadz Allah Tarqiq' },
        { id: 'tj-ro-tafkhim', hal: 27, hukum: "Ro' Tafkhim" },
        { id: 'tj-ro-tarqiq', hal: 30, hukum: "Ro' Tarqiq" },
        { id: 'tj-ro-jawaz', hal: 31, hukum: "Ro' Tafkhim atau Tarqiq" },
        { id: 'tj-qalqalah-sugra', hal: 32, hukum: 'Qalqalah Sugra' },
        { id: 'tj-qalqalah-kubra', hal: 33, hukum: 'Qalqalah Kubra' },
        { id: 'tj-mad-thobii', hal: 36, hukum: "Mad Thobi'i" },
        { id: 'tj-mad-wajib', hal: 37, hukum: 'Mad Wajib Muttashil' },
        { id: 'tj-mad-jaiz', hal: 38, hukum: 'Mad Jaiz Munfashil' },
        { id: 'tj-mad-arid', hal: 39, hukum: "Mad 'Arid Lissukun" },
        { id: 'tj-mad-iwad', hal: 40, hukum: "Mad 'Iwadz" },
        { id: 'tj-mad-shilah-qoshiroh', hal: 41, hukum: 'Mad Shilah Qoshiroh' },
        { id: 'tj-mad-shilah-thowilah', hal: 41, hukum: 'Mad Shilah Thowilah' },
        { id: 'tj-mad-badal', hal: 42, hukum: 'Mad Badal' },
        { id: 'tj-mad-tamkin', hal: 42, hukum: 'Mad Tamkin' },
        { id: 'tj-mad-lin', hal: 43, hukum: 'Mad Lin' },
        { id: 'tj-mad-harfi-mutsaqqal', hal: 43, hukum: 'Mad Lazim Harfiy Mutsaqqal' },
        { id: 'tj-mad-harfi-mukhaffaf', hal: 44, hukum: 'Mad Lazim Harfiy Mukhaffaf' },
        { id: 'tj-mad-kalimi-mutsaqqal', hal: 44, hukum: 'Mad Lazim Kalimi Mutsaqqal' },
        { id: 'tj-mad-kalimi-mukhaffaf', hal: 45, hukum: 'Mad Lazim Kalimi Mukhaffaf' },
        { id: 'tj-mad-farqi', hal: 45, hukum: 'Mad Farqi' }
    ];

    if (global.WafaBankMateri) {
        global.WafaBankMateri.registerBook('wafa-tajwid', WAFA_TAJWID_ENTRIES, WAFA_TAJWID_TOPICS);
    }
})(window);
