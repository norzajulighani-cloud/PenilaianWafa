/**
 * BANK MATERI BUKU WAFA 5 (HALAMAN 1 - 44)
 */
(function (global) {
    'use strict';

    const WAFA_5_ENTRIES = [
        {
            halDari: 1,
            halSampai: 1,
            materi: 'Pengenalan kisah pembuka cara membaca waqof',
            indikator: 'Siswa mampu menyimak pengenalan kaidah membaca huruf saat waqof (berhenti) dengan baik',
            p3Penjelasan: 'Guru mengenalkan kisah pembuka tentang perubahan bunyi akhir kata ketika diwaqofkan (berhenti).',
            p3Pengulangan: 'Guru mengulang prinsip umum cara berhenti (waqof) pada akhir kata bersama murid.'
        },
        {
            halDari: 2,
            halSampai: 2,
            materi: 'Bacaan waqof (Libasan-Libasa, Idza Yaghsya)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca waqof pada huruf berharokat fathatain serta huruf berharokat panjang (Libasan-Libasa, Idza Yaghsya)',
            p3Penjelasan: 'Setiap kata yang diakhiri fathatain ketika diwaqofkan dibaca panjang 2 harokat (Mad \'Iwadh: Libasan menjadi Libasa), sedangkan bacaan yang sudah panjang tetap dibaca panjang 2 harokat (Idza Yaghsya).',
            p3Pengulangan: 'Guru memberikan contoh bacaan Libasan-Libasa dan Idza Yaghsya 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 3,
            halSampai: 3,
            materi: 'Bacaan waqof (Warahmatan-Warahmah)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca waqof pada huruf Ta Marbuthoh (Warahmatan-Warahmah)',
            p3Penjelasan: 'Setiap kata yang diakhiri huruf Ta Marbuthoh (baik berharokat fathah, kasroh, dhommah, maupun tanwin) ketika diwaqofkan dibaca menjadi huruf Ha sukun (Warahmatan menjadi Warahmah).',
            p3Pengulangan: 'Guru memberikan contoh bacaan Warahmatan-Warahmah 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 4,
            halSampai: 4,
            materi: 'Bacaan waqof (Saqoro-Saqor)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca waqof pada huruf berharokat pendek selain Ta Marbuthoh (Saqoro-Saqor)',
            p3Penjelasan: 'Setiap huruf akhir berharokat pendek (selain Ta Marbuthoh dan fathatain) ketika diwaqofkan disukunkan huruf akhirnya (Saqoro menjadi Saqor).',
            p3Pengulangan: 'Guru memberikan contoh bacaan Saqoro-Saqor 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 5,
            halSampai: 5,
            materi: "Bacaan waqof (Saya'lamuuna-Saya'lamuun)",
            indikator: "Siswa mampu mengenal, memahami, dan membaca waqof yang didahului huruf mad panjang 2, 4, atau 6 harokat (Saya'lamuuna-Saya'lamuun)",
            p3Penjelasan: "Jika huruf akhir disukunkan karena waqof dan didahului oleh mad thabi'i, maka bacaan mad tersebut dipanjangkan 2, 4, atau 6 harokat (Mad 'Aridh Lissukun: Saya'lamuuna menjadi Saya'lamuun).",
            p3Pengulangan: "Guru memberikan contoh bacaan Saya'lamuuna-Saya'lamuun 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali."
        },
        {
            halDari: 6,
            halSampai: 6,
            materi: "Bacaan waqof (Wal'ashri-Wal'ashr)",
            indikator: "Siswa mampu mengenal, memahami, dan membaca waqof dua huruf sukun berturut-turut (Wal'ashri-Wal'ashr)",
            p3Penjelasan: "Jika sebelum huruf akhir yang disukunkan karena waqof terdapat huruf sukun, maka kedua huruf tersebut dibaca sukun secara berurutan dengan tetap menjaga makhraj dan sifatnya (Wal'ashri menjadi Wal'ashr).",
            p3Pengulangan: "Guru memberikan contoh bacaan Wal'ashri-Wal'ashr 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali."
        },
        {
            halDari: 7,
            halSampai: 7,
            materi: 'Bacaan waqof (Lailun-Lail, Khaufun-Khauf)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca waqof pada bacaan lin (Lailun-Lail, Khaufun-Khauf)',
            p3Penjelasan: 'Setiap bacaan fathah diikuti ya sukun atau waw sukun sebelum huruf akhir yang diwaqofkan dibaca lunak dengan panjang 2, 4, atau 6 harokat (Mad Lin: Lailun menjadi Lail, Khaufun menjadi Khauf).',
            p3Pengulangan: 'Guru memberikan contoh bacaan Lailun-Lail dan Khaufun-Khauf 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 8,
            halSampai: 8,
            materi: 'Bacaan Nun yang bertasydid saat diwaqaf dibaca dengung 3 harakat',
            indikator: 'Siswa mampu membaca waqof pada huruf Nun bertasydid dengan dengung sekitar 3 harokat',
            p3Penjelasan: 'Setiap huruf Nun (atau Mim) bertasydid di akhir kata ketika diwaqofkan tetap ditahan dan didengungkan dengan jelas sekitar 3 harokat.',
            p3Pengulangan: 'Guru memberikan contoh bacaan waqaf pada Nun bertasydid 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 9,
            halSampai: 9,
            materi: 'Bacaan lafazh Allah tebal (Wallahi-Alallahi)',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca lafazh Allah dengan tebal (tafkhim)',
            p3Penjelasan: 'Setiap lafazh Allah (Jalalah) yang didahului harokat fathah atau dhommah dibaca tebal dengan memenuhi rongga mulut (Wallahi, Alallahi).',
            p3Pengulangan: 'Guru memberikan contoh bacaan Wallahi dan Alallahi 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 10,
            halSampai: 10,
            materi: "Bacaan lafazh Allah tipis (Billahi-A'udzubillahi)",
            indikator: 'Siswa mampu mengenal, memahami, dan membaca lafazh Allah dengan tipis (tarqiq)',
            p3Penjelasan: "Setiap lafazh Allah (Jalalah) yang didahului harokat kasroh dibaca tipis dan ringan (Billahi, A'udzubillahi).",
            p3Pengulangan: "Guru memberikan contoh bacaan Billahi dan A'udzubillahi 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali."
        },
        {
            halDari: 11,
            halSampai: 11,
            materi: 'Bacaan Mad yang bertemu Tasydid dalam kalimat dibaca panjang 6 harakat',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca Mad yang bertemu huruf bertasydid sepanjang 6 harokat',
            p3Penjelasan: 'Setiap tanda panjang (layar/bendera) yang bertemu huruf bertasydid dalam satu kata dibaca panjang tepat 6 harokat lalu ditekan ke huruf bertasydidnya.',
            p3Pengulangan: 'Guru memberikan contoh bacaan mad bertemu tasydid 6 harokat 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 12,
            halSampai: 12,
            materi: 'Pengenalan kisah pembuka Nun sukun/Tanwin bertemu Lam, Ro, dan huruf jelas (Idzhar)',
            indikator: 'Siswa mampu menyimak pengenalan hukum Nun sukun/Tanwin tidak dengung dan dibaca jelas dengan baik',
            p3Penjelasan: 'Guru mengenalkan kisah pembuka bacaan Nun sukun/Tanwin bertemu Lam dan Ro (masuk tanpa dengung) serta 6 huruf tenggorokan (dibaca jelas).',
            p3Pengulangan: 'Guru mengulang kata kunci huruf-huruf yang tidak didengungkan bersama murid.'
        },
        {
            halDari: 13,
            halSampai: 15,
            materi: 'Bacaan Nun sukun atau Tanwin bertemu huruf La dan Ro dimasukkan dan dibaca tidak berdengung',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca nun sukun atau tanwin bertemu huruf Lam dan Ro tanpa dengung (Idgham Bilaghunnah)',
            p3Penjelasan: 'Setiap nun sukun atau tanwin yang bertemu huruf Lam atau Ro membacanya langsung dimasukkan ke huruf Lam/Ro dengan ditekan dan tidak berdengung.',
            p3Pengulangan: 'Guru memberikan contoh bacaan nun sukun/tanwin bertemu Lam dan Ro 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 16,
            halSampai: 16,
            materi: 'Bacaan Nun sukun atau Tanwin bertemu huruf Alif atau Hamzah dibaca jelas',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca nun sukun atau tanwin bertemu huruf Alif/Hamzah secara jelas (Idzhar)',
            p3Penjelasan: 'Setiap nun sukun atau tanwin yang bertemu huruf Alif/Hamzah membacanya jelas, terang bunyi "n"-nya, dan tidak didengungkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan nun sukun/tanwin bertemu Alif/Hamzah 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 17,
            halSampai: 18,
            materi: 'Bacaan Nun sukun atau Tanwin bertemu huruf Ha (ح) dibaca jelas',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca nun sukun atau tanwin bertemu huruf Ha (ح) secara jelas',
            p3Penjelasan: 'Setiap nun sukun atau tanwin yang bertemu huruf Ha (ح) membacanya jelas, tidak ditahan, dan tidak didengungkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan nun sukun/tanwin bertemu Ha (ح) 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 19,
            halSampai: 20,
            materi: 'Bacaan Nun sukun atau Tanwin bertemu huruf Kho dibaca jelas',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca nun sukun atau tanwin bertemu huruf Kho secara jelas',
            p3Penjelasan: 'Setiap nun sukun atau tanwin yang bertemu huruf Kho membacanya jelas, terang bunyi "n"-nya, dan tidak didengungkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan nun sukun/tanwin bertemu Kho 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 21,
            halSampai: 22,
            materi: "Bacaan Nun sukun atau Tanwin bertemu huruf 'Ain dibaca jelas",
            indikator: "Siswa mampu mengenal, memahami, dan membaca nun sukun atau tanwin bertemu huruf 'Ain secara jelas",
            p3Penjelasan: "Setiap nun sukun atau tanwin yang bertemu huruf 'Ain membacanya jelas, tidak ditahan, dan tidak didengungkan.",
            p3Pengulangan: "Guru memberikan contoh bacaan nun sukun/tanwin bertemu 'Ain 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali."
        },
        {
            halDari: 23,
            halSampai: 24,
            materi: 'Bacaan Nun sukun atau Tanwin bertemu huruf Ghain dibaca jelas',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca nun sukun atau tanwin bertemu huruf Ghain secara jelas',
            p3Penjelasan: 'Setiap nun sukun atau tanwin yang bertemu huruf Ghain membacanya jelas, terang, dan tidak didengungkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan nun sukun/tanwin bertemu Ghain 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 25,
            halSampai: 26,
            materi: 'Bacaan Nun sukun atau Tanwin bertemu huruf Ha (ها) dibaca jelas',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca nun sukun atau tanwin bertemu huruf Ha (ها) secara jelas',
            p3Penjelasan: 'Setiap nun sukun atau tanwin yang bertemu huruf Ha (ها) membacanya jelas, tidak ditahan, dan tidak didengungkan.',
            p3Pengulangan: 'Guru memberikan contoh bacaan nun sukun/tanwin bertemu Ha (ها) 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 27,
            halSampai: 27,
            materi: 'Pengenalan kisah pembuka Mim sukun dibaca jelas dan bacaan Qolqolah',
            indikator: 'Siswa mampu menyimak pengenalan hukum Mim sukun dibaca jelas serta huruf-huruf Qolqolah dengan baik',
            p3Penjelasan: 'Guru mengenalkan kisah pembuka bacaan Mim sukun dibaca jelas (Idzhar Syafawi) dan 5 huruf Qolqolah (Ba, Jim, Dal, Tho, Qof) yang dipantulkan saat sukun.',
            p3Pengulangan: 'Guru mengulang 5 huruf Qolqolah (BA-JU-DI-THO-QO) bersama murid.'
        },
        {
            halDari: 28,
            halSampai: 28,
            materi: 'Bacaan huruf Mim sukun bertemu selain huruf Mim dan Ba dibaca jelas',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca Mim sukun bertemu selain Mim dan Ba secara jelas (Idzhar Syafawi)',
            p3Penjelasan: 'Setiap huruf Mim sukun yang bertemu huruf selain Mim dan Ba membacanya ditekan dan jelas (merapatkan bibir tanpa ditahan atau didengungkan).',
            p3Pengulangan: 'Guru memberikan contoh bacaan mim sukun bertemu selain Mim dan Ba 3x, kemudian murid diminta membaca satu kali.'
        },
        {
            halDari: 29,
            halSampai: 30,
            materi: 'Bacaan huruf Qolqolah Ba sukun (Babibu babe) dengan dipantulkan',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf Qolqolah Ba sukun (Babibu babe) dengan pantulan yang tepat',
            p3Penjelasan: 'Setiap huruf Ba yang disukunkan atau diwaqofkan membacanya dipantulkan dengan jelas (Babibu babe), tanpa mendengungkan atau menambah vokal berlebih.',
            p3Pengulangan: 'Guru memberikan contoh bacaan qolqolah Ba sukun (Babibu babe) 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 31,
            halSampai: 32,
            materi: 'Bacaan huruf Qolqolah Ja sukun (Jajiju jaje) dengan dipantulkan',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf Qolqolah Ja sukun (Jajiju jaje) dengan pantulan yang tepat',
            p3Penjelasan: 'Setiap huruf Jim yang disukunkan atau diwaqofkan membacanya dipantulkan dengan tegas dan bersih sesuai makhrajnya (Jajiju jaje).',
            p3Pengulangan: 'Guru memberikan contoh bacaan qolqolah Ja sukun (Jajiju jaje) 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 33,
            halSampai: 34,
            materi: 'Bacaan huruf Qolqolah Da sukun (Dadidu dade) dengan dipantulkan',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf Qolqolah Da sukun (Dadidu dade) dengan pantulan yang tepat',
            p3Penjelasan: 'Setiap huruf Dal yang disukunkan atau diwaqofkan membacanya dipantulkan dengan mantap dan jelas (Dadidu dade).',
            p3Pengulangan: 'Guru memberikan contoh bacaan qolqolah Da sukun (Dadidu dade) 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 35,
            halSampai: 36,
            materi: 'Bacaan huruf Qolqolah Tha sukun (Tha thi tho batho) dengan dipantulkan',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf Qolqolah Tha sukun (Tha thi tho batho) dengan pantulan tebal yang tepat',
            p3Penjelasan: 'Setiap huruf Tho yang disukunkan atau diwaqofkan membacanya dipantulkan dengan suara tebal yang tegas (Tha thi tho batho).',
            p3Pengulangan: 'Guru memberikan contoh bacaan qolqolah Tha sukun (Tha thi tho batho) 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 37,
            halSampai: 38,
            materi: 'Bacaan huruf Qolqolah Qo sukun (Qo Qi Qu Baqo) dengan dipantulkan',
            indikator: 'Siswa mampu mengenal, memahami, dan membaca huruf Qolqolah Qo sukun (Qo Qi Qu Baqo) dengan pantulan tebal yang tepat',
            p3Penjelasan: 'Setiap huruf Qof yang disukunkan atau diwaqofkan membacanya dipantulkan dari pangkal lidah dengan suara tebal yang mantap (Qo Qi Qu Baqo).',
            p3Pengulangan: 'Guru memberikan contoh bacaan qolqolah Qo sukun (Qo Qi Qu Baqo) 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 39,
            halSampai: 39,
            materi: 'Pengenalan kisah pembuka 11 Tanda Baca / Tanda Waqof Al-Qur\'an',
            indikator: 'Siswa mampu menyimak pengenalan tanda-tanda waqof dalam Al-Qur\'an dengan baik',
            p3Penjelasan: 'Guru mengenalkan fungsi tanda-tanda waqof (kapan harus berhenti, lebih utama berhenti, boleh lanjut/berhenti, atau dilarang berhenti) saat membaca Al-Qur\'an.',
            p3Pengulangan: 'Guru mengulang makna singkat tanda waqof utama bersama murid.'
        },
        {
            halDari: 40,
            halSampai: 41,
            materi: '11 Tanda Baca pada tanda ق، ز، ص، صلى، لا، ط، قف، قلى، ج، م، dan tanda titik tiga',
            indikator: 'Siswa mampu mengenal, memahami, dan mempraktikkan 11 tanda baca waqof dan washal saat membaca Al-Qur\'an',
            p3Penjelasan: 'Tanda م (harus berhenti), ط/قف/قلى (lebih utama berhenti), ج (boleh berhenti/lanjut), لا (tidak berhenti di tengah ayat), ق/ز/ص/صلى (lebih utama lanjut), dan titik tiga (berhenti pada salah satu tanda saja).',
            p3Pengulangan: 'Guru memberikan contoh penerapan 11 tanda baca waqof 3x, kemudian murid diminta membaca bacaan yang ditunjuk satu kali.'
        },
        {
            halDari: 42,
            halSampai: 44,
            materi: 'Latihan membaca potongan ayat dengan benar sesuai materi yang telah dipelajari',
            indikator: 'Siswa mampu membaca potongan ayat Al-Qur\'an yang memuat seluruh kaidah Wafa 5 (waqof, idzhar, bilaghunnah, qolqolah, dan tanda waqof) dengan lancar dan tartil',
            p3Penjelasan: 'Seluruh materi yang telah dipelajari di buku Wafa 5 diterapkan secara cermat, tartil, dan konsisten pada potongan ayat Al-Qur\'an.',
            p3Pengulangan: 'Guru mengulang sekilas rangkuman materi Wafa 5 sebelum murid berlatih halaman akhir.'
        }
    ];

    if (global.WafaBankMateri) {
        global.WafaBankMateri.registerBook('wafa-5', WAFA_5_ENTRIES);
    }
})(window);
