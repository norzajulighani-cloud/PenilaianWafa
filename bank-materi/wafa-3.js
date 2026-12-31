/**
 * BANK MATERI BUKU WAFA 3 (HALAMAN 1 - 44)
 */
(function (global) {
    'use strict';

    const WAFA_3_ENTRIES = [
        {
            halDari: 1,
            halSampai: 1,
            materi: 'Pengenalan kisah pembuka huruf tekan sukun (AM-IM-UM, AL-IL-UL)',
            indikator: 'Siswa mampu menyimak pengenalan huruf tekan yang disukunkan dengan baik',
            p3Penjelasan: 'Guru mengenalkan kisah pembuka bacaan sukun yang ditekan (bukan ditahan atau dipantulkan) agar mudah diingat murid.',
            p3Pengulangan: 'Guru mengulang kata kunci cara membaca huruf tekan sukun bersama murid.'
        },
        {
            halDari: 2,
            halSampai: 2,
            materi: 'Huruf tekan Mim yang disukunkan (AM-IM-UM)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf tekan Mim yang disukunkan (AM-IM-UM)',
            p3Penjelasan: 'Setiap mim sukun membacanya ditekan dengan merapatkan kedua bibir, bukan ditahan atau didengungkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan AM-IM-UM 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 3,
            halSampai: 4,
            materi: 'Latihan membaca huruf tekan Mim yang disukunkan (AM-IM-UM)',
            indikator: 'Siswa mampu membaca latihan huruf tekan Mim yang disukunkan (AM-IM-UM) dengan lancar dan tegas',
            p3Penjelasan: 'Setiap mim sukun tetap dibaca ditekan secara mantap tanpa ditahan atau didengungkan.',
            p3Pengulangan: 'Guru mengulang sekilas cara baca AM-IM-UM sebelum murid membaca halaman latihan.'
        },
        {
            halDari: 5,
            halSampai: 5,
            materi: 'Huruf tekan Lam yang disukunkan (AL-IL-UL)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf tekan Lam yang disukunkan (AL-IL-UL)',
            p3Penjelasan: 'Setiap lam sukun membacanya ditekan dengan menempelkan ujung lidah ke langit-langit, bukan ditahan atau dipantulkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan AL-IL-UL 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 6,
            halSampai: 7,
            materi: 'Latihan membaca huruf tekan Lam yang disukunkan (AL-IL-UL)',
            indikator: 'Siswa mampu membaca latihan huruf tekan Lam yang disukunkan (AL-IL-UL) dengan lancar dan tepat',
            p3Penjelasan: 'Setiap lam sukun tetap dibaca ditekan secara jelas dan tidak terputus atau dipantulkan.',
            p3Pengulangan: 'Guru mengulang sekilas cara baca AL-IL-UL sebelum murid berlatih.'
        },
        {
            halDari: 8,
            halSampai: 8,
            materi: 'Huruf tekan Lam sukun (AL-IL-UL) dan huruf Alif yang tidak dibaca',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf tekan Lam sukun (AL-IL-UL) disertai huruf Alif yang tidak dibaca',
            p3Penjelasan: 'Setiap lam sukun dibaca ditekan (AL-IL-UL), sedangkan alif sebelumnya (alif washal pada Al-) yang tidak berharokat dilewati dan tidak dibaca.',
            p3Pengulangan: 'Guru memberikan contoh bacaan AL-IL-UL dengan alif yang tidak dibaca 3x, kemudian murid diminta membaca satu kali.'
        },
        {
            halDari: 9,
            halSampai: 9,
            materi: 'Latihan membaca huruf tekan Lam sukun (AL-IL-UL) dan huruf Alif yang tidak dibaca',
            indikator: 'Siswa mampu membaca latihan huruf tekan Lam sukun (AL-IL-UL) dan alif yang tidak dibaca dengan lancar',
            p3Penjelasan: 'Setiap lam sukun dibaca ditekan tanpa memanjangkan atau membaca alif washal yang dilewati.',
            p3Pengulangan: 'Guru mengulang sekilas bacaan AL-IL-UL yang didahului alif tidak dibaca sebelum latihan.'
        },
        {
            halDari: 10,
            halSampai: 10,
            materi: "Pengenalan kisah pembuka huruf tekan sukun (AR-AZ, ADZ-AZH, AGH-ADH, YA'-YA'')",
            indikator: 'Siswa mampu menyimak pengantar huruf-huruf tekan sukun lanjutan dengan baik',
            p3Penjelasan: 'Guru mengenalkan kisah pembuka huruf-huruf tekan sukun (Ro, Za, Dza, Zho, Gho, Dho, Hamzah, \'Ain) agar tidak tertukar makhrajnya.',
            p3Pengulangan: 'Guru mengulang kata kunci bunyi huruf sukun bersama murid.'
        },
        {
            halDari: 11,
            halSampai: 11,
            materi: 'Huruf tekan Ro dan Za yang disukunkan (AR-AZ)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf tekan Ro dan Za yang disukunkan (AR-AZ)',
            p3Penjelasan: 'Setiap ro dan za sukun membacanya ditekan sesuai makhrajnya (tidak bergetar berlebihan pada ro dan tidak dipantulkan), bukan ditahan atau didengungkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan AR dan AZ 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 12,
            halSampai: 12,
            materi: 'Latihan membaca huruf tekan Ro dan Za yang disukunkan (AR-AZ)',
            indikator: 'Siswa mampu membaca latihan huruf tekan Ro dan Za yang disukunkan (AR-AZ) dengan lancar',
            p3Penjelasan: 'Setiap ro dan za sukun dibaca ditekan secara mantap dan membedakan keduanya dengan jelas.',
            p3Pengulangan: 'Guru mengulang sekilas cara baca AR dan AZ sebelum murid berlatih.'
        },
        {
            halDari: 13,
            halSampai: 13,
            materi: 'Huruf tekan Dza dan Zho yang disukunkan (Adz-Azh)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf tekan Dza dan Zho yang disukunkan (Adz-Azh)',
            p3Penjelasan: 'Setiap dza dan zho sukun membacanya ditekan dengan ujung lidah di ujung gigi seri atas (dza tipis, zho tebal), bukan ditahan atau dipantulkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan Adz dan Azh 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 14,
            halSampai: 14,
            materi: 'Latihan membaca huruf tekan Dza dan Zho yang disukunkan (Adz-Azh)',
            indikator: 'Siswa mampu membaca latihan huruf tekan Dza dan Zho yang disukunkan (Adz-Azh) dengan lancar',
            p3Penjelasan: 'Setiap dza dan zho sukun dibaca ditekan dan tepat membedakan sifat tipis (dzal) dan tebal (zho).',
            p3Pengulangan: 'Guru mengulang sekilas cara baca Adz dan Azh sebelum murid berlatih.'
        },
        {
            halDari: 15,
            halSampai: 15,
            materi: 'Huruf tekan Gho dan Dho yang disukunkan (Agh-Adh)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf tekan Gho dan Dho yang disukunkan (Agh-Adh)',
            p3Penjelasan: 'Setiap gho dan dho sukun membacanya ditekan sesuai makhrajnya (gho di tenggorokan atas, dho di tepi lidah), bukan dipantulkan atau didengungkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan Agh dan Adh 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 16,
            halSampai: 16,
            materi: 'Latihan membaca huruf tekan Gho dan Dho yang disukunkan (Agh-Adh)',
            indikator: 'Siswa mampu membaca latihan huruf tekan Gho dan Dho yang disukunkan (Agh-Adh) dengan lancar',
            p3Penjelasan: 'Setiap gho dan dho sukun dibaca ditekan dengan suara tebal yang bersih tanpa pantulan.',
            p3Pengulangan: 'Guru mengulang sekilas cara baca Agh dan Adh sebelum murid berlatih.'
        },
        {
            halDari: 17,
            halSampai: 17,
            materi: "Huruf tekan Hamzah dan 'Ain yang disukunkan (Ya'-Ya'')",
            indikator: "Siswa mampu mengenal, memahami, dan membaca huruf tekan Hamzah dan 'Ain yang disukunkan (Ya'-Ya'')",
            p3Penjelasan: "Setiap hamzah sukun dibaca terputus tegas (Ya') sedangkan 'ain sukun dibaca ditekan mengalir lembut dari tenggorokan tengah (Ya''), tidak tertukar keduanya.",
            p3Pengulangan: "Guru memberikan contoh bacaan Ya' dan Ya'' 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali."
        },
        {
            halDari: 18,
            halSampai: 18,
            materi: "Latihan membaca huruf tekan Hamzah dan 'Ain yang disukunkan (Ya'-Ya'')",
            indikator: "Siswa mampu membaca latihan huruf tekan Hamzah dan 'Ain yang disukunkan (Ya'-Ya'') dengan lancar",
            p3Penjelasan: "Murid membaca hamzah sukun dan 'ain sukun secara tepat tanpa memantulkan atau menukar makhrajnya.",
            p3Pengulangan: "Guru mengulang sekilas perbedaan bacaan Ya' dan Ya'' sebelum latihan."
        },
        {
            halDari: 19,
            halSampai: 19,
            materi: 'Pengenalan kisah pembuka huruf tekan sukun berdesis & berhembus (AS, AT-ATS-AF, ASY-ASH, AK-AKH, AH-AH)',
            indikator: 'Siswa mampu menyimak pengantar huruf-huruf tekan sukun lanjutan dengan baik',
            p3Penjelasan: 'Guru mengenalkan kisah pembuka huruf-huruf sukun yang ditekan dengan memperhatikan sifat hams/desis dan makhrajnya.',
            p3Pengulangan: 'Guru mengulang kata kunci bunyi huruf sukun bersama murid.'
        },
        {
            halDari: 20,
            halSampai: 20,
            materi: 'Huruf tekan Sin yang disukunkan (As)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf tekan Sin yang disukunkan (As)',
            p3Penjelasan: 'Setiap sin sukun membacanya ditekan dengan desis tipis yang jelas (As), bukan ditahan berlebihan atau didengungkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan As 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 21,
            halSampai: 22,
            materi: 'Latihan membaca huruf tekan Sin yang disukunkan (As)',
            indikator: 'Siswa mampu membaca latihan huruf tekan Sin yang disukunkan (As) dengan lancar dan tepat',
            p3Penjelasan: 'Setiap sin sukun dibaca ditekan dengan suara desis yang rapi dan tidak berlebihan.',
            p3Pengulangan: 'Guru mengulang sekilas cara baca As sebelum murid membaca halaman latihan.'
        },
        {
            halDari: 23,
            halSampai: 23,
            materi: 'Huruf tekan Ta, Tsa, dan Fa yang disukunkan (At-Ats-Af)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf tekan Ta, Tsa, dan Fa yang disukunkan (At-Ats-Af)',
            p3Penjelasan: 'Setiap ta, tsa, dan fa sukun membacanya ditekan disertai sedikit hembusan nafas (hams) sesuai makhrajnya masing-masing, tidak dipantulkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan At, Ats, dan Af 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 24,
            halSampai: 24,
            materi: 'Latihan membaca huruf tekan Ta, Tsa, dan Fa yang disukunkan (At-Ats-Af)',
            indikator: 'Siswa mampu membaca latihan huruf tekan Ta, Tsa, dan Fa yang disukunkan (At-Ats-Af) dengan lancar',
            p3Penjelasan: 'Setiap ta, tsa, dan fa sukun dibaca ditekan dengan jelas dan membedakan makhraj ketiganya.',
            p3Pengulangan: 'Guru mengulang sekilas cara baca At, Ats, dan Af sebelum latihan.'
        },
        {
            halDari: 25,
            halSampai: 25,
            materi: 'Huruf tekan Syin dan Shad yang disukunkan (Asy-Ash)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf tekan Syin dan Shad yang disukunkan (Asy-Ash)',
            p3Penjelasan: 'Setiap syin dan shad sukun membacanya ditekan sesuai makhrajnya (syin menyebar di tengah lidah, shad tebal berdesis), bukan ditahan atau dipantulkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan Asy dan Ash 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 26,
            halSampai: 26,
            materi: 'Latihan membaca huruf tekan Syin dan Shad yang disukunkan (Asy-Ash)',
            indikator: 'Siswa mampu membaca latihan huruf tekan Syin dan Shad yang disukunkan (Asy-Ash) dengan lancar',
            p3Penjelasan: 'Setiap syin dan shad sukun dibaca ditekan dengan sifat bunyi masing-masing secara jelas.',
            p3Pengulangan: 'Guru mengulang sekilas cara baca Asy dan Ash sebelum latihan.'
        },
        {
            halDari: 27,
            halSampai: 27,
            materi: "Huruf Kaf dan Kho' Sukun (Ak-Akh)",
            indikator: "Siswa mampu mengenal, memahami, dan membaca huruf kaf dan kho' sukun",
            p3Penjelasan: 'Setiap kaf dan kho sukun membacanya ditekan, bukan ditahan atau didengungkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan AK dan AKH 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 28,
            halSampai: 28,
            materi: "Latihan membaca huruf Kaf dan Kho' Sukun (Ak-Akh)",
            indikator: "Siswa mampu membaca latihan huruf kaf dan kho' sukun dengan lancar dan tepat",
            p3Penjelasan: 'Setiap kaf dan kho sukun tetap dibaca ditekan sesuai makhrajnya, tidak ditahan atau dipantulkan.',
            p3Pengulangan: 'Guru mengulang sekilas cara baca AK dan AKH sebelum murid berlatih.'
        },
        {
            halDari: 29,
            halSampai: 29,
            materi: 'Huruf tekan Ha (حَ) dan HA yang disukunkan (Ah-AH)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf tekan Ha (حَ) dan HA yang disukunkan (Ah-AH)',
            p3Penjelasan: 'Setiap ha kecil (ح) sukun dibaca bersih dari tenggorokan tengah dan HA besar (ه) sukun dari tenggorokan bawah, keduanya ditekan tanpa dipantulkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan Ah dan AH 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 30,
            halSampai: 30,
            materi: 'Latihan membaca huruf tekan Ha (حَ) dan HA yang disukunkan (Ah-AH)',
            indikator: 'Siswa mampu membaca latihan huruf tekan Ha (حَ) dan HA yang disukunkan (Ah-AH) dengan lancar',
            p3Penjelasan: 'Murid membedakan makhraj ha kecil (ح) dan HA besar (ه) saat sukun dengan tegas dan tepat.',
            p3Pengulangan: 'Guru mengulang sekilas cara baca Ah dan AH sebelum latihan.'
        },
        {
            halDari: 31,
            halSampai: 31,
            materi: 'Pengenalan kisah pembuka bacaan lin dan huruf bertasydid (Daulatan, Baina, Kulla, Wasysyamsi)',
            indikator: 'Siswa mampu menyimak pengantar bacaan fathah diikuti waw/ya sukun serta huruf bertasydid dengan baik',
            p3Penjelasan: 'Guru mengenalkan kisah pembuka tentang bacaan lin yang dibaca pendek serta bacaan bertasydid yang ditekan.',
            p3Pengulangan: 'Guru mengulang kata kunci bacaan Daulatan, Baina, Kulla, dan Wasysyamsi bersama murid.'
        },
        {
            halDari: 32,
            halSampai: 32,
            materi: 'Huruf berharokat fathah diikuti Waw sukun dibaca pendek (Daulatan)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf berharokat fathah diikuti Waw sukun secara pendek (Daulatan)',
            p3Penjelasan: 'Setiap huruf berharokat fathah yang diikuti waw sukun dibaca lunak dan pendek (1 ketukan/tidak diayun panjang) seperti bacaan "Daulatan".',
            p3Pengulangan: 'Guru memberikan contoh bacaan Daulatan 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 33,
            halSampai: 34,
            materi: 'Latihan membaca huruf berharokat fathah diikuti Waw sukun dibaca pendek (Daulatan)',
            indikator: 'Siswa mampu membaca latihan huruf berharokat fathah diikuti Waw sukun dengan pendek dan lancar',
            p3Penjelasan: 'Setiap fathah diikuti waw sukun dibaca lembut dan pendek tanpa dipanjangkan.',
            p3Pengulangan: 'Guru mengulang sekilas contoh bacaan Daulatan sebelum latihan.'
        },
        {
            halDari: 35,
            halSampai: 35,
            materi: "Huruf berharokat fathah diikuti Ya' sukun dibaca pendek (Baina)",
            indikator: "Siswa mampu mengenal, memahami, dan membaca huruf berharokat fathah diikuti Ya' sukun secara pendek (Baina)",
            p3Penjelasan: "Setiap huruf berharokat fathah yang diikuti ya' sukun dibaca lunak dan pendek (tidak dipanjangkan) seperti bacaan \"Baina\".",
            p3Pengulangan: 'Guru memberikan contoh bacaan Baina 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 36,
            halSampai: 37,
            materi: "Latihan membaca huruf berharokat fathah diikuti Ya' sukun dibaca pendek (Baina)",
            indikator: "Siswa mampu membaca latihan huruf berharokat fathah diikuti Ya' sukun dengan pendek dan lancar",
            p3Penjelasan: "Setiap fathah diikuti ya' sukun dibaca lembut dan pendek tanpa diayun panjang.",
            p3Pengulangan: 'Guru mengulang sekilas contoh bacaan Baina sebelum murid berlatih.'
        },
        {
            halDari: 38,
            halSampai: 38,
            materi: 'Huruf yang bertasydid/syiddah dibaca ditekan (Kulla-Kulli-Kullu)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf bertasydid/syiddah dengan ditekan (Kulla-Kulli-Kullu)',
            p3Penjelasan: 'Setiap huruf yang bertanda tasydid/syiddah membacanya ditekan dan mantap (tidak ditahan/didengungkan kecuali huruf nun dan mim bertasydid).',
            p3Pengulangan: 'Guru memberikan contoh bacaan Kulla-Kulli-Kullu 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 39,
            halSampai: 40,
            materi: 'Latihan membaca huruf yang bertasydid/syiddah dibaca ditekan (Kulla-Kulli-Kullu)',
            indikator: 'Siswa mampu membaca latihan huruf yang bertasydid/syiddah dengan ditekan secara lancar',
            p3Penjelasan: 'Setiap huruf bertasydid tetap dibaca ditekan dengan tegas tanpa memanjangkan atau memantulkan bunyi.',
            p3Pengulangan: 'Guru mengulang sekilas bacaan Kulla-Kulli-Kullu sebelum latihan.'
        },
        {
            halDari: 41,
            halSampai: 41,
            materi: 'Huruf bertasydid setelah Al/Alif Lam dibaca langsung dimasukkan (Wasysyamsi Wadhuhaa Ha)',
            indikator: 'Siswa mampu membaca huruf bertasydid setelah Al/Alif Lam dengan langsung dimasukkan (Alif Lam Syamsiyah)',
            p3Penjelasan: 'Jika ada tanda tasydid setelah huruf Al/Alif Lam, maka huruf Alif dan Lam dilewati dan langsung dimasukkan ke huruf bertasydid berikutnya seperti "Wasysyamsi Wadhuhaa Ha".',
            p3Pengulangan: 'Guru memberikan contoh bacaan Wasysyamsi Wadhuhaa Ha 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 42,
            halSampai: 42,
            materi: 'Latihan membaca huruf bertasydid setelah Al/Alif Lam (Wasysyamsi Wadhuhaa Ha)',
            indikator: 'Siswa mampu membaca latihan huruf bertasydid setelah Al/Alif Lam dengan lancar dan tepat',
            p3Penjelasan: 'Setiap Alif Lam bertemu huruf bertasydid langsung dileburkan ke huruf bertasydidnya dengan ditekan.',
            p3Pengulangan: 'Guru mengulang sekilas cara baca Wasysyamsi Wadhuhaa Ha sebelum latihan.'
        },
        {
            halDari: 43,
            halSampai: 44,
            materi: 'Latihan membaca potongan ayat sesuai materi yang telah diajarkan',
            indikator: 'Siswa mampu membaca potongan ayat Al-Qur\'an yang memuat seluruh materi Wafa 3 dengan lancar dan tepat',
            p3Penjelasan: 'Seluruh materi yang telah dipelajari di buku Wafa 3 (huruf sukun tekan, bacaan lin pendek, tasydid, dan Alif Lam Syamsiyah) diterapkan dengan tepat pada potongan ayat.',
            p3Pengulangan: 'Guru mengulang sekilas rangkuman materi Wafa 3 sebelum murid membaca halaman latihan akhir.'
        }
    ];

    if (global.WafaBankMateri) {
        global.WafaBankMateri.registerBook('wafa-3', WAFA_3_ENTRIES);
    }
})(window);
