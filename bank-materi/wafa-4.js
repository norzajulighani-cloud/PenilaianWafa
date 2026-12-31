/**
 * BANK MATERI BUKU WAFA 4 (HALAMAN 1 - 44)
 */
(function (global) {
    'use strict';

    const WAFA_4_ENTRIES = [
        {
            halDari: 1,
            halSampai: 1,
            materi: 'Pengenalan kisah pembuka bacaan ghunnah (Nun dan Mim bertasydid)',
            indikator: 'Siswa mampu menyimak pengenalan bacaan ghunnah atau dengung dengan baik',
            p3Penjelasan: 'Guru mengenalkan kisah pembuka tentang bacaan ghunnah atau dengung pada huruf Nun dan Mim yang bertasydid.',
            p3Pengulangan: 'Guru mengulang kata kunci bacaan ghunnah (didengungkan 2-3 harokat) bersama murid.'
        },
        {
            halDari: 2,
            halSampai: 5,
            materi: 'Bacaan ghunnah atau dengung Nun dan Mim yang bertasydid',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca nun dan mim bertasydid dengan dengung (ghunnah)',
            p3Penjelasan: 'Setiap nun dan mim bertasydid membacanya ditahan dan didengungkan (ghunnah) dengan jelas sekitar 2-3 harokat.',
            p3Pengulangan: 'Guru memberikan contoh bacaan nun dan mim bertasydid 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 6,
            halSampai: 7,
            materi: 'Latihan membaca huruf ghunnah atau dengung Nun dan Mim yang bertasydid',
            indikator: 'Siswa mampu membaca latihan nun dan mim bertasydid dengan dengung yang stabil dan tepat',
            p3Penjelasan: 'Setiap nun dan mim bertasydid tetap dibaca mendengung (ghunnah) secara konsisten tanpa memanjangkan huruf sebelum atau sesudahnya.',
            p3Pengulangan: 'Guru mengulang sekilas contoh bacaan nun dan mim bertasydid sebelum murid berlatih.'
        },
        {
            halDari: 8,
            halSampai: 18,
            materi: 'Bacaan dengung Nun sukun atau Tanwin bertemu huruf 15 dibaca samar (Ikhfa Haqiqi)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca nun sukun atau tanwin yang bertemu 15 huruf ikhfa haqiqi dengan samar dan dengung',
            p3Penjelasan: 'Setiap nun sukun atau tanwin yang bertemu salah satu dari 15 huruf ikhfa haqiqi membacanya disamarkan dan didengungkan sekitar 2-3 harokat.',
            p3Pengulangan: 'Guru memberikan contoh bacaan ikhfa haqiqi 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 19,
            halSampai: 19,
            materi: "Bacaan Nun sukun atau Tanwin bertemu huruf Ya' dibaca dengung",
            indikator: "Siswa mampu mengenal, memahami, dan membaca nun sukun atau tanwin bertemu huruf Ya' dengan dimasukkan dan didengungkan",
            p3Penjelasan: "Setiap nun sukun atau tanwin yang bertemu huruf Ya' membacanya langsung dimasukkan ke huruf Ya' disertai dengung sekitar 2-3 harokat.",
            p3Pengulangan: "Guru memberikan contoh bacaan nun sukun/tanwin bertemu Ya' 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali."
        },
        {
            halDari: 20,
            halSampai: 20,
            materi: 'Bacaan Nun sukun atau Tanwin bertemu huruf Nun dibaca dengung',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca nun sukun atau tanwin bertemu huruf Nun dengan dimasukkan dan didengungkan',
            p3Penjelasan: 'Setiap nun sukun atau tanwin yang bertemu huruf Nun membacanya langsung dimasukkan ke huruf Nun disertai dengung sekitar 2-3 harokat.',
            p3Pengulangan: 'Guru memberikan contoh bacaan nun sukun/tanwin bertemu Nun 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 21,
            halSampai: 21,
            materi: 'Bacaan Nun sukun atau Tanwin bertemu huruf Mim dibaca dengung',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca nun sukun atau tanwin bertemu huruf Mim dengan dimasukkan dan didengungkan',
            p3Penjelasan: 'Setiap nun sukun atau tanwin yang bertemu huruf Mim membacanya langsung dimasukkan ke huruf Mim disertai dengung sekitar 2-3 harokat.',
            p3Pengulangan: 'Guru memberikan contoh bacaan nun sukun/tanwin bertemu Mim 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 22,
            halSampai: 22,
            materi: 'Bacaan Nun sukun atau Tanwin bertemu huruf Waw dibaca dengung',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca nun sukun atau tanwin bertemu huruf Waw dengan dimasukkan dan didengungkan',
            p3Penjelasan: 'Setiap nun sukun atau tanwin yang bertemu huruf Waw membacanya langsung dimasukkan ke huruf Waw disertai dengung sekitar 2-3 harokat.',
            p3Pengulangan: 'Guru memberikan contoh bacaan nun sukun/tanwin bertemu Waw 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 23,
            halSampai: 24,
            materi: "Latihan membaca Nun sukun atau Tanwin bertemu huruf Ya', Nun, Mim, dan Waw dibaca dengung",
            indikator: "Siswa mampu membaca latihan nun sukun atau tanwin bertemu huruf Ya', Nun, Mim, Waw dengan dengung yang lancar dan tepat",
            p3Penjelasan: "Setiap nun sukun atau tanwin bertemu huruf Ya', Nun, Mim, atau Waw langsung dileburkan disertai dengung 2-3 harokat secara stabil.",
            p3Pengulangan: "Guru mengulang sekilas bacaan dengung bertemu Ya', Nun, Mim, dan Waw sebelum murid berlatih."
        },
        {
            halDari: 25,
            halSampai: 25,
            materi: 'Bacaan Nun sukun atau Tanwin bertemu huruf Ba dibaca dengung',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca nun sukun atau tanwin bertemu huruf Ba dengan bunyi mim samar dan dengung',
            p3Penjelasan: 'Setiap nun sukun atau tanwin yang bertemu huruf Ba bunyinya berubah menjadi seperti Mim yang disamarkan (tanpa merapatkan bibir terlalu kuat) disertai dengung 2-3 harokat.',
            p3Pengulangan: 'Guru memberikan contoh bacaan nun sukun/tanwin bertemu Ba 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 26,
            halSampai: 26,
            materi: 'Bacaan Mim sukun bertemu huruf Mim dan Ba dibaca dengung',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca mim sukun bertemu huruf Mim dan Ba dengan dengung yang tepat',
            p3Penjelasan: 'Setiap mim sukun yang bertemu huruf Mim atau huruf Ba membacanya ditahan dan didengungkan sekitar 2-3 harokat.',
            p3Pengulangan: 'Guru memberikan contoh bacaan mim sukun bertemu Mim dan Ba 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 27,
            halSampai: 29,
            materi: 'Latihan membaca Nun sukun atau Tanwin dan Mim sukun ketika bertemu huruf Ba atau Mim',
            indikator: 'Siswa mampu membaca latihan nun sukun/tanwin dan mim sukun bertemu huruf Ba atau Mim dengan dengung yang benar',
            p3Penjelasan: 'Murid membaca cermat perubahan bunyi nun sukun/tanwin bertemu Ba dan mim sukun bertemu Ba/Mim dengan dengung sekitar 2-3 harokat.',
            p3Pengulangan: 'Guru mengulang sekilas contoh bacaan dengung saat bertemu Ba dan Mim sebelum murid berlatih.'
        },
        {
            halDari: 30,
            halSampai: 30,
            materi: 'Bacaan tanda layar/bendera/garis panjang pada satu kata (Tanda Mad 5 harakat)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca tanda layar/bendera/garis panjang pada satu kata sepanjang 4-5 harakat',
            p3Penjelasan: 'Setiap huruf mad yang bertanda layar/bendera/garis panjang dalam satu kata dibaca panjang 4-5 harokat secara konsisten.',
            p3Pengulangan: 'Guru memberikan contoh bacaan tanda panjang pada satu kata 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 31,
            halSampai: 31,
            materi: 'Bacaan tanda layar/bendera/garis panjang pada dua kata (Tanda Mad 5 harakat)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca tanda layar/bendera/garis panjang pada dua kata sepanjang 4-5 harakat',
            p3Penjelasan: 'Setiap huruf mad yang bertanda layar/bendera/garis panjang di akhir kata bertemu hamzah di kata berikutnya dibaca panjang 4-5 harokat.',
            p3Pengulangan: 'Guru memberikan contoh bacaan tanda panjang pada dua kata 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 32,
            halSampai: 32,
            materi: 'Bacaan huruf Waw yang tidak dibaca',
            indikator: 'Siswa mampu mengenal dan membaca kalimat yang terdapat huruf Waw tambahan yang tidak dibaca',
            p3Penjelasan: 'Huruf Waw tambahan yang tidak berharokat (sering bertanda bulat kecil di atasnya atau diikuti tanda panjang) dilewati dan tidak dibaca.',
            p3Pengulangan: 'Guru memberikan contoh bacaan dengan huruf Waw yang tidak dibaca 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 33,
            halSampai: 35,
            materi: 'Latihan membaca ayat yang mengandung tanda layar/bendera/garis panjang pada satu atau dua kata',
            indikator: 'Siswa mampu membaca ayat dengan tanda panjang satu maupun dua kata (4-5 harokat) serta huruf yang tidak dibaca dengan lancar',
            p3Penjelasan: 'Setiap tanda panjang layar/bendera pada satu atau dua kata dibaca konsisten 4-5 harokat dan tetap memperhatikan dengung serta huruf yang tidak dibaca.',
            p3Pengulangan: 'Guru mengulang sekilas panjang bacaan tanda layar/bendera pada satu dan dua kata sebelum latihan.'
        },
        {
            halDari: 36,
            halSampai: 36,
            materi: 'Pengenalan kisah pembuka huruf-huruf Fawatihussuar dan latihan ayat',
            indikator: 'Siswa mampu menyimak pengenalan huruf-huruf pembuka surat (Fawatihussuar) dengan baik',
            p3Penjelasan: 'Guru mengenalkan huruf-huruf pembuka surat (Fawatihussuar) dan cara membedakan panjang bacaannya (2 harokat vs 6 harokat).',
            p3Pengulangan: 'Guru mengulang pengelompokan bunyi huruf-huruf Fawatihussuar bersama murid.'
        },
        {
            halDari: 37,
            halSampai: 37,
            materi: 'Latihan membaca potongan ayat yang disediakan dengan benar',
            indikator: 'Siswa mampu membaca potongan ayat Al-Qur\'an dengan menerapkan kaidah dengung dan mad yang telah dipelajari',
            p3Penjelasan: 'Murid mempraktikkan seluruh kaidah bacaan ghunnah, ikhfa, idgham bighunnah, iqlab, dan mad 4-5 harokat pada potongan ayat secara tepat.',
            p3Pengulangan: 'Guru membimbing pengulangan potongan ayat sebelum murid membaca secara bergantian.'
        },
        {
            halDari: 38,
            halSampai: 38,
            materi: 'Huruf-huruf Fawatihussuar',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf-huruf Fawatihussuar sesuai panjang harokatnya',
            p3Penjelasan: 'Huruf Fawatihussuar dibaca sesuai nama hurufnya dengan panjang tepat (Alif tanpa panjang; huruf Ha, Ya, Tho, Ha, Ro dibaca 2 harokat; huruf lainnya dibaca panjang 6 harokat dan didengungkan bila bertemu dengung).',
            p3Pengulangan: 'Guru memberikan contoh bacaan huruf-huruf Fawatihussuar 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 39,
            halSampai: 44,
            materi: 'Latihan membaca potongan ayat sesuai materi yang telah diajarkan',
            indikator: 'Siswa mampu membaca potongan ayat yang memuat seluruh materi Wafa 4 (dengung, mad 5 harokat, dan Fawatihussuar) dengan lancar dan benar',
            p3Penjelasan: 'Seluruh materi yang telah dipelajari di buku Wafa 4 diterapkan secara konsisten pada potongan-potongan ayat dengan tartil dan ketepatan harokat.',
            p3Pengulangan: 'Guru mengulang sekilas rangkuman materi Wafa 4 sebelum murid berlatih halaman akhir.'
        }
    ];

    if (global.WafaBankMateri) {
        global.WafaBankMateri.registerBook('wafa-4', WAFA_4_ENTRIES);
    }
})(window);
