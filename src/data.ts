import { Defendant, LegalStrength } from "./types";

export const CASE_OVERVIEW = {
  title: "Sengketa Lahan Soka Tegal — Pengadilan Negeri Salatiga",
  courtName: "Pengadilan Negeri Salatiga Kelas I B",
  caseNumber: "Reg. Perkara No. 74/Pdt.G/2026/PN Slt",
  legalTopic: "Perbuatan Melawan Hukum (PMH) / Sengketa Kepemilikan Alas Hak Tanah Adat",
  background: `Sengketa memperebutkan objek tanah seluas 2.372 m² yang terletak di Desa Soka Tegal, Salatiga. Pihak Tergugat menduduki lahan secara fisik berlandaskan transaksi jual beli bawah tangan pada tahun 1974 yang dilakukan antara Kasmi & Ngadimin (selaku Pemilik Lama / Penjual) dengan Wagimin (alm.) & Dasiyem (selaku Pembeli). Transaksi tersebut diselenggarakan di bawah tangan secara lisan dan kuitansi sederhana tanpa melibatkan Notaris/PPAT (tanpa notaris), meskipun diiringi kesaksian dari saksi adat lain di desa tersebut. Kerentanan fatal pertahanan hukum Tergugat tercermin pada administrasi pajak: Surat Pemberitahuan Pajak Terutang (SPPT PBB) hingga saat ini masih terdaftar atas nama Ngadimin (Pemilik Lama). Selama 52 tahun penguasaan (1974 s.d. 2026), keluarga Tergugat hanya tertulis membayar pajak sebanyak 2 kali, sedangkan Penggugat berhasil membuktikan kepatuhan membayar pajak SPPT secara beruntun sebanyak 14 kali atas objek tanah yang sama. Konflik memuncak saat keluarga Tergugat mencoba mendaftarkan konversi fisik tanah ini menjadi Sertifikat Hak Milik (SHM) secara sporadis di Kantor Pertanahan BPN Salatiga, yang segera dihentikan/diblokir oleh Penggugat melalui gugatan PMH ini.`,
  coreDisputePoints: [
    {
      title: "Jual Beli Bawah Tangan 1974",
      desc: "Transaksi Kasmi & Ngadimin kepada Wagimin (alm.) & Dasiyem dilakukan tanpa Notaris/PPAT, hanya kuitansi informal dan saksi dusun, menentang formalitas kepastian hukum agraria."
    },
    {
      title: "Identitas SPPT & Ketimpangan Pajak",
      desc: "SPPT PBB masih atas nama Ngadimin. Selama 52 tahun, Tergugat hanya membayar pajak 2 kali, sementara Penggugat memegang 14 lembar bukti pembayaran sah."
    },
    {
      title: "Luas Objek Lahan Spektakuler",
      desc: "Mencakup lahan subur seluas 2.372 m² di Desa Soka Tegal yang kini bernilai ekonomi tinggi, memicu perebutan hak warisan versus penguasa fisik."
    },
    {
      title: "Blokade Sertifikasi BPN Salatiga",
      desc: "Proses pengukuran dan konversi sertifikat mandek total karena gugatan legalitas formil Penggugat yang membongkar cacat administrasi Tergugat."
    }
  ]
};

