/**
 * BANK MATERI BUKU WAFA 1 (HALAMAN 1 - 44)
 */
(function (global) {
    'use strict';

    const WAFA_1_ENTRIES = [
        {
            halDari: 1,
            halSampai: 1,
            materi: 'Pengenalan kisah pembuka huruf tunggal berharokat fathah',
            indikator: 'Siswa mampu menyimak pengenalan huruf tunggal berharokat fathah dengan baik',
            p3Penjelasan: 'Guru mengenalkan kisah pembuka untuk menumbuhkan minat dan daya ingat otak kanan murid sebelum masuk materi huruf.',
            p3Pengulangan: 'Guru mengulang poin-poin kata kunci huruf yang akan dipelajari bersama murid.'
        },
        {
            halDari: 2,
            halSampai: 5,
            materi: 'Huruf tunggal berharokat fathah MA, TA, SA, YA, KA, YA, RO, DA',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf tunggal berharokat fathah MA, TA, SA, YA, KA, YA, RO, DA',
            p3Penjelasan: 'Setiap huruf tunggal berharokat fathah MA, TA, SA, YA, KA, YA, RO, DA membacanya dibuka mulutnya dengan jelas dan tidak dipanjangkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan MA, TA, SA, YA, KA, YA, RO, DA 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 6,
            halSampai: 6,
            materi: 'Latihan membaca huruf tunggal berharokat fathah yang telah dipelajari',
            indikator: 'Siswa mampu membaca latihan huruf tunggal berharokat fathah MA, TA, SA, YA, KA, YA, RO, DA dengan lancar',
            p3Penjelasan: 'Setiap huruf tunggal berharokat fathah yang telah dipelajari tetap dibaca tegas, jelas, dan pendek (tidak dipanjangkan).',
            p3Pengulangan: 'Guru membimbing pengulangan bacaan huruf tunggal berharokat fathah sebelum murid membaca halaman latihan.'
        },
        {
            halDari: 7,
            halSampai: 7,
            materi: 'Pengenalan kisah huruf tunggal berharokat fathah A, DA, THO, HA, BA, WA, JALA',
            indikator: 'Siswa mampu mengenal pengantar huruf tunggal berharokat fathah A, DA, THO, HA, BA, WA, JALA',
            p3Penjelasan: 'Guru mengenalkan kisah pembuka untuk menghafal dan mengingat bentuk huruf A, DA, THO, HA, BA, WA, JALA.',
            p3Pengulangan: 'Guru mengulang kata kunci huruf A, DA, THO, HA, BA, WA, JALA bersama murid.'
        },
        {
            halDari: 8,
            halSampai: 11,
            materi: 'Huruf tunggal berharokat fathah A, DA, THO, HA, BA, WA, JALA',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf tunggal berharokat fathah A, DA, THO, HA, BA, WA, JALA',
            p3Penjelasan: 'Setiap huruf tunggal berharokat fathah A, DA, THO, HA, BA, WA, JALA membacanya jelas sesuai makhrajnya dan tidak dipanjangkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan A, DA, THO, HA, BA, WA, JALA 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 12,
            halSampai: 12,
            materi: 'Latihan membaca huruf tunggal berharokat fathah yang telah dipelajari',
            indikator: 'Siswa mampu membaca latihan huruf tunggal berharokat fathah (hal. 2-11) dengan lancar dan tepat',
            p3Penjelasan: 'Setiap huruf berharokat fathah yang telah dipelajari dibaca pendek, tegas, dan tepat makhrajnya.',
            p3Pengulangan: 'Guru mengulang sekilas bacaan huruf-huruf yang telah dipelajari bersama murid.'
        },
        {
            halDari: 13,
            halSampai: 13,
            materi: 'Pengenalan kisah huruf tunggal berharokat fathah SHO, FA, NA, MA, QO, TA, LA, MA',
            indikator: 'Siswa mampu mengenal pengantar huruf tunggal berharokat fathah SHO, FA, NA, MA, QO, TA, LA, MA',
            p3Penjelasan: 'Guru mengenalkan kisah pembuka untuk memudahkan murid mengingat huruf SHO, FA, NA, MA, QO, TA, LA, MA.',
            p3Pengulangan: 'Guru mengulang kata kunci huruf SHO, FA, NA, MA, QO, TA, LA, MA bersama murid.'
        },
        {
            halDari: 14,
            halSampai: 16,
            materi: 'Huruf tunggal berharokat fathah SHO, FA, NA, MA, QO, TA, LA, MA',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf tunggal berharokat fathah SHO, FA, NA, MA, QO, TA, LA, MA',
            p3Penjelasan: 'Setiap huruf tunggal berharokat fathah SHO, FA, NA, MA, QO, TA, LA, MA membacanya jelas, tepat makhrajnya, dan tidak dipanjangkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan SHO, FA, NA, MA, QO, TA, LA, MA 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 17,
            halSampai: 17,
            materi: 'Latihan membaca huruf tunggal berharokat fathah yang telah dipelajari',
            indikator: 'Siswa mampu membaca latihan huruf tunggal berharokat fathah (hal. 2-16) dengan lancar dan tepat',
            p3Penjelasan: 'Setiap huruf berharokat fathah yang telah dipelajari dibaca pendek, tegas, dan tepat makhrajnya.',
            p3Pengulangan: 'Guru mengulang sekilas bacaan huruf-huruf yang telah dipelajari bersama murid.'
        },
        {
            halDari: 18,
            halSampai: 18,
            materi: 'Pengenalan kisah huruf tunggal berharokat fathah DZA, SYA, GHO, ZA, BA, WA, KA, DHO',
            indikator: 'Siswa mampu mengenal pengantar huruf tunggal berharokat fathah DZA, SYA, GHO, ZA, BA, WA, KA, DHO',
            p3Penjelasan: 'Guru mengenalkan kisah pembuka untuk memudahkan murid mengingat huruf DZA, SYA, GHO, ZA, BA, WA, KA, DHO.',
            p3Pengulangan: 'Guru mengulang kata kunci huruf DZA, SYA, GHO, ZA, BA, WA, KA, DHO bersama murid.'
        },
        {
            halDari: 19,
            halSampai: 21,
            materi: 'Huruf tunggal berharokat fathah DZA, SYA, GHO, ZA, BA, WA, KA, DHO',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf tunggal berharokat fathah DZA, SYA, GHO, ZA, BA, WA, KA, DHO',
            p3Penjelasan: 'Setiap huruf tunggal berharokat fathah DZA, SYA, GHO, ZA, BA, WA, KA, DHO membacanya jelas, tepat makhrajnya, dan tidak dipanjangkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan DZA, SYA, GHO, ZA, BA, WA, KA, DHO 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 22,
            halSampai: 23,
            materi: 'Latihan membaca huruf tunggal berharokat fathah yang telah dipelajari',
            indikator: 'Siswa mampu membaca latihan huruf tunggal berharokat fathah (hal. 2-21) dengan lancar dan tepat',
            p3Penjelasan: 'Setiap huruf berharokat fathah yang telah dipelajari dibaca pendek, tegas, dan tepat makhrajnya.',
            p3Pengulangan: 'Guru mengulang sekilas bacaan huruf-huruf yang telah dipelajari bersama murid.'
        },
        {
            halDari: 24,
            halSampai: 24,
            materi: "Pengenalan kisah huruf tunggal berharokat fathah HA, TSA, KHO, ZHO, SA, MA, DHO, 'A",
            indikator: "Siswa mampu mengenal pengantar huruf tunggal berharokat fathah HA, TSA, KHO, ZHO, SA, MA, DHO, 'A",
            p3Penjelasan: "Guru mengenalkan kisah pembuka untuk memudahkan murid mengingat huruf HA, TSA, KHO, ZHO, SA, MA, DHO, 'A.",
            p3Pengulangan: "Guru mengulang kata kunci huruf HA, TSA, KHO, ZHO, SA, MA, DHO, 'A bersama murid."
        },
        {
            halDari: 25,
            halSampai: 27,
            materi: "Huruf tunggal berharokat fathah HA, TSA, KHO, ZHO, SA, MA, DHO, 'A",
            indikator: "Siswa mampu mengenal, memahami, dan membaca huruf tunggal berharokat fathah HA, TSA, KHO, ZHO, SA, MA, DHO, 'A",
            p3Penjelasan: "Setiap huruf tunggal berharokat fathah HA, TSA, KHO, ZHO, SA, MA, DHO, 'A membacanya jelas, tepat makhrajnya, dan tidak dipanjangkan.",
            p3Pengulangan: "Guru memberikan contoh bacaan HA, TSA, KHO, ZHO, SA, MA, DHO, 'A 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali."
        },
        {
            halDari: 28,
            halSampai: 30,
            materi: 'Latihan membaca huruf tunggal berharokat fathah yang telah dipelajari',
            indikator: 'Siswa mampu membaca seluruh latihan huruf tunggal berharokat fathah (hal. 2-27) dengan lancar dan tepat',
            p3Penjelasan: 'Seluruh huruf hijaiyah tunggal berharokat fathah dibaca pendek, tegas, dan tepat makhrajnya.',
            p3Pengulangan: 'Guru mengulang sekilas pelafalan huruf-huruf tunggal berharokat fathah sebelum murid berlatih.'
        },
        {
            halDari: 31,
            halSampai: 31,
            materi: 'Huruf sambung berharokat fathah BABABA, TATATA, TSA TSA TSA',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathah BABABA, TATATA, TSA TSA TSA',
            p3Penjelasan: 'Huruf ba, ta, dan tsa ketika disambung di awal, tengah, dan akhir tetap dibaca pendek, jelas, dan tepat makhrajnya.',
            p3Pengulangan: 'Guru memberikan contoh bacaan BABABA, TATATA, TSA TSA TSA 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 32,
            halSampai: 32,
            materi: 'Huruf sambung berharokat fathah ADA DZA RO ZA WA',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathah ADA DZA RO ZA WA',
            p3Penjelasan: 'Huruf alif, dal, dzal, ra, za, dan wawu hanya dapat disambung dengan huruf sebelumnya (tidak menyambung huruf sesudahnya) dan tetap dibaca pendek.',
            p3Pengulangan: 'Guru memberikan contoh bacaan ADA DZA RO ZA WA 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 33,
            halSampai: 33,
            materi: 'Huruf sambung berharokat fathah JAJAJA, HAHAHA, KHO KHO KHO',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathah JAJAJA, HAHAHA, KHO KHO KHO',
            p3Penjelasan: 'Huruf jim, ha, dan kho ketika disambung di awal, tengah, dan akhir tetap dibaca jelas sesuai makhrajnya dan tidak dipanjangkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan JAJAJA, HAHAHA, KHO KHO KHO 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 34,
            halSampai: 34,
            materi: 'Huruf sambung berharokat fathah SASASA, SYA SYA SYA',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathah SASASA, SYA SYA SYA',
            p3Penjelasan: 'Huruf sin dan syin ketika disambung di awal, tengah, dan akhir tetap dibaca jelas, membedakan bunyi desis sin dan syin, serta tidak dipanjangkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan SASASA, SYA SYA SYA 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 35,
            halSampai: 35,
            materi: 'Huruf sambung berharokat fathah SHO SHO SHO, DHO DHO DHO',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathah SHO SHO SHO, DHO DHO DHO',
            p3Penjelasan: 'Huruf shod dan dhod ketika disambung di awal, tengah, dan akhir tetap dibaca tebal, tegas, dan tidak dipanjangkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan SHO SHO SHO, DHO DHO DHO 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 36,
            halSampai: 36,
            materi: 'Huruf sambung berharokat fathah THO THO THO, DZO DZO DZO',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathah THO THO THO, DZO DZO DZO',
            p3Penjelasan: 'Huruf tho dan zho ketika disambung di awal, tengah, dan akhir tetap dibaca tebal, jelas makhrajnya, dan tidak dipanjangkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan THO THO THO, DZO DZO DZO 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 37,
            halSampai: 37,
            materi: "Huruf sambung berharokat fathah 'A 'A 'A, GHO GHO GHO",
            indikator: "Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathah 'A 'A 'A, GHO GHO GHO",
            p3Penjelasan: "Huruf 'ain dan ghain ketika disambung di awal, tengah, dan akhir tetap dibaca jelas makhraj tenggorokannya dan tidak dipanjangkan.",
            p3Pengulangan: "Guru memberikan contoh bacaan 'A 'A 'A, GHO GHO GHO 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali."
        },
        {
            halDari: 38,
            halSampai: 38,
            materi: 'Huruf sambung berharokat fathah FA FA FA, QO QO QO',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathah FA FA FA, QO QO QO',
            p3Penjelasan: 'Huruf fa dan qof ketika disambung di awal, tengah, dan akhir tetap dibaca jelas makhrajnya dan tidak dipanjangkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan FA FA FA, QO QO QO 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 39,
            halSampai: 39,
            materi: 'Huruf sambung berharokat fathah KAKAKA, LALALA',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathah KAKAKA, LALALA',
            p3Penjelasan: 'Huruf kaf dan lam ketika disambung di awal, tengah, dan akhir tetap dibaca jelas dan tidak dipanjangkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan KAKAKA, LALALA 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 40,
            halSampai: 40,
            materi: 'Huruf sambung berharokat fathah MAMAMA, NANANA',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathah MAMAMA, NANANA',
            p3Penjelasan: 'Huruf mim dan nun ketika disambung di awal, tengah, dan akhir tetap dibaca jelas, pendek, dan tidak didengungkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan MAMAMA, NANANA 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 41,
            halSampai: 41,
            materi: 'Huruf sambung berharokat fathah HAHAHA, YAYAYA',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf sambung berharokat fathah HAHAHA, YAYAYA',
            p3Penjelasan: 'Huruf ha bulat dan ya ketika disambung di awal, tengah, dan akhir tetap dibaca jelas sesuai makhrajnya dan tidak dipanjangkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan HAHAHA, YAYAYA 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 42,
            halSampai: 44,
            materi: 'Latihan huruf sambung berharokat fathah yang telah dipelajari',
            indikator: 'Siswa mampu membaca latihan huruf sambung berharokat fathah yang telah dipelajari dengan lancar dan tepat',
            p3Penjelasan: 'Seluruh huruf sambung berharokat fathah dibaca pendek, tegas, dan tepat makhrajnya tanpa terputus atau dipanjangkan.',
            p3Pengulangan: 'Guru mengulang sekilas pelafalan huruf-huruf sambung berharokat fathah yang telah dipelajari sebelum murid berlatih.'
        }
    ];

    if (global.WafaBankMateri) {
        global.WafaBankMateri.registerBook('wafa-1', WAFA_1_ENTRIES);
    }
})(window);
