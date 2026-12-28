// Data perkara. Simpan satu folder dengan Final Objection.html.
// kategori: populer, marvel, dc, kocak, dongeng, berat
// kunci: null = dua peran, 0 = hanya jaksa, 1 = hanya pengacara. sulit: true = tidak bisa asal menang
// bukti: [nama, pihak (0 jaksa, 1 pembela), cacat]. Harus ada satu bukti jaksa yang cacat.
// saksi: [nama, peran, pihak, topik, motif]
window.KASUS = [
  {
    "kategori": [
      "dongeng"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Kancil dan Kebun yang Gundul",
      "terdakwa": "Si Kancil",
      "dakwaan": "Mencuri timun Pak Tani selama satu musim.",
      "bukti": [
        [
          "Jejak kaki di kebun",
          0,
          "Jejak itu berkuku belah, milik kambing."
        ],
        [
          "Sisa timun di sarang Kancil",
          0,
          ""
        ],
        [
          "Surat izin barter dari Bu Tani",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Pak Tani",
          "Pemilik kebun",
          0,
          "malam pencurian",
          "Ia berutang dan butuh ganti rugi besar."
        ],
        [
          "Buaya",
          "Tetangga sungai",
          1,
          "keberadaan Kancil",
          "Ia pernah ditipu Kancil dan takut ditipu lagi."
        ]
      ],
      "twist": "Pak Tani menjual panennya sendiri diam-diam, lalu menyalahkan Kancil.",
      "pasal": "Pencurian hasil kebun",
      "profil": "Kancil, terkenal cerdik. Reputasinya sudah menghukumnya duluan.",
      "kronologi": [
        "Panen mendekat.",
        "Timun hilang tiap malam.",
        "Kancil tertangkap dekat pagar."
      ],
      "keterangan": [
        "Saya lihat bayangan kecil berlari.",
        "Malam itu dia menyeberang di punggung saya."
      ],
      "uraianBukti": [
        "Cetakan jejak di tanah basah.",
        "Beberapa timun setengah dimakan.",
        "Catatan tukar timun dengan jasa jaga kebun."
      ],
      "pembelaan": "Saya cerdik, bukan berarti saya maling."
    },
    "en": {
      "judul": "The Mousedeer and the Bare Garden",
      "terdakwa": "Kancil the Mousedeer",
      "dakwaan": "Stealing the Farmer’s cucumbers all season.",
      "bukti": [
        [
          "Footprints in the garden",
          0,
          "The prints have split hooves: a goat’s."
        ],
        [
          "Cucumber scraps in Kancil’s den",
          0,
          ""
        ],
        [
          "Barter note from the Farmer’s wife",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Farmer",
          "Garden owner",
          0,
          "the night of the theft",
          "He is in debt and needs large compensation."
        ],
        [
          "Crocodile",
          "River neighbor",
          1,
          "where Kancil was",
          "He was tricked by Kancil before and fears it again."
        ]
      ],
      "twist": "The Farmer secretly sold his own harvest and blamed Kancil.",
      "pasal": "Crop theft",
      "profil": "Famously clever. His reputation has already convicted him.",
      "kronologi": [
        "Harvest nears.",
        "Cucumbers vanish nightly.",
        "Kancil is caught by the fence."
      ],
      "keterangan": [
        "I saw a small shadow run.",
        "That night he crossed on my back."
      ],
      "uraianBukti": [
        "Casts from wet soil.",
        "Half-eaten cucumbers.",
        "Note trading cucumbers for guard duty."
      ],
      "pembelaan": "Clever does not mean thief."
    }
  },
  {
    "kategori": [
      "dongeng"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Air Mata Ibu di Dermaga",
      "terdakwa": "Malin Kundang",
      "dakwaan": "Menelantarkan dan mengusir ibu kandungnya.",
      "bukti": [
        [
          "Surat cerai nama keluarga",
          0,
          "Tanda tangannya dibuat setelah kapal karam."
        ],
        [
          "Kesaksian warga dermaga",
          0,
          ""
        ],
        [
          "Catatan kiriman uang tanpa nama",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Mande Rubayah",
          "Ibu Malin",
          0,
          "pertemuan di dermaga",
          "Ia ingin Malin pulang dan tinggal selamanya."
        ],
        [
          "Nakhoda Sutan",
          "Anak buah Malin",
          1,
          "uang kiriman",
          "Jabatannya bergantung pada nama baik Malin."
        ]
      ],
      "twist": "Malin mengirim uang bertahun-tahun, tetapi nakhoda menggelapkannya. Malin tetap membentak ibunya.",
      "pasal": "Penelantaran orang tua",
      "profil": "Saudagar kaya yang malu pada asal-usulnya.",
      "kronologi": [
        "Malin merantau.",
        "Ia pulang dengan kapal mewah.",
        "Ibunya diusir di depan umum."
      ],
      "keterangan": [
        "Saya kenal bekas luka di lengannya.",
        "Uang itu saya terima untuk diantar."
      ],
      "uraianBukti": [
        "Surat penyangkalan berstempel.",
        "Cerita para pedagang.",
        "Buku kas tanpa nama pengirim."
      ],
      "pembelaan": "Saya tidak mengenali perempuan itu saat itu."
    },
    "en": {
      "judul": "A Mother’s Tears at the Harbor",
      "terdakwa": "Malin Kundang",
      "dakwaan": "Abandoning and driving away his own mother.",
      "bukti": [
        [
          "Letter renouncing the family name",
          0,
          "It was signed after the ship had sunk."
        ],
        [
          "Harbor witnesses’ account",
          0,
          ""
        ],
        [
          "Record of unnamed money transfers",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Mande Rubayah",
          "Malin’s mother",
          0,
          "the meeting at the harbor",
          "She wants Malin home for good."
        ],
        [
          "Captain Sutan",
          "Malin’s crewman",
          1,
          "the money sent home",
          "His job depends on Malin’s good name."
        ]
      ],
      "twist": "Malin sent money for years but the captain pocketed it. Malin still shouted at his mother.",
      "pasal": "Neglect of a parent",
      "profil": "A rich merchant ashamed of where he came from.",
      "kronologi": [
        "Malin leaves home.",
        "He returns on a grand ship.",
        "His mother is driven off in public."
      ],
      "keterangan": [
        "I know the scar on his arm.",
        "I received that money to deliver it."
      ],
      "uraianBukti": [
        "Stamped letter of denial.",
        "The traders’ story.",
        "Cash book with no sender."
      ],
      "pembelaan": "I did not recognize her then."
    }
  },
  {
    "kategori": [
      "dongeng"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Perahu Terbalik Sebelum Fajar",
      "terdakwa": "Sangkuriang",
      "dakwaan": "Menendang perahu raksasa hingga merusak lembah desa.",
      "bukti": [
        [
          "Jejak tendangan di lambung",
          0,
          "Ukurannya tidak cocok dengan kaki manusia."
        ],
        [
          "Teriakan yang didengar warga",
          0,
          ""
        ],
        [
          "Perjanjian selesai sebelum fajar",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Kepala Jin",
          "Mandor pekerja",
          0,
          "malam pembuatan perahu",
          "Upahnya belum dibayar."
        ],
        [
          "Dayang Sumbi",
          "Pemberi syarat",
          1,
          "cahaya fajar",
          "Ia sengaja ingin syarat itu gagal."
        ]
      ],
      "twist": "Fajar itu palsu: kain dibentangkan agar ayam berkokok sebelum waktunya.",
      "pasal": "Perusakan lingkungan",
      "profil": "Pemuda sakti yang mudah marah.",
      "kronologi": [
        "Syarat diucapkan.",
        "Perahu hampir jadi.",
        "Fajar datang terlalu cepat."
      ],
      "keterangan": [
        "Dia mengamuk di depan kami.",
        "Saya hanya menenun kain."
      ],
      "uraianBukti": [
        "Bekas cekungan besar di kayu.",
        "Catatan warga tentang amarahnya.",
        "Syarat lisan dengan batas waktu fajar."
      ],
      "pembelaan": "Saya ditipu, lalu saya kehilangan akal."
    },
    "en": {
      "judul": "The Boat Overturned Before Dawn",
      "terdakwa": "Sangkuriang",
      "dakwaan": "Kicking a giant boat and wrecking the village valley.",
      "bukti": [
        [
          "Kick mark on the hull",
          0,
          "Its size matches no human foot."
        ],
        [
          "Shouting heard by villagers",
          0,
          ""
        ],
        [
          "Agreement to finish before dawn",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Chief Spirit",
          "Work foreman",
          0,
          "the night the boat was built",
          "His wages are unpaid."
        ],
        [
          "Dayang Sumbi",
          "Who set the condition",
          1,
          "the dawn light",
          "She wanted the condition to fail."
        ]
      ],
      "twist": "The dawn was fake: cloth was spread so roosters crowed early.",
      "pasal": "Environmental destruction",
      "profil": "A gifted young man with a short temper.",
      "kronologi": [
        "The condition is set.",
        "The boat is nearly done.",
        "Dawn comes too soon."
      ],
      "keterangan": [
        "He raged in front of us.",
        "I was only weaving cloth."
      ],
      "uraianBukti": [
        "A large dent in the wood.",
        "Villagers’ notes on his anger.",
        "A spoken deal with a dawn deadline."
      ],
      "pembelaan": "I was tricked, then I lost my head."
    }
  },
  {
    "kategori": [
      "dongeng"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Labu Emas yang Diperebutkan",
      "terdakwa": "Bawang Merah",
      "dakwaan": "Merampas warisan dan menyiksa Bawang Putih.",
      "bukti": [
        [
          "Surat wasiat ayah",
          0,
          "Tintanya lebih baru daripada tanggal surat."
        ],
        [
          "Perhiasan di kamar terdakwa",
          0,
          ""
        ],
        [
          "Daftar pekerjaan rumah bersama",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Bawang Putih",
          "Saudari tiri",
          0,
          "perlakuan di rumah",
          "Ia akan menerima seluruh warisan jika menang."
        ],
        [
          "Ibu Tiri",
          "Ibu terdakwa",
          1,
          "isi labu",
          "Ia sendiri yang menguasai kunci lemari."
        ]
      ],
      "twist": "Ibu Tiri yang memalsukan wasiat dan menyembunyikan perhiasan.",
      "pasal": "Penggelapan warisan dan kekerasan dalam rumah",
      "profil": "Anak yang sudah dicap jahat oleh seluruh kampung.",
      "kronologi": [
        "Ayah wafat.",
        "Labu dibelah.",
        "Perhiasan ditemukan."
      ],
      "keterangan": [
        "Saya disuruh mencuci sampai malam.",
        "Anak saya tidak tahu apa isi lemari."
      ],
      "uraianBukti": [
        "Wasiat yang memihak satu anak.",
        "Kalung dan gelang di peti.",
        "Jadwal kerja tertulis."
      ],
      "pembelaan": "Saya memang iri. Saya tidak memalsukan apa pun."
    },
    "en": {
      "judul": "The Golden Pumpkin Feud",
      "terdakwa": "Bawang Merah",
      "dakwaan": "Seizing an inheritance and abusing Bawang Putih.",
      "bukti": [
        [
          "Father’s will",
          0,
          "The ink is newer than the date."
        ],
        [
          "Jewels in the accused’s room",
          0,
          ""
        ],
        [
          "Shared chore list",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Bawang Putih",
          "Stepsister",
          0,
          "treatment at home",
          "She gets the whole inheritance if she wins."
        ],
        [
          "Stepmother",
          "Mother of the accused",
          1,
          "what was in the pumpkin",
          "She alone holds the cupboard key."
        ]
      ],
      "twist": "The stepmother forged the will and hid the jewels.",
      "pasal": "Inheritance fraud and abuse at home",
      "profil": "A girl the whole village already calls wicked.",
      "kronologi": [
        "The father dies.",
        "The pumpkin is split.",
        "Jewels are found."
      ],
      "keterangan": [
        "I was made to wash until night.",
        "My daughter never knew what was locked away."
      ],
      "uraianBukti": [
        "A will favoring one child.",
        "Necklace and bracelets in a chest.",
        "A written work schedule."
      ],
      "pembelaan": "I was jealous. I forged nothing."
    }
  },
  {
    "kategori": [
      "kocak"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Menggugat Santa: Kado yang Tak Pernah Datang",
      "terdakwa": "Santa Claus",
      "dakwaan": "Tidak mengantar hadiah Natal kepada Dito, padahal ia anak baik.",
      "bukti": [
        [
          "Daftar anak nakal",
          0,
          "Nama Dito ditulis dengan tinta berbeda, ditambahkan belakangan."
        ],
        [
          "Kaus kaki kosong milik Dito",
          0,
          ""
        ],
        [
          "Catatan rute kereta rusa",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Dito",
          "Klien, 9 tahun",
          0,
          "malam Natal",
          "Ia sempat menyembunyikan rapor merahnya."
        ],
        [
          "Peri Jingle",
          "Kepala gudang hadiah",
          1,
          "pengiriman kado",
          "Ia takut ketahuan salah kemas."
        ]
      ],
      "twist": "Kado Dito tertukar di gudang oleh Peri Jingle, yang lalu menambahkan namanya ke daftar nakal.",
      "pasal": "Ingkar janji hadiah",
      "profil": "Kakek berjanggut yang katanya tahu siapa anak baik.",
      "kronologi": [
        "Dito mengirim surat.",
        "Malam Natal tiba.",
        "Pagi hari kaus kaki kosong."
      ],
      "keterangan": [
        "Aku sudah tidur cepat dan minum susuku.",
        "Semua kado keluar sesuai label."
      ],
      "uraianBukti": [
        "Daftar resmi Kutub Utara.",
        "Foto kaus kaki pagi hari.",
        "Rute menunjukkan rumah Dito dilewati dan disinggahi."
      ],
      "pembelaan": "Ho ho... saya tidak pernah melewatkan anak baik."
    },
    "en": {
      "judul": "Suing Santa: The Present That Never Came",
      "terdakwa": "Santa Claus",
      "dakwaan": "Failing to deliver a Christmas present to Dito, a good child.",
      "bukti": [
        [
          "The naughty list",
          0,
          "Dito’s name is in a different ink, added later."
        ],
        [
          "Dito’s empty stocking",
          0,
          ""
        ],
        [
          "Sleigh route log",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Dito",
          "Client, age 9",
          0,
          "Christmas Eve",
          "He had hidden his bad report card."
        ],
        [
          "Jingle the Elf",
          "Gift warehouse chief",
          1,
          "the gift delivery",
          "She fears her packing mistake will surface."
        ]
      ],
      "twist": "Jingle mixed up the gift, then added Dito to the naughty list.",
      "pasal": "Broken gift promise",
      "profil": "A bearded old man said to know who is good.",
      "kronologi": [
        "Dito sends a letter.",
        "Christmas Eve arrives.",
        "The stocking is empty."
      ],
      "keterangan": [
        "I slept early and drank my milk.",
        "Every gift left as labeled."
      ],
      "uraianBukti": [
        "Official North Pole list.",
        "Morning photo of the stocking.",
        "The route shows a stop at Dito’s house."
      ],
      "pembelaan": "Ho ho... I never skip a good child."
    }
  },
  {
    "kategori": [
      "dongeng"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Kalung Ratu yang Lenyap",
      "terdakwa": "Arsène Lupin",
      "dakwaan": "Mencuri kalung permata dari brankas bangsawan.",
      "bukti": [
        [
          "Kartu nama bertuliskan Lupin",
          0,
          "Kertasnya dari percetakan yang belum buka saat kejadian."
        ],
        [
          "Alat pembuka brankas",
          0,
          ""
        ],
        [
          "Karcis opera",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Inspektur Ganimard",
          "Polisi",
          0,
          "jejak pencuri",
          "Kariernya bergantung pada menangkap Lupin."
        ],
        [
          "Countess",
          "Pemilik kalung",
          1,
          "malam hilangnya kalung",
          "Kalungnya diasuransikan sangat mahal."
        ]
      ],
      "twist": "Countess menjual kalung aslinya lebih dulu, lalu meninggalkan kartu nama palsu.",
      "pasal": "Pencurian dengan pemberatan",
      "profil": "Pencuri ulung. Kali ini ia bersumpah tidak terlibat.",
      "kronologi": [
        "20.00 opera dimulai.",
        "22.00 brankas kosong.",
        "Esoknya kartu ditemukan."
      ],
      "keterangan": [
        "Ini gaya dia.",
        "Saya menyimpannya sendiri."
      ],
      "uraianBukti": [
        "Kartu di dalam brankas.",
        "Perkakas di gang belakang.",
        "Potongan karcis baris depan."
      ],
      "pembelaan": "Kalau saya pelakunya, kalian tidak akan menemukan kartu."
    },
    "en": {
      "judul": "The Vanished Queen’s Necklace",
      "terdakwa": "Arsène Lupin",
      "dakwaan": "Stealing a jeweled necklace from a noble’s safe.",
      "bukti": [
        [
          "Calling card signed Lupin",
          0,
          "The paper is from a printer not yet open that night."
        ],
        [
          "Safe-cracking tools",
          0,
          ""
        ],
        [
          "Opera ticket",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Inspector Ganimard",
          "Police",
          0,
          "the thief’s traces",
          "His career rests on catching Lupin."
        ],
        [
          "Countess",
          "Owner of the necklace",
          1,
          "the night it vanished",
          "It was insured for a fortune."
        ]
      ],
      "twist": "The Countess sold the real necklace earlier and left a fake card.",
      "pasal": "Aggravated theft",
      "profil": "A master thief who swears he had no part this time.",
      "kronologi": [
        "20:00 the opera starts.",
        "22:00 the safe is empty.",
        "Next day the card is found."
      ],
      "keterangan": [
        "This is his style.",
        "I locked it away myself."
      ],
      "uraianBukti": [
        "A card inside the safe.",
        "Tools in the back alley.",
        "A front-row ticket stub."
      ],
      "pembelaan": "Had it been me, you would find no card."
    }
  },
  {
    "kategori": [
      "populer"
    ],
    "kunci": 0,
    "sulit": true,
    "id": {
      "judul": "Misi Mustahil: Rakyat melawan Adolf Hitler",
      "terdakwa": "Adolf Hitler",
      "dakwaan": "Merencanakan dan melancarkan perang agresi terhadap Polandia, 1939.",
      "bukti": [
        [
          "Memorandum Hossbach, 1937",
          0,
          ""
        ],
        [
          "Pidato kepada para jenderal, 22 Agustus 1939",
          0,
          ""
        ],
        [
          "Siaran radio: Polandia menyerang pemancar Gleiwitz",
          1,
          "Serangan itu direkayasa SS sebagai dalih invasi."
        ],
        [
          "Rencana perang “Fall Weiss”, April 1939",
          0,
          ""
        ],
        [
          "Protokol rahasia dengan Uni Soviet, 23 Agustus 1939",
          0,
          ""
        ]
      ],
      "saksi": [
        [
          "Alfred Naujocks",
          "Perwira SD",
          0,
          "insiden Gleiwitz",
          "Ia berkepentingan mengecilkan tanggung jawabnya sendiri."
        ],
        [
          "Karl Brenner (fiktif)",
          "Penyiar radio negara",
          1,
          "siaran 1 September",
          "Ia membaca naskah yang disiapkan sebelum kejadian."
        ]
      ],
      "twist": "Perang sudah direncanakan dan insiden perbatasan direkayasa. Dalam sejarah, Hitler mati April 1945 dan tidak pernah diadili.",
      "pasal": "Piagam London 1945, pasal 6(a): kejahatan terhadap perdamaian",
      "profil": "Kepala negara Jerman 1933 sampai 1945. Persidangan ini rekaan.",
      "kronologi": [
        "Nov 1937: tujuan perang dipaparkan kepada panglima.",
        "22 Agu 1939: para jenderal diminta bersiap.",
        "31 Agu: serangan palsu di Gleiwitz.",
        "1 Sep: Polandia diserbu."
      ],
      "keterangan": [
        "Saya memimpin serangan ke pemancar atas perintah.",
        "Saya mengumumkan naskah yang diberikan kepada saya."
      ],
      "uraianBukti": [
        "Catatan rapat tentang perluasan wilayah dengan kekuatan.",
        "Catatan pidato kepada panglima militer.",
        "Siaran resmi yang menyalahkan Polandia.",
        "Arahan untuk menyiapkan serangan ke Polandia.",
        "Pembagian rahasia wilayah Polandia."
      ],
      "pembelaan": "Jerman hanya membalas serangan."
    },
    "en": {
      "judul": "Impossible Mission: The People v. Adolf Hitler",
      "terdakwa": "Adolf Hitler",
      "dakwaan": "Planning and waging a war of aggression against Poland, 1939.",
      "bukti": [
        [
          "Hossbach memorandum, 1937",
          0,
          ""
        ],
        [
          "Speech to the generals, 22 August 1939",
          0,
          ""
        ],
        [
          "Radio report: Poland attacked Gleiwitz station",
          1,
          "The SS staged the attack as a pretext for invasion."
        ],
        [
          "War plan “Case White”, April 1939",
          0,
          ""
        ],
        [
          "Secret protocol with the USSR, 23 August 1939",
          0,
          ""
        ]
      ],
      "saksi": [
        [
          "Alfred Naujocks",
          "SD officer",
          0,
          "the Gleiwitz incident",
          "He has reason to shrink his own responsibility."
        ],
        [
          "Karl Brenner (fictional)",
          "State radio announcer",
          1,
          "the 1 September broadcast",
          "He read a script prepared before the event."
        ]
      ],
      "twist": "The war was planned in advance and the border incident was staged. In history Hitler died in April 1945 and was never tried.",
      "pasal": "London Charter 1945, article 6(a): crimes against peace",
      "profil": "Head of the German state from 1933 to 1945. This trial is imagined.",
      "kronologi": [
        "Nov 1937: war aims set out to commanders.",
        "22 Aug 1939: generals told to prepare.",
        "31 Aug: staged raid at Gleiwitz.",
        "1 Sep: Poland is invaded."
      ],
      "keterangan": [
        "I led the raid on the station under orders.",
        "I announced what I was handed."
      ],
      "uraianBukti": [
        "Record of a conference on expansion by force.",
        "Notes of the address to military commanders.",
        "Official broadcast blaming Poland.",
        "Directive to prepare an attack on Poland.",
        "Secret division of Poland into spheres."
      ],
      "pembelaan": "Germany only answered an attack."
    }
  },
  {
    "kategori": [
      "berat"
    ],
    "kunci": 0,
    "sulit": false,
    "id": {
      "judul": "Laba-laba dari London",
      "terdakwa": "Profesor Moriarty",
      "dakwaan": "Mengendalikan jaringan pencurian brankas bank.",
      "bukti": [
        [
          "Telegram bersandi",
          0,
          ""
        ],
        [
          "Buku kas pembayaran",
          0,
          ""
        ],
        [
          "Daftar hadir kuliah",
          1,
          "Tanda tangannya dijiplak dari daftar lama."
        ]
      ],
      "saksi": [
        [
          "Inspektur Lestrade",
          "Polisi",
          0,
          "pembobolan brankas",
          "Ia butuh tangkapan besar."
        ],
        [
          "Kolonel Moran",
          "Teman terdakwa",
          1,
          "malam pencurian",
          "Ia dibayar dari buku kas yang sama."
        ]
      ],
      "twist": "Moriarty tidak pernah ada di ruang kuliah malam itu.",
      "pasal": "Permufakatan pencurian",
      "profil": "Profesor matematika tanpa catatan pidana.",
      "kronologi": [
        "Jumat: telegram dikirim.",
        "Sabtu malam: brankas dikuras.",
        "Senin: pembayaran dibagikan."
      ],
      "keterangan": [
        "Kami menemukan terowongan pada hari Minggu.",
        "Ia sedang mengajar. Saya melihatnya."
      ],
      "uraianBukti": [
        "Telegram dengan sandi angka.",
        "Inisial dan jumlah uang.",
        "Daftar yang menempatkannya di kuliah."
      ],
      "pembelaan": "Saya hanya mengajar matematika."
    },
    "en": {
      "judul": "The Spider of London",
      "terdakwa": "Professor Moriarty",
      "dakwaan": "Directing a criminal network behind a bank vault robbery.",
      "bukti": [
        [
          "Coded telegram",
          0,
          ""
        ],
        [
          "Ledger of payments",
          0,
          ""
        ],
        [
          "Lecture attendance sheet",
          1,
          "The signature was traced from an older sheet."
        ]
      ],
      "saksi": [
        [
          "Inspector Lestrade",
          "Police inspector",
          0,
          "the vault robbery",
          "He needs a famous arrest."
        ],
        [
          "Colonel Moran",
          "Friend of the accused",
          1,
          "the night of the robbery",
          "He was paid from the same ledger."
        ]
      ],
      "twist": "Moriarty was never in the lecture hall that night.",
      "pasal": "Conspiracy to rob",
      "profil": "A mathematics professor with no record.",
      "kronologi": [
        "Friday: telegram sent.",
        "Saturday night: vault emptied.",
        "Monday: payments made."
      ],
      "keterangan": [
        "We found the tunnel on Sunday.",
        "He was lecturing. I saw him."
      ],
      "uraianBukti": [
        "A telegram in number cipher.",
        "Initials and sums.",
        "Sheet placing him at a lecture."
      ],
      "pembelaan": "I teach mathematics."
    }
  },
  {
    "kategori": [
      "populer"
    ],
    "kunci": 1,
    "sulit": false,
    "id": {
      "judul": "Pembelaan untuk Pangeran Kegelapan",
      "terdakwa": "Count Dracula",
      "dakwaan": "Menyerang tamu di kastilnya.",
      "bukti": [
        [
          "Kajian lukisan tanpa pantulan",
          0,
          ""
        ],
        [
          "Buku harian tamu",
          0,
          "Sebagian halaman ditambahkan dengan tinta lain setelah penyelamatan."
        ],
        [
          "Tanda terima kiriman malam",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Van Helsing",
          "Pemburu",
          0,
          "luka korban",
          "Ia menjual perlengkapan antivampir."
        ],
        [
          "Renfield",
          "Pelayan",
          1,
          "malam kejadian",
          "Ia mau berkata apa saja demi imbalan."
        ]
      ],
      "twist": "Luka itu berasal dari alat bedah di tas Van Helsing.",
      "pasal": "Penganiayaan",
      "profil": "Bangsawan penyendiri. Semua orang sudah yakin ia pelakunya.",
      "kronologi": [
        "Malam 1: tamu datang.",
        "Malam 3: luka ditemukan.",
        "Malam 5: tamu kabur."
      ],
      "keterangan": [
        "Dua tusukan dengan jarak rapi.",
        "Tuan sedang menerima kiriman."
      ],
      "uraianBukti": [
        "Catatan sarjana tentang cermin.",
        "Cerita si tamu.",
        "Tanda terima bertanda tengah malam."
      ],
      "pembelaan": "Menjadi aneh bukan kejahatan."
    },
    "en": {
      "judul": "In Defense of the Prince of Darkness",
      "terdakwa": "Count Dracula",
      "dakwaan": "Attacking a guest at his castle.",
      "bukti": [
        [
          "Portrait with no reflection study",
          0,
          ""
        ],
        [
          "Guest diary",
          0,
          "Pages were added in different ink after rescue."
        ],
        [
          "Night delivery receipts",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Van Helsing",
          "Hunter",
          0,
          "the wounds",
          "He sells anti-vampire equipment."
        ],
        [
          "Renfield",
          "Servant",
          1,
          "the night in question",
          "He will say anything for a reward."
        ]
      ],
      "twist": "The wounds came from a surgical tool in Van Helsing’s bag.",
      "pasal": "Assault",
      "profil": "A reclusive count. Everyone already believes he did it.",
      "kronologi": [
        "Night 1: the guest arrives.",
        "Night 3: wounds found.",
        "Night 5: the guest escapes."
      ],
      "keterangan": [
        "Two punctures, evenly spaced.",
        "The master was receiving a delivery."
      ],
      "uraianBukti": [
        "A scholar’s note on mirrors.",
        "The guest’s account.",
        "Signed receipts timed at midnight."
      ],
      "pembelaan": "Being strange is not a crime."
    }
  },
  {
    "kategori": [
      "populer"
    ],
    "kunci": 1,
    "sulit": false,
    "id": {
      "judul": "Monster di Balik Kobaran Api",
      "terdakwa": "Makhluk Frankenstein",
      "dakwaan": "Membakar lumbung desa.",
      "bukti": [
        [
          "Jejak kaki raksasa",
          0,
          "Jejak diukur setelah lokasi terinjak kerumunan."
        ],
        [
          "Obor di dekat lokasi",
          0,
          ""
        ],
        [
          "Surat kesaksian tetangga buta",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Kepala desa",
          "Kepala desa",
          0,
          "kebakaran",
          "Lumbungnya diasuransikan mahal."
        ],
        [
          "Pak De Lacey",
          "Tetangga tunanetra",
          1,
          "keberadaan Makhluk",
          "Ia kesepian dan takut kehilangan satu-satunya tamu."
        ]
      ],
      "twist": "Kepala desa membakar lumbung demi asuransi.",
      "pasal": "Pembakaran",
      "profil": "Tanpa nama, tanpa surat, tanpa teman di desa.",
      "kronologi": [
        "Senja: Makhluk terlihat.",
        "Tengah malam: lumbung terbakar.",
        "Subuh: massa berkumpul."
      ],
      "keterangan": [
        "Saya melihat sosok besar dekat api.",
        "Ia duduk bersama saya sampai subuh."
      ],
      "uraianBukti": [
        "Cetakan jejak besar.",
        "Obor hangus.",
        "Surat yang didiktekan."
      ],
      "pembelaan": "Saya takut api."
    },
    "en": {
      "judul": "The Monster and the Burning Barn",
      "terdakwa": "Frankenstein’s Creature",
      "dakwaan": "Burning down a village barn.",
      "bukti": [
        [
          "Giant footprints",
          0,
          "The prints were measured after the crowd trampled the site."
        ],
        [
          "Torch found nearby",
          0,
          ""
        ],
        [
          "Blind man’s testimony letter",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Village mayor",
          "Mayor",
          0,
          "the fire",
          "His barn was heavily insured."
        ],
        [
          "Old De Lacey",
          "Blind neighbor",
          1,
          "where the Creature was",
          "He is lonely and fears losing his only visitor."
        ]
      ],
      "twist": "The mayor set the fire for the insurance.",
      "pasal": "Arson",
      "profil": "Has no name, no papers and no friends in town.",
      "kronologi": [
        "Dusk: the Creature is seen.",
        "Midnight: the barn burns.",
        "Dawn: a mob gathers."
      ],
      "keterangan": [
        "I saw a huge shape by the flames.",
        "He sat with me until dawn."
      ],
      "uraianBukti": [
        "Casts of large prints.",
        "A burnt torch.",
        "A dictated letter."
      ],
      "pembelaan": "Fire frightens me."
    }
  },
  {
    "kategori": [
      "berat"
    ],
    "kunci": 1,
    "sulit": false,
    "id": {
      "judul": "Stempel Sang Tiran",
      "terdakwa": "Marsekal Varro Kesh (fiktif)",
      "dakwaan": "Memerintahkan pembakaran lumbung hingga satu provinsi kelaparan.",
      "bukti": [
        [
          "Surat perintah pembakaran",
          0,
          "Stempelnya baru diganti sebulan setelah tanggal surat."
        ],
        [
          "Foto satelit kebakaran",
          0,
          ""
        ],
        [
          "Buku harian ajudan",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Kolonel Dray",
          "Wakil",
          0,
          "perintah itu",
          "Ia berkuasa jika Marsekal jatuh."
        ],
        [
          "Mina Orel",
          "Juru tulis istana",
          1,
          "pemegang stempel",
          "Ia takut kepada Marsekal dan Dray."
        ]
      ],
      "twist": "Dray memalsukan perintah itu. Marsekal punya kejahatan lain, tetapi bukan yang ini.",
      "pasal": "Pembiaran kelaparan secara sengaja",
      "profil": "Penguasa yang dibenci. Seluruh negeri ingin ia dihukum.",
      "kronologi": [
        "Panen selesai.",
        "Lumbung terbakar.",
        "Kelaparan menyusul."
      ],
      "keterangan": [
        "Marsekal yang memberi perintah.",
        "Stempel keluar dari mejanya minggu itu."
      ],
      "uraianBukti": [
        "Perintah berstempel negara.",
        "Citra lumbung terbakar.",
        "Catatan harian istana."
      ],
      "pembelaan": "Saya banyak bersalah. Tapi bukan ini."
    },
    "en": {
      "judul": "The Seal of the Hated Tyrant",
      "terdakwa": "Marshal Varro Kesh (fictional)",
      "dakwaan": "Ordering the grain stores burned, starving a province.",
      "bukti": [
        [
          "Signed burning order",
          0,
          "The seal was changed a month after the order’s date."
        ],
        [
          "Satellite photo of the fire",
          0,
          ""
        ],
        [
          "Aide’s diary",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Colonel Dray",
          "Deputy",
          0,
          "the order",
          "He takes power if the Marshal falls."
        ],
        [
          "Mina Orel",
          "Palace clerk",
          1,
          "who held the seal",
          "She fears both the Marshal and Dray."
        ]
      ],
      "twist": "Dray forged the order. The Marshal has other crimes, but not this one.",
      "pasal": "Deliberate starvation",
      "profil": "A hated ruler. The whole country wants him convicted of this.",
      "kronologi": [
        "Harvest ends.",
        "The stores burn.",
        "Famine follows."
      ],
      "keterangan": [
        "The Marshal gave the word.",
        "The seal left his desk that week."
      ],
      "uraianBukti": [
        "Order bearing the state seal.",
        "Image of the burning stores.",
        "Daily notes from the palace."
      ],
      "pembelaan": "I have done things. Not this."
    }
  },
  {
    "kategori": [
      "kocak"
    ],
    "kunci": 1,
    "sulit": false,
    "id": {
      "judul": "Sumpah Penunggu Tikungan",
      "terdakwa": "Mbah Penunggu Tikungan",
      "dakwaan": "Menyebabkan rentetan kecelakaan di tikungan desa.",
      "bukti": [
        [
          "Catatan kecelakaan polisi",
          0,
          ""
        ],
        [
          "Rekaman dashcam bayangan putih",
          0,
          "Bayangan itu karung plastik yang tersangkut di tiang rambu."
        ],
        [
          "Surat permohonan perbaikan jalan",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Pak Jarwo",
          "Ketua RT",
          0,
          "sesajen dan penampakan",
          "Ia mengelola kotak sumbangan tolak bala di tikungan."
        ],
        [
          "Mbak Sri",
          "Pemilik warung kopi",
          1,
          "malam kecelakaan",
          "Warungnya ramai sejak tikungan itu disebut angker."
        ]
      ],
      "twist": "Lampu jalan mati dan aspal berlubang: dana perbaikannya dialihkan.",
      "pasal": "Membahayakan pengguna jalan",
      "profil": "Warga tak kasatmata yang disalahkan setiap ada kecelakaan. Belum pernah sekali pun dimintai keterangan.",
      "kronologi": [
        "Januari: lampu jalan mati.",
        "Maret: perbaikan diajukan.",
        "April: kecelakaan ketiga."
      ],
      "keterangan": [
        "Setiap kecelakaan selalu ada bau melati.",
        "Pengendaranya ngebut dan jalannya gelap gulita."
      ],
      "uraianBukti": [
        "Waktu dan lokasi tiga kecelakaan.",
        "Rekaman malam yang buram.",
        "Surat soal lampu dan lubang yang tak dibalas."
      ],
      "pembelaan": "Saya cuma duduk di pohon beringin. Rem saja saya tidak punya."
    },
    "en": {
      "judul": "The Unseen Suspect of Dead Man’s Bend",
      "terdakwa": "Mbah Tikungan, the bend spirit",
      "dakwaan": "Causing a string of crashes at the village bend.",
      "bukti": [
        [
          "Police crash log",
          0,
          ""
        ],
        [
          "Dashcam of a white shadow",
          0,
          "The shadow is a plastic sack snagged on a signpost."
        ],
        [
          "Road repair request letter",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Pak Jarwo",
          "Neighborhood head",
          0,
          "offerings and sightings",
          "He manages the ward-off donation box at the bend."
        ],
        [
          "Sri",
          "Coffee stall owner",
          1,
          "the night of the crash",
          "Her stall got busy once the bend was called haunted."
        ]
      ],
      "twist": "The street lamp was dead and the road potholed: the repair money had been diverted.",
      "pasal": "Endangering road users",
      "profil": "An unseen resident blamed for every crash. Never once asked for a statement.",
      "kronologi": [
        "January: the street lamp dies.",
        "March: repair requested.",
        "April: the third crash."
      ],
      "keterangan": [
        "Every crash, someone smells frangipani.",
        "The rider was speeding and the road was pitch dark."
      ],
      "uraianBukti": [
        "Times and places of three crashes.",
        "Blurry night footage.",
        "Unanswered letter about the lamp and potholes."
      ],
      "pembelaan": "I just sit in the banyan tree. I do not even own a brake."
    }
  },
  {
    "kategori": [
      "populer",
      "berat"
    ],
    "kunci": 0,
    "sulit": false,
    "id": {
      "judul": "Rakyat Distrik Melawan President Snow",
      "terdakwa": "President Snow",
      "dakwaan": "Mengalihkan bantuan pangan distrik untuk pesta di Capitol.",
      "bukti": [
        [
          "Surat perintah pengalihan bantuan",
          0,
          "Stempelnya diganti setelah tanggal surat."
        ],
        [
          "Tagihan pasokan pesta",
          0,
          ""
        ],
        [
          "Notulen panitia bantuan",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Katniss Everdeen",
          "Warga Distrik 12",
          0,
          "bantuan yang hilang",
          "Ia ingin Snow jatuh."
        ],
        [
          "Effie Trinket",
          "Pendamping dari Capitol",
          1,
          "pesta itu",
          "Jabatannya bergantung pada Capitol."
        ]
      ],
      "twist": "Snow memerintahkan pengalihan lalu menyuruh surat distempel ulang untuk menyalahkan ajudan.",
      "pasal": "Penyalahgunaan kekuasaan",
      "profil": "Penguasa Panem, selalu membawa mawar putih.",
      "kronologi": [
        "Bantuan dijanjikan.",
        "Kereta tiba kosong.",
        "Capitol berpesta."
      ],
      "keterangan": [
        "Distrik kami tidak menerima apa pun.",
        "Saya hanya melihat daftar menu."
      ],
      "uraianBukti": [
        "Perintah yang memindahkan bantuan.",
        "Pembayaran untuk pesta.",
        "Notulen soal pengiriman bantuan."
      ],
      "pembelaan": "Ketertiban ada harganya."
    },
    "en": {
      "judul": "The Districts v. President Snow",
      "terdakwa": "President Snow",
      "dakwaan": "Diverting district food aid to a Capitol feast.",
      "bukti": [
        [
          "Aid transfer order",
          0,
          "The seal was changed after the date on the order."
        ],
        [
          "Feast supply invoices",
          0,
          ""
        ],
        [
          "Aid committee minutes",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Katniss Everdeen",
          "District 12 resident",
          0,
          "the missing aid",
          "She wants to see him fall."
        ],
        [
          "Effie Trinket",
          "Capitol escort",
          1,
          "the feast",
          "Her position depends on the Capitol."
        ]
      ],
      "twist": "Snow ordered the diversion and had the order resealed to blame an aide.",
      "pasal": "Abuse of power",
      "profil": "The ruler of Panem, always with a white rose.",
      "kronologi": [
        "Aid is promised.",
        "Trains arrive empty.",
        "The Capitol feasts."
      ],
      "keterangan": [
        "Our district got nothing.",
        "I only saw the menu."
      ],
      "uraianBukti": [
        "An order moving the aid.",
        "Payments for the feast.",
        "Minutes about aid delivery."
      ],
      "pembelaan": "Order has its price."
    }
  },
  {
    "kategori": [
      "populer"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Menuntut Big Brother",
      "terdakwa": "Big Brother",
      "dakwaan": "Mengintai Winston di rumahnya sendiri tanpa izin.",
      "bukti": [
        [
          "Poster mata yang mengawasi",
          0,
          "Poster itu dipasang warga, tanpa perintah resmi."
        ],
        [
          "Rekaman layar pemantau",
          0,
          ""
        ],
        [
          "Aturan keamanan negara",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Winston",
          "Pegawai arsip",
          0,
          "layar di kamarnya",
          "Ia menyimpan buku harian terlarang."
        ],
        [
          "O’Brien",
          "Pejabat Partai",
          1,
          "perintah pengawasan",
          "Ia sendiri yang memegang kendali layar."
        ]
      ],
      "twist": "O’Brien mengoperasikan pengawasan atas nama pemimpin yang mungkin tidak pernah ada.",
      "pasal": "Pelanggaran privasi",
      "profil": "Wajahnya ada di mana-mana, orangnya tidak pernah terlihat.",
      "kronologi": [
        "Layar dipasang.",
        "Winston mulai menulis.",
        "Ia ditangkap."
      ],
      "keterangan": [
        "Layar itu tidak bisa dimatikan.",
        "Semua demi keamanan."
      ],
      "uraianBukti": [
        "Foto poster di lorong.",
        "Rekaman kamar pribadi.",
        "Lembar peraturan."
      ],
      "pembelaan": "Aku mengawasimu demi kebaikanmu."
    },
    "en": {
      "judul": "The People v. Big Brother",
      "terdakwa": "Big Brother",
      "dakwaan": "Spying on Winston in his own home without consent.",
      "bukti": [
        [
          "Poster of the watching eyes",
          0,
          "Residents put it up with no official order."
        ],
        [
          "Telescreen recordings",
          0,
          ""
        ],
        [
          "State security rules",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Winston",
          "Records clerk",
          0,
          "the screen in his room",
          "He keeps a forbidden diary."
        ],
        [
          "O’Brien",
          "Party official",
          1,
          "the surveillance order",
          "He controls the screens himself."
        ]
      ],
      "twist": "O’Brien ran the surveillance for a leader who may not exist.",
      "pasal": "Invasion of privacy",
      "profil": "His face is everywhere, the man is never seen.",
      "kronologi": [
        "The screen is installed.",
        "Winston starts writing.",
        "He is arrested."
      ],
      "keterangan": [
        "The screen cannot be switched off.",
        "It is all for safety."
      ],
      "uraianBukti": [
        "Photo of the hallway poster.",
        "Private room footage.",
        "A sheet of rules."
      ],
      "pembelaan": "I watch you for your own good."
    }
  },
  {
    "kategori": [
      "populer",
      "kocak"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Jerry Menggugat Tom",
      "terdakwa": "Tom",
      "dakwaan": "Merusak rumah dan mengganggu ketenangan Jerry.",
      "bukti": [
        [
          "Vas pecah dengan bekas cakar",
          0,
          "Vas itu sudah retak sejak minggu lalu."
        ],
        [
          "Perangkap keju di depan lubang",
          0,
          ""
        ],
        [
          "Surat tugas menjaga rumah",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Jerry",
          "Tikus penghuni",
          0,
          "kejar-kejaran",
          "Ia sering memancing keributan lebih dulu."
        ],
        [
          "Spike",
          "Anjing tetangga",
          1,
          "siang itu",
          "Ia punya dendam pada Tom."
        ]
      ],
      "twist": "Jerry yang memasang jebakan lebih dulu agar Tom disalahkan.",
      "pasal": "Perusakan dan gangguan ketenangan",
      "profil": "Kucing rumahan yang selalu kalah, tetapi selalu dituduh.",
      "kronologi": [
        "Keju hilang.",
        "Kejar-kejaran.",
        "Vas pecah."
      ],
      "keterangan": [
        "Dia mengejarku tanpa alasan!",
        "Aku dibangunkan oleh suara pecah."
      ],
      "uraianBukti": [
        "Potongan vas.",
        "Perangkap berisi keju.",
        "Catatan dari pemilik rumah."
      ],
      "pembelaan": "...(Tom hanya mengangkat papan: saya cuma bekerja.)"
    },
    "en": {
      "judul": "Jerry v. Tom",
      "terdakwa": "Tom",
      "dakwaan": "Wrecking the house and disturbing Jerry’s peace.",
      "bukti": [
        [
          "Broken vase with claw marks",
          0,
          "The vase had been cracked since last week."
        ],
        [
          "Cheese trap at the mouse hole",
          0,
          ""
        ],
        [
          "House-guarding instructions",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Jerry",
          "Resident mouse",
          0,
          "the chase",
          "He often starts the trouble."
        ],
        [
          "Spike",
          "Neighbor dog",
          1,
          "that afternoon",
          "He has a grudge against Tom."
        ]
      ],
      "twist": "Jerry set the trap first so Tom would be blamed.",
      "pasal": "Property damage and disturbance",
      "profil": "A house cat who always loses yet always gets blamed.",
      "kronologi": [
        "Cheese vanishes.",
        "A chase.",
        "The vase breaks."
      ],
      "keterangan": [
        "He chased me for no reason!",
        "A crash woke me."
      ],
      "uraianBukti": [
        "Vase pieces.",
        "A baited trap.",
        "A note from the owner."
      ],
      "pembelaan": "...(Tom holds up a sign: just doing my job.)"
    }
  },
  {
    "kategori": [
      "populer",
      "kocak"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Nobita Menuntut Doraemon",
      "terdakwa": "Doraemon",
      "dakwaan": "Meminjamkan alat ajaib yang membuat Nobita makin malas.",
      "bukti": [
        [
          "Nilai ulangan nol",
          0,
          "Lembar itu milik ulangan sebelum Doraemon datang."
        ],
        [
          "Daftar alat yang dipinjamkan",
          0,
          ""
        ],
        [
          "Catatan peringatan Doraemon",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Nobita",
          "Klien, murid SD",
          0,
          "pemakaian alat",
          "Ia ingin menghindari hukuman ibunya."
        ],
        [
          "Dekisugi",
          "Teman sekelas",
          1,
          "kebiasaan belajar Nobita",
          "Ia tidak ingin tersaingi."
        ]
      ],
      "twist": "Nobita mengambil alat diam-diam dari kantong ajaib meski sudah dilarang.",
      "pasal": "Kelalaian pengasuh",
      "profil": "Robot kucing dari masa depan.",
      "kronologi": [
        "Doraemon datang.",
        "Alat dipinjam tiap hari.",
        "Ibu menemukan nilai nol."
      ],
      "keterangan": [
        "Dia selalu memberi kalau aku menangis.",
        "Nobita jarang membuka buku."
      ],
      "uraianBukti": [
        "Kertas ulangan.",
        "Daftar pinjaman alat.",
        "Pesan agar belajar sendiri."
      ],
      "pembelaan": "Aku sudah bilang, jangan dipakai sembarangan!"
    },
    "en": {
      "judul": "Nobita v. Doraemon",
      "terdakwa": "Doraemon",
      "dakwaan": "Lending gadgets that made Nobita lazier.",
      "bukti": [
        [
          "A zero on a test",
          0,
          "The test predates Doraemon’s arrival."
        ],
        [
          "List of borrowed gadgets",
          0,
          ""
        ],
        [
          "Doraemon’s warning note",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Nobita",
          "Client, schoolboy",
          0,
          "gadget use",
          "He wants to dodge his mother’s punishment."
        ],
        [
          "Dekisugi",
          "Classmate",
          1,
          "Nobita’s study habits",
          "He does not want competition."
        ]
      ],
      "twist": "Nobita took gadgets from the pocket despite being told not to.",
      "pasal": "Negligent guardianship",
      "profil": "A robot cat from the future.",
      "kronologi": [
        "Doraemon arrives.",
        "Gadgets borrowed daily.",
        "Mom finds the zero."
      ],
      "keterangan": [
        "He always gives in when I cry.",
        "Nobita rarely opens a book."
      ],
      "uraianBukti": [
        "A test paper.",
        "A loan list.",
        "A note urging self-study."
      ],
      "pembelaan": "I told you not to misuse them!"
    }
  },
  {
    "kategori": [
      "populer",
      "marvel"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Semesta Melawan Thanos",
      "terdakwa": "Thanos",
      "dakwaan": "Melenyapkan separuh makhluk hidup dengan satu jentikan.",
      "bukti": [
        [
          "Sarung tangan hangus",
          0,
          "Sarung tangan yang disita ternyata tiruan."
        ],
        [
          "Kesaksian penyintas",
          0,
          ""
        ],
        [
          "Data krisis pangan planet",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Tony Stark",
          "Penemu",
          0,
          "hari jentikan",
          "Ia merasa bersalah karena gagal mencegah."
        ],
        [
          "Nebula",
          "Putri angkat Thanos",
          1,
          "rencana ayahnya",
          "Ia menyimpan dendam lama."
        ]
      ],
      "twist": "Jentikan itu benar terjadi, tetapi data krisis pangan sudah dipalsukan sejak awal.",
      "pasal": "Pemusnahan massal",
      "profil": "Ia yakin dirinya penyelamat.",
      "kronologi": [
        "Batu dikumpulkan.",
        "Jentikan.",
        "Separuh lenyap."
      ],
      "keterangan": [
        "Temanku hilang di depan mataku.",
        "Ia sudah lama merencanakannya."
      ],
      "uraianBukti": [
        "Benda logam hangus.",
        "Rekaman para penyintas.",
        "Grafik sumber daya."
      ],
      "pembelaan": "Harus ada yang berani melakukannya."
    },
    "en": {
      "judul": "The Universe v. Thanos",
      "terdakwa": "Thanos",
      "dakwaan": "Erasing half of all living beings with one snap.",
      "bukti": [
        [
          "Scorched gauntlet",
          0,
          "The seized gauntlet is a replica."
        ],
        [
          "Survivors’ testimony",
          0,
          ""
        ],
        [
          "Planetary food crisis data",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Tony Stark",
          "Inventor",
          0,
          "the day of the snap",
          "He feels guilty for failing to stop it."
        ],
        [
          "Nebula",
          "Adopted daughter",
          1,
          "her father’s plan",
          "She holds an old grudge."
        ]
      ],
      "twist": "The snap happened, but the crisis data was faked from the start.",
      "pasal": "Mass extermination",
      "profil": "He believes he is the savior.",
      "kronologi": [
        "Stones are gathered.",
        "The snap.",
        "Half vanish."
      ],
      "keterangan": [
        "My friend vanished before my eyes.",
        "He planned it for years."
      ],
      "uraianBukti": [
        "A burnt metal object.",
        "Survivor recordings.",
        "Resource charts."
      ],
      "pembelaan": "Someone had to have the will."
    }
  },
  {
    "kategori": [
      "populer"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Dunia Sihir Melawan Voldemort",
      "terdakwa": "Lord Voldemort",
      "dakwaan": "Menyerang keluarga Potter di Godric's Hollow.",
      "bukti": [
        [
          "Tongkat sihir sitaan",
          0,
          "Tongkat yang disita ternyata tiruan."
        ],
        [
          "Bekas luka Harry",
          0,
          ""
        ],
        [
          "Potongan ramalan",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Harry Potter",
          "Korban",
          0,
          "bekas lukanya",
          "Ia terlalu kecil untuk ingat jelas."
        ],
        [
          "Severus Snape",
          "Mantan pengikut",
          1,
          "ramalan itu",
          "Ia menyimpan rahasia masa lalu."
        ]
      ],
      "twist": "Snape membocorkan ramalan, tetapi Voldemort sendiri yang memilih menyerang.",
      "pasal": "Kejahatan sihir gelap",
      "profil": "Penyihir yang namanya pun takut disebut.",
      "kronologi": [
        "Ramalan terdengar.",
        "Rumah diserang.",
        "Voldemort lenyap."
      ],
      "keterangan": [
        "Lukaku sakit setiap dia dekat.",
        "Saya hanya menyampaikan yang saya dengar."
      ],
      "uraianBukti": [
        "Kayu tongkat.",
        "Luka berbentuk petir.",
        "Ramalan yang tidak utuh."
      ],
      "pembelaan": "Aku tidak perlu membela diri."
    },
    "en": {
      "judul": "The Wizarding World v. Voldemort",
      "terdakwa": "Lord Voldemort",
      "dakwaan": "Attacking the Potter family at Godric's Hollow.",
      "bukti": [
        [
          "Seized wand",
          0,
          "The seized wand is a replica."
        ],
        [
          "Harry's scar",
          0,
          ""
        ],
        [
          "Fragment of a prophecy",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Harry Potter",
          "Victim",
          0,
          "his scar",
          "He was too young to remember."
        ],
        [
          "Severus Snape",
          "Former follower",
          1,
          "the prophecy",
          "He hides a secret past."
        ]
      ],
      "twist": "Snape leaked the prophecy, but Voldemort himself chose to attack.",
      "pasal": "Dark magic crime",
      "profil": "A wizard whose very name people fear.",
      "kronologi": [
        "The prophecy is heard.",
        "The house is attacked.",
        "Voldemort vanishes."
      ],
      "keterangan": [
        "It hurts when he is near.",
        "I only passed on what I heard."
      ],
      "uraianBukti": [
        "A wand.",
        "A lightning scar.",
        "An incomplete prophecy."
      ],
      "pembelaan": "I need no defense."
    }
  },
  {
    "kategori": [
      "populer",
      "kocak"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "SpongeBob Menggugat Squidward",
      "terdakwa": "Squidward",
      "dakwaan": "Merusak patty pesanan pelanggan dengan sengaja.",
      "bukti": [
        [
          "Botol saus aneh di loker",
          0,
          "Loker itu dipakai bersama semua pegawai."
        ],
        [
          "Keluhan pelanggan",
          0,
          ""
        ],
        [
          "Jadwal latihan klarinet",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "SpongeBob",
          "Koki",
          0,
          "dapur siang itu",
          "Ia ingin jadi pegawai terbaik lagi."
        ],
        [
          "Tuan Krabs",
          "Pemilik restoran",
          1,
          "kerugian restoran",
          "Ia mengincar uang asuransi."
        ]
      ],
      "twist": "Plankton menukar saus untuk menjatuhkan Krusty Krab.",
      "pasal": "Sabotase di tempat kerja",
      "profil": "Kasir yang terang-terangan benci pekerjaannya.",
      "kronologi": [
        "Pesanan dibuat.",
        "Pelanggan protes.",
        "Botol ditemukan."
      ],
      "keterangan": [
        "Aku lihat dia dekat panggangan!",
        "Uangku! Pelanggan minta kembali uang!"
      ],
      "uraianBukti": [
        "Botol tanpa label.",
        "Surat protes.",
        "Catatan latihan."
      ],
      "pembelaan": "Kalau mau sabotase, saya tidak akan capek-capek masak."
    },
    "en": {
      "judul": "SpongeBob v. Squidward",
      "terdakwa": "Squidward",
      "dakwaan": "Deliberately ruining customers' patties.",
      "bukti": [
        [
          "Odd sauce bottle in a locker",
          0,
          "All staff share that locker."
        ],
        [
          "Customer complaints",
          0,
          ""
        ],
        [
          "Clarinet practice schedule",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "SpongeBob",
          "Fry cook",
          0,
          "the kitchen that day",
          "He wants to be top employee again."
        ],
        [
          "Mr. Krabs",
          "Owner",
          1,
          "the losses",
          "He is after insurance money."
        ]
      ],
      "twist": "Plankton swapped the sauce to sink the Krusty Krab.",
      "pasal": "Workplace sabotage",
      "profil": "A cashier who openly hates his job.",
      "kronologi": [
        "Orders are made.",
        "Customers protest.",
        "A bottle is found."
      ],
      "keterangan": [
        "I saw him near the grill!",
        "My money! They want refunds!"
      ],
      "uraianBukti": [
        "Unlabeled bottle.",
        "Complaint letters.",
        "Practice log."
      ],
      "pembelaan": "If I wanted sabotage, I would not bother cooking."
    }
  },
  {
    "kategori": [
      "populer"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Cinderella Menggugat Ibu Tiri",
      "terdakwa": "Lady Tremaine",
      "dakwaan": "Mengurung Cinderella dan memaksanya bekerja tanpa upah.",
      "bukti": [
        [
          "Kunci kamar menara",
          0,
          "Kunci itu cadangan yang baru dibuat."
        ],
        [
          "Daftar kerja harian",
          0,
          ""
        ],
        [
          "Surat hak asuh",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Cinderella",
          "Penggugat",
          0,
          "malam pesta",
          "Ia akan mendapat rumah warisan."
        ],
        [
          "Anastasia",
          "Putri tiri",
          1,
          "gaun yang rusak",
          "Ia takut pada ibunya."
        ]
      ],
      "twist": "Ia memang mengunci pintu, tetapi gaun itu dirusak oleh anaknya sendiri.",
      "pasal": "Perampasan kemerdekaan",
      "profil": "Nyonya rumah yang anggun dan dingin.",
      "kronologi": [
        "Undangan tiba.",
        "Gaun dirusak.",
        "Pintu dikunci."
      ],
      "keterangan": [
        "Saya dikunci sampai utusan datang.",
        "Ibu cuma ingin kami menang."
      ],
      "uraianBukti": [
        "Kunci besi.",
        "Daftar tugas.",
        "Surat dari mendiang ayah."
      ],
      "pembelaan": "Saya hanya mendidiknya disiplin."
    },
    "en": {
      "judul": "Cinderella v. Her Stepmother",
      "terdakwa": "Lady Tremaine",
      "dakwaan": "Locking Cinderella up and forcing unpaid work.",
      "bukti": [
        [
          "Tower room key",
          0,
          "It is a newly cut spare."
        ],
        [
          "Daily chore list",
          0,
          ""
        ],
        [
          "Guardianship letter",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Cinderella",
          "Plaintiff",
          0,
          "the night of the ball",
          "She stands to get the house."
        ],
        [
          "Anastasia",
          "Stepdaughter",
          1,
          "the torn dress",
          "She fears her mother."
        ]
      ],
      "twist": "She did lock the door, but her own daughters ruined the dress.",
      "pasal": "False imprisonment",
      "profil": "A graceful, cold lady of the house.",
      "kronologi": [
        "The invitation arrives.",
        "The dress is torn.",
        "The door is locked."
      ],
      "keterangan": [
        "I was locked in until the envoy came.",
        "Mother only wanted us to win."
      ],
      "uraianBukti": [
        "An iron key.",
        "A task list.",
        "A letter from the late father."
      ],
      "pembelaan": "I merely taught her discipline."
    }
  },
  {
    "kategori": [
      "marvel"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Kota Menuntut Hulk",
      "terdakwa": "Hulk",
      "dakwaan": "Menghancurkan jembatan kota saat mengamuk.",
      "bukti": [
        [
          "Video amatir Hulk di jembatan",
          0,
          "Videonya dipotong sebelum bus lewat."
        ],
        [
          "Tagihan perbaikan",
          0,
          ""
        ],
        [
          "Laporan uji beton",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Jenderal Ross",
          "Militer",
          0,
          "kejadian di jembatan",
          "Ia sudah lama ingin menangkap Hulk."
        ],
        [
          "Bruce Banner",
          "Ilmuwan",
          1,
          "apa yang diingatnya",
          "Ia takut dikurung."
        ]
      ],
      "twist": "Jembatan sudah retak karena bahan murah. Hulk menahannya agar bus sempat lewat.",
      "pasal": "Perusakan fasilitas umum",
      "profil": "Raksasa hijau yang tidak suka ditanya.",
      "kronologi": [
        "Jembatan retak.",
        "Hulk muncul.",
        "Jembatan runtuh."
      ],
      "keterangan": [
        "Makhluk itu ancaman.",
        "Saya hanya ingat teriakan orang."
      ],
      "uraianBukti": [
        "Rekaman ponsel.",
        "Nota kontraktor.",
        "Hasil uji bahan."
      ],
      "pembelaan": "Hulk tidak rusak jembatan. Hulk tahan jembatan."
    },
    "en": {
      "judul": "The City v. Hulk",
      "terdakwa": "Hulk",
      "dakwaan": "Destroying a city bridge in a rampage.",
      "bukti": [
        [
          "Amateur video of Hulk",
          0,
          "The video is cut before the bus crosses."
        ],
        [
          "Repair bill",
          0,
          ""
        ],
        [
          "Concrete test report",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "General Ross",
          "Military",
          0,
          "the bridge incident",
          "He has long wanted to capture Hulk."
        ],
        [
          "Bruce Banner",
          "Scientist",
          1,
          "what he remembers",
          "He fears being locked up."
        ]
      ],
      "twist": "Cheap material had cracked it. Hulk held it so a bus could cross.",
      "pasal": "Destroying public property",
      "profil": "A green giant who dislikes questions.",
      "kronologi": [
        "The bridge cracks.",
        "Hulk appears.",
        "It collapses."
      ],
      "keterangan": [
        "That creature is a threat.",
        "I only remember screaming."
      ],
      "uraianBukti": [
        "Phone footage.",
        "Contractor invoice.",
        "Material test."
      ],
      "pembelaan": "Hulk not break bridge. Hulk hold bridge."
    }
  },
  {
    "kategori": [
      "marvel"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Jameson Menuntut Spider-Man",
      "terdakwa": "Spider-Man",
      "dakwaan": "Merampok bank dengan jaring laba-laba.",
      "bukti": [
        [
          "Foto Spider-Man membawa tas uang",
          0,
          "Fotonya dipotong: tas itu sedang dikembalikan."
        ],
        [
          "Sisa jaring di brankas",
          0,
          ""
        ],
        [
          "Rekaman alat proyeksi",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "J. Jonah Jameson",
          "Pemimpin redaksi",
          0,
          "foto itu",
          "Korannya laris kalau Spider-Man bersalah."
        ],
        [
          "Peter Parker",
          "Fotografer",
          1,
          "sore perampokan",
          "Ia menyembunyikan identitasnya."
        ]
      ],
      "twist": "Perampoknya Mysterio, yang membuat ilusi Spider-Man.",
      "pasal": "Perampokan",
      "profil": "Pahlawan bertopeng yang dicap biang onar.",
      "kronologi": [
        "Alarm berbunyi.",
        "Spider-Man terlihat.",
        "Koran terbit."
      ],
      "keterangan": [
        "Dia ancaman! Cetak di halaman depan!",
        "Saya memotret apa adanya."
      ],
      "uraianBukti": [
        "Foto halaman depan.",
        "Jaring lengket.",
        "Proyektor di atap."
      ],
      "pembelaan": "Saya datang untuk menghentikan mereka."
    },
    "en": {
      "judul": "Jameson v. Spider-Man",
      "terdakwa": "Spider-Man",
      "dakwaan": "Robbing a bank with his webs.",
      "bukti": [
        [
          "Photo of Spider-Man with a money bag",
          0,
          "Cropped: he was returning the bag."
        ],
        [
          "Web residue in the vault",
          0,
          ""
        ],
        [
          "Projector recording",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "J. Jonah Jameson",
          "Editor in chief",
          0,
          "the photo",
          "His paper sells if Spider-Man is guilty."
        ],
        [
          "Peter Parker",
          "Photographer",
          1,
          "that afternoon",
          "He hides his identity."
        ]
      ],
      "twist": "Mysterio robbed it using an illusion of Spider-Man.",
      "pasal": "Robbery",
      "profil": "A masked hero branded a menace.",
      "kronologi": [
        "The alarm rings.",
        "Spider-Man is seen.",
        "The paper runs it."
      ],
      "keterangan": [
        "He is a menace! Front page!",
        "I shot what I saw."
      ],
      "uraianBukti": [
        "Front page photo.",
        "Sticky webbing.",
        "A rooftop projector."
      ],
      "pembelaan": "I came to stop them."
    }
  },
  {
    "kategori": [
      "marvel"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Asgard Melawan Loki",
      "terdakwa": "Loki",
      "dakwaan": "Mencuri Tesseract dari ruang harta.",
      "bukti": [
        [
          "Belati Loki di ruang harta",
          0,
          "Belati itu hilang sebulan sebelumnya."
        ],
        [
          "Jejak sihir ilusi",
          0,
          ""
        ],
        [
          "Catatan penjaga gerbang",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Thor",
          "Kakak Loki",
          0,
          "malam pencurian",
          "Ia sudah lelah ditipu."
        ],
        [
          "Heimdall",
          "Penjaga gerbang",
          1,
          "apa yang dilihatnya",
          "Ia pernah dipermalukan Loki."
        ]
      ],
      "twist": "Ilusi itu buatan Loki, tetapi pencurinya utusan Thanos yang mengancamnya.",
      "pasal": "Pengkhianatan kerajaan",
      "profil": "Dewa tipu daya. Tidak ada yang percaya ucapannya.",
      "kronologi": [
        "Pesta istana.",
        "Tesseract hilang.",
        "Loki ditangkap."
      ],
      "keterangan": [
        "Adikku selalu begini.",
        "Ada saat ia luput dari pandanganku."
      ],
      "uraianBukti": [
        "Belati berukir.",
        "Sisa mantra.",
        "Catatan jaga malam."
      ],
      "pembelaan": "Untuk sekali ini, aku jujur."
    },
    "en": {
      "judul": "Asgard v. Loki",
      "terdakwa": "Loki",
      "dakwaan": "Stealing the Tesseract from the vault.",
      "bukti": [
        [
          "Loki's dagger in the vault",
          0,
          "It went missing a month earlier."
        ],
        [
          "Trace of illusion magic",
          0,
          ""
        ],
        [
          "Gatekeeper's log",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Thor",
          "Loki's brother",
          0,
          "the night of the theft",
          "He is tired of being fooled."
        ],
        [
          "Heimdall",
          "Gatekeeper",
          1,
          "what he saw",
          "Loki once humiliated him."
        ]
      ],
      "twist": "Loki cast the illusion, but the thief was Thanos's agent who threatened him.",
      "pasal": "Treason",
      "profil": "God of mischief. Nobody believes him.",
      "kronologi": [
        "A palace feast.",
        "The cube vanishes.",
        "Loki is arrested."
      ],
      "keterangan": [
        "My brother always does this.",
        "There was a moment he escaped my sight."
      ],
      "uraianBukti": [
        "An engraved dagger.",
        "Spell residue.",
        "Night watch log."
      ],
      "pembelaan": "For once, I am honest."
    }
  },
  {
    "kategori": [
      "dc"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Gotham Menuntut Batman",
      "terdakwa": "Batman",
      "dakwaan": "Merusak toko warga saat mengejar penjahat.",
      "bukti": [
        [
          "Rekaman CCTV toko",
          0,
          "Jam rekaman diubah: kerusakan terjadi sebelum Batman datang."
        ],
        [
          "Batarang di reruntuhan",
          0,
          ""
        ],
        [
          "Laporan patroli Gordon",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Pemilik Toko",
          "Korban",
          0,
          "kerusakan tokonya",
          "Asuransinya hanya cair jika Batman bersalah."
        ],
        [
          "Komisaris Gordon",
          "Polisi",
          1,
          "malam pengejaran",
          "Ia bergantung pada bantuan Batman."
        ]
      ],
      "twist": "Toko sudah dirusak anak buah Penguin sebelum Batman tiba.",
      "pasal": "Main hakim sendiri",
      "profil": "Pria bertopeng yang tidak mau menyebut nama.",
      "kronologi": [
        "Alarm berbunyi.",
        "Pengejaran.",
        "Toko hancur."
      ],
      "keterangan": [
        "Saya lihat jubahnya!",
        "Dia datang setelah sinyal dinyalakan."
      ],
      "uraianBukti": [
        "Video dari kasir.",
        "Senjata lempar berbentuk kelelawar.",
        "Catatan jam patroli."
      ],
      "pembelaan": "Aku Batman. Aku tidak merusak toko itu."
    },
    "en": {
      "judul": "Gotham v. Batman",
      "terdakwa": "Batman",
      "dakwaan": "Wrecking a shop while chasing criminals.",
      "bukti": [
        [
          "Shop CCTV footage",
          0,
          "The clock was altered: the damage came before Batman."
        ],
        [
          "Batarang in the rubble",
          0,
          ""
        ],
        [
          "Gordon’s patrol report",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Shop Owner",
          "Victim",
          0,
          "the damage",
          "Insurance pays only if Batman is guilty."
        ],
        [
          "Commissioner Gordon",
          "Police",
          1,
          "the night of the chase",
          "He relies on Batman’s help."
        ]
      ],
      "twist": "The Penguin’s men wrecked the shop before Batman arrived.",
      "pasal": "Vigilantism",
      "profil": "A masked man who will not give his name.",
      "kronologi": [
        "The alarm rings.",
        "A chase.",
        "The shop is wrecked."
      ],
      "keterangan": [
        "I saw the cape!",
        "He came after the signal went up."
      ],
      "uraianBukti": [
        "Video from the till.",
        "A bat-shaped throwing blade.",
        "Patrol time log."
      ],
      "pembelaan": "I am Batman. I did not wreck that shop."
    }
  },
  {
    "kategori": [
      "dc"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Joker: Kali Ini Bukan Aku",
      "terdakwa": "Joker",
      "dakwaan": "Meracuni pasokan air Gotham.",
      "bukti": [
        [
          "Kartu joker di pompa air",
          0,
          "Kartu itu cetakan toko suvenir."
        ],
        [
          "Tawa di rekaman radio",
          0,
          ""
        ],
        [
          "Catatan tahanan Arkham",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Batman",
          "Pelapor",
          0,
          "jejak di pompa air",
          "Ia sudah yakin sebelum memeriksa."
        ],
        [
          "Harley Quinn",
          "Mantan rekan",
          1,
          "keberadaan Joker",
          "Ia ingin Joker berutang budi."
        ]
      ],
      "twist": "Riddler meniru gaya Joker. Joker masih di Arkham malam itu.",
      "pasal": "Teror terhadap warga",
      "profil": "Badut yang sudah dicap bersalah sebelum sidang.",
      "kronologi": [
        "Air berubah hijau.",
        "Kartu ditemukan.",
        "Joker dituduh."
      ],
      "keterangan": [
        "Ini ciri khasnya.",
        "Puddin’ main kartu denganku... lewat jeruji."
      ],
      "uraianBukti": [
        "Selembar kartu basah.",
        "Suara tawa terputus.",
        "Daftar absen sel."
      ],
      "pembelaan": "Kalau itu ulahku, pasti lebih lucu!"
    },
    "en": {
      "judul": "Joker: Not Me This Time",
      "terdakwa": "Joker",
      "dakwaan": "Poisoning Gotham’s water supply.",
      "bukti": [
        [
          "Joker card at the pump",
          0,
          "The card is a souvenir shop print."
        ],
        [
          "Laugh on a radio recording",
          0,
          ""
        ],
        [
          "Arkham inmate log",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Batman",
          "Complainant",
          0,
          "the traces at the pump",
          "He was sure before checking."
        ],
        [
          "Harley Quinn",
          "Former partner",
          1,
          "where Joker was",
          "She wants Joker to owe her."
        ]
      ],
      "twist": "The Riddler copied Joker’s style. Joker was in Arkham that night.",
      "pasal": "Terror against citizens",
      "profil": "A clown judged guilty before trial.",
      "kronologi": [
        "The water turns green.",
        "A card is found.",
        "Joker is blamed."
      ],
      "keterangan": [
        "That is his signature.",
        "Puddin’ played cards with me... through the bars."
      ],
      "uraianBukti": [
        "A soggy card.",
        "A clipped laugh.",
        "Cell roll call."
      ],
      "pembelaan": "If it were me, it would be funnier!"
    }
  },
  {
    "kategori": [
      "dc"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Metropolis Melawan Lex Luthor",
      "terdakwa": "Lex Luthor",
      "dakwaan": "Menjual senjata Kryptonite ke penjahat.",
      "bukti": [
        [
          "Kontrak penjualan",
          0,
          "Tanda tangannya hasil mesin tiruan."
        ],
        [
          "Sampel Kryptonite dari gudang LexCorp",
          0,
          ""
        ],
        [
          "Laporan pencurian gudang",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Lois Lane",
          "Wartawan",
          0,
          "kontrak itu",
          "Ia mengejar berita utama."
        ],
        [
          "Mercy Graves",
          "Asisten Luthor",
          1,
          "isi gudang",
          "Ia diam-diam ingin mengambil alih LexCorp."
        ]
      ],
      "twist": "Mercy yang menjual senjata itu dengan tanda tangan tiruan.",
      "pasal": "Perdagangan senjata berbahaya",
      "profil": "Miliarder jenius yang tidak disukai siapa pun.",
      "kronologi": [
        "Gudang dibuka.",
        "Senjata beredar.",
        "Kontrak bocor."
      ],
      "keterangan": [
        "Sumber saya tepercaya.",
        "Pak Luthor jarang ke gudang."
      ],
      "uraianBukti": [
        "Lembar kontrak.",
        "Batu hijau berlabel perusahaan.",
        "Laporan kehilangan barang."
      ],
      "pembelaan": "Aku jahat, tetapi tidak seceroboh ini."
    },
    "en": {
      "judul": "Metropolis v. Lex Luthor",
      "terdakwa": "Lex Luthor",
      "dakwaan": "Selling Kryptonite weapons to criminals.",
      "bukti": [
        [
          "Sales contract",
          0,
          "The signature came from a copying machine."
        ],
        [
          "Kryptonite sample from a LexCorp store",
          0,
          ""
        ],
        [
          "Warehouse theft report",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Lois Lane",
          "Reporter",
          0,
          "the contract",
          "She is chasing a headline."
        ],
        [
          "Mercy Graves",
          "Luthor’s aide",
          1,
          "the warehouse stock",
          "She secretly wants to run LexCorp."
        ]
      ],
      "twist": "Mercy sold the weapons with a copied signature.",
      "pasal": "Dangerous arms dealing",
      "profil": "A genius billionaire nobody likes.",
      "kronologi": [
        "The store is opened.",
        "Weapons spread.",
        "The contract leaks."
      ],
      "keterangan": [
        "My source is solid.",
        "Mr. Luthor rarely visits."
      ],
      "uraianBukti": [
        "A contract sheet.",
        "A green rock with a company label.",
        "A missing-stock report."
      ],
      "pembelaan": "I am wicked, not this careless."
    }
  },
  {
    "kategori": [
      "populer"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Jack Menggugat Rose: Pintu Itu Cukup Berdua",
      "terdakwa": "Rose",
      "dakwaan": "Tidak memberi Jack tempat di atas pintu yang terapung.",
      "bukti": [
        [
          "Ukuran pintu kayu",
          0,
          "Yang diukur ternyata pintu replika."
        ],
        [
          "Uji daya apung",
          0,
          ""
        ],
        [
          "Catatan kesaksian penyintas",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Jack",
          "Penggugat",
          0,
          "malam di air es",
          "Ia masih sakit hati."
        ],
        [
          "Molly Brown",
          "Penumpang sekoci",
          1,
          "apa yang terlihat",
          "Sekocinya tidak kembali menolong."
        ]
      ],
      "twist": "Pintunya cukup lebar, tetapi tenggelam jika dinaiki berdua.",
      "pasal": "Lalai menolong",
      "profil": "Penyintas yang dihakimi seluruh penonton.",
      "kronologi": [
        "Kapal karam.",
        "Rose naik ke pintu.",
        "Jack tetap di air."
      ],
      "keterangan": [
        "Masih ada tempat di sebelahnya!",
        "Gelap sekali malam itu."
      ],
      "uraianBukti": [
        "Gambar dan ukuran pintu.",
        "Percobaan di kolam.",
        "Cerita para penyintas."
      ],
      "pembelaan": "Aku sudah berjanji tidak akan melepaskannya."
    },
    "en": {
      "judul": "Jack v. Rose: That Door Fit Two",
      "terdakwa": "Rose",
      "dakwaan": "Not making room for Jack on the floating door.",
      "bukti": [
        [
          "Door measurements",
          0,
          "The door measured was a replica."
        ],
        [
          "Buoyancy test",
          0,
          ""
        ],
        [
          "Survivor statements",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Jack",
          "Plaintiff",
          0,
          "the night in icy water",
          "He is still hurt."
        ],
        [
          "Molly Brown",
          "Lifeboat passenger",
          1,
          "what could be seen",
          "Her boat did not go back."
        ]
      ],
      "twist": "The door was wide enough but sank with two aboard.",
      "pasal": "Failure to rescue",
      "profil": "A survivor judged by every viewer.",
      "kronologi": [
        "The ship sinks.",
        "Rose climbs on the door.",
        "Jack stays in the water."
      ],
      "keterangan": [
        "There was room beside her!",
        "It was very dark."
      ],
      "uraianBukti": [
        "Sketch and size of the door.",
        "A pool experiment.",
        "Survivor accounts."
      ],
      "pembelaan": "I promised I would never let go."
    }
  },
  {
    "kategori": [
      "populer"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Misteri Tiket Emas",
      "terdakwa": "Willy Wonka",
      "dakwaan": "Membiarkan anak-anak celaka di pabrik cokelatnya.",
      "bukti": [
        [
          "Kontrak tiket emas",
          0,
          "Halaman peringatan ditambahkan setelah tur."
        ],
        [
          "Rekaman ruang cokelat",
          0,
          ""
        ],
        [
          "Papan peringatan di pabrik",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Charlie",
          "Peserta tur",
          0,
          "kejadian selama tur",
          "Ia berharap mewarisi pabrik."
        ],
        [
          "Oompa Loompa",
          "Pekerja pabrik",
          1,
          "aturan keselamatan",
          "Ia takut kehilangan pekerjaan."
        ]
      ],
      "twist": "Peringatan sudah dipasang, tetapi dicabut oleh mata-mata perusahaan saingan.",
      "pasal": "Kelalaian yang membahayakan anak",
      "profil": "Pembuat cokelat eksentrik yang hobi berteka-teki.",
      "kronologi": [
        "Tiket ditemukan.",
        "Tur dimulai.",
        "Anak-anak hilang satu per satu."
      ],
      "keterangan": [
        "Dia tidak terlihat kaget.",
        "Kami sudah bernyanyi memperingatkan."
      ],
      "uraianBukti": [
        "Lembar kontrak kecil.",
        "Video dari sungai cokelat.",
        "Papan bertuliskan dilarang menyentuh."
      ],
      "pembelaan": "Saya sudah bilang jangan. Pelan sekali, tapi sudah."
    },
    "en": {
      "judul": "The Golden Ticket Mystery",
      "terdakwa": "Willy Wonka",
      "dakwaan": "Letting children come to harm in his chocolate factory.",
      "bukti": [
        [
          "Golden ticket contract",
          0,
          "The warning page was added after the tour."
        ],
        [
          "Chocolate room footage",
          0,
          ""
        ],
        [
          "Factory warning signs",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Charlie",
          "Tour guest",
          0,
          "events on the tour",
          "He hopes to inherit the factory."
        ],
        [
          "Oompa Loompa",
          "Factory worker",
          1,
          "safety rules",
          "He fears losing his job."
        ]
      ],
      "twist": "Signs were posted but a rival’s spy removed them.",
      "pasal": "Negligence endangering children",
      "profil": "An eccentric chocolatier who loves riddles.",
      "kronologi": [
        "Tickets are found.",
        "The tour starts.",
        "Children vanish one by one."
      ],
      "keterangan": [
        "He did not look surprised.",
        "We sang them a warning."
      ],
      "uraianBukti": [
        "A tiny-print contract.",
        "Video of the chocolate river.",
        "A do-not-touch sign."
      ],
      "pembelaan": "I did say no. Very quietly, but I did."
    }
  },
  {
    "kategori": [
      "populer"
    ],
    "kunci": null,
    "sulit": false,
    "id": {
      "judul": "Kutukan Jarum Pintal",
      "terdakwa": "Maleficent",
      "dakwaan": "Mengutuk Putri Aurora hingga tertidur.",
      "bukti": [
        [
          "Jarum pintal terkutuk",
          0,
          "Jarum yang disita bukan jarum di menara."
        ],
        [
          "Saksi mata pesta kelahiran",
          0,
          ""
        ],
        [
          "Perintah raja membakar alat pintal",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Flora",
          "Peri baik",
          0,
          "hari pesta kelahiran",
          "Ia yang lupa mengundang Maleficent."
        ],
        [
          "Diaval",
          "Pengikut",
          1,
          "keberadaan Maleficent",
          "Ia setia karena berutang nyawa."
        ]
      ],
      "twist": "Kutukan diucapkan, tetapi jarum di menara disiapkan orang istana yang mengincar takhta.",
      "pasal": "Sihir yang membahayakan",
      "profil": "Peri bertanduk yang tersinggung tidak diundang.",
      "kronologi": [
        "Pesta digelar.",
        "Kutukan diucapkan.",
        "Aurora tertidur."
      ],
      "keterangan": [
        "Kami semua mendengarnya.",
        "Ia tidak ke menara hari itu."
      ],
      "uraianBukti": [
        "Jarum dalam kotak kaca.",
        "Daftar tamu pesta.",
        "Maklumat kerajaan."
      ],
      "pembelaan": "Saya marah soal undangan. Itu saja yang saya akui."
    },
    "en": {
      "judul": "The Spindle Curse",
      "terdakwa": "Maleficent",
      "dakwaan": "Cursing Princess Aurora into sleep.",
      "bukti": [
        [
          "Cursed spindle",
          0,
          "The seized needle is not the one from the tower."
        ],
        [
          "Christening eyewitness",
          0,
          ""
        ],
        [
          "Royal order to burn spinning wheels",
          1,
          ""
        ]
      ],
      "saksi": [
        [
          "Flora",
          "Good fairy",
          0,
          "the christening",
          "She forgot to invite Maleficent."
        ],
        [
          "Diaval",
          "Follower",
          1,
          "where Maleficent was",
          "He owes her his life."
        ]
      ],
      "twist": "The curse was spoken, but a courtier after the throne set up the tower needle.",
      "pasal": "Harmful sorcery",
      "profil": "A horned fairy offended at not being invited.",
      "kronologi": [
        "A feast is held.",
        "The curse is spoken.",
        "Aurora sleeps."
      ],
      "keterangan": [
        "We all heard it.",
        "She did not go to the tower."
      ],
      "uraianBukti": [
        "A needle in a glass box.",
        "The guest list.",
        "A royal decree."
      ],
      "pembelaan": "I was cross about the invitation. That is all I admit."
    }
  }
];
