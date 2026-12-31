/**
 * BANK MATERI BUKU WAFA 2 (HALAMAN 1 - 44)
 */
(function (global) {
    'use strict';

    const WAFA_2_ENTRIES = [
        {
            halDari: 1,
            halSampai: 1,
            materi: 'Pengenalan kisah pembuka harokat kasroh dan dhommah',
            indikator: 'Siswa mampu menyimak pengantar pengenalan harokat kasroh dan dhommah dengan baik',
            p3Penjelasan: 'Guru mengenalkan kisah pembuka untuk memudahkan murid membedakan bunyi harokat fathah (a), kasroh (i), dan dhommah (u).',
            p3Pengulangan: 'Guru mengulang bunyi vokal dasar a, i, u bersama murid dengan ceria.'
        },
        {
            halDari: 2,
            halSampai: 2,
            materi: 'Huruf sambung berharokat fathah dan kasroh HASANA HASANI',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathah dan kasroh HASANA HASANI',
            p3Penjelasan: 'Setiap huruf berharokat kasroh dibaca bunyi "i" dengan jelas, tersenyum ringan, dan dibaca pendek (tidak dipanjangkan).',
            p3Pengulangan: 'Guru memberikan contoh bacaan HASANA HASANI 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 3,
            halSampai: 4,
            materi: 'Latihan membaca huruf sambung berharokat fathah dan kasroh',
            indikator: 'Siswa mampu membaca latihan huruf sambung berharokat fathah dan kasroh dengan lancar dan tepat',
            p3Penjelasan: 'Setiap huruf berharokat fathah (a) dan kasroh (i) tetap dibaca pendek, tegas, dan tepat makhrajnya.',
            p3Pengulangan: 'Guru mengulang sekilas perbedaan bunyi harokat fathah dan kasroh sebelum murid berlatih.'
        },
        {
            halDari: 5,
            halSampai: 5,
            materi: 'Huruf sambung berharokat fathah dan dhommah HASANA HASANU',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathah dan dhommah HASANA HASANU',
            p3Penjelasan: 'Setiap huruf berharokat dhommah dibaca bunyi "u" dengan bibir sedikit dimonyongkan dan dibaca pendek (tidak dipanjangkan).',
            p3Pengulangan: 'Guru memberikan contoh bacaan HASANA HASANU 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 6,
            halSampai: 9,
            materi: 'Latihan membaca huruf sambung berharokat fathah, kasroh, dan dhommah',
            indikator: 'Siswa mampu membaca latihan huruf sambung berharokat fathah, kasroh, dan dhommah dengan lancar dan tepat',
            p3Penjelasan: 'Setiap huruf berharokat fathah (a), kasroh (i), dan dhommah (u) dibaca pendek, jelas, dan tidak terputus.',
            p3Pengulangan: 'Guru mengulang sekilas pelafalan variasi harokat fathah, kasroh, dan dhommah bersama murid.'
        },
        {
            halDari: 10,
            halSampai: 10,
            materi: 'Huruf sambung berharokat fathatain',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathatain dengan tepat',
            p3Penjelasan: 'Setiap huruf berharokat fathatain dibaca berakhiran bunyi "-an" secara pendek dan jelas (tidak dipanjangkan atau ditahan).',
            p3Pengulangan: 'Guru memberikan contoh bacaan berharokat fathatain 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 11,
            halSampai: 12,
            materi: 'Latihan membaca huruf sambung berharokat fathatain',
            indikator: 'Siswa mampu membaca latihan huruf sambung berharokat fathatain dengan lancar dan benar',
            p3Penjelasan: 'Setiap huruf berharokat fathatain tetap dibaca pendek dengan bunyi "-an" yang tegas dan jelas.',
            p3Pengulangan: 'Guru mengulang sekilas cara baca harokat fathatain sebelum murid membaca halaman latihan.'
        },
        {
            halDari: 13,
            halSampai: 13,
            materi: 'Huruf sambung berharokat kasrotain',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat kasrotain dengan tepat',
            p3Penjelasan: 'Setiap huruf berharokat kasrotain dibaca berakhiran bunyi "-in" secara pendek dan jelas (tidak dipanjangkan).',
            p3Pengulangan: 'Guru memberikan contoh bacaan berharokat kasrotain 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 14,
            halSampai: 15,
            materi: 'Latihan membaca huruf sambung berharokat kasrotain',
            indikator: 'Siswa mampu membaca latihan huruf sambung berharokat kasrotain dengan lancar dan benar',
            p3Penjelasan: 'Setiap huruf berharokat kasrotain tetap dibaca pendek dengan bunyi "-in" yang jelas dan tepat makhrajnya.',
            p3Pengulangan: 'Guru mengulang sekilas cara baca harokat kasrotain sebelum murid berlatih.'
        },
        {
            halDari: 16,
            halSampai: 16,
            materi: 'Huruf sambung berharokat dhommatain',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat dhommatain dengan tepat',
            p3Penjelasan: 'Setiap huruf berharokat dhommatain dibaca berakhiran bunyi "-un" secara pendek dan jelas (tidak dipanjangkan).',
            p3Pengulangan: 'Guru memberikan contoh bacaan berharokat dhommatain 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 17,
            halSampai: 19,
            materi: 'Latihan membaca huruf sambung berharokat fathatain, kasrotain, dan dhommatain',
            indikator: 'Siswa mampu membaca latihan huruf sambung berharokat fathatain, kasrotain, dan dhommatain dengan lancar',
            p3Penjelasan: 'Setiap huruf bertanwin (fathatain "-an", kasrotain "-in", dhommatain "-un") dibaca pendek, tegas, dan jelas perbedaannya.',
            p3Pengulangan: 'Guru mengulang sekilas perbedaan bacaan tanwin fathatain, kasrotain, dan dhommatain.'
        },
        {
            halDari: 20,
            halSampai: 20,
            materi: 'Pengenalan kisah bacaan panjang (Mad Thabi\'i)',
            indikator: 'Siswa mampu menyimak pengenalan bacaan panjang dua harokat dengan baik',
            p3Penjelasan: 'Guru mengenalkan kisah pembuka tentang tanda-tanda bacaan panjang (diayun dua harokat) agar mudah diingat murid.',
            p3Pengulangan: 'Guru mengulang perbedaan bacaan pendek dan panjang dua harokat bersama murid.'
        },
        {
            halDari: 21,
            halSampai: 22,
            materi: 'Huruf sambung berharokat fathah diikuti alif',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathah diikuti alif dengan panjang dua harokat',
            p3Penjelasan: 'Setiap huruf berharokat fathah yang diikuti alif dibaca panjang 2 harokat (1 ayunan suara yang stabil), sedangkan huruf tanpa tanda panjang tetap dibaca pendek.',
            p3Pengulangan: 'Guru memberikan contoh bacaan fathah diikuti alif 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 23,
            halSampai: 26,
            materi: 'Latihan membaca huruf sambung berharokat fathah diikuti alif',
            indikator: 'Siswa mampu membaca latihan huruf sambung berharokat fathah diikuti alif dengan konsisten panjang dua harokat',
            p3Penjelasan: 'Setiap bacaan fathah diikuti alif diayun tepat 2 harokat, dan membedakannya secara jelas dengan huruf yang dibaca pendek.',
            p3Pengulangan: 'Guru mengulang sekilas contoh bacaan panjang 2 harokat (fathah diikuti alif) sebelum latihan.'
        },
        {
            halDari: 27,
            halSampai: 28,
            materi: "Huruf sambung berharokat kasroh diikuti Ya' sukun",
            indikator: "Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat kasroh diikuti Ya' sukun sepanjang dua harokat",
            p3Penjelasan: "Setiap huruf berharokat kasroh yang diikuti Ya' sukun dibaca panjang 2 harokat (1 ayunan bunyi \"i\"), dan huruf lainnya dibaca pendek sesuai harokatnya.",
            p3Pengulangan: "Guru memberikan contoh bacaan kasroh diikuti Ya' sukun 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali."
        },
        {
            halDari: 29,
            halSampai: 30,
            materi: "Latihan membaca huruf sambung berharokat kasroh diikuti Ya' sukun",
            indikator: "Siswa mampu membaca latihan huruf sambung berharokat kasroh diikuti Ya' sukun dengan lancar dan tepat",
            p3Penjelasan: "Setiap kasroh diikuti Ya' sukun dibaca panjang tepat 2 harokat tanpa memanjangkan huruf yang pendek.",
            p3Pengulangan: "Guru mengulang sekilas bacaan kasroh diikuti Ya' sukun bersama murid."
        },
        {
            halDari: 31,
            halSampai: 32,
            materi: 'Huruf sambung berharokat dhommah diikuti Waw sukun',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat dhommah diikuti Waw sukun sepanjang dua harokat',
            p3Penjelasan: 'Setiap huruf berharokat dhommah yang diikuti Waw sukun dibaca panjang 2 harokat (1 ayunan bunyi "u"), tetap konsisten membedakan panjang dan pendek.',
            p3Pengulangan: 'Guru memberikan contoh bacaan dhommah diikuti Waw sukun 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 33,
            halSampai: 34,
            materi: 'Latihan membaca huruf sambung berharokat dhommah diikuti Waw sukun',
            indikator: 'Siswa mampu membaca latihan huruf sambung berharokat dhommah diikuti Waw sukun dengan lancar dan tepat',
            p3Penjelasan: 'Setiap dhommah diikuti Waw sukun diayun panjang 2 harokat dan tidak tertukar dengan bacaan pendek.',
            p3Pengulangan: 'Guru mengulang sekilas bacaan dhommah diikuti Waw sukun sebelum murid berlatih.'
        },
        {
            halDari: 35,
            halSampai: 35,
            materi: 'Huruf Ta Marbuthoh dan Ta Maftuhah',
            indikator: 'Siswa mampu mengenal, membedakan, dan membaca huruf Ta Marbuthoh dan Ta Maftuhah dengan tepat',
            p3Penjelasan: 'Ta Marbuthoh (ta bulat) ketika berharokat dibaca "t" seperti Ta Maftuhah (ta terbuka), namun saat waqaf/berhenti Ta Marbuthoh berubah bunyi menjadi "h" (Ha sukun).',
            p3Pengulangan: 'Guru memberikan contoh bacaan Ta Marbuthoh dan Ta Maftuhah 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 36,
            halSampai: 36,
            materi: 'Latihan membaca huruf Ta Marbuthoh dan Ta Maftuhah',
            indikator: 'Siswa mampu membaca latihan kata dengan huruf Ta Marbuthoh dan Ta Maftuhah dengan lancar',
            p3Penjelasan: 'Murid memperhatikan perbedaan bentuk Ta Marbuthoh dan Ta Maftuhah serta tepat dalam membacanya baik washal maupun waqaf.',
            p3Pengulangan: 'Guru mengulang sekilas cara membaca Ta Marbuthoh dan Ta Maftuhah sebelum latihan.'
        },
        {
            halDari: 37,
            halSampai: 37,
            materi: 'Huruf sambung berharokat dengan tanda panjang fathah tegak, kasroh tegak, dan dhommah terbalik',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca tanda panjang fathah tegak, kasroh tegak, dan dhommah terbalik sepanjang dua harokat',
            p3Penjelasan: 'Setiap huruf yang bertanda fathah tegak, kasroh tegak, atau dhommah terbalik dibaca panjang 2 harokat (1 ayunan), sama seperti bacaan mad sebelumnya.',
            p3Pengulangan: 'Guru memberikan contoh bacaan fathah tegak, kasroh tegak, dan dhommah terbalik 3x, kemudian murid diminta membaca satu kali.'
        },
        {
            halDari: 38,
            halSampai: 38,
            materi: 'Latihan membaca huruf sambung berharokat dengan tanda panjang fathah tegak, kasroh tegak, dan dhommah terbalik',
            indikator: 'Siswa mampu membaca latihan tanda panjang fathah tegak, kasroh tegak, dan dhommah terbalik dengan lancar',
            p3Penjelasan: 'Tanda panjang fathah tegak, kasroh tegak, dan dhommah terbalik selalu diayun 2 harokat tanpa memanjangkan huruf yang bertanda pendek.',
            p3Pengulangan: 'Guru mengulang sekilas tanda panjang fathah tegak, kasroh tegak, dan dhommah terbalik.'
        },
        {
            halDari: 39,
            halSampai: 41,
            materi: 'Huruf sambung dengan tanda panjang fathah tegak, kasroh tegak, dhommah terbalik dan mengenal alif yang tidak dibaca',
            indikator: 'Siswa mampu membaca tanda panjang tegak/terbalik serta memahami bahwa alif bertanda khusus (alif fariqoh/tambahan) tidak dibaca',
            p3Penjelasan: 'Huruf bertanda panjang tegak atau dhommah terbalik dibaca panjang 2 harokat, sedangkan alif tambahan yang tidak berharokat (seperti setelah wawu sukun di akhir kata) dilewati dan tidak dibaca.',
            p3Pengulangan: 'Guru memberikan contoh bacaan yang terdapat alif tidak dibaca 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 42,
            halSampai: 44,
            materi: 'Latihan membaca rangkaian huruf bersambung yang telah dipelajari',
            indikator: 'Siswa mampu membaca seluruh rangkaian materi Wafa 2 (harokat, tanwin, mad 2 harokat, dan Ta Marbuthoh) dengan lancar dan tepat',
            p3Penjelasan: 'Seluruh materi yang telah dipelajari di buku Wafa 2 dibaca dengan cermat membedakan panjang 2 harokat dan pendek 1 harokat secara konsisten.',
            p3Pengulangan: 'Guru mengulang sekilas rangkuman bacaan panjang-pendek dan tanwin sebelum murid berlatih halaman akhir.'
        }
    ];

    if (global.WafaBankMateri) {
        global.WafaBankMateri.registerBook('wafa-2', WAFA_2_ENTRIES);
    }
})(window);