export const DEFENDANTS_DATA: Defendant[] = [
  {
    id: "jumiati",
    name: "Jumiati",
    roleDescription: "Tergugat V, VI & VII / Ahli Waris Wagimin (alm.) & Dasiyem — Spesialis Eksepsi Formil",
    questions: [
      {
        id: "jumiati_q1",
        topic: "Eksepsi 1 - Gugatan Kabur (Obscuur Libel)",
        questionText: "Saudari Jumiati, dalam draf eksepsi Anda menyatakan gugatan Penggugat kabur atau obscuur libel karena tidak menyertakan AJB Notaris. Mengapa Anda bersikeras mendalilkan gugatan ini kabur, padahal Penggugat secara amat rinci telah mengurai batas-batas wilayah, letak geografis, serta luas tanah 2.372 m² di Desa Soka Tegal secara gamblang di lembar gugatan?",
        contextNote: "Hakim Ketua mengetukkan palu dengan tatapan tajam, menguji formalitas eksepsi kabur Tergugat.",
        pdfReferenceSource: "Bahwa gugatan penggugat kabur (obscuur libel) karena luas tanah 2.372 m² di Desa Soka Tegal tidak dilengkapi alas hak yang sah berupa AJB Notaris maupun sertifikat kepemilikan atas nama penggugat melainkan masih terdaftar atas nama Ngadimin.",
        keyPhrases: [
          { id: "kp1_1", text: "kabur", alternatives: ["tidak jelas", "obscuur libel", "obscour libel"] },
          { id: "kp1_2", text: "2.372 m²", alternatives: ["2372 m", "2372 meter", "dua ribu tiga ratus", "luas"] },
          { id: "kp1_3", text: "soka tegal", alternatives: ["soka", "desa soka", "tegal"] },
          { id: "kp1_4", text: "ajb notaris", alternatives: ["akta jual beli", "tanpa notaris", "notaris", "ppat"] },
          { id: "kp1_5", text: "ngadimin", alternatives: ["nama ngadimin", "atas nama ngadimin", "ngadimin"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN KETUA MAJELIS HAKIM (TERPOJOK HABIS!): Diam sejenak! Hakim mengetuk meja sidang: 'Saudari Jumiati, Anda mengklaim gugatan kabur karena ketiadaan AJB Notaris. Ini keliru besar! Gugatan PMH diajukan justru untuk menyelesaikan status kepemilikan tanah adat seluas 2.372 m² di Desa Soka Tegal ini yang memang belum bersertifikat! Objek tanah sudah diidentifikasi secara presisi oleh Penggugat dengan batas-batas batas nyata. Dalil obscuur libel Anda murni klaim mengelak dan ditolak mentah-mentah!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (JUMIATI): 'Majelis Hakim yang Mulia, dasar kami melayangkan Eksepsi Obscuur Libel bukan sekedar ketiadaan AJB Notaris, melainkan karena ketiadaan silsilah waris Penggugat yang mempertautkan hubungan hukum mereka dengan Ngadimin selaku pemilik terdaftar di Letter C adat! Penggugat menggugat tanpa membuktikan legal standing silsilah keluarga, maka gugatan ini patut dinyatakan lepas dan tidak dapat diterima!'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM ANGGOTA I (MULAI TERGUGAT PURA-PURA BINGUNG!): Majelis Hakim menggelengkan kepala: 'Jawaban Anda tidak menyentuh substansi objektivitas tanah Soka Tegal. Mengandalkan tuduhan kabur hanya karena tidak ada AJB Notaris adalah argumen usang yang mengabaikan kedudukan Letter C adat yang diajukan Penggugat.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (JUMIATI): 'Kami mohon dicatat dalam berita acara sidang bahwa batas-batas fisik tanah adat 2.372 m² yang diajukan Penggugat dalam berkas adalah batas imajiner lama yang belum pernah disertifikasi ulang secara empiris di lapangan!'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 2,
            gradeLabel: "Salah / Lemah (2/10)",
            rebuttalText: "SANGGAHAN MAJELIS HAKIM (SKAKAMAT TOTAL!): Hakim berbisik dengan nada dingin: 'Pembayaran pajak 14 kali atas nama Ngadimin yang dipegang Penggugat membuktikan gugatan ini memiliki subjek dan objek yang luar biasa konkret. Pembelaan Anda menunjukkan kebingungan formil yang memalukan!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (JUMIATI): 'Meskipun Penggugat menyetor SPPT 14 kali, kwitansi pajak bukanlah tanda bukti hak milik mutlak keperdataan (titulaer)! Melainkan hanya tanda setoran administrasi kas negara!'"
          }
        }
      },
      {
        id: "jumiati_q2",
        topic: "Eksepsi 2 - Kompetensi Relatif & Absolut Pengadilan",
        questionText: "Saudari Jumiati, mengapa dalam eksepsi kedua Anda mempermasalahkan kewenangan mengadili (kompetensi)? Atas dasar apa Anda berdalil bahwa Pengadilan Negeri Salatiga tidak memiliki kompetensi relatif maupun absolut untuk mengadili perkara tanah di Desa Soka Tegal ini?",
        contextNote: "Hakim menatap draf jawaban Tergugat yang terkesan asal salin dari perkara lain.",
        pdfReferenceSource: "Bahwa gugatan penggugat tidak memenuhi syarat kompetensi absolut maupun relatif karena perkara sengketa pendaftaran tanah Soka Tegal merupakan wewenang Pengadilan Tata Usaha Negara (PTUN).",
        keyPhrases: [
          { id: "kp2_1", text: "kompetensi absolut", alternatives: ["kewenangan absolut", "mutlak", "ptun"] },
          { id: "kp2_2", text: "relatif", alternatives: ["kompetensi relatif", "daerah", "salatiga"] },
          { id: "kp2_3", text: "soka tegal", alternatives: ["soka", "desa soka"] },
          { id: "kp2_4", text: "pendaftaran tanah", alternatives: ["konversi", "shm", "bpn"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN MAJELIS HAKIM (SKAKAMAT YURISDIKSI!): Diiringi ketukan palu keras, Hakim memotong penjelasan Jumiati: 'Cukup! Objek sengketa 2.372 m² berada di Desa Soka Tegal yang secara yurisdiksi murninya di bawah Kabupaten/Kota Salatiga, maka PN Salatiga berwenang penuh secara Relatif! Dan ini adalah sengketa sivilitas hak milik perdata (PMH), BUKAN sengketa ketetapan pejabat tata usaha negara. Menyeret kasus kepemilikan ini ke PTUN adalah manuver hukum yang sangat fatal dan keliru! Eksepsi Kompetensi Anda gugur!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (JUMIATI): 'Majelis Hakim, penangguhan pendaftaran sporadis SHM yang dikeluarkan oleh BPN Salatiga didasarkan pada keputusan administratif dinas pertanahan. Keberatan atas dibekukannya proses pendaftaran sporadis tersebut secara absolut merupakan yurisdiksi pembatalan keputusan pejabat tata usaha negara di PTUN!'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 6,
            gradeLabel: "Cukup Akurat (6/10)",
            rebuttalText: "SANGGAHAN HAKIM (ARGUMEN LEMAH!): Anggota Majelis Hakim mencatat: 'Anda mencoba membuang sengketa ini ke PTUN demi menghentikan persidangan secara paksa. Namun sengketa kepemilikan hak adat (PMH) mutlak ranah perdata umum.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (JUMIATI): 'Kami berpandangan tindakan BPN Salatiga membekukan sertifikasi sporadis klien kami adalah keputusan tata usaha negara konkret dan final yang sangat merugikan, sehingga seyogianya dituntaskan di PTUN terlebih dahulu.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 2,
            gradeLabel: "Salah / Lemah (2/10)",
            rebuttalText: "SANGGAHAN HAKIM (MEMALUKAN!): Hakim mengerutkan dahi: 'Anda mendalilkan sengketa pendaftaran tanah Soka Tegal di luar wewenang kami tanpa mengerti bahwa BPN baru membekukan pengukuran karena adanya sengketa hak perdata di PN Salatiga ini. Sungguh penyesatan hukum!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (JUMIATI): 'Kami hanyalah warga awam yang menganggap segala urusan mengenai sengketa pengukuran tanah bersertifikat di Kantor Kantor BPN Salatiga harus diselesaikan secara tata usaha negara.'"
          }
        }
      },
      {
        id: "jumiati_q3",
        topic: "Eksepsi 3 - Gugatan Kurang Pihak (Plurium Litis Consortium)",
        questionText: "Saudari Jumiati, dalam eksepsi Anda juga menyebutkan bahwa gugatan Penggugat kurang pihak atau plurium litis consortium. Siapakah pihak krusial yang menurut Anda sengaja tidak dilibatkan oleh Penggugat, dan mengapa ketidakhadiran pihak tersebut membuat gugatan ini cacat formil?",
        contextNote: "Hakim menopang dagu, mengamati argumen eksepsi formil ketiga yang diajukan oleh Jumiati.",
        pdfReferenceSource: "Bahwa gugatan penggugat kurang pihak (plurium litis consortium) karena tidak mendudukkan BPN Salatiga dan seluruh ahli waris dari Kasmi & Ngadimin selaku penjual asal tanah Soka Tegal tahun 1974.",
        keyPhrases: [
          { id: "kp1_q3_1", text: "kurang pihak", alternatives: ["plurium litis", "litis consortium", "tidak lengkap"] },
          { id: "kp1_q3_2", text: "bpn salatiga", alternatives: ["bpn", "kantor pertanahan", "pertanahan"] },
          { id: "kp1_q3_3", text: "ahli waris", alternatives: ["waris kasmi", "waris ngadimin", "penjual"] },
          { id: "kp1_q3_4", text: "cacat formil", alternatives: ["tidak sah", "gugur", "batal"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN KETUA MAJELIS HAKIM (EKSEPSI DITOLAK!): Hakim mengetok palu: 'Eksepsi Anda mengenai kurang pihak kami tolak! Dalam gugatan Perbuatan Melawan Hukum (PMH) kepemilikan, Penggugat bebas meletakkan siapa saja yang nyata-nyata menguasai lahan fisik secara ilegal sebagai Tergugat. BPN atau ahli waris penjual yang tidak menguasai fisik tidak mutlak ditarik sebagai pihak. Masalah pendaftaran sertifikat adalah konsekuensi administrasi pasca-putusan, bukan syarat mutlak PMH!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (JUMIATI): 'Keberatan Yang Mulia! Bagaimana mungkin sengketa atas tanah transaksi tahun 1974 dapat diputus adil tanpa mendengar kesaksian atau menarik seluruh ahli waris Kasmi & Ngadimin selaku subjek penjual asal? Tanpa memanggil mereka, putusan ini berpotensi merugikan hak pihak ketiga yang tidak didengar suaranya di persidangan (audi et alteram partem)!'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Mendudukkan pihak BPN Salatiga bukanlah keharusan mutalan dalam sengketa hak perdata adat Soka Tegal ini. Argumen Anda terlalu dipaksakan demi memperlambat pokok sengketa.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (JUMIATI): 'Kami berpendapat karena adanya permohonan konversi sporadik yang sedang ditangguhkan BPN, maka BPN memiliki kepentingan hukum langsung terhadap arah keputusan perkara ini.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 2,
            gradeLabel: "Salah / Lemah (2/10)",
            rebuttalText: "SANGGAHAN MAJELIS HAKIM: 'Tuduhan kurang pihak Anda gugur seluruhnya. Tergugat V, VI, VII, dan para penggarap fisik sudah lengkap hadir di ruang sidang ini. Tidak ada alasan mengulur waktu!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (JUMIATI): 'Gugatan tanpa melibatkan pihak kelurahan selaku pencatat Letter C juga merupakan cela formil yang tidak boleh diabaikan begitu saja.'"
          }
        }
      }
    ]
  },
  {
    id: "susanto",
    name: "Susanto",
    roleDescription: "Tergugat IV / Anak Sulung Wagimin (alm.) — Penguasa Fisik Lapangan Soka Tegal",
    questions: [
      {
        id: "susanto_q1",
        topic: "Sanggahan 3 - Keabsahan Transaksi 1974 Tanpa Notaris",
        questionText: "Saudara Susanto, Anda mendalilkan bahwa tanah 2.372 m² Soka Tegal tersebut telah mutlak menjadi hak milik Anda berdasarkan transaksi jual beli bawah tangan tahun 1974 antara Kasmi & Ngadimin ke orang tua Anda Wagimin & Dasiyem. Bagaimana Anda mempertahankan dalil kepemilikan sah tersebut sedangkan Anda mengakui sendiri transaksi tersebut dilakukan tanpa notaris, dan SPPT masih terdaftar atas nama Ngadimin?",
        contextNote: "Hakim condong ke depan, sorot matanya menyelidiki kuitansi usang tahun 1974 yang diserahkan Tergugat.",
        pdfReferenceSource: "Bahwa tanah objek sengketa seluas 2.372 m² telah dikuasai tergugat secara nyata dan terus-menerus sejak transaksi tahun 1974 antara penjual Kasmi & Ngadimin dan pembeli Wagimin & Dasiyem yang dilakukan di bawah tangan tanpa notaris namun disaksikan oleh saksi lain.",
        keyPhrases: [
          { id: "kp3_1", text: "tanah objek sengketa", alternatives: ["objek sengketa", "tanah sengketa", "soka tegal"] },
          { id: "kp3_2", text: "2.372 m²", alternatives: ["2372 m", "2372"] },
          { id: "kp3_3", text: "kasmi & ngadimin", alternatives: ["kasmi", "ngadimin"] },
          { id: "kp3_4", text: "wagimin & dasiyem", alternatives: ["wagimin", "dasiyem"] },
          { id: "kp3_5", text: "tanpa notaris", alternatives: ["tanpa ppat", "bawah tangan"] },
          { id: "kp3_6", text: "saksi lain", alternatives: ["saksi adat", "saksi desa", "ada saksi"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN HAKIM (DRAMATIS - TERENGHAP-ENGHAP!): Hakim mengetuk kuitansi tipis itu: 'Saudara Susanto! Benar hukum adat mengakui asas Terang dan Tunai meskipun tanpa notaris jika ada saksi lain. Tetapi dengar! Iktikad baik Anda hancur lebur di persidangan ini ketika terungkap fakta bahwa Anda membiarkan nama Ngadimin (Penjual) mendekam di SPPT PBB selama 52 tahun tanpa pernah Anda balik nama resmi, dan parahnya Anda biarkan Penggugat yang membayar pajaknya sebanyak 14 kali sementara keluarga Anda hanya 2 kali! Bagaimana bisa pembeli beriktikad baik menelantarkan kewajiban administrasi pajaknya dan membiarkan pihak lain yang menanggungnya? Ini kelalaian perdata yang disengaja!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUSANTO): 'Suhu sidang membara! Advokat langsung berdiri tegak membela: \"Majelis Hakim yang kami hormati, jangan lupakan esensi hukum adat agraria nasional (UUPA) yang mengutamakan kenyataan fisik penguasaan lahan! Klien kami secara terus-menerus dan damai (rechtsverwerking) menggarap lahan ini selama 52 tahun tanpa interupsi fisik dari siapapun. Masalah administrasi setoran pajak tidak boleh menggugurkan hak keperdataan penguasaan riil warga adat! Terlebih, pajak jarang kami bayar karena blangko SPPT fisik secara licik selalu dicegat di tingkat kelurahan oleh Penggugat yang memperalat oknum desa!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM ANGGOTA II (MENDESAK TERGUGAT!): 'Anda menyebut ada transaksi Kasmi & Ngadimin kepada Wagimin & Dasiyem disaksikan saksi lain. Tapi mengapa kuitansi bawah tangan ini mandek tanpa ada upaya akta autentik selama setengah abad? Posisi penguasaan fisik Anda cacat administrasi berat!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUSANTO): 'Kami mohon kelonggaran hukum adat. Kuitansi sederhana tahun 1974 adalah kesepakatan riil lunas di hadapan saksi desa. Kelalaian administrasi balik nama semata-mata karena ketidaktahuan hukum generasi terdahulu di pedesaan Soka Tegal!'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 1,
            gradeLabel: "Salah / Lemah (1/10)",
            rebuttalText: "SANGGAHAN HAKIM (TELAK DAN MEMUTUSKAN!): Hakim menyindir dengan suara lantang: 'Tanpa menegaskan subjek transaksi Kasmi, Ngadimin, Wagimin, dan Dasiyem secara konkret, kuitansi kuno Anda ini tidak lebih dari selembar kertas coretan tanpa kekuatan pembuktian materiil di hadapan perkara PP No. 24 Tahun 1997!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUSANTO): 'Kuitansi informal 1974 ini adalah satu-satunya jembatan kebenaran materiil bersejarah yang menghubungkan penguasaan fisik bapak kami, Wagimin (alm.), dengan penjual asli Kasmi dan Ngadimin!'"
          }
        }
      },
      {
        id: "susanto_q2",
        topic: "Sanggahan 3b - Bukti Penguasaan Fisik Riil & Tapal Batas",
        questionText: "Saudara Susanto, Penggugat mendalilkan bahwa keluarga Anda menguasai lahan 2.372 m² secara melawan hukum (penyerobotan). Jelaskan aktivitas penguasaan fisik nyata, batas-batas patok beton yang Anda bangun, serta tanaman atau bangunan apa saja yang telah berdiri tegak di sana sejak 1974 sebagai bukti penguasaan beriktikad baik?",
        contextNote: "Hakim memandang lurus ke arah Susanto, menunggu pembuktian fisik rill penguasaan tanah.",
        pdfReferenceSource: "Bahwa tergugat telah menguasai tanah sengketa dengan mendirikan rumah tinggal permanen, menanam pohon jati, serta mematok beton batas tanah secara terbuka dan damai selama 52 tahun tanpa ada gangguan fisik.",
        keyPhrases: [
          { id: "kp3_2_1", text: "mendirikan rumah", alternatives: ["bangunan", "rumah tinggal", "tempat tinggal", "rumah"] },
          { id: "kp3_2_2", text: "pohon jati", alternatives: ["tanaman", "pohon", "kebun", "jati"] },
          { id: "kp3_2_3", text: "patok beton", alternatives: ["batas tanah", "patokan", "pagar", "batas"] },
          { id: "kp3_2_4", text: "terbuka", alternatives: ["damai", "tanpa gangguan", "terus menerus", "tanpa interupsi"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN HAKIM (SANGAT REALISTIS): Hakim mengangguk pelan: 'Fakta bahwa Anda menanam pohon jati berumur puluhan tahun dan membangun rumah tinggal di sana membuktikan bahwa Anda menguasai tanah tersebut secara terbuka tanpa sembunyi-sembunyi. Hal ini merupakan elemen penting dalam hukum adat.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUSANTO): '\"Karena penguasaan fisik ini dilakukan sejak bapak kami Wagimin masih hidup hingga sekarang tanpa pernah ada klaim fisik dari keluarga Penggugat, maka keberadaan kami sah di mata hukum adat!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Meskipun Anda menguasai fisik, keberadaan patok beton saja tidak bisa menegaskan batas hukum tertulis tanpa adanya pencatatan formal di BPN Salatiga.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUSANTO): 'Kami mematok batas tanah sesuai kesaksian para tetangga berbatasan langsung, yang semuanya mengakui batas kami secara damai.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 2,
            gradeLabel: "Salah / Lemah (2/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Penguasaan fisik tanpa alas dokumen yang sinkron tetap rentan didefinisikan sebagai penyerobotan jika pemilik asal menuntut kembali hak administrasinya.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUSANTO): 'Sangat tidak masuk akal jika mendirikan rumah permanen dan hidup 52 tahun di sini disebut penyerobotan, di mana Penggugat selama ini?'"
          }
        }
      },
      {
        id: "susanto_q3",
        topic: "Sanggahan 3c - Pembayaran Pajak SPPT Ngadimin Lewat Pihak Ketiga",
        questionText: "Saudara Susanto, mengapa selama 52 tahun penguasaan lahan, bukti pembayaran SPPT PBB masih atas nama Ngadimin dan baru dibayar 2 kali oleh keluarga Anda, sementara Penggugat memegang 14 bukti bayar? Apakah ada kendala dari pamong desa/kelurahan?",
        contextNote: "Hakim mengetuk tumpukan berkas pajak, menanyakan alasan kelalaian pajak.",
        pdfReferenceSource: "Bahwa blangko SPPT PBB fisik ditahan di tingkat kelurahan oleh oknum pamong desa atas suruhan penggugat, menghalangi tergugat membayar pajak secara tertib.",
        keyPhrases: [
          { id: "kp3_3_1", text: "ditahan", alternatives: ["dihambat", "tidak diberikan", "dicegat"] },
          { id: "kp3_3_2", text: "kelurahan", alternatives: ["pamong desa", "desa", "oknum"] },
          { id: "kp3_3_3", text: "pajak", alternatives: ["sppt", "pbb", "bayar pajak"] },
          { id: "kp3_3_4", text: "atas nama ngadimin", alternatives: ["nama ngadimin", "tetap ngadimin"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN HAKIM (CUKUP MENDAHULUI): Hakim mengerutkan dahi: 'Jika benar blangko fisik sengaja dihambat oleh oknum kelurahan, ini menjelaskan mengapa keluarga Anda kesulitan melakukan pembayaran pajak administrasi. Namun ini harus dibuktikan secara bersumpah.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUSANTO): '\"Kami menuntut agar mantan Kepala Dusun dan staf kelurahan dipanggil untuk memberikan keterangan tentang penahanan blangko SPPT milik keluarga kami ini!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Meskipun blangko ditahan, mengapa Anda tidak berinisiatif menanyakan langsung ke Dispenda Salatiga untuk melakukan kewajiban wajib pajak?'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUSANTO): 'Ketidaktahuan kami sebagai orang desa membuat kami pasrah ketika pamong desa menyatakan bahwa pajaknya sudah diselesaikan.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 1,
            gradeLabel: "Salah / Lemah (1/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Dalil penahanan blangko terdengar seperti alasan mengada-ada untuk membenarkan kelalaian pembayaran pajak yang sangat kronis.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUSANTO): 'Ini fakta nyata di lapangan desa, di mana oknum pamong selalu memprioritaskan penyerahan SPPT kepada Penggugat yang tinggal di kota.'"
          }
        }
      }
    ]
  },
  {
    id: "suprapti",
    name: "Suprapti",
    roleDescription: "Tergugat V / Ahli Waris — Pengurus Dokumen & Akses Pertanahan",
    questions: [
      {
        id: "suprapti_q1",
        topic: "Sanggahan 4 - Rekayasa AJB Dadakan Tahun 2026",
        questionText: "Saudari Suprapti, mengapa pihak Tergugat baru tergesa-gesa mengurus Akta Jual Beli (AJB) di hadapan PPAT pada tahun 2026 ini ketika sengketa dengan Penggugat telah memanas? Bukankah manuver hukum ini berbau penyelundupan bukti hukum post-factum?",
        contextNote: "Hakim memicingkan mata, mempertanyakan motif AJB baru terbit di tahun berjalan sidang sengketa.",
        pdfReferenceSource: "Bahwa untuk memperkuat alas hak atas luas tanah 2.372 m² tersebut, tergugat baru-baru ini mengurus Akta Jual Beli (AJB) di hadapan PPAT pada tahun 2026 berdasarkan kesepakatan ahli waris Kasmi & Ngadimin.",
        keyPhrases: [
          { id: "kp4_1", text: "memperkuat", alternatives: ["memperkokoh", "legalitas"] },
          { id: "kp4_2", text: "2.372 m²", alternatives: ["2372", "luas tanah"] },
          { id: "kp4_3", text: "akta jual beli", alternatives: ["ajb"] },
          { id: "kp4_4", text: "ppat", alternatives: ["notaris"] },
          { id: "kp4_5", text: "2026", alternatives: ["tahun 2026", "ajb baru"] },
          { id: "kp4_6", text: "kasmi & ngadimin", alternatives: ["kasmi", "ngadimin"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN KETUA MAJELIS HAKIM (SKAKAMAT REKAYASA AJB!): Hakim memukul palu keras: 'Tergugat Suprapti! Ini adalah penyelundupan bukti hukum yang sangat nyata! Peraturan Jabatan PPAT secara tegas melarang pembuatan akta atas objek tanah milih Ngadimin yang sedang berada dalam status quo / sengketa aktif. AJB tahun 2026 yang Anda paksa buat ini tidak bernilai legitimasi sejarah, melainkan bukti kepanikan keluarga Tergugat yang sadar bahwa selama 52 tahun menempati Desa Soka Tegal, Anda sama sekali tidak memegang dokumen formal! AJB ini cacat materiil dan tidak sah!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUPRAPTI): 'Advokat Tergugat menyangkal tajam: \"Majelis Hakim, akta jual beli tahun 2026 ini bukanlah rekayasa tergesa-gesa! AJB ini dibuat secara sah oleh PPAT berdasarkan persetujuan tertulis dan kehadiran fisik para ahli waris dari Kasmi & Ngadimin selaku Penjual asli. Mereka sepakat untuk melunasi utang administrasi penyerahan hak leluhur mereka kepada bapak kami Wagimin (alm.). Ini adalah itikad baik pembeli yang berhak melunasi formalitas hukum perdatanya!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM (TERGUGAT PUYENG!): Hakim Anggota tertawa kecil: 'Sangat aneh! Melakukan jual beli di hadapan PPAT di tahun 2026 atas transaksi yang diklaim sudah lunas dan selesai pada tahun 1974 oleh Wagimin yang kini sudah meninggal dunia. Siapa yang bertandatangan di akta itu? Mayat? Cacat hukum mutlak!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUPRAPTI): 'Penandatangan AJB 2026 adalah para ahli waris sah yang melanjutkan hak dan kewajiban pewaris. Secara keperdataan, para ahli waris melanjutkan kepribadian hukum pewaris yang telah wafat!'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 1,
            gradeLabel: "Salah / Lemah (1/10)",
            rebuttalText: "SANGGAHAN HAKIM (GUGUR TOTAL!): 'Pembelaan Anda runtuh. Membuat AJB dadakan tanpa memperjelas asal-usul tanah milik Kasmi & Ngadimin membuktikan Anda meremehkan prinsip keabsahan mutlak pendaftaran tanah nasional!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUPRAPTI): 'AJB ini dibentuk hanya sebagai respon pemenuhan syarat administratif pendaftaran sertifikat sporadis tanah adat di Salatiga.'"
          }
        }
      },
      {
        id: "suprapti_q2",
        topic: "Sanggahan 5 - Legitimasi Konversi SHM yang Ditangguhkan BPN",
        questionText: "Saudari Suprapti, Anda bersikeras mendaftarkan konversi fisik tanah Soka Tegal ini ke Kantor Pertanahan BPN Salatiga untuk mendapatkan SHM secara sepihak. Bagaimana mungkin Anda mengklaim itu sebagai legitimasi kepemilikan mutlak padahal pendaftaran tersebut dihentikan total karena sanggahan Penggugat?",
        contextNote: "Hakim menunjuk lembar surat resmi dari BPN Salatiga mengenai penangguhan pengukuran.",
        pdfReferenceSource: "Bahwa proses konversi ke Sertifikat Hak Milik (SHM) merupakan pengakuan resmi negara atas kepemilikan tergugat atas tanah Soka Tegal.",
        keyPhrases: [
          { id: "kp5_1", text: "proses konversi", alternatives: ["pendaftaran tanah", "pengurusan SHM"] },
          { id: "kp5_2", text: "sertifikat hak milik", alternatives: ["shm", "sertifikat"] },
          { id: "kp5_3", text: "pengakuan resmi", alternatives: ["pemerintah", "negara", "keabsahan"] },
          { id: "kp5_4", text: "tanah soka tegal", alternatives: ["soka tegal", "soka"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN HAKIM (MEMBUNGKAM TERGUGAT!): 'Jangan salah menafsirkan hukum admistrasi pertanahan! Berdasarkan PP 24/1997, permohonan konversi SHM barulah bersifat klaim sepihak. Begitu Penggugat melayangkan keberatan berlandaskan Letter C dan pembayaran pajak 14 kali atas nama Ngadimin, BPN secara legal wajib menghentikan seluruh proses pendaftaran karena adanya sengketa kepemilikan (status quo). Jadi, sama sekali BELUM ada pengakuan formal dari negara! Status pendaftaran Anda saat ini hanyalah pemohon bermasalah yang terindikasi menyerobot hak adat Penggugat!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUPRAPTI): 'Bantahan kami: Status penangguhan dari Kantor BPN Salatiga hanyalah pembekuan administratif bersyarat yang menunggu kepastian hukum dari sidang ini. Hal tersebut tidak memutus keabsahan permohonan konversi kami yang didasarkan pada fakta riil penguasaan tanah negara bekas tanah adat secara fisik dan turun-temurun selama setengah abad!'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM (MULAI TERGUGAT PUCAT SELESKLI!): 'Klaim Anda seolah mendapat restu negara gugur demi hukum. Surat penangguhan BPN Salatiga ini membuktikan bahwa penguasaan fisik Anda atas tanah Soka Tegal digulirkan secara sepihak tanpa landasan administratif yang bersih!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUPRAPTI): 'Kami meyakini bahwa penangguhan BPN Salatiga ini justru menguji kekuatan materiil kepemilikan fisik kami di hadapan pengadilan ini, dan kami optimis hukum adat berpihak pada penggarap nyata.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 2,
            gradeLabel: "Salah / Lemah (2/10)",
            rebuttalText: "SANGGAHAN HAKIM (GUGUR!): 'Bagaimana Anda bisa mengklaim konversi melahirkan kepemilikan, sedangkan draf permohonan Anda berisikan kuitansi bawah tangan tanpa notaris yang ditolak oleh panitia pendaftar tanah? Argumen yang sangat naif!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUPRAPTI): 'Draf permohonan kami diproses dan diuji sesuai mekanisme pengakuan hak lama sporadis yang diatur secara sah di BPN Salatiga.'"
          }
        }
      },
      {
        id: "suprapti_q3",
        topic: "Sanggahan 5b - Prosedur Pengumuman Pendaftaran Sporadik BPN",
        questionText: "Saudari Suprapti, pendaftaran konversi hak milik secara sporadik di BPN Salatiga mewajibkan adanya masa pengumuman (publikasi) selama 60 hari untuk publik. Mengapa Penggugat baru mengajukan keberatan di akhir masa pengumuman tersebut? Apakah sebelumnya memang tidak pernah ada teguran?",
        contextNote: "Hakim membuka lembaran berkas pengumuman dari BPN Salatiga.",
        pdfReferenceSource: "Bahwa proses pendaftaran secara sporadik telah melalui pengumuman resmi selama 60 hari di Kantor Pertanahan dan Kelurahan Soka Tegal tanpa sanggahan dari pihak manapun hingga gugatan ini diajukan.",
        keyPhrases: [
          { id: "kp4_3_1", text: "60 hari", alternatives: ["masa pengumuman", "pengumuman", "publikasi"] },
          { id: "kp4_3_2", text: "tanpa sanggahan", alternatives: ["tidak ada keberatan", "bukan main", "lancar"] },
          { id: "kp4_3_3", text: "kelurahan soka", alternatives: ["desa", "desa soka", "soka tegal"] },
          { id: "kp4_3_4", text: "gugatan diajukan", alternatives: ["keberatan mendadak", "menit terakhir", "diujungnya"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN HAKIM (MEMBENARKAN PROSEDUR): Hakim mengangguk paham: 'Dari data yuridis, pengumuman sporadik 60 hari memang bertujuan memberi ruang koreksi publik. Ketiadaan sanggahan selama hampir seluruh masa pengumuman memperkuat dugaan bahwa klaim Penggugat bersifat reaktif.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUPRAPTI): '\"Penggugat baru kelabakan setelah melihat nama kelurahan memajang pengumuman sertifikasi sporadik kami. Selama 52 tahun, mereka membiarkan saja tanpa satu pun surat teguran!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Meskipun diajukan di ujung masa pengumuman, keberatan Penggugat tetap sah diajukan secara hukum selama masa 60 hari itu belum resmi ditutup.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUPRAPTI): 'Secara hukum memang boleh, namun hal ini menelanjangi iktikad tidak konsisten mereka yang baru menggugat ketika kami berinisiatif merapikan alas hak.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 1,
            gradeLabel: "Salah / Lemah (1/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Prosedur BPN tidak otomatis memajang validitas jika draf pengajuan awal Anda terbukti cacat keperdataan sejak 1974.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (SUPRAPTI): 'Kami mendaftarkan sporadik berlandaskan penguasaan fisik nyata, yang diatur sah dalam PP 24/1997.'"
          }
        }
      }
    ]
  },
  {
    id: "ridwan",
    name: "Ridwan",
    roleDescription: "Tergugat III / Anak Kedua Wagimin (alm.) — Saksi Sejarah Perpajakan Kelompok Tergugat",
    questions: [
      {
        id: "ridwan_q1",
        topic: "Sanggahan 6 - Kebohongan Tudingan 'Gugatan Tanpa Dokumen Resmi' Penggugat",
        questionText: "Saudara Ridwan, Anda menuding balik bahwa gugatan Penggugat hanyalah tuntutan kosong tanpa dokumen resmi. Bagaimana bisa Anda menuduh demikian di bawah sumpah sidang, sedangkan Penggugat memegang Letter C silsilah asli dan riwayat setoran pajak SPPT 14 kali atas nama Ngadimin, sementara keluarga Anda selama 52 tahun hanya bayar pajak 2 kali?",
        contextNote: "Hakim memegang berkas setebal 14 lembar kwitansi bukti bayar pajak asli milik Penggugat dan melambai-lambaikannya dengan tegas.",
        pdfReferenceSource: "Bahwa penggugat tidak memiliki alas hak sah atau bukti kepemilikan atas tanah soka tegal dan gugatan hanya berdasarkan klaim sepihak tanpa dokumen resmi seperti SPPT yang sah.",
        keyPhrases: [
          { id: "kp6_1", text: "tidak memiliki", alternatives: ["tanpa dokumen", "tidak memegang"] },
          { id: "kp6_2", text: "alas hak sah", alternatives: ["alas hak yang sah", "bukti kepemilikan"] },
          { id: "kp6_3", text: "tanah soka tegal", alternatives: ["soka tegal", "soka"] },
          { id: "kp6_4", text: "klaim sepihak", alternatives: ["klaim saja", "tuduhan"] },
          { id: "kp6_5", text: "sppt", alternatives: ["pajak", "pbb"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN KETUA MAJELIS HAKIM (TUNTUTAN PIDANA PERNYATAAN PALSU!): Hakim memukul meja dengan sangat emosional: 'Saudara Ridwan! Jaga ucapan Anda di persidangan ini! Anda menuduh Penggugat tidak memiliki dokumen resmi dan SPPT yang sah. Faktanya di atas meja Majelis Hakim ini, Penggugat melampirkan Letter C desa bersanding dengan bukti bayar SPPT PBB sebanyak 14 kali atas nama Ngadimin! Sebaliknya, Anda sebagai pihak penguasa fisik 52 tahun, di mana draf pertanggungjawaban pajak Anda? Mengapa Anda hanya membayar 2 KALI PAJAK dalam setengah abad? Siapa yang sebenarnya tidak memiliki alas hak administrasi resmi di sini? Malulah Anda menuduh orang lain tanpa dokumen sementara Anda menjarah lahan tanpa bayar kontribusi negara!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (RIDWAN): 'Advokat Tergugat meluruskan dengan lantang: \"Majelis Hakim yang Mulia, mohon dicermati secara objektif! 14 kwitansi PBB yang dipegang Penggugat itu terbit atas nama Ngadimin selaku pemilik lama. Penggugat bukanlah Ngadimin! Penggugat membayar pajak secara penyelundupan administratif hanya sebagai kedok seolah-olah memiliki hubungan dengan tanah ini, padahal mereka tidak pernah menduduki atau merawat sejengkal pun tanah Soka Tegal sejak 1974! Klien kami lah yang nyata berdarah-darah mengolah lahan tidur ini!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 6,
            gradeLabel: "Cukup Akurat (6/10)",
            rebuttalText: "SANGGAHAN HAKIM (TERGUGAT GA MANDI KERINGAT DINGIN!): 'Tudingan Anda memantul balik ke diri Anda sendiri. Penggugat telah menunjukkan kepedulian hukum spiritual dengan tanah Soka Tegal melalui pembayaran pajak tertib, sementara Anda melalaikannya hampir sepanjang hidup Anda sejak 1974!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (RIDWAN): 'Membayar pajak negara oleh orang yang tidak menguasai fisik tanah secara nyata adalah tindakan spekulatif pertanahan yang dilarang keras dalam yurisprudensi keperdataan agraria!'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 2,
            gradeLabel: "Salah / Lemah (2/10)",
            rebuttalText: "SANGGAHAN HAKIM (TOTAL SKAKAMAT!): 'Pernyataan Anda di bawah sumpah ini sangat berbahaya! Mengungkit ketiadaan SPPT Penggugat padahal merekalah pemilik 14 lembar bukti setor resmi sedangkan Anda cuma 2 lembar adalalah kebohongan materiil sidang yang nyata!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (RIDWAN): 'Ngadimin telah melepaskan hak kepemilikannya secara tuntas sejak 1974 kepada bapak kami Wagimin, sehingga SPPT pajak atas nama Ngadimin yang disetor Penggugat merupakan administrasi yang salah sasaran!'"
          }
        }
      },
      {
        id: "ridwan_q2",
        topic: "Sanggahan 6b - Sejarah Keberadaan Kuitansi 1974 Asli",
        questionText: "Saudara Ridwan, Penggugat mencurigai keaslian Kuitansi Pembayaran tahun 1974 yang lusuh tersebut dan menudingnya sebagai dokumen fiktif yang baru dibuat. Di mana dokumen tersebut disimpan selama ini, dan bagaimana Anda membuktikan keaslian kuitansi tersebut?",
        contextNote: "Hakim meminta berkas kuitansi 1974 diperlihatkan kembali di hadapan lampu meja sidang.",
        pdfReferenceSource: "Bahwa kuitansi jual beli asli tahun 1974 disimpan dengan aman oleh Ibu Dasiyem di dalam peti kayu keluarga sejak transaksi dilakukan, dan tinta serta kertasnya telah diuji keaslian historisnya.",
        keyPhrases: [
          { id: "kp6_2_1", text: "dasiyem", alternatives: ["ibu dasiyem", "keluarga"] },
          { id: "kp6_2_2", text: "peti kayu", alternatives: ["kotak kayu", "lemari", "disimpan"] },
          { id: "kp6_2_3", text: "uji keaslian", alternatives: ["labfor", "umur kertas", "kertas lusuh", "historis", "keaslian"] },
          { id: "kp6_2_4", text: "tinta", alternatives: ["pena", "tulisan tangan"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN HAKIM (MENCATAT HISTORIS): Hakim mengamati serat kertas kuno tersebut: 'Kertas kuitansi lawas dari serat kasar tahun 70-an dengan goresan tinta basah ini sangat sulit dipalsukan secara mendadak. Keterangan penyimpanan di peti kayu menambah silsilah kejujuran rill.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (RIDWAN): '\"Dokumen ini disimpan oleh ibu kami dengan penuh penjagaan spiritual warisan keluarga sebagai satu-satunya bukti perjuangan almarhum bapak membeli lahan sengketa ini!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Meskipun kuitansi asli, kelemahan yuridisnya adalah sifat di bawah tangan yang tidak mendatangkan kepastian mutlak di hadapan undang-undang agraria modern.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (RIDWAN): 'Namun kebenaran materinya sangat kuat dan diakui adat, kuitansi adalah jembatan hak pemindahan kami yang nyata.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 2,
            gradeLabel: "Salah / Lemah (2/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Kuitansi di bawah tangan tanpa legalisasi sekuritas desa di masa itu membuatnya rentan dituduh dokumen yang diselundupkan.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (RIDWAN): 'Siapa pun yang melihat fisik kertas ini akan menyadari ini asli, tidak ada rekayasa laboratorium mana pun yang memalsukan umur kertas ini!'"
          }
        }
      },
      {
        id: "ridwan_q3",
        topic: "Sanggahan 6c - Sifat SPPT Bukan Bukti Kepemilikan (Pajak vs Hak Milik)",
        questionText: "Saudara Ridwan, Penggugat sangat mengandalkan 14 bukti bayar SPPT PBB sebagai alas hak utama mereka. Sebagai saksi sejarah, bagaimana pandangan Anda mengenai kedudukan SPPT PBB tersebut dalam membuktikan kepemilikan tanah adat di Desa Soka Tegal?",
        contextNote: "Hakim menguji pamahaman hukum adat perpajakan saksi sejarah.",
        pdfReferenceSource: "Bahwa SPPT PBB bukanlah bukti kepemilikan hak atas tanah (titulaer) melainkan hanya kewajiban administrasi setoran pajak negara, sebagaimana yurisprudensi tetap Mahkamah Agung.",
        keyPhrases: [
          { id: "kp6_3_1", text: "bukan bukti kepemilikan", alternatives: ["bukan tanda bukti", "bukan hak asasi", "bukan titulaer", "bukan bukti kepemilikan hak"] },
          { id: "kp6_3_2", text: "administrasi pajak", alternatives: ["setoran pajak", "pbb", "pajak"] },
          { id: "kp6_3_3", text: "yurisprudensi", alternatives: ["putusan ma", "yurisprudensi tetap"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN HAKIM (MENDUKUNG ASPEK HUKUM): Hakim mengetuk palu sekali: 'Benar sekali penjelasan Anda. Yurisprudensi tetap MA menyatakan SPPT PBB bukan alat bukti kepemilikan (hak milik). SPPT PBB hanya menerangkan siapa wajib pajak yang taat menyetor kewajiban pajak ke negara.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (RIDWAN): '\"Maka klaim Penggugat seolah-olah menjadi pemilik mutlak hanya dengan modal menyetor 14 lembar pajak itu runtuh dan tidak berdasar hukum!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 6,
            gradeLabel: "Cukup Akurat (6/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Meskipun bukan bukti kepemilikan langsung, kepatuhan membayar pajak menunjukan adanya kaitan hubungan hukum beriktikad baik yang diakui negara.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (RIDWAN): 'Tetapi hubungan hukum itu tidak bisa menggugurkan penguasaan fisik riil di lapangan desa Soka Tegal selama 52 tahun.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 2,
            gradeLabel: "Salah / Lemah (2/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Mengabaikan nilai bukti SPPT secara total adalah kekeliruan, karena hakim tetap menggunakannya sebagai petunjuk administrasi utama sengketa.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (RIDWAN): 'Kami tidak mengabaikan wajib pajak, namun status perdata hak milik tidak boleh diputus hanya berdasarkan kertas pajak.'"
          }
        }
      }
    ]
  },
  {
    id: "ngadikin",
    name: "Ngadikin",
    roleDescription: "Tergugat I & II / Kepala Keluarga Ahli Waris Wagimin — Pengendali Utama Strategi Sidang",
    questions: [
      {
        id: "ngadikin_q1",
        topic: "Sengketa Doktriner - Rekonsiliasi Benturan Asas Rechtsverwerking vs Kepastian Formal Perpajakan",
        questionText: "Saudara Ngadikin, secara teoritis sistem pendaftaran tanah kita menganut asas publikasi negatif berunsur positif, di mana kebenaran hukum administratif dihormati negara. Namun, keluarga Anda bersandar penuh pada hukum kebiasaan adat lewat doktrin 'Rechtsverwerking' (pelepasan hak akibat pembiaran). Bagaimana Anda menyikapi benturan doktriner ini, ketika Penggugat memegang 14 bukti bayar pajak aktif, sementara Anda bersikeras hak leluhur mereka telah gugur demi hukum akibat pembiaran fisik selama 52 tahun?",
        contextNote: "Ketua Majelis Hakim menatap tajam, menantang Ngadikin menjembatani kesenjangan teoritis antara kenyataan fisik adat dan kepastian administrasi tertulis.",
        pdfReferenceSource: "Bahwa berdasarkan hukum adat sengketa tanah, penguasaan fisik secara terbuka, terus menerus, dan beriktikad baik selama 52 tahun (sejak transaksi 1974) tanpa sanggahan, memicu berlakunya asas pengabaian hak (Rechtsverwerking) yang melumpuhkan gugatan formal perdata Penggugat.",
        keyPhrases: [
          { id: "kp7_1", text: "rechtsverwerking", alternatives: ["pelepasan hak", "pembiaran", "setengah abad", "52 tahun", "mengabaikan hak"] },
          { id: "kp7_2", text: "pajak bukan tanda kepemilikan", alternatives: ["sppt bukan bukti", "pajak administratif", "bukan kepemilikan", "sppt", "pbb"] },
          { id: "kp7_3", text: "penguasaan fisik", alternatives: ["penguasaan nyata", "menduduki fisik", "mengolah fisik"] },
          { id: "kp7_4", text: "iktikad baik", alternatives: ["iktikad baik", "iktikad", "transaksi jujur"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN KETUA MAJELIS HAKIM (BLUNDER SENJATA MAKAN TUAN!): Hakim mengetuk berkas: 'Saudara Ngadikin! Doktrin Rechtsverwerking tidak bisa berdiri sendiri di ruang hampa! Asas pelepasan hak akibat mendiamkan lahan mensyaratkan adanya iktikad baik yang utuh dan tidak bercela sejak awal perbuatan hukum dilakukan. Bagaimana Anda mendalilkan iktikad baik adat jika transaksi pembelian tahun 1974 diletakkan di bawah tangan tanpa keterlibatan Kepala Desa Soka Tegal saat itu, dan Anda secara kronis melalaikan pembayaran pajak negara (hanya bayar 2 kali)? Ketidaktertiban administrasi ini menggugurkan kesucian iktikad baik Anda secara hukum adat!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (NGADIKIN): 'Advokat Tergugat menyandarkan tubuh ke podium sambil menjawab tegas: \"Keberatan yang mulia! Transaksi tahun 1974 dilakukan secara terang dan tunai bersandarkan hukum adat yang sah di hadapan para saksi perbatasan dan disepakati oleh Kasmi & Ngadimin selaku pemilik asli. Surat Pajak (SPPT) hanyalah bukti setoran administrasi kas negara dan yurisprudensi tetap MA menegaskan ia bukan bukti mutlak hak milik perdata. Hukum adat kita mengutamakan kenyataan sosial yang rill (kontra publikasi): membiarkan tanah dikuasai orang lain secara terbuka dan produktif selama 52 tahun tanpa teguran melumpuhkan hak keperdataan asal demi menjaga ketentraman masyarakat adat Desa Soka Tegal!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN MAJELIS HAKIM (TELAK!): 'Anda terlalu menyederhanakan hukum agraria nasional. Kepemilikan tidak bisa diraih murni lewat penguasaan fisik sepihak dengan menafikan kewajiban pembayaran pajak perdata secara tertib.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (NGADIKIN): 'Kami menyetujui pajak adalah bukti tertib administratif wajib pajak, namun status kepemilikan tanah adat tetap ditentukan oleh iktikad baik penguasaan fisik tanpa interupsi.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 1,
            gradeLabel: "Salah / Lemah (1/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Argumen pelepasan hak Anda tidak berdasar. Tanpa adanya saksi kuat atau pengesahan pejabat formal kala itu, penguasaan fisik Anda selama 52 tahun dapat ditafsirkan sebagai penyerobotan sistematis.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (NGADIKIN): 'Kami menolak tuduhan penyerobotan! Penguasaan fisik kami beriktikad baik berdasarkan pemindahan hak pembelian rill, bukan pendudukan paksa.'"
          }
        }
      },
      {
        id: "ngadikin_q2",
        topic: "Aspek Formalisasi - Legitimasi Mata Rantai Hak (Legal Link) dalam Pendaftaran Sporadik di BPN",
        questionText: "Saudara Ngadikin, pendaftaran konversi hak milik secara sporadik yang diajukan keluarga Anda ke BPN Salatiga dituding keras oleh Penggugat sebagai penyelundupan hukum yang didasarkan pada dokumen kuitansi bawah tangan yang cacat formal. Terangkan secara komprehensif bagaimana kuitansi jual beli tahun 1974 tersebut secara hukum adat dan undang-undang agraria nasional memiliki mata rantai hak (legal link) yang sah sebagai dasar memohon sertifikat sporadik?",
        contextNote: "Hakim membolak-balik lembar berkas pengajuan pendaftaran tanah sporadik dari Kantor Pertanahan Salatiga.",
        pdfReferenceSource: "Bahwa pengajuan sporadik di BPN didasarkan pada runtutan mata rantai hak beruntun (legal link) yang sah sejak pelepasan hak oleh Kasmi & Ngadimin 1974, dikonfirmasi melalui AJB Akta PPAT tahun 2026, yang didukung penguasaan terus menerus selama lebih dari 20 tahun sesuai PP 24/1997.",
        keyPhrases: [
          { id: "kp7_2_1", text: "legal link", alternatives: ["mata rantai hak", "silsilah", "runtutan hak", "peralihan hak"] },
          { id: "kp7_2_2", text: "pp 24 1997", alternatives: ["peraturan pemerintah", "pp nomor 24", "pasal 24"] },
          { id: "kp7_2_3", text: "kebenaran materiil", alternatives: ["keabsahan", "materiil nyata", "murni"] },
          { id: "kp7_2_4", text: "sporadik", alternatives: ["konversi sporadik", "permohonan", "pendaftaran"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Kuitansi bawah tangan tidak memiliki kedudukan akta autentik! Bagaimana BPN Salatiga meloloskan draf sporadik Anda jika AJB penertiban baru dikoordinasikan tergesa-gesa pada tahun 2026 setelah terbongkar adanya ancaman gugatan dari Penggugat?'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (NGADIKIN): '\"Kami sampaikan fakta hukum agraria yang mendasar, Yang Mulia! Pasal 24 Peraturan Pemerintah No. 24 Tahun 1997 secara rinci menyatakan bahwasanya pendaftaran tanah sporadik dapat didasarkan pada bukti penguasaan fisik secara nyata dan terus-menerus selama minimal 20 tahun beriktikad baik, demi kepastian hukum warga negara. Kuitansi 1974 adalah dokumen aslinya, dan formalisasi AJB Akta PPAT tahun 2026 adalah ikhtiar penertiban kepemilikan yang sah. Ini bukanlah penyelundupan hukum, melainkan sinkronisasi kebenaran hukum adat ke dalam tatanan administrasi modern!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Meskipun PP 24/1997 melindungi penggarap, pendaftaran sporadik Anda ditangguhkan oleh BPN Salatiga karena adanya sanggahan formal dari Penggugat di penghujung masa pengumuman.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (NGADIKIN): 'Penangguhan itu bersifat prosedural sementara akibat sengketa ini, dan kami mengajukan bukti-bukti ini ke persidangan guna memulihkan hak pendaftaran kami.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 1,
            gradeLabel: "Salah / Lemah (1/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Morfologi dokumen kuitansi bawah tangan tanpa stempel desa atau catatan registrasi kelurahan yang sinkron membuat legalitas berkas permohonan sporadik Anda berada di ujung tanduk!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (NGADIKIN): 'Ketiadaan legalisasi kelurahan masa lalu tidak membatalkan kebenaran materiil terjadinya transaksi jual beli adat Soka Tegal.'"
          }
        }
      },
      {
        id: "ngadikin_q3",
        topic: "Strategi Pembuktian - Alokasi Beban Pembuktian (Onus Probandi) dalam Gugatan Perbuatan Melawan Hukum",
        questionText: "Saudara Ngadikin, dalam pasal 1365 KUHPerdata tentang Perbuatan Melawan Hukum (PMH), terdapat unsur mutlak mengenai kesalahan, kerugian, dan hubungan kausalitas. Penggugat menuntut ganti rugi miliaran rupiah karena menuduh keluarga Anda melakukan penyerobotan lahan secara ilegal. Bagaimana Anda mengalokasikan beban pembuktian (onus probandi) untuk membantah delik PMH ini, dan membuktikan bahwa kelalaian Penggugat selama 52 tahun lah yang melanggar asas kepatutan bermasyarakat?",
        contextNote: "Hakim memegang palu kayu, menanti uraian teoritis-analitis dari pengendali utama strategi Tergugat.",
        pdfReferenceSource: "Bahwa dalam pembuktian hukum perdata, Tergugat membantah delik PMH karena penguasaan didasarkan pada iktikad baik (transaksi jual beli lunas 1974) and mendahului kepemilikan fisik, sedangkan kelalaian Penggugat mendiamkan tanah selama setengah abad meruntuhkan asas kepatutan perdata hukum adat.",
        keyPhrases: [
          { id: "kp8_1", text: "onus probandi", alternatives: ["beban pembuktian", "beban bukti", "membuktikan"] },
          { id: "kp8_2", text: "tuduhan pmh", alternatives: ["perbuatan melawan hukum", "delik pmh", "unsur pmh", "1365 kuhperdata"] },
          { id: "kp8_3", text: "ganti rugi", alternatives: ["kerugian", "ganti kerugian", "miliaran", "tuntutan"] },
          { id: "kp8_4", text: "kepatutan", alternatives: ["asas kepatutan", "kepatutan bermasyarakat", "tidak patut", "lalai mendiamkan"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN HAKIM (PUTUSAN SELA DIKETUK — EKSEPSI DITOLAK MURNI!): Ketua Majelis Hakim mengernyitkan alis lalu berdiri tegak dan mengetukkan palu sidang: 'TOK! TOK! TOK! Setelah menimbang seluruh dalil sengketa, Majelis Hakim Salatiga memutuskan MENOLAK eksepsi formal Para Tergugat mengenai kompetensi absolut dan obscoor libel! Pemeriksaan dilanjutkan ke pokok perkara untuk menelisik kebenaran tuduhan perbuatan melawan hukum ini!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (NGADIKIN): 'Sanggahan Penutup Strategis: \"Kami menyambut baik pemeriksaan pokok perkara demi keadilan substansial, Yang Mulia! Dalam hukum perdata, beban pembuktian (onus probandi) diletakkan pada siapa yang mendalilkan hak. Penggugat menuntut ganti rugi miliaran rupiah atas dasar penyerobotan, namun mereka sama sekali tidak pernah menguasai, merawat, atau membersihkan lahan Soka Tegal ini selama 52 tahun! Kami menguasai fisik berlandaskan pembelian tunai 1974, mengolah tanah dan menghidupkan ekonomi desa secara damai. Tindakan Penggugat yang mendiamkan tanah selama setengah abad lalu tiba-tiba melayangkan tuntutan ganti rugi fiktif adalah bentuk pelanggaran fatal terhadap asas kepatutan bermasyarakat (reasonable duty of care) yang diakomodasi hukum perdata adat! Kami menuntut pemeriksaan setempat (Descente) untuk menguji keabsahan fisik ini secara riil!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Meskipun Anda mengklaim kepatutan adat, ketiadaan sertifikasi resmi di atas nama almarhum Wagimin tetap menempatkan posisi keperdataan formal Anda dalam keadaan rawan bersalah di bawah kriteria hukum tertulis.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (NGADIKIN): 'Ketiadaan sertifikasi formal hanyalah cela administratif, bukan dosa perdata yang dapat disematkan delik Perbuatan Melawan Hukum.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 1,
            gradeLabel: "Salah / Lemah (1/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Sikap Anda membenturkan hukum positif tertulis dengan kebiasaan adat terkesan sebagai retorika pembenaran atas penguasaan tanah tanpa legitimasi hak milik yang sah!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (NGADIKIN): 'Hukum positif nasional dibentuk dari hukum adat yang hidup. Menafikan hukum adat yang hidup di Desa Soka Tegal berarti mencederai jiwa dasar UUPA sendiri!'"
          }
        }
      }
    ]
  },
  {
    id: "eka",
    name: "Eka",
    roleDescription: "Saksi Kunci Pembuatan AJB 2026 — Kesaksian Fisik & Keaslian Dokumen Formil",
    questions: [
      {
        id: "eka_q1",
        topic: "Kesaksian AJB - Kehadiran dan Penandatanganan (Saksi Kunci)",
        questionText: "Saudara Eka, selaku saksi kunci, apakah benar Anda hadir langsung mempelajari isi, melihat seluruh ahli waris bertransaksi, dan menandatangani sendiri berkas Akta Jual Beli (AJB) tahun 2026 tersebut di hadapan Pejabat Pembuat Akta Tanah (PPAT) Salatiga? Terangkan keaslian prosesnya!",
        contextNote: "Hakim Ketua memandangi Eka dengan fokus, menguji kejujuran saksi kunci peristiwa formalisasi PPAT.",
        pdfReferenceSource: "Bahwa AJB tahun 2026 diterbitkan oleh pejabat PPAT yang berwenang dengan melibatkan saksi-saksi yang mengetahui riwayat tanah (Eka) serta ditandatangani secara sah oleh seluruh pihak.",
        keyPhrases: [
          { id: "kpeka_1", text: "hadir langsung", alternatives: ["melihat langsung", "menyaksikan sendiri", "hadir di hadapan"] },
          { id: "kpeka_2", text: "menandatangani", alternatives: ["tanda tangan", "disumpah", "menandatanganinya"] },
          { id: "kpeka_3", text: "ppat salatiga", alternatives: ["kantor ppat", "pejabat pembuat akta tanah", "pejabat umum"] },
          { id: "kpeka_4", text: "ahli waris", alternatives: ["keluarga", "para pihak"] },
          { id: "kpeka_5", text: "asli", alternatives: ["nyata adanya", "bukan rekayasa", "sah formal"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN HAKIM (KESAKSIAN AMAT KONKRET): Hakim mengangguk seraya mencatat penjelasan: 'Kesaksian Saudara Eka mengonfirmasi bahwa AJB 2026 bukanlah rekayasa fiktif atau pemalsuan tanda tangan, melainkan legalisasi formal atas kesepakatan keluarga Wagimin di hadapan pejabat yang berwenang!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (EKA): '\"Kami tegaskan sekali lagi, prosesi pembuatan AJB di PPAT Salatiga ini dilakukan dengan membawa dokumen girik asli dan saksi lunas pembayaran dari tahun 1974!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Meskipun Anda bersaksi melihat langsung, mengapa pendaftaran AJB ini ditanda tangani setelah letusan sengketa mulai menghangat?'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (EKA): 'Keterbatasan akses administrasi desa dan ketidaktahuan hukum masyarakat pedesaan bapak kami di masa lalu adalah alasan otentik keterlambatan ini.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 1,
            gradeLabel: "Salah / Lemah (1/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Pernyataan Anda buram. Anda tidak dapat menjelaskan secara detail letak kantor PPAT Salatiga dan siapa saja yang memegang pena saat itu, meragukan integritas kesaksian Anda!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (EKA): 'Ingatan saksi tentang detail administratif kecil tidak mengaburkan fakta materiil kehadiran fisik saksi di hadapan pejabat berwenang.'"
          }
        }
      },
      {
        id: "eka_q2",
        topic: "Kesaksian AJB - Kehendak Suka Rela Tanpa Unsur Paksaan",
        questionText: "Apakah penandatanganan AJB 2026 di hadapan PPAT tersebut dilakukan secara suka rela atas kehendak bersama dari Ibu Dasiyem selaku perwakilan ahli waris pembeli, tanpa ada paksaan, intimidasi, atau kekeliruan obyek perjanjian?",
        contextNote: "Hakim mencari indikasi cacat kehendak dalam pembuatan akta otentik.",
        pdfReferenceSource: "Bahwa peralihan hak atas tanah tersebut didasari kehendak murni demi kepastian hukum yang diamanatkan Pasal 19 UUPA.",
        keyPhrases: [
          { id: "kpeka2_1", text: "suka rela", alternatives: ["sukarela", "tanpa paksaan", "kehendak murni", "kesadaran sendiri"] },
          { id: "kpeka2_2", text: "dasiyem", alternatives: ["istri wagimin", "ibu dasiyem"] },
          { id: "kpeka2_3", text: "kepastian hukum", alternatives: ["amanat uupa", "pasal 19"] },
          { id: "kpeka2_4", text: "perjanjian sah", alternatives: ["syarat sah", "pasal 1320"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN HAKIM (KEHENDAK MATERIIL SELESAI): Hakim mengetukkan palu kecil sekali: 'Memenuhi asas kesepakatan murni dan membuktikan tidak adanya pelanggaran Pasal 1321 KUHPerdata tentang penipuan atau paksaan.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (EKA): '\"Tindakan Ibu Dasiyem mengurus AJB adalah ikhtiar luhur melindungi aset keluarga di atas tanah yang telah mereka garap secara turun-temurun!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Kehendak memang murni, namun mengapa nama Ngadimin masih tercetak sebagai subyek pajak teoretis?'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (EKA): 'Hal itu semata-mata karena dinas pajak belum melakukan sinkronisasi dengan Letter C desa.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 1,
            gradeLabel: "Salah / Lemah (1/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Pertahanan Anda tidak solid. Kegagalan melampirkan berkas persetujuan tertulis dari ahli waris Ngadimin melemahkan klaim kepastian hukum adat ini.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (EKA): 'Penandatanganan langsung di hadapan PPAT di mana pejabat melalukan verifikasi dokumen adalah bukti formil tertinggi.'"
          }
        }
      },
      {
        id: "eka_q3",
        topic: "Kesaksian AJB - Batas Geografis dalam Akta",
        questionText: "Saudara Eka, apakah batas-batas fisik tanah seluas 2.372 m² yang tertera dalam AJB 2026 tersebut cocok dengan apa yang Anda ketahui di lapangan sejak tahun 1974? Terangkan keselarasan batas fisik tersebut!",
        contextNote: "Hakim Ketua memandangi Eka dengan fokus, menguji kejujuran saksi kunci peristiwa formalisasi PPAT mengenai batas wilayah.",
        pdfReferenceSource: "Bahwa batas tanah yang tertuang dalam AJB 2026 disesuaikan secara autentik dengan hasil pengukuran fisik lapangan desa dan disetujui para saksi batas tetangga.",
        keyPhrases: [
          { id: "kpeka3_1", text: "batas tanah", alternatives: ["cocok", "keselarasan", "batas-batas"] },
          { id: "kpeka3_2", text: "pengukuran fisik", alternatives: ["pengukuran", "lapangan", "fisik"] },
          { id: "kpeka3_3", text: "saksi batas", alternatives: ["tetangga", "sebelah", "batas tetangga"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN HAKIM (KONFIRMASI INTEGRITAS BATAS): Hakim mengangguk seraya mencatat penjelasan: 'Kesaksian Saudara Eka mengonfirmasi bahwa AJB 2026 merefleksikan batas fisik historis yang telah disetujui saksi batas dan tidak mengalami pergeseran semenjak tahun 1974!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (EKA): '\"Hal ini membuktikan tidak ada penyerobotan atau perluasan tanah sepihak oleh keluarga Tergugat!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Meskipun diakui saksi batas, penetapan batas tersebut belum melalui verifikasi kadastral resmi yang dikeluarkan oleh BPN Salatiga.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (EKA): 'Justru karena belum diverifikasi BPN lah AJB 2026 ini diajukan untuk ditelaah dan diterbitkan sertifikasi sporadik.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 1,
            gradeLabel: "Salah / Lemah (1/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Kami meragukan ingatan Anda mengenai batas tanah yang sangat luas ini, apalagi letusan sengketa baru terjadi belakangan.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (EKA): 'Saya lahir dan besar di desa Soka Tegal, ingatan saya tentang patok-patok batas tanah tersebut adalah kesaksian murni.'"
          }
        }
      }
    ]
  },
  {
    id: "yuan",
    name: "Yuan Nugroho",
    roleDescription: "Saksi Ahli Agraria — Pakar Hukum Agraria & Hukum Perdata Adat Nasional",
    questions: [
      {
        id: "yuan_q1",
        topic: "Teori Hukum - Validitas Jual Beli Adat (Asas Terang dan Tunai)",
        questionText: "Saudara Ahli Yuan Nugroho, bagaimana kedudukan hukum transaksi jual beli tanah lisan/adat tahun 1974 menurut Pasal 5 UUPA? Apakah ketiadaan alas hak tertulis di masa lampau otomatis membatalkan hak keperdataan pembeli?",
        contextNote: "Hakim Anggota membetulkan kacamata, menyimak pemaparan akademis dari pakar agraria di kursi ahli.",
        pdfReferenceSource: "Berdasarkan Pasal 5 UUPA, hukum agraria yang berlaku di Indonesia adalah Hukum Adat. Jual beli tanah dinyatakan sah sejak terpenuhi dua asas utama: Asas Terang dan Asas Tunai.",
        keyPhrases: [
          { id: "kpyuan_1", text: "pasal 5 uupa", alternatives: ["pasal 5", "uupa", "hukum adat"] },
          { id: "kpyuan_2", text: "terang", alternatives: ["asas terang", "disaksikan", "dasiyem"] },
          { id: "kpyuan_3", text: "tunai", alternatives: ["asas tunai", "pembayaran langsung", "kompensasi"] },
          { id: "kpyuan_4", text: "sah", alternatives: ["sah materiil", "beralih", "mengikat"] },
          { id: "kpyuan_5", text: "lisan", alternatives: ["bawah tangan", "tanpa notaris"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN HAKIM (TEORI AKADEMIK TERBUKTI): Majelis Hakim terpukau dan mencatat dengan seksama: 'Penjelasan Ahli sangat akademis dan presisi! Hukum Agraria Nasional berporos pada Hukum Adat. Transaksi lisan 1974 sah materiil sejak detik penyerahan tanah secara terang dan tunai di hadapan saksi Ibu Dasiyem.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (YUAN): '\"Oleh karena itu, kepemilikan materiil Tergugat telah lahir secara sempurna sejak tahun 1974, mendahului seluruh klaim administratif di atas kertas milik Penggugat!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 6,
            gradeLabel: "Cukup Akurat (6/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Meskipun sah secara hukum adat materiil, bukankah demi pendaftaran hak di bawah PP 24/1997 mutlak diperlukan akta PPAT modern?'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (YUAN): 'Benar Yang Mulia, dan langkah Tergugat mengurus AJB di tahun 2026 adalah tindakan hukum konversi yang lurus dan diamanatkan undang-undang untuk meresmikan keabsahan materiil tersebut.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 2,
            gradeLabel: "Salah / Lemah (2/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Ahli tidak bisa mengabaikan fakta legal formal KUHPerdata tentang syarat kebendaan tanah.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (YUAN): 'Yurisprudensi nasional menegaskan prinsip pemisahan horizontal, di mana hukum adat mengesampingkan formalisme KUHPerdata barat untuk sengketa tanah adat.'"
          }
        }
      },
      {
        id: "yuan_q2",
        topic: "Teori Hukum - Penguasaan Fisik 50 Tahun & Asas Rechtsverwerking",
        questionText: "Saudara Ahli, bagaimanakah implikasi hukum dari pembiaran (sikap pasif) Penggugat selama 52 tahun, sedangkan keluarga Tergugat nyata menguasai, bertani, dan membangun rumah di atas tanah tersebut? Relevankah asas Rechtsverwerking di sini?",
        contextNote: "Hakim membalik-balik draf rujukan Putusan MA No. 783 K/Sip/1973 yang disodorkan oleh Saksi Ahli Yuan Nugroho.",
        pdfReferenceSource: "Pasal 24 ayat (2) PP No. 24 Tahun 1997 tentang Pendaftaran Tanah dan Asas Rechtsverwerking (Putusan MA No. 783 K/Sip/1973): Jika seseorang membiarkan tanah miliknya dikuasai dalam jangka waktu 20 tahun atau lebih tanpa upaya hukum, maka hak menuntut menjadi gugur/lebur.",
        keyPhrases: [
          { id: "kpyuan2_1", text: "rechtsverwerking", alternatives: ["rechtverwerking", "pelepasan hak", "hak gugur", "lebur"] },
          { id: "kpyuan2_2", text: "putusan ma no 783", alternatives: ["putusan ma", "yurisprudensi"] },
          { id: "kpyuan2_3", text: "penguasaan fisik", alternatives: ["menguasai nyata", "50 tahun", "20 tahun", "lima dekade"] },
          { id: "kpyuan2_4", text: "pasal 24", alternatives: ["pp 24/1997", "pp No. 24"] },
          { id: "kpyuan2_5", text: "iktikad baik", alternatives: ["goeder trouw", "terbuka"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN HAKIM (SKAKAMAT RECHTSVERWERKING): Hakim Ketua mengetukkan palu sebanyak tiga kali dengan mantap: 'TOK! TOK! TOK! Argumen Ahli tidak terbantahkan! Membiarkan tanah dikuasai orang lain selama lebih dari setengah abad tanpa komplain tertulis adalah perwujudan nyata dari Rechtsverwerking. Penggugat telah kehilangan hak menuntutnya!'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (YUAN): '\"Hukum tidak melindungi mereka yang tertidur atas hak-haknya (*Vigilantibus non dormientibus jura subveniunt*). Ini adalah hukum positif yang tegak lurus!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Bagaimana dengan argumen kelalaian pajak Tergugat?'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (YUAN): 'Pembayaran pajak adalah kewajiban administrasi kenegaraan yang terpisah dari kepemilikan perdata adat yang sah lewat penguasaan fisik beriktikad baik.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 1,
            gradeLabel: "Salah / Lemah (1/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Penggugat mengklaim melakukan teguran lisan kecil di masa lalu.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (YUAN): 'Teguran lisan spekulatif tanpa pembuktian tertulis yang konsisten selama 50 tahun sama sekali tidak menginterupsi jalannya asas Rechtsverwerking.'"
          }
        }
      },
      {
        id: "yuan_q3",
        topic: "Teori Hukum - Perlindungan Pembeli Beriktikad Baik",
        questionText: "Saudara Ahli, dalam konteks hukum agraria, apakah pembeli tanah di bawah tangan tahun 1974 seperti Wagimin (alm.) & Dasiyem yang telah melunasi pembayaran secara tunai, menguasai fisik secara damai, dan mendirikan bangunan dapat dikategorikan sebagai Pembeli Beriktikad Baik yang wajib dilindungi hukum?",
        contextNote: "Hakim menguji keahlian saksi dalam merangkum perlindungan hukum atas itikad baik.",
        pdfReferenceSource: "Bahwa pembeli tanah yang telah menyerahkan uang secara tunai dan menguasai tanah secara terbuka dan terus menerus diklasifikasikan sebagai pembeli beriktikad baik yang mendapat perlindungan hukum penuh berdasarkan Yurisprudensi Mahkamah Agung.",
        keyPhrases: [
          { id: "kpyuan3_1", text: "pembeli beriktikad baik", alternatives: ["iktikad baik", "beriktikad baik", "pembeli yang jujur"] },
          { id: "kpyuan3_2", text: "perlindungan hukum", alternatives: ["dilindungi hukum", "dilindungi undang-undang", "perlindungan"] },
          { id: "kpyuan3_3", text: "yurisprudensi", alternatives: ["putusan ma", "yurisprudensi mahkamah agung"] }
        ],
        grading: {
          strong: {
            strength: LegalStrength.STRONG,
            score: 10,
            gradeLabel: "Sangat Akurat (10/10)",
            rebuttalText: "SANGGAHAN HAKIM (TEORI AMAT SOLID): Hakim mengetuk palu: 'Ulasan hukum dari saksi ahli mengenai kedudukan pembeli beriktikad baik sangat mencerahkan. Yurisprudensi memberikan proteksi mutlak bagi pembeli yang bertrading secara jujur dan mengelola fisiknya secara damai bertahun-tahun.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (YUAN): '\"Oleh sebab itu, perlindungan hukum atas itikad baik ini harus diletakkan di atas kelemahan administratif pencatatan pajak!\"'"
          },
          medium: {
            strength: LegalStrength.MEDIUM,
            score: 5,
            gradeLabel: "Cukup Akurat (5/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Meskipun dilindungi, status pembeli beriktikad baik tidak otomatis membuat tanah tersebut bersertifikat jika tidak diiringi langkah administrasi pendaftaran sporadik yang legal.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (YUAN): 'Betul, Yang Mulia, namun perlindungan hukum itu yang menyingkirkan tuduhan Perbuatan Melawan Hukum yang dituduhkan Penggugat.'"
          },
          weak: {
            strength: LegalStrength.WEAK,
            score: 1,
            gradeLabel: "Salah / Lemah (1/10)",
            rebuttalText: "SANGGAHAN HAKIM: 'Jika kuitansi di bawah tangan tidak secara resmi mencatatkan status waris hak leluhur pemilik asal secara rill, perlindungan itikad baik pembeli bisa dipertanyakan.'",
            counterArgText: "TAKTIK BERTAHAN ADVOKAT (YUAN): 'UUPA mengedepankan kebenaran materil hukum adat, ketiadaan AJB formal tidak menyingkirkan fakta iktikad baik keperdataan pembeli.'"
          }
        }
      }
    ]
  }
];

export const JUDICIAL_DECISION_RULES = {
  strongThreshold: 65, // total percentage score out of 100
  mediumThreshold: 40,
  verdicts: {
    strong: {
      title: "Gugatan Penggugat DITOLAK Seluruhnya / Kemenangan Absolut Keluarga Tergugat (Gugatan Kandas)",
      summary: "Kemenangan mutlak bagi keluarga Tergugat! Majelis Hakim menyatakan penguasaan fisik secara beriktikad baik selama 52 tahun sejak 1974 adalah sah demi Hukum Adat (Pasal 5 UUPA) & peraturan perundangan-undangan agraria.",
      analysis: "Sidang Pengadilan Negeri Salatiga murni berpihak pada keadilan materiil dan fakta penguasaan yang nyata. Hakim menegaskan bahwa transaksi bawah tangan tahun 1974 adalah SAH secara hukum adat (asas Terang & Tunai). Kehadiran Saksi Kunci Eka yang bersumpah mengonfirmasi keabsahan lahiriah, formil, dan materiil penerbitan AJB 2026 di hadapan PPAT Salatiga. Lebih hebat lagi, argumentasi akademik Saksi Ahli Yuan Nugroho berhasil membuktikan secara mutlak bahwa hak menuntut Penggugat telah GUGUR/LEBUR demi hukum bersandarkan asas 'Rechtsverwerking' dan Pasal 24 ayat (2) PP No. 24 Tahun 1997 karena membiarkan lahan dikuasai secara damai dan terbuka selama 52 tahun berturut-turut.",
      recommendations: [
        "Keputusan Pengadilan menyatakan objek tanah 2.372 m² di Desa Soka Tegal adalah sah milik mutlak ahli waris Wagimin (alm.) & Dasiyem.",
        "Kantor Pertanahan BPN Salatiga diperintahkan untuk segera mengaktifkan kembali berkas sporadis serta menerbitkan Sertifikat Hak Milik (SHM) atas nama Tergugat.",
        "Penggugat dihukum untuk membayar seluruh ongkos perkara yang timbul dalam sengketa ini secara penuh."
      ]
    },
    medium: {
      title: "Gugatan Dinyatakan Tidak Dapat Diterima (Niet Ontvankelijke Verklaard - NO) / Sengketa Saling Mengunci (Status Quo)",
      summary: "Kedua belah pihak sama-sama memiliki cela dalam bukti administrasi; Tergugat mandek administrasi pajaknya, sedangkan Penggugat membiarkan fisik tanah dikuasai 52 tahun tanpa teguran.",
      analysis: "Meskipun AJB 2026 rekayasa Tergugat ditolak hakim karena cacat kausa hukum, Penggugat juga dinilai bersalah karena membiarkan keluarga Wagimin & Dasiyem menduduki fisik 2.372 m² tanah Soka Tegal selama 52 tahun sejak 1974 tanpa somasi tert tertulis yang konsisten. Atas dasar asas kemanusiaan dan kehati-hatian, hakim menjatuhkan putusan NO karena ketidakjelasan batas ukur tanah fisik yang meluas, mengembalikan status tanah pada posisi pendaftaran sporadis ulang.",
      recommendations: [
        "Manfaatkan putusan sela NO ini untuk mendesak Penggugat melakukan pembagian porsi tanah Soka Tegal secara damai.",
        "Segera daftarkan pemutihan denda pajak SPPT atas nama Ngadimin ke Dispenda Salatiga.",
        "Gunakan jasa Kepala Desa Soka Tegal sebagai saksi netral pembatas wilayah."
      ]
    },
    weak: {
      title: "Gugatan Penggugat Dikabulkan Seluruhnya / Tergugat Diperintahkan Mengosongkan Lahan",
      summary: "Kekalahan mutlak bagi Tergugat akibat hancurnya kredibilitas pembelaan fisik demi menghindari kontribusi pajak negara selama setengah abad.",
      analysis: "Dengan rontoknya pembelaan yuridis formal, keengganan membayar pajak (hanya 2 kali dalam 52 tahun), serta terbongkarnya AJB 2026 sebagai aksi penyelundupan hukum di tengah sengketa pendaftaran tanah, Majelis Hakim PN Salatiga tidak menemukan celah sedikit pun untuk melindungi Tergugat. Penguasaan fisik tanpa alas hak tertulis selama puluhan tahun didefinisikan sebagai PMH murni berupa penyerobotan paksa atas tanah adat milik orang lain.",
      recommendations: [
        "Persiapkan draf memori banding ke Pengadilan Tinggi Jawa Tengah sebelum tenggat waktu 14 hari kedaluwarsa.",
        "Gugat PPAT yang menerbitkan AJB 2026 atas tuduhan malpraktik jabatan administrasi.",
        "Segera kosongkan tanaman atau struktur rumah tinggal di Desa Soka Tegal secara tertib guna menghindari tuntutan pidana Pasal 385 KUHP."
      ]
    }
  }
};
