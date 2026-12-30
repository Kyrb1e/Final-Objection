// Data perkara. Simpan satu folder dengan file HTML-nya.
window.KASUS = [
  {
    kategori: ['dongeng'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Kancil dan Kebun yang Gundul',
      terdakwa: 'Si Kancil',
      dakwaan: 'Mencuri timun Pak Tani selama satu musim.',
      bukti: [
        ['Jejak kaki di kebun', 0, 'Jejak itu berkuku belah, milik kambing.'],
        ['Sisa timun di sarang Kancil', 0, ''],
        ['Surat izin barter dari Bu Tani', 1, ''],
      ],
      saksi: [
        ['Pak Tani', 'Pemilik kebun', 0, 'malam pencurian', 'Ia berutang dan butuh ganti rugi besar.'],
        [
          'Buaya',
          'Tetangga sungai',
          1,
          'keberadaan Kancil',
          'Ia pernah ditipu Kancil dan takut ditipu lagi.',
        ],
      ],
      twist: 'Pak Tani menjual panennya sendiri diam-diam, lalu menyalahkan Kancil.',
      pasal: 'Pencurian hasil kebun',
      profil: 'Kancil, terkenal cerdik. Reputasinya sudah menghukumnya duluan.',
      kronologi: ['Panen mendekat.', 'Timun hilang tiap malam.', 'Kancil tertangkap dekat pagar.'],
      keterangan: ['Saya lihat bayangan kecil berlari.', 'Malam itu dia menyeberang di punggung saya.'],
      uraianBukti: [
        'Cetakan jejak di tanah basah.',
        'Beberapa timun setengah dimakan.',
        'Catatan tukar timun dengan jasa jaga kebun.',
      ],
      pembelaan: 'Saya cerdik, bukan berarti saya maling.',
    },
    en: {
      judul: 'The Mousedeer and the Bare Garden',
      terdakwa: 'Kancil the Mousedeer',
      dakwaan: 'Stealing the Farmer’s cucumbers all season.',
      bukti: [
        ['Footprints in the garden', 0, 'The prints have split hooves: a goat’s.'],
        ['Cucumber scraps in Kancil’s den', 0, ''],
        ['Barter note from the Farmer’s wife', 1, ''],
      ],
      saksi: [
        [
          'Farmer',
          'Garden owner',
          0,
          'the night of the theft',
          'He is in debt and needs large compensation.',
        ],
        [
          'Crocodile',
          'River neighbor',
          1,
          'where Kancil was',
          'He was tricked by Kancil before and fears it again.',
        ],
      ],
      twist: 'The Farmer secretly sold his own harvest and blamed Kancil.',
      pasal: 'Crop theft',
      profil: 'Famously clever. His reputation has already convicted him.',
      kronologi: ['Harvest nears.', 'Cucumbers vanish nightly.', 'Kancil is caught by the fence.'],
      keterangan: ['I saw a small shadow run.', 'That night he crossed on my back.'],
      uraianBukti: [
        'Casts from wet soil.',
        'Half-eaten cucumbers.',
        'Note trading cucumbers for guard duty.',
      ],
      pembelaan: 'Clever does not mean thief.',
    },
  },
  {
    kategori: ['dongeng'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Air Mata Ibu di Dermaga',
      terdakwa: 'Malin Kundang',
      dakwaan: 'Menelantarkan dan mengusir ibu kandungnya.',
      bukti: [
        ['Surat cerai nama keluarga', 0, 'Tanda tangannya dibuat setelah kapal karam.'],
        ['Kesaksian warga dermaga', 0, ''],
        ['Catatan kiriman uang tanpa nama', 1, ''],
      ],
      saksi: [
        [
          'Mande Rubayah',
          'Ibu Malin',
          0,
          'pertemuan di dermaga',
          'Ia ingin Malin pulang dan tinggal selamanya.',
        ],
        ['Istri Malin', 'Istri Malin', 1, 'uang kiriman', 'Nama baiknya ikut runtuh bila Malin disalahkan.'],
      ],
      twist:
        'Malin mengirim uang bertahun-tahun, tetapi nakhoda menggelapkannya. Malin tetap membentak ibunya.',
      pasal: 'Penelantaran orang tua',
      profil: 'Saudagar kaya yang malu pada asal-usulnya.',
      kronologi: ['Malin merantau.', 'Ia pulang dengan kapal mewah.', 'Ibunya diusir di depan umum.'],
      keterangan: ['Saya kenal bekas luka di lengannya.', 'Malin menitipkan uang itu di depan saya.'],
      uraianBukti: [
        'Surat penyangkalan berstempel.',
        'Cerita para pedagang.',
        'Buku kas tanpa nama pengirim.',
      ],
      pembelaan: 'Saya tidak mengenali perempuan itu saat itu.',
    },
    en: {
      judul: 'A Mother’s Tears at the Harbor',
      terdakwa: 'Malin Kundang',
      dakwaan: 'Abandoning and driving away his own mother.',
      bukti: [
        ['Letter renouncing the family name', 0, 'It was signed after the ship had sunk.'],
        ['Harbor witnesses’ account', 0, ''],
        ['Record of unnamed money transfers', 1, ''],
      ],
      saksi: [
        ['Mande Rubayah', 'Malin’s mother', 0, 'the meeting at the harbor', 'She wants Malin home for good.'],
        ['Malin’s wife', 'Malin’s wife', 1, 'the money sent home', 'Her good name falls if Malin is blamed.'],
      ],
      twist: 'Malin sent money for years but the captain pocketed it. Malin still shouted at his mother.',
      pasal: 'Neglect of a parent',
      profil: 'A rich merchant ashamed of where he came from.',
      kronologi: ['Malin leaves home.', 'He returns on a grand ship.', 'His mother is driven off in public.'],
      keterangan: ['I know the scar on his arm.', 'I saw Malin hand that money over.'],
      uraianBukti: ['Stamped letter of denial.', 'The traders’ story.', 'Cash book with no sender.'],
      pembelaan: 'I did not recognize her then.',
    },
  },
  {
    kategori: ['dongeng'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Perahu Terbalik Sebelum Fajar',
      terdakwa: 'Sangkuriang',
      dakwaan: 'Menendang perahu raksasa hingga merusak lembah desa.',
      bukti: [
        ['Jejak tendangan di lambung', 0, 'Ukurannya tidak cocok dengan kaki manusia.'],
        ['Teriakan yang didengar warga', 0, ''],
        ['Perjanjian selesai sebelum fajar', 1, ''],
      ],
      saksi: [
        ['Kepala Jin', 'Mandor pekerja', 0, 'malam pembuatan perahu', 'Upahnya belum dibayar.'],
        ['Dayang Sumbi', 'Pemberi syarat', 1, 'cahaya fajar', 'Ia sengaja ingin syarat itu gagal.'],
      ],
      twist: 'Fajar itu palsu: kain dibentangkan agar ayam berkokok sebelum waktunya.',
      pasal: 'Perusakan lingkungan',
      profil: 'Pemuda sakti yang mudah marah.',
      kronologi: ['Syarat diucapkan.', 'Perahu hampir jadi.', 'Fajar datang terlalu cepat.'],
      keterangan: ['Dia mengamuk di depan kami.', 'Saya hanya menenun kain.'],
      uraianBukti: [
        'Bekas cekungan besar di kayu.',
        'Catatan warga tentang amarahnya.',
        'Syarat lisan dengan batas waktu fajar.',
      ],
      pembelaan: 'Saya ditipu, lalu saya kehilangan akal.',
    },
    en: {
      judul: 'The Boat Overturned Before Dawn',
      terdakwa: 'Sangkuriang',
      dakwaan: 'Kicking a giant boat and wrecking the village valley.',
      bukti: [
        ['Kick mark on the hull', 0, 'Its size matches no human foot.'],
        ['Shouting heard by villagers', 0, ''],
        ['Agreement to finish before dawn', 1, ''],
      ],
      saksi: [
        ['Chief Spirit', 'Work foreman', 0, 'the night the boat was built', 'His wages are unpaid.'],
        ['Dayang Sumbi', 'Who set the condition', 1, 'the dawn light', 'She wanted the condition to fail.'],
      ],
      twist: 'The dawn was fake: cloth was spread so roosters crowed early.',
      pasal: 'Environmental destruction',
      profil: 'A gifted young man with a short temper.',
      kronologi: ['The condition is set.', 'The boat is nearly done.', 'Dawn comes too soon.'],
      keterangan: ['He raged in front of us.', 'I was only weaving cloth.'],
      uraianBukti: [
        'A large dent in the wood.',
        'Villagers’ notes on his anger.',
        'A spoken deal with a dawn deadline.',
      ],
      pembelaan: 'I was tricked, then I lost my head.',
    },
  },
  {
    kategori: ['dongeng'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Labu Emas yang Diperebutkan',
      terdakwa: 'Bawang Merah',
      dakwaan: 'Merampas warisan dan menyiksa Bawang Putih.',
      bukti: [
        ['Surat wasiat ayah', 0, 'Tintanya lebih baru daripada tanggal surat.'],
        ['Perhiasan di kamar terdakwa', 0, ''],
        ['Daftar pekerjaan rumah bersama', 1, ''],
      ],
      saksi: [
        [
          'Bawang Putih',
          'Saudari tiri',
          0,
          'perlakuan di rumah',
          'Ia akan menerima seluruh warisan jika menang.',
        ],
        ['Ibu Tiri', 'Ibu terdakwa', 1, 'isi labu', 'Ia sendiri yang menguasai kunci lemari.'],
      ],
      twist: 'Ibu Tiri yang memalsukan wasiat dan menyembunyikan perhiasan.',
      pasal: 'Penggelapan warisan dan kekerasan dalam rumah',
      profil: 'Anak yang sudah dicap jahat oleh seluruh kampung.',
      kronologi: ['Ayah wafat.', 'Labu dibelah.', 'Perhiasan ditemukan.'],
      keterangan: ['Saya disuruh mencuci sampai malam.', 'Anak saya tidak tahu apa isi lemari.'],
      uraianBukti: ['Wasiat yang memihak satu anak.', 'Kalung dan gelang di peti.', 'Jadwal kerja tertulis.'],
      pembelaan: 'Saya memang iri. Saya tidak memalsukan apa pun.',
    },
    en: {
      judul: 'The Golden Pumpkin Feud',
      terdakwa: 'Bawang Merah',
      dakwaan: 'Seizing an inheritance and abusing Bawang Putih.',
      bukti: [
        ['Father’s will', 0, 'The ink is newer than the date.'],
        ['Jewels in the accused’s room', 0, ''],
        ['Shared chore list', 1, ''],
      ],
      saksi: [
        ['Bawang Putih', 'Stepsister', 0, 'treatment at home', 'She gets the whole inheritance if she wins.'],
        [
          'Stepmother',
          'Mother of the accused',
          1,
          'what was in the pumpkin',
          'She alone holds the cupboard key.',
        ],
      ],
      twist: 'The stepmother forged the will and hid the jewels.',
      pasal: 'Inheritance fraud and abuse at home',
      profil: 'A girl the whole village already calls wicked.',
      kronologi: ['The father dies.', 'The pumpkin is split.', 'Jewels are found.'],
      keterangan: ['I was made to wash until night.', 'My daughter never knew what was locked away.'],
      uraianBukti: [
        'A will favoring one child.',
        'Necklace and bracelets in a chest.',
        'A written work schedule.',
      ],
      pembelaan: 'I was jealous. I forged nothing.',
    },
  },
  {
    kategori: ['kocak'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Menggugat Santa: Kado yang Tak Pernah Datang',
      terdakwa: 'Santa Claus',
      dakwaan: 'Tidak mengantar hadiah Natal kepada Dito, padahal ia anak baik.',
      bukti: [
        ['Daftar anak nakal', 0, 'Nama Dito ditulis dengan tinta berbeda, ditambahkan belakangan.'],
        ['Kaus kaki kosong milik Dito', 0, ''],
        ['Catatan rute kereta rusa', 1, ''],
      ],
      saksi: [
        ['Dito', 'Klien, 9 tahun', 0, 'malam Natal', 'Ia sempat menyembunyikan rapor merahnya.'],
        ['Nyonya Claus', 'Kepala gudang hadiah', 1, 'pengiriman kado', 'Ia takut ketahuan salah kemas.'],
      ],
      twist: 'Kado Dito tertukar di gudang oleh Nyonya Claus, yang lalu menambahkan namanya ke daftar nakal.',
      pasal: 'Ingkar janji hadiah',
      profil: 'Kakek berjanggut yang katanya tahu siapa anak baik.',
      kronologi: ['Dito mengirim surat.', 'Malam Natal tiba.', 'Pagi hari kaus kaki kosong.'],
      keterangan: ['Aku sudah tidur cepat dan minum susuku.', 'Semua kado keluar sesuai label.'],
      uraianBukti: [
        'Daftar resmi Kutub Utara.',
        'Foto kaus kaki pagi hari.',
        'Rute menunjukkan rumah Dito dilewati dan disinggahi.',
      ],
      pembelaan: 'Ho ho... saya tidak pernah melewatkan anak baik.',
    },
    en: {
      judul: 'Suing Santa: The Present That Never Came',
      terdakwa: 'Santa Claus',
      dakwaan: 'Failing to deliver a Christmas present to Dito, a good child.',
      bukti: [
        ['The naughty list', 0, 'Dito’s name is in a different ink, added later.'],
        ['Dito’s empty stocking', 0, ''],
        ['Sleigh route log', 1, ''],
      ],
      saksi: [
        ['Dito', 'Client, age 9', 0, 'Christmas Eve', 'He had hidden his bad report card.'],
        [
          'Mrs. Claus',
          'Gift warehouse chief',
          1,
          'the gift delivery',
          'She fears her packing mistake will surface.',
        ],
      ],
      twist: 'Mrs. Claus mixed up the gift, then added Dito to the naughty list.',
      pasal: 'Broken gift promise',
      profil: 'A bearded old man said to know who is good.',
      kronologi: ['Dito sends a letter.', 'Christmas Eve arrives.', 'The stocking is empty.'],
      keterangan: ['I slept early and drank my milk.', 'Every gift left as labeled.'],
      uraianBukti: [
        'Official North Pole list.',
        'Morning photo of the stocking.',
        'The route shows a stop at Dito’s house.',
      ],
      pembelaan: 'Ho ho... I never skip a good child.',
    },
  },
  {
    kategori: ['dongeng'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Kalung Ratu yang Lenyap',
      terdakwa: 'Arsène Lupin',
      dakwaan: 'Mencuri kalung permata dari brankas bangsawan.',
      bukti: [
        ['Kartu nama bertuliskan Lupin', 0, 'Kertasnya dari percetakan yang belum buka saat kejadian.'],
        ['Alat pembuka brankas', 0, ''],
        ['Karcis opera', 1, ''],
      ],
      saksi: [
        ['Inspektur Ganimard', 'Polisi', 0, 'jejak pencuri', 'Kariernya bergantung pada menangkap Lupin.'],
        [
          'Countess de Dreux-Soubise',
          'Pemilik kalung',
          1,
          'malam hilangnya kalung',
          'Kalungnya diasuransikan sangat mahal.',
        ],
      ],
      twist:
        'Countess de Dreux-Soubise menjual kalung aslinya lebih dulu, lalu meninggalkan kartu nama palsu.',
      pasal: 'Pencurian dengan pemberatan',
      profil: 'Pencuri ulung. Kali ini ia bersumpah tidak terlibat.',
      kronologi: ['20.00 opera dimulai.', '22.00 brankas kosong.', 'Esoknya kartu ditemukan.'],
      keterangan: ['Ini gaya dia.', 'Saya menyimpannya sendiri.'],
      uraianBukti: ['Kartu di dalam brankas.', 'Perkakas di gang belakang.', 'Potongan karcis baris depan.'],
      pembelaan: 'Kalau saya pelakunya, kalian tidak akan menemukan kartu.',
    },
    en: {
      judul: 'The Vanished Queen’s Necklace',
      terdakwa: 'Arsène Lupin',
      dakwaan: 'Stealing a jeweled necklace from a noble’s safe.',
      bukti: [
        ['Calling card signed Lupin', 0, 'The paper is from a printer not yet open that night.'],
        ['Safe-cracking tools', 0, ''],
        ['Opera ticket', 1, ''],
      ],
      saksi: [
        ['Inspector Ganimard', 'Police', 0, 'the thief’s traces', 'His career rests on catching Lupin.'],
        [
          'Countess de Dreux-Soubise',
          'Owner of the necklace',
          1,
          'the night it vanished',
          'It was insured for a fortune.',
        ],
      ],
      twist: 'The Countess de Dreux-Soubise sold the real necklace earlier and left a fake card.',
      pasal: 'Aggravated theft',
      profil: 'A master thief who swears he had no part this time.',
      kronologi: ['20:00 the opera starts.', '22:00 the safe is empty.', 'Next day the card is found.'],
      keterangan: ['This is his style.', 'I locked it away myself.'],
      uraianBukti: ['A card inside the safe.', 'Tools in the back alley.', 'A front-row ticket stub.'],
      pembelaan: 'Had it been me, you would find no card.',
    },
  },
  {
    kategori: ['populer'],
    kunci: 0,
    sulit: true,
    id: {
      judul: 'Misi Mustahil: Rakyat melawan Adolf Hitler',
      terdakwa: 'Adolf Hitler',
      dakwaan: 'Merencanakan dan melancarkan perang agresi terhadap Polandia, 1939.',
      bukti: [
        ['Memorandum Hossbach, 1937', 0, ''],
        ['Pidato kepada para jenderal, 22 Agustus 1939', 0, ''],
        [
          'Siaran radio: Polandia menyerang pemancar Gleiwitz',
          1,
          'Serangan itu direkayasa SS sebagai dalih invasi.',
        ],
        ['Rencana perang “Fall Weiss”, April 1939', 0, ''],
        ['Protokol rahasia dengan Uni Soviet, 23 Agustus 1939', 0, ''],
      ],
      saksi: [
        [
          'Alfred Naujocks',
          'Perwira SD',
          0,
          'insiden Gleiwitz',
          'Ia berkepentingan mengecilkan tanggung jawabnya sendiri.',
        ],
        [
          'Karl Brenner (fiktif)',
          'Penyiar radio negara',
          1,
          'siaran 1 September',
          'Ia membaca naskah yang disiapkan sebelum kejadian.',
        ],
      ],
      twist:
        'Perang sudah direncanakan dan insiden perbatasan direkayasa. Dalam sejarah, Hitler mati April 1945 dan tidak pernah diadili.',
      pasal: 'Piagam London 1945, pasal 6(a): kejahatan terhadap perdamaian',
      profil: 'Kepala negara Jerman 1933 sampai 1945. Persidangan ini rekaan.',
      kronologi: [
        'Nov 1937: tujuan perang dipaparkan kepada panglima.',
        '22 Agu 1939: para jenderal diminta bersiap.',
        '31 Agu: serangan palsu di Gleiwitz.',
        '1 Sep: Polandia diserbu.',
      ],
      keterangan: [
        'Saya memimpin serangan ke pemancar atas perintah.',
        'Saya mengumumkan naskah yang diberikan kepada saya.',
      ],
      uraianBukti: [
        'Catatan rapat tentang perluasan wilayah dengan kekuatan.',
        'Catatan pidato kepada panglima militer.',
        'Siaran resmi yang menyalahkan Polandia.',
        'Arahan untuk menyiapkan serangan ke Polandia.',
        'Pembagian rahasia wilayah Polandia.',
      ],
      pembelaan: 'Jerman hanya membalas serangan.',
    },
    en: {
      judul: 'Impossible Mission: The People v. Adolf Hitler',
      terdakwa: 'Adolf Hitler',
      dakwaan: 'Planning and waging a war of aggression against Poland, 1939.',
      bukti: [
        ['Hossbach memorandum, 1937', 0, ''],
        ['Speech to the generals, 22 August 1939', 0, ''],
        [
          'Radio report: Poland attacked Gleiwitz station',
          1,
          'The SS staged the attack as a pretext for invasion.',
        ],
        ['War plan “Case White”, April 1939', 0, ''],
        ['Secret protocol with the USSR, 23 August 1939', 0, ''],
      ],
      saksi: [
        [
          'Alfred Naujocks',
          'SD officer',
          0,
          'the Gleiwitz incident',
          'He has reason to shrink his own responsibility.',
        ],
        [
          'Karl Brenner (fictional)',
          'State radio announcer',
          1,
          'the 1 September broadcast',
          'He read a script prepared before the event.',
        ],
      ],
      twist:
        'The war was planned in advance and the border incident was staged. In history Hitler died in April 1945 and was never tried.',
      pasal: 'London Charter 1945, article 6(a): crimes against peace',
      profil: 'Head of the German state from 1933 to 1945. This trial is imagined.',
      kronologi: [
        'Nov 1937: war aims set out to commanders.',
        '22 Aug 1939: generals told to prepare.',
        '31 Aug: staged raid at Gleiwitz.',
        '1 Sep: Poland is invaded.',
      ],
      keterangan: ['I led the raid on the station under orders.', 'I announced what I was handed.'],
      uraianBukti: [
        'Record of a conference on expansion by force.',
        'Notes of the address to military commanders.',
        'Official broadcast blaming Poland.',
        'Directive to prepare an attack on Poland.',
        'Secret division of Poland into spheres.',
      ],
      pembelaan: 'Germany only answered an attack.',
    },
  },
  {
    kategori: ['berat'],
    kunci: 0,
    sulit: false,
    id: {
      judul: 'Laba-laba dari London',
      terdakwa: 'Profesor Moriarty',
      dakwaan: 'Mengendalikan jaringan pencurian brankas bank.',
      bukti: [
        ['Telegram bersandi', 0, ''],
        ['Buku kas pembayaran', 0, ''],
        ['Daftar hadir kuliah', 1, 'Tanda tangannya dijiplak dari daftar lama.'],
      ],
      saksi: [
        ['Inspektur Lestrade', 'Polisi', 0, 'pembobolan brankas', 'Ia butuh tangkapan besar.'],
        ['Kolonel Moran', 'Teman terdakwa', 1, 'malam pencurian', 'Ia dibayar dari buku kas yang sama.'],
      ],
      twist: 'Moriarty tidak pernah ada di ruang kuliah malam itu.',
      pasal: 'Permufakatan pencurian',
      profil: 'Profesor matematika tanpa catatan pidana.',
      kronologi: [
        'Jumat: telegram dikirim.',
        'Sabtu malam: brankas dikuras.',
        'Senin: pembayaran dibagikan.',
      ],
      keterangan: ['Kami menemukan terowongan pada hari Minggu.', 'Ia sedang mengajar. Saya melihatnya.'],
      uraianBukti: [
        'Telegram dengan sandi angka.',
        'Inisial dan jumlah uang.',
        'Daftar yang menempatkannya di kuliah.',
      ],
      pembelaan: 'Saya hanya mengajar matematika.',
    },
    en: {
      judul: 'The Spider of London',
      terdakwa: 'Professor Moriarty',
      dakwaan: 'Directing a criminal network behind a bank vault robbery.',
      bukti: [
        ['Coded telegram', 0, ''],
        ['Ledger of payments', 0, ''],
        ['Lecture attendance sheet', 1, 'The signature was traced from an older sheet.'],
      ],
      saksi: [
        ['Inspector Lestrade', 'Police inspector', 0, 'the vault robbery', 'He needs a famous arrest.'],
        [
          'Colonel Moran',
          'Friend of the accused',
          1,
          'the night of the robbery',
          'He was paid from the same ledger.',
        ],
      ],
      twist: 'Moriarty was never in the lecture hall that night.',
      pasal: 'Conspiracy to rob',
      profil: 'A mathematics professor with no record.',
      kronologi: ['Friday: telegram sent.', 'Saturday night: vault emptied.', 'Monday: payments made.'],
      keterangan: ['We found the tunnel on Sunday.', 'He was lecturing. I saw him.'],
      uraianBukti: ['A telegram in number cipher.', 'Initials and sums.', 'Sheet placing him at a lecture.'],
      pembelaan: 'I teach mathematics.',
    },
  },
  {
    kategori: ['populer'],
    kunci: 1,
    sulit: false,
    id: {
      judul: 'Pembelaan untuk Pangeran Kegelapan',
      terdakwa: 'Count Dracula',
      dakwaan: 'Menyerang tamu di kastilnya.',
      bukti: [
        ['Kajian lukisan tanpa pantulan', 0, ''],
        ['Buku harian tamu', 0, 'Sebagian halaman ditambahkan dengan tinta lain setelah penyelamatan.'],
        ['Tanda terima kiriman malam', 1, ''],
      ],
      saksi: [
        ['Van Helsing', 'Pemburu', 0, 'luka korban', 'Ia menjual perlengkapan antivampir.'],
        ['Renfield', 'Pelayan', 1, 'malam kejadian', 'Ia mau berkata apa saja demi imbalan.'],
      ],
      twist: 'Luka itu berasal dari alat bedah di tas Van Helsing.',
      pasal: 'Penganiayaan',
      profil: 'Bangsawan penyendiri. Semua orang sudah yakin ia pelakunya.',
      kronologi: ['Malam 1: tamu datang.', 'Malam 3: luka ditemukan.', 'Malam 5: tamu kabur.'],
      keterangan: ['Dua tusukan dengan jarak rapi.', 'Tuan sedang menerima kiriman.'],
      uraianBukti: [
        'Catatan sarjana tentang cermin.',
        'Cerita si tamu.',
        'Tanda terima bertanda tengah malam.',
      ],
      pembelaan: 'Menjadi aneh bukan kejahatan.',
    },
    en: {
      judul: 'In Defense of the Prince of Darkness',
      terdakwa: 'Count Dracula',
      dakwaan: 'Attacking a guest at his castle.',
      bukti: [
        ['Portrait with no reflection study', 0, ''],
        ['Guest diary', 0, 'Pages were added in different ink after rescue.'],
        ['Night delivery receipts', 1, ''],
      ],
      saksi: [
        ['Van Helsing', 'Hunter', 0, 'the wounds', 'He sells anti-vampire equipment.'],
        ['Renfield', 'Servant', 1, 'the night in question', 'He will say anything for a reward.'],
      ],
      twist: 'The wounds came from a surgical tool in Van Helsing’s bag.',
      pasal: 'Assault',
      profil: 'A reclusive count. Everyone already believes he did it.',
      kronologi: ['Night 1: the guest arrives.', 'Night 3: wounds found.', 'Night 5: the guest escapes.'],
      keterangan: ['Two punctures, evenly spaced.', 'The master was receiving a delivery.'],
      uraianBukti: [
        'A scholar’s note on mirrors.',
        'The guest’s account.',
        'Signed receipts timed at midnight.',
      ],
      pembelaan: 'Being strange is not a crime.',
    },
  },
  {
    kategori: ['populer'],
    kunci: 1,
    sulit: false,
    id: {
      judul: 'Monster di Balik Kobaran Api',
      terdakwa: 'Makhluk Frankenstein',
      dakwaan: 'Membakar lumbung desa.',
      bukti: [
        ['Jejak kaki raksasa', 0, 'Jejak diukur setelah lokasi terinjak kerumunan.'],
        ['Obor di dekat lokasi', 0, ''],
        ['Surat kesaksian tetangga buta', 1, ''],
      ],
      saksi: [
        [
          'Victor Frankenstein',
          'Pencipta Makhluk',
          0,
          'kebakaran',
          'Ia ingin ciptaannya disingkirkan sebelum rahasianya terbongkar.',
        ],
        [
          'Pak De Lacey',
          'Tetangga tunanetra',
          1,
          'keberadaan Makhluk',
          'Ia kesepian dan takut kehilangan satu-satunya tamu.',
        ],
      ],
      twist: 'Victor membakar lumbung agar massa memburu ciptaannya.',
      pasal: 'Pembakaran',
      profil: 'Tanpa nama, tanpa surat, tanpa teman di desa.',
      kronologi: ['Senja: Makhluk terlihat.', 'Tengah malam: lumbung terbakar.', 'Subuh: massa berkumpul.'],
      keterangan: ['Saya melihat sosok besar dekat api.', 'Ia duduk bersama saya sampai subuh.'],
      uraianBukti: ['Cetakan jejak besar.', 'Obor hangus.', 'Surat yang didiktekan.'],
      pembelaan: 'Saya takut api.',
    },
    en: {
      judul: 'The Monster and the Burning Barn',
      terdakwa: 'Frankenstein’s Creature',
      dakwaan: 'Burning down a village barn.',
      bukti: [
        ['Giant footprints', 0, 'The prints were measured after the crowd trampled the site.'],
        ['Torch found nearby', 0, ''],
        ['Blind man’s testimony letter', 1, ''],
      ],
      saksi: [
        [
          'Victor Frankenstein',
          'The Creature’s maker',
          0,
          'the fire',
          'He wants his creation gone before his secret gets out.',
        ],
        [
          'Old De Lacey',
          'Blind neighbor',
          1,
          'where the Creature was',
          'He is lonely and fears losing his only visitor.',
        ],
      ],
      twist: 'Victor set the fire so a mob would hunt his creation.',
      pasal: 'Arson',
      profil: 'Has no name, no papers and no friends in town.',
      kronologi: ['Dusk: the Creature is seen.', 'Midnight: the barn burns.', 'Dawn: a mob gathers.'],
      keterangan: ['I saw a huge shape by the flames.', 'He sat with me until dawn.'],
      uraianBukti: ['Casts of large prints.', 'A burnt torch.', 'A dictated letter.'],
      pembelaan: 'Fire frightens me.',
    },
  },
  {
    kategori: ['berat'],
    kunci: 1,
    sulit: false,
    id: {
      judul: 'Stempel Sang Tiran',
      terdakwa: 'Marsekal Varro Kesh (fiktif)',
      dakwaan: 'Memerintahkan pembakaran lumbung hingga satu provinsi kelaparan.',
      bukti: [
        ['Surat perintah pembakaran', 0, 'Stempelnya baru diganti sebulan setelah tanggal surat.'],
        ['Foto satelit kebakaran', 0, ''],
        ['Buku harian ajudan', 1, ''],
      ],
      saksi: [
        ['Kolonel Dray', 'Wakil', 0, 'perintah itu', 'Ia berkuasa jika Marsekal jatuh.'],
        ['Mina Orel', 'Juru tulis istana', 1, 'pemegang stempel', 'Ia takut kepada Marsekal dan Dray.'],
      ],
      twist: 'Dray memalsukan perintah itu. Marsekal punya kejahatan lain, tetapi bukan yang ini.',
      pasal: 'Pembiaran kelaparan secara sengaja',
      profil: 'Penguasa yang dibenci. Seluruh negeri ingin ia dihukum.',
      kronologi: ['Panen selesai.', 'Lumbung terbakar.', 'Kelaparan menyusul.'],
      keterangan: ['Marsekal yang memberi perintah.', 'Stempel keluar dari mejanya minggu itu.'],
      uraianBukti: ['Perintah berstempel negara.', 'Citra lumbung terbakar.', 'Catatan harian istana.'],
      pembelaan: 'Saya banyak bersalah. Tapi bukan ini.',
    },
    en: {
      judul: 'The Seal of the Hated Tyrant',
      terdakwa: 'Marshal Varro Kesh (fictional)',
      dakwaan: 'Ordering the grain stores burned, starving a province.',
      bukti: [
        ['Signed burning order', 0, 'The seal was changed a month after the order’s date.'],
        ['Satellite photo of the fire', 0, ''],
        ['Aide’s diary', 1, ''],
      ],
      saksi: [
        ['Colonel Dray', 'Deputy', 0, 'the order', 'He takes power if the Marshal falls.'],
        ['Mina Orel', 'Palace clerk', 1, 'who held the seal', 'She fears both the Marshal and Dray.'],
      ],
      twist: 'Dray forged the order. The Marshal has other crimes, but not this one.',
      pasal: 'Deliberate starvation',
      profil: 'A hated ruler. The whole country wants him convicted of this.',
      kronologi: ['Harvest ends.', 'The stores burn.', 'Famine follows.'],
      keterangan: ['The Marshal gave the word.', 'The seal left his desk that week.'],
      uraianBukti: [
        'Order bearing the state seal.',
        'Image of the burning stores.',
        'Daily notes from the palace.',
      ],
      pembelaan: 'I have done things. Not this.',
    },
  },
  {
    kategori: ['kocak'],
    kunci: 1,
    sulit: false,
    id: {
      judul: 'Sumpah Penunggu Tikungan',
      terdakwa: 'Mbah Penunggu Tikungan',
      dakwaan: 'Menyebabkan rentetan kecelakaan di tikungan desa.',
      bukti: [
        ['Catatan kecelakaan polisi', 0, ''],
        ['Rekaman dashcam bayangan putih', 0, 'Bayangan itu karung plastik yang tersangkut di tiang rambu.'],
        ['Surat permohonan perbaikan jalan', 1, ''],
      ],
      saksi: [
        [
          'Pak Jarwo',
          'Ketua RT',
          0,
          'sesajen dan penampakan',
          'Ia mengelola kotak sumbangan tolak bala di tikungan.',
        ],
        [
          'Mbak Sri',
          'Pemilik warung kopi',
          1,
          'malam kecelakaan',
          'Warungnya ramai sejak tikungan itu disebut angker.',
        ],
      ],
      twist: 'Lampu jalan mati dan aspal berlubang: dana perbaikannya dialihkan.',
      pasal: 'Membahayakan pengguna jalan',
      profil:
        'Warga tak kasatmata yang disalahkan setiap ada kecelakaan. Belum pernah sekali pun dimintai keterangan.',
      kronologi: ['Januari: lampu jalan mati.', 'Maret: perbaikan diajukan.', 'April: kecelakaan ketiga.'],
      keterangan: [
        'Setiap kecelakaan selalu ada bau melati.',
        'Pengendaranya ngebut dan jalannya gelap gulita.',
      ],
      uraianBukti: [
        'Waktu dan lokasi tiga kecelakaan.',
        'Rekaman malam yang buram.',
        'Surat soal lampu dan lubang yang tak dibalas.',
      ],
      pembelaan: 'Saya cuma duduk di pohon beringin. Rem saja saya tidak punya.',
    },
    en: {
      judul: 'The Unseen Suspect of Dead Man’s Bend',
      terdakwa: 'Mbah Tikungan, the bend spirit',
      dakwaan: 'Causing a string of crashes at the village bend.',
      bukti: [
        ['Police crash log', 0, ''],
        ['Dashcam of a white shadow', 0, 'The shadow is a plastic sack snagged on a signpost.'],
        ['Road repair request letter', 1, ''],
      ],
      saksi: [
        [
          'Pak Jarwo',
          'Neighborhood head',
          0,
          'offerings and sightings',
          'He manages the ward-off donation box at the bend.',
        ],
        [
          'Sri',
          'Coffee stall owner',
          1,
          'the night of the crash',
          'Her stall got busy once the bend was called haunted.',
        ],
      ],
      twist: 'The street lamp was dead and the road potholed: the repair money had been diverted.',
      pasal: 'Endangering road users',
      profil: 'An unseen resident blamed for every crash. Never once asked for a statement.',
      kronologi: ['January: the street lamp dies.', 'March: repair requested.', 'April: the third crash.'],
      keterangan: [
        'Every crash, someone smells frangipani.',
        'The rider was speeding and the road was pitch dark.',
      ],
      uraianBukti: [
        'Times and places of three crashes.',
        'Blurry night footage.',
        'Unanswered letter about the lamp and potholes.',
      ],
      pembelaan: 'I just sit in the banyan tree. I do not even own a brake.',
    },
  },
  {
    kategori: ['populer', 'berat'],
    kunci: 0,
    sulit: false,
    id: {
      judul: 'Rakyat Distrik Melawan President Snow',
      terdakwa: 'President Snow',
      dakwaan: 'Mengalihkan bantuan pangan distrik untuk pesta di Capitol.',
      bukti: [
        ['Surat perintah pengalihan bantuan', 0, 'Stempelnya diganti setelah tanggal surat.'],
        ['Tagihan pasokan pesta', 0, ''],
        ['Notulen panitia bantuan', 1, ''],
      ],
      saksi: [
        ['Katniss Everdeen', 'Warga Distrik 12', 0, 'bantuan yang hilang', 'Ia ingin Snow jatuh.'],
        ['Effie Trinket', 'Pendamping dari Capitol', 1, 'pesta itu', 'Jabatannya bergantung pada Capitol.'],
      ],
      twist: 'Snow memerintahkan pengalihan lalu menyuruh surat distempel ulang untuk menyalahkan ajudan.',
      pasal: 'Penyalahgunaan kekuasaan',
      profil: 'Penguasa Panem, selalu membawa mawar putih.',
      kronologi: ['Bantuan dijanjikan.', 'Kereta tiba kosong.', 'Capitol berpesta.'],
      keterangan: ['Distrik kami tidak menerima apa pun.', 'Saya hanya melihat daftar menu.'],
      uraianBukti: [
        'Perintah yang memindahkan bantuan.',
        'Pembayaran untuk pesta.',
        'Notulen soal pengiriman bantuan.',
      ],
      pembelaan: 'Ketertiban ada harganya.',
    },
    en: {
      judul: 'The Districts v. President Snow',
      terdakwa: 'President Snow',
      dakwaan: 'Diverting district food aid to a Capitol feast.',
      bukti: [
        ['Aid transfer order', 0, 'The seal was changed after the date on the order.'],
        ['Feast supply invoices', 0, ''],
        ['Aid committee minutes', 1, ''],
      ],
      saksi: [
        ['Katniss Everdeen', 'District 12 resident', 0, 'the missing aid', 'She wants to see him fall.'],
        ['Effie Trinket', 'Capitol escort', 1, 'the feast', 'Her position depends on the Capitol.'],
      ],
      twist: 'Snow ordered the diversion and had the order resealed to blame an aide.',
      pasal: 'Abuse of power',
      profil: 'The ruler of Panem, always with a white rose.',
      kronologi: ['Aid is promised.', 'Trains arrive empty.', 'The Capitol feasts.'],
      keterangan: ['Our district got nothing.', 'I only saw the menu.'],
      uraianBukti: ['An order moving the aid.', 'Payments for the feast.', 'Minutes about aid delivery.'],
      pembelaan: 'Order has its price.',
    },
  },
  {
    kategori: ['populer'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Menuntut Big Brother',
      terdakwa: 'Big Brother',
      dakwaan: 'Mengintai Winston di rumahnya sendiri tanpa izin.',
      bukti: [
        ['Poster mata yang mengawasi', 0, 'Poster itu dipasang warga, tanpa perintah resmi.'],
        ['Rekaman layar pemantau', 0, ''],
        ['Aturan keamanan negara', 1, ''],
      ],
      saksi: [
        ['Winston', 'Pegawai arsip', 0, 'layar di kamarnya', 'Ia menyimpan buku harian terlarang.'],
        ['O’Brien', 'Pejabat Partai', 1, 'perintah pengawasan', 'Ia sendiri yang memegang kendali layar.'],
      ],
      twist: 'O’Brien mengoperasikan pengawasan atas nama pemimpin yang mungkin tidak pernah ada.',
      pasal: 'Pelanggaran privasi',
      profil: 'Wajahnya ada di mana-mana, orangnya tidak pernah terlihat.',
      kronologi: ['Layar dipasang.', 'Winston mulai menulis.', 'Ia ditangkap.'],
      keterangan: ['Layar itu tidak bisa dimatikan.', 'Semua demi keamanan.'],
      uraianBukti: ['Foto poster di lorong.', 'Rekaman kamar pribadi.', 'Lembar peraturan.'],
      pembelaan: 'Aku mengawasimu demi kebaikanmu.',
    },
    en: {
      judul: 'The People v. Big Brother',
      terdakwa: 'Big Brother',
      dakwaan: 'Spying on Winston in his own home without consent.',
      bukti: [
        ['Poster of the watching eyes', 0, 'Residents put it up with no official order.'],
        ['Telescreen recordings', 0, ''],
        ['State security rules', 1, ''],
      ],
      saksi: [
        ['Winston', 'Records clerk', 0, 'the screen in his room', 'He keeps a forbidden diary.'],
        ['O’Brien', 'Party official', 1, 'the surveillance order', 'He controls the screens himself.'],
      ],
      twist: 'O’Brien ran the surveillance for a leader who may not exist.',
      pasal: 'Invasion of privacy',
      profil: 'His face is everywhere, the man is never seen.',
      kronologi: ['The screen is installed.', 'Winston starts writing.', 'He is arrested.'],
      keterangan: ['The screen cannot be switched off.', 'It is all for safety.'],
      uraianBukti: ['Photo of the hallway poster.', 'Private room footage.', 'A sheet of rules.'],
      pembelaan: 'I watch you for your own good.',
    },
  },
  {
    kategori: ['populer', 'kocak'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Jerry Menggugat Tom',
      terdakwa: 'Tom',
      dakwaan: 'Merusak rumah dan mengganggu ketenangan Jerry.',
      bukti: [
        ['Vas pecah dengan bekas cakar', 0, 'Vas itu sudah retak sejak minggu lalu.'],
        ['Perangkap keju di depan lubang', 0, ''],
        ['Surat tugas menjaga rumah', 1, ''],
      ],
      saksi: [
        ['Jerry', 'Tikus penghuni', 0, 'kejar-kejaran', 'Ia sering memancing keributan lebih dulu.'],
        ['Spike', 'Anjing tetangga', 1, 'siang itu', 'Ia punya dendam pada Tom.'],
      ],
      twist: 'Jerry yang memasang jebakan lebih dulu agar Tom disalahkan.',
      pasal: 'Perusakan dan gangguan ketenangan',
      profil: 'Kucing rumahan yang selalu kalah, tetapi selalu dituduh.',
      kronologi: ['Keju hilang.', 'Kejar-kejaran.', 'Vas pecah.'],
      keterangan: ['Dia mengejarku tanpa alasan!', 'Aku dibangunkan oleh suara pecah.'],
      uraianBukti: ['Potongan vas.', 'Perangkap berisi keju.', 'Catatan dari pemilik rumah.'],
      pembelaan: '...(Tom hanya mengangkat papan: saya cuma bekerja.)',
    },
    en: {
      judul: 'Jerry v. Tom',
      terdakwa: 'Tom',
      dakwaan: 'Wrecking the house and disturbing Jerry’s peace.',
      bukti: [
        ['Broken vase with claw marks', 0, 'The vase had been cracked since last week.'],
        ['Cheese trap at the mouse hole', 0, ''],
        ['House-guarding instructions', 1, ''],
      ],
      saksi: [
        ['Jerry', 'Resident mouse', 0, 'the chase', 'He often starts the trouble.'],
        ['Spike', 'Neighbor dog', 1, 'that afternoon', 'He has a grudge against Tom.'],
      ],
      twist: 'Jerry set the trap first so Tom would be blamed.',
      pasal: 'Property damage and disturbance',
      profil: 'A house cat who always loses yet always gets blamed.',
      kronologi: ['Cheese vanishes.', 'A chase.', 'The vase breaks.'],
      keterangan: ['He chased me for no reason!', 'A crash woke me.'],
      uraianBukti: ['Vase pieces.', 'A baited trap.', 'A note from the owner.'],
      pembelaan: '...(Tom holds up a sign: just doing my job.)',
    },
  },
  {
    kategori: ['populer', 'kocak'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Nobita Menuntut Doraemon',
      terdakwa: 'Doraemon',
      dakwaan: 'Meminjamkan alat ajaib yang membuat Nobita makin malas.',
      bukti: [
        ['Nilai ulangan nol', 0, 'Lembar itu milik ulangan sebelum Doraemon datang.'],
        ['Daftar alat yang dipinjamkan', 0, ''],
        ['Catatan peringatan Doraemon', 1, ''],
      ],
      saksi: [
        ['Nobita', 'Klien, murid SD', 0, 'pemakaian alat', 'Ia ingin menghindari hukuman ibunya.'],
        ['Dekisugi', 'Teman sekelas', 1, 'kebiasaan belajar Nobita', 'Ia tidak ingin tersaingi.'],
      ],
      twist: 'Nobita mengambil alat diam-diam dari kantong ajaib meski sudah dilarang.',
      pasal: 'Kelalaian pengasuh',
      profil: 'Robot kucing dari masa depan.',
      kronologi: ['Doraemon datang.', 'Alat dipinjam tiap hari.', 'Ibu menemukan nilai nol.'],
      keterangan: ['Dia selalu memberi kalau aku menangis.', 'Nobita jarang membuka buku.'],
      uraianBukti: ['Kertas ulangan.', 'Daftar pinjaman alat.', 'Pesan agar belajar sendiri.'],
      pembelaan: 'Aku sudah bilang, jangan dipakai sembarangan!',
    },
    en: {
      judul: 'Nobita v. Doraemon',
      terdakwa: 'Doraemon',
      dakwaan: 'Lending gadgets that made Nobita lazier.',
      bukti: [
        ['A zero on a test', 0, 'The test predates Doraemon’s arrival.'],
        ['List of borrowed gadgets', 0, ''],
        ['Doraemon’s warning note', 1, ''],
      ],
      saksi: [
        ['Nobita', 'Client, schoolboy', 0, 'gadget use', 'He wants to dodge his mother’s punishment.'],
        ['Dekisugi', 'Classmate', 1, 'Nobita’s study habits', 'He does not want competition.'],
      ],
      twist: 'Nobita took gadgets from the pocket despite being told not to.',
      pasal: 'Negligent guardianship',
      profil: 'A robot cat from the future.',
      kronologi: ['Doraemon arrives.', 'Gadgets borrowed daily.', 'Mom finds the zero.'],
      keterangan: ['He always gives in when I cry.', 'Nobita rarely opens a book.'],
      uraianBukti: ['A test paper.', 'A loan list.', 'A note urging self-study.'],
      pembelaan: 'I told you not to misuse them!',
    },
  },
  {
    kategori: ['populer', 'marvel'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Semesta Melawan Thanos',
      terdakwa: 'Thanos',
      dakwaan: 'Melenyapkan separuh makhluk hidup dengan satu jentikan.',
      bukti: [
        ['Sarung tangan hangus', 0, 'Sarung tangan yang disita ternyata tiruan.'],
        ['Kesaksian penyintas', 0, ''],
        ['Data krisis pangan planet', 1, ''],
      ],
      saksi: [
        ['Tony Stark', 'Penemu', 0, 'hari jentikan', 'Ia merasa bersalah karena gagal mencegah.'],
        ['Nebula', 'Putri angkat Thanos', 1, 'rencana ayahnya', 'Ia menyimpan dendam lama.'],
      ],
      twist: 'Jentikan itu benar terjadi, tetapi data krisis pangan sudah dipalsukan sejak awal.',
      pasal: 'Pemusnahan massal',
      profil: 'Ia yakin dirinya penyelamat.',
      kronologi: ['Batu dikumpulkan.', 'Jentikan.', 'Separuh lenyap.'],
      keterangan: ['Temanku hilang di depan mataku.', 'Ia sudah lama merencanakannya.'],
      uraianBukti: ['Benda logam hangus.', 'Rekaman para penyintas.', 'Grafik sumber daya.'],
      pembelaan: 'Harus ada yang berani melakukannya.',
    },
    en: {
      judul: 'The Universe v. Thanos',
      terdakwa: 'Thanos',
      dakwaan: 'Erasing half of all living beings with one snap.',
      bukti: [
        ['Scorched gauntlet', 0, 'The seized gauntlet is a replica.'],
        ['Survivors’ testimony', 0, ''],
        ['Planetary food crisis data', 1, ''],
      ],
      saksi: [
        ['Tony Stark', 'Inventor', 0, 'the day of the snap', 'He feels guilty for failing to stop it.'],
        ['Nebula', 'Adopted daughter', 1, 'her father’s plan', 'She holds an old grudge.'],
      ],
      twist: 'The snap happened, but the crisis data was faked from the start.',
      pasal: 'Mass extermination',
      profil: 'He believes he is the savior.',
      kronologi: ['Stones are gathered.', 'The snap.', 'Half vanish.'],
      keterangan: ['My friend vanished before my eyes.', 'He planned it for years.'],
      uraianBukti: ['A burnt metal object.', 'Survivor recordings.', 'Resource charts.'],
      pembelaan: 'Someone had to have the will.',
    },
  },
  {
    kategori: ['populer'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Dunia Sihir Melawan Voldemort',
      terdakwa: 'Lord Voldemort',
      dakwaan: "Menyerang keluarga Potter di Godric's Hollow.",
      bukti: [
        ['Tongkat sihir sitaan', 0, 'Tongkat yang disita ternyata tiruan.'],
        ['Bekas luka Harry', 0, ''],
        ['Potongan ramalan', 1, ''],
      ],
      saksi: [
        ['Harry Potter', 'Korban', 0, 'bekas lukanya', 'Ia terlalu kecil untuk ingat jelas.'],
        ['Severus Snape', 'Mantan pengikut', 1, 'ramalan itu', 'Ia menyimpan rahasia masa lalu.'],
      ],
      twist: 'Snape membocorkan ramalan, tetapi Voldemort sendiri yang memilih menyerang.',
      pasal: 'Kejahatan sihir gelap',
      profil: 'Penyihir yang namanya pun takut disebut.',
      kronologi: ['Ramalan terdengar.', 'Rumah diserang.', 'Voldemort lenyap.'],
      keterangan: ['Lukaku sakit setiap dia dekat.', 'Saya hanya menyampaikan yang saya dengar.'],
      uraianBukti: ['Kayu tongkat.', 'Luka berbentuk petir.', 'Ramalan yang tidak utuh.'],
      pembelaan: 'Aku tidak perlu membela diri.',
    },
    en: {
      judul: 'The Wizarding World v. Voldemort',
      terdakwa: 'Lord Voldemort',
      dakwaan: "Attacking the Potter family at Godric's Hollow.",
      bukti: [
        ['Seized wand', 0, 'The seized wand is a replica.'],
        ["Harry's scar", 0, ''],
        ['Fragment of a prophecy', 1, ''],
      ],
      saksi: [
        ['Harry Potter', 'Victim', 0, 'his scar', 'He was too young to remember.'],
        ['Severus Snape', 'Former follower', 1, 'the prophecy', 'He hides a secret past.'],
      ],
      twist: 'Snape leaked the prophecy, but Voldemort himself chose to attack.',
      pasal: 'Dark magic crime',
      profil: 'A wizard whose very name people fear.',
      kronologi: ['The prophecy is heard.', 'The house is attacked.', 'Voldemort vanishes.'],
      keterangan: ['It hurts when he is near.', 'I only passed on what I heard.'],
      uraianBukti: ['A wand.', 'A lightning scar.', 'An incomplete prophecy.'],
      pembelaan: 'I need no defense.',
    },
  },
  {
    kategori: ['populer', 'kocak'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'SpongeBob Menggugat Squidward',
      terdakwa: 'Squidward',
      dakwaan: 'Merusak patty pesanan pelanggan dengan sengaja.',
      bukti: [
        ['Botol saus aneh di loker', 0, 'Loker itu dipakai bersama semua pegawai.'],
        ['Keluhan pelanggan', 0, ''],
        ['Jadwal latihan klarinet', 1, ''],
      ],
      saksi: [
        ['SpongeBob', 'Koki', 0, 'dapur siang itu', 'Ia ingin jadi pegawai terbaik lagi.'],
        ['Tuan Krabs', 'Pemilik restoran', 1, 'kerugian restoran', 'Ia mengincar uang asuransi.'],
      ],
      twist: 'Plankton menukar saus untuk menjatuhkan Krusty Krab.',
      pasal: 'Sabotase di tempat kerja',
      profil: 'Kasir yang terang-terangan benci pekerjaannya.',
      kronologi: ['Pesanan dibuat.', 'Pelanggan protes.', 'Botol ditemukan.'],
      keterangan: ['Aku lihat dia dekat panggangan!', 'Uangku! Pelanggan minta kembali uang!'],
      uraianBukti: ['Botol tanpa label.', 'Surat protes.', 'Catatan latihan.'],
      pembelaan: 'Kalau mau sabotase, saya tidak akan capek-capek masak.',
    },
    en: {
      judul: 'SpongeBob v. Squidward',
      terdakwa: 'Squidward',
      dakwaan: "Deliberately ruining customers' patties.",
      bukti: [
        ['Odd sauce bottle in a locker', 0, 'All staff share that locker.'],
        ['Customer complaints', 0, ''],
        ['Clarinet practice schedule', 1, ''],
      ],
      saksi: [
        ['SpongeBob', 'Fry cook', 0, 'the kitchen that day', 'He wants to be top employee again.'],
        ['Mr. Krabs', 'Owner', 1, 'the losses', 'He is after insurance money.'],
      ],
      twist: 'Plankton swapped the sauce to sink the Krusty Krab.',
      pasal: 'Workplace sabotage',
      profil: 'A cashier who openly hates his job.',
      kronologi: ['Orders are made.', 'Customers protest.', 'A bottle is found.'],
      keterangan: ['I saw him near the grill!', 'My money! They want refunds!'],
      uraianBukti: ['Unlabeled bottle.', 'Complaint letters.', 'Practice log.'],
      pembelaan: 'If I wanted sabotage, I would not bother cooking.',
    },
  },
  {
    kategori: ['populer'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Cinderella Menggugat Ibu Tiri',
      terdakwa: 'Lady Tremaine',
      dakwaan: 'Mengurung Cinderella dan memaksanya bekerja tanpa upah.',
      bukti: [
        ['Kunci kamar menara', 0, 'Kunci itu cadangan yang baru dibuat.'],
        ['Daftar kerja harian', 0, ''],
        ['Surat hak asuh', 1, ''],
      ],
      saksi: [
        ['Cinderella', 'Penggugat', 0, 'malam pesta', 'Ia akan mendapat rumah warisan.'],
        ['Anastasia', 'Putri tiri', 1, 'gaun yang rusak', 'Ia takut pada ibunya.'],
      ],
      twist: 'Ia memang mengunci pintu, tetapi gaun itu dirusak oleh anaknya sendiri.',
      pasal: 'Perampasan kemerdekaan',
      profil: 'Nyonya rumah yang anggun dan dingin.',
      kronologi: ['Undangan tiba.', 'Gaun dirusak.', 'Pintu dikunci.'],
      keterangan: ['Saya dikunci sampai utusan datang.', 'Ibu cuma ingin kami menang.'],
      uraianBukti: ['Kunci besi.', 'Daftar tugas.', 'Surat dari mendiang ayah.'],
      pembelaan: 'Saya hanya mendidiknya disiplin.',
    },
    en: {
      judul: 'Cinderella v. Her Stepmother',
      terdakwa: 'Lady Tremaine',
      dakwaan: 'Locking Cinderella up and forcing unpaid work.',
      bukti: [
        ['Tower room key', 0, 'It is a newly cut spare.'],
        ['Daily chore list', 0, ''],
        ['Guardianship letter', 1, ''],
      ],
      saksi: [
        ['Cinderella', 'Plaintiff', 0, 'the night of the ball', 'She stands to get the house.'],
        ['Anastasia', 'Stepdaughter', 1, 'the torn dress', 'She fears her mother.'],
      ],
      twist: 'She did lock the door, but her own daughters ruined the dress.',
      pasal: 'False imprisonment',
      profil: 'A graceful, cold lady of the house.',
      kronologi: ['The invitation arrives.', 'The dress is torn.', 'The door is locked.'],
      keterangan: ['I was locked in until the envoy came.', 'Mother only wanted us to win.'],
      uraianBukti: ['An iron key.', 'A task list.', 'A letter from the late father.'],
      pembelaan: 'I merely taught her discipline.',
    },
  },
  {
    kategori: ['marvel'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Kota Menuntut Hulk',
      terdakwa: 'Hulk',
      dakwaan: 'Menghancurkan jembatan kota saat mengamuk.',
      bukti: [
        ['Video amatir Hulk di jembatan', 0, 'Videonya dipotong sebelum bus lewat.'],
        ['Tagihan perbaikan', 0, ''],
        ['Laporan uji beton', 1, ''],
      ],
      saksi: [
        ['Jenderal Ross', 'Militer', 0, 'kejadian di jembatan', 'Ia sudah lama ingin menangkap Hulk.'],
        ['Bruce Banner', 'Ilmuwan', 1, 'apa yang diingatnya', 'Ia takut dikurung.'],
      ],
      twist: 'Jembatan sudah retak karena bahan murah. Hulk menahannya agar bus sempat lewat.',
      pasal: 'Perusakan fasilitas umum',
      profil: 'Raksasa hijau yang tidak suka ditanya.',
      kronologi: ['Jembatan retak.', 'Hulk muncul.', 'Jembatan runtuh.'],
      keterangan: ['Makhluk itu ancaman.', 'Saya hanya ingat teriakan orang.'],
      uraianBukti: ['Rekaman ponsel.', 'Nota kontraktor.', 'Hasil uji bahan.'],
      pembelaan: 'Hulk tidak rusak jembatan. Hulk tahan jembatan.',
    },
    en: {
      judul: 'The City v. Hulk',
      terdakwa: 'Hulk',
      dakwaan: 'Destroying a city bridge in a rampage.',
      bukti: [
        ['Amateur video of Hulk', 0, 'The video is cut before the bus crosses.'],
        ['Repair bill', 0, ''],
        ['Concrete test report', 1, ''],
      ],
      saksi: [
        ['General Ross', 'Military', 0, 'the bridge incident', 'He has long wanted to capture Hulk.'],
        ['Bruce Banner', 'Scientist', 1, 'what he remembers', 'He fears being locked up.'],
      ],
      twist: 'Cheap material had cracked it. Hulk held it so a bus could cross.',
      pasal: 'Destroying public property',
      profil: 'A green giant who dislikes questions.',
      kronologi: ['The bridge cracks.', 'Hulk appears.', 'It collapses.'],
      keterangan: ['That creature is a threat.', 'I only remember screaming.'],
      uraianBukti: ['Phone footage.', 'Contractor invoice.', 'Material test.'],
      pembelaan: 'Hulk not break bridge. Hulk hold bridge.',
    },
  },
  {
    kategori: ['marvel'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Jameson Menuntut Spider-Man',
      terdakwa: 'Spider-Man',
      dakwaan: 'Merampok bank dengan jaring laba-laba.',
      bukti: [
        ['Foto Spider-Man membawa tas uang', 0, 'Fotonya dipotong: tas itu sedang dikembalikan.'],
        ['Sisa jaring di brankas', 0, ''],
        ['Rekaman alat proyeksi', 1, ''],
      ],
      saksi: [
        ['J. Jonah Jameson', 'Pemimpin redaksi', 0, 'foto itu', 'Korannya laris kalau Spider-Man bersalah.'],
        ['Peter Parker', 'Fotografer', 1, 'sore perampokan', 'Ia menyembunyikan identitasnya.'],
      ],
      twist: 'Perampoknya Mysterio, yang membuat ilusi Spider-Man.',
      pasal: 'Perampokan',
      profil: 'Pahlawan bertopeng yang dicap biang onar.',
      kronologi: ['Alarm berbunyi.', 'Spider-Man terlihat.', 'Koran terbit.'],
      keterangan: ['Dia ancaman! Cetak di halaman depan!', 'Saya memotret apa adanya.'],
      uraianBukti: ['Foto halaman depan.', 'Jaring lengket.', 'Proyektor di atap.'],
      pembelaan: 'Saya datang untuk menghentikan mereka.',
    },
    en: {
      judul: 'Jameson v. Spider-Man',
      terdakwa: 'Spider-Man',
      dakwaan: 'Robbing a bank with his webs.',
      bukti: [
        ['Photo of Spider-Man with a money bag', 0, 'Cropped: he was returning the bag.'],
        ['Web residue in the vault', 0, ''],
        ['Projector recording', 1, ''],
      ],
      saksi: [
        ['J. Jonah Jameson', 'Editor in chief', 0, 'the photo', 'His paper sells if Spider-Man is guilty.'],
        ['Peter Parker', 'Photographer', 1, 'that afternoon', 'He hides his identity.'],
      ],
      twist: 'Mysterio robbed it using an illusion of Spider-Man.',
      pasal: 'Robbery',
      profil: 'A masked hero branded a menace.',
      kronologi: ['The alarm rings.', 'Spider-Man is seen.', 'The paper runs it.'],
      keterangan: ['He is a menace! Front page!', 'I shot what I saw.'],
      uraianBukti: ['Front page photo.', 'Sticky webbing.', 'A rooftop projector.'],
      pembelaan: 'I came to stop them.',
    },
  },
  {
    kategori: ['marvel'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Asgard Melawan Loki',
      terdakwa: 'Loki',
      dakwaan: 'Mencuri Tesseract dari ruang harta.',
      bukti: [
        ['Belati Loki di ruang harta', 0, 'Belati itu hilang sebulan sebelumnya.'],
        ['Jejak sihir ilusi', 0, ''],
        ['Catatan penjaga gerbang', 1, ''],
      ],
      saksi: [
        ['Thor', 'Kakak Loki', 0, 'malam pencurian', 'Ia sudah lelah ditipu.'],
        ['Heimdall', 'Penjaga gerbang', 1, 'apa yang dilihatnya', 'Ia pernah dipermalukan Loki.'],
      ],
      twist: 'Ilusi itu buatan Loki, tetapi pencurinya utusan Thanos yang mengancamnya.',
      pasal: 'Pengkhianatan kerajaan',
      profil: 'Dewa tipu daya. Tidak ada yang percaya ucapannya.',
      kronologi: ['Pesta istana.', 'Tesseract hilang.', 'Loki ditangkap.'],
      keterangan: ['Adikku selalu begini.', 'Ada saat ia luput dari pandanganku.'],
      uraianBukti: ['Belati berukir.', 'Sisa mantra.', 'Catatan jaga malam.'],
      pembelaan: 'Untuk sekali ini, aku jujur.',
    },
    en: {
      judul: 'Asgard v. Loki',
      terdakwa: 'Loki',
      dakwaan: 'Stealing the Tesseract from the vault.',
      bukti: [
        ["Loki's dagger in the vault", 0, 'It went missing a month earlier.'],
        ['Trace of illusion magic', 0, ''],
        ["Gatekeeper's log", 1, ''],
      ],
      saksi: [
        ['Thor', "Loki's brother", 0, 'the night of the theft', 'He is tired of being fooled.'],
        ['Heimdall', 'Gatekeeper', 1, 'what he saw', 'Loki once humiliated him.'],
      ],
      twist: "Loki cast the illusion, but the thief was Thanos's agent who threatened him.",
      pasal: 'Treason',
      profil: 'God of mischief. Nobody believes him.',
      kronologi: ['A palace feast.', 'The cube vanishes.', 'Loki is arrested.'],
      keterangan: ['My brother always does this.', 'There was a moment he escaped my sight.'],
      uraianBukti: ['An engraved dagger.', 'Spell residue.', 'Night watch log.'],
      pembelaan: 'For once, I am honest.',
    },
  },
  {
    kategori: ['dc'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Gotham Menuntut Batman',
      terdakwa: 'Batman',
      dakwaan: 'Merusak toko warga saat mengejar penjahat.',
      bukti: [
        ['Rekaman CCTV toko', 0, 'Jam rekaman diubah: kerusakan terjadi sebelum Batman datang.'],
        ['Batarang di reruntuhan', 0, ''],
        ['Laporan patroli Gordon', 1, ''],
      ],
      saksi: [
        [
          'Detektif Harvey Bullock',
          'Detektif GCPD',
          0,
          'kerusakan tokonya',
          'Ia ingin kasus cepat ditutup dengan Batman sebagai pelaku.',
        ],
        ['Komisaris Gordon', 'Polisi', 1, 'malam pengejaran', 'Ia bergantung pada bantuan Batman.'],
      ],
      twist: 'Toko sudah dirusak anak buah Penguin sebelum Batman tiba.',
      pasal: 'Main hakim sendiri',
      profil: 'Pria bertopeng yang tidak mau menyebut nama.',
      kronologi: ['Alarm berbunyi.', 'Pengejaran.', 'Toko hancur.'],
      keterangan: ['Saya lihat jubahnya!', 'Dia datang setelah sinyal dinyalakan.'],
      uraianBukti: ['Video dari kasir.', 'Senjata lempar berbentuk kelelawar.', 'Catatan jam patroli.'],
      pembelaan: 'Aku Batman. Aku tidak merusak toko itu.',
    },
    en: {
      judul: 'Gotham v. Batman',
      terdakwa: 'Batman',
      dakwaan: 'Wrecking a shop while chasing criminals.',
      bukti: [
        ['Shop CCTV footage', 0, 'The clock was altered: the damage came before Batman.'],
        ['Batarang in the rubble', 0, ''],
        ['Gordon’s patrol report', 1, ''],
      ],
      saksi: [
        [
          'Detective Harvey Bullock',
          'GCPD detective',
          0,
          'the damage',
          'He wants a quick close with Batman as the culprit.',
        ],
        ['Commissioner Gordon', 'Police', 1, 'the night of the chase', 'He relies on Batman’s help.'],
      ],
      twist: 'The Penguin’s men wrecked the shop before Batman arrived.',
      pasal: 'Vigilantism',
      profil: 'A masked man who will not give his name.',
      kronologi: ['The alarm rings.', 'A chase.', 'The shop is wrecked.'],
      keterangan: ['I saw the cape!', 'He came after the signal went up.'],
      uraianBukti: ['Video from the till.', 'A bat-shaped throwing blade.', 'Patrol time log.'],
      pembelaan: 'I am Batman. I did not wreck that shop.',
    },
  },
  {
    kategori: ['dc'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Joker: Kali Ini Bukan Aku',
      terdakwa: 'Joker',
      dakwaan: 'Meracuni pasokan air Gotham.',
      bukti: [
        ['Kartu joker di pompa air', 0, 'Kartu itu cetakan toko suvenir.'],
        ['Tawa di rekaman radio', 0, ''],
        ['Catatan tahanan Arkham', 1, ''],
      ],
      saksi: [
        ['Batman', 'Pelapor', 0, 'jejak di pompa air', 'Ia sudah yakin sebelum memeriksa.'],
        ['Harley Quinn', 'Mantan rekan', 1, 'keberadaan Joker', 'Ia ingin Joker berutang budi.'],
      ],
      twist: 'Riddler meniru gaya Joker. Joker masih di Arkham malam itu.',
      pasal: 'Teror terhadap warga',
      profil: 'Badut yang sudah dicap bersalah sebelum sidang.',
      kronologi: ['Air berubah hijau.', 'Kartu ditemukan.', 'Joker dituduh.'],
      keterangan: ['Ini ciri khasnya.', 'Puddin’ main kartu denganku... lewat jeruji.'],
      uraianBukti: ['Selembar kartu basah.', 'Suara tawa terputus.', 'Daftar absen sel.'],
      pembelaan: 'Kalau itu ulahku, pasti lebih lucu!',
    },
    en: {
      judul: 'Joker: Not Me This Time',
      terdakwa: 'Joker',
      dakwaan: 'Poisoning Gotham’s water supply.',
      bukti: [
        ['Joker card at the pump', 0, 'The card is a souvenir shop print.'],
        ['Laugh on a radio recording', 0, ''],
        ['Arkham inmate log', 1, ''],
      ],
      saksi: [
        ['Batman', 'Complainant', 0, 'the traces at the pump', 'He was sure before checking.'],
        ['Harley Quinn', 'Former partner', 1, 'where Joker was', 'She wants Joker to owe her.'],
      ],
      twist: 'The Riddler copied Joker’s style. Joker was in Arkham that night.',
      pasal: 'Terror against citizens',
      profil: 'A clown judged guilty before trial.',
      kronologi: ['The water turns green.', 'A card is found.', 'Joker is blamed.'],
      keterangan: ['That is his signature.', 'Puddin’ played cards with me... through the bars.'],
      uraianBukti: ['A soggy card.', 'A clipped laugh.', 'Cell roll call.'],
      pembelaan: 'If it were me, it would be funnier!',
    },
  },
  {
    kategori: ['dc'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Metropolis Melawan Lex Luthor',
      terdakwa: 'Lex Luthor',
      dakwaan: 'Menjual senjata Kryptonite ke penjahat.',
      bukti: [
        ['Kontrak penjualan', 0, 'Tanda tangannya hasil mesin tiruan.'],
        ['Sampel Kryptonite dari gudang LexCorp', 0, ''],
        ['Laporan pencurian gudang', 1, ''],
      ],
      saksi: [
        ['Lois Lane', 'Wartawan', 0, 'kontrak itu', 'Ia mengejar berita utama.'],
        ['Mercy Graves', 'Asisten Luthor', 1, 'isi gudang', 'Ia diam-diam ingin mengambil alih LexCorp.'],
      ],
      twist: 'Mercy yang menjual senjata itu dengan tanda tangan tiruan.',
      pasal: 'Perdagangan senjata berbahaya',
      profil: 'Miliarder jenius yang tidak disukai siapa pun.',
      kronologi: ['Gudang dibuka.', 'Senjata beredar.', 'Kontrak bocor.'],
      keterangan: ['Sumber saya tepercaya.', 'Pak Luthor jarang ke gudang.'],
      uraianBukti: ['Lembar kontrak.', 'Batu hijau berlabel perusahaan.', 'Laporan kehilangan barang.'],
      pembelaan: 'Aku jahat, tetapi tidak seceroboh ini.',
    },
    en: {
      judul: 'Metropolis v. Lex Luthor',
      terdakwa: 'Lex Luthor',
      dakwaan: 'Selling Kryptonite weapons to criminals.',
      bukti: [
        ['Sales contract', 0, 'The signature came from a copying machine.'],
        ['Kryptonite sample from a LexCorp store', 0, ''],
        ['Warehouse theft report', 1, ''],
      ],
      saksi: [
        ['Lois Lane', 'Reporter', 0, 'the contract', 'She is chasing a headline.'],
        ['Mercy Graves', 'Luthor’s aide', 1, 'the warehouse stock', 'She secretly wants to run LexCorp.'],
      ],
      twist: 'Mercy sold the weapons with a copied signature.',
      pasal: 'Dangerous arms dealing',
      profil: 'A genius billionaire nobody likes.',
      kronologi: ['The store is opened.', 'Weapons spread.', 'The contract leaks.'],
      keterangan: ['My source is solid.', 'Mr. Luthor rarely visits.'],
      uraianBukti: ['A contract sheet.', 'A green rock with a company label.', 'A missing-stock report.'],
      pembelaan: 'I am wicked, not this careless.',
    },
  },
  {
    kategori: ['populer'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Jack Menggugat Rose: Pintu Itu Cukup Berdua',
      terdakwa: 'Rose',
      dakwaan: 'Tidak memberi Jack tempat di atas pintu yang terapung.',
      bukti: [
        ['Ukuran pintu kayu', 0, 'Yang diukur ternyata pintu replika.'],
        ['Uji daya apung', 0, ''],
        ['Catatan kesaksian penyintas', 1, ''],
      ],
      saksi: [
        ['Jack', 'Penggugat', 0, 'malam di air es', 'Ia masih sakit hati.'],
        ['Molly Brown', 'Penumpang sekoci', 1, 'apa yang terlihat', 'Sekocinya tidak kembali menolong.'],
      ],
      twist: 'Pintunya cukup lebar, tetapi tenggelam jika dinaiki berdua.',
      pasal: 'Lalai menolong',
      profil: 'Penyintas yang dihakimi seluruh penonton.',
      kronologi: ['Kapal karam.', 'Rose naik ke pintu.', 'Jack tetap di air.'],
      keterangan: ['Masih ada tempat di sebelahnya!', 'Gelap sekali malam itu.'],
      uraianBukti: ['Gambar dan ukuran pintu.', 'Percobaan di kolam.', 'Cerita para penyintas.'],
      pembelaan: 'Aku sudah berjanji tidak akan melepaskannya.',
    },
    en: {
      judul: 'Jack v. Rose: That Door Fit Two',
      terdakwa: 'Rose',
      dakwaan: 'Not making room for Jack on the floating door.',
      bukti: [
        ['Door measurements', 0, 'The door measured was a replica.'],
        ['Buoyancy test', 0, ''],
        ['Survivor statements', 1, ''],
      ],
      saksi: [
        ['Jack', 'Plaintiff', 0, 'the night in icy water', 'He is still hurt.'],
        ['Molly Brown', 'Lifeboat passenger', 1, 'what could be seen', 'Her boat did not go back.'],
      ],
      twist: 'The door was wide enough but sank with two aboard.',
      pasal: 'Failure to rescue',
      profil: 'A survivor judged by every viewer.',
      kronologi: ['The ship sinks.', 'Rose climbs on the door.', 'Jack stays in the water.'],
      keterangan: ['There was room beside her!', 'It was very dark.'],
      uraianBukti: ['Sketch and size of the door.', 'A pool experiment.', 'Survivor accounts.'],
      pembelaan: 'I promised I would never let go.',
    },
  },
  {
    kategori: ['populer'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Misteri Tiket Emas',
      terdakwa: 'Willy Wonka',
      dakwaan: 'Membiarkan anak-anak celaka di pabrik cokelatnya.',
      bukti: [
        ['Kontrak tiket emas', 0, 'Halaman peringatan ditambahkan setelah tur.'],
        ['Rekaman ruang cokelat', 0, ''],
        ['Papan peringatan di pabrik', 1, ''],
      ],
      saksi: [
        ['Charlie', 'Peserta tur', 0, 'kejadian selama tur', 'Ia berharap mewarisi pabrik.'],
        ['Oompa Loompa', 'Pekerja pabrik', 1, 'aturan keselamatan', 'Ia takut kehilangan pekerjaan.'],
      ],
      twist: 'Peringatan sudah dipasang, tetapi dicabut oleh mata-mata perusahaan saingan.',
      pasal: 'Kelalaian yang membahayakan anak',
      profil: 'Pembuat cokelat eksentrik yang hobi berteka-teki.',
      kronologi: ['Tiket ditemukan.', 'Tur dimulai.', 'Anak-anak hilang satu per satu.'],
      keterangan: ['Dia tidak terlihat kaget.', 'Kami sudah bernyanyi memperingatkan.'],
      uraianBukti: [
        'Lembar kontrak kecil.',
        'Video dari sungai cokelat.',
        'Papan bertuliskan dilarang menyentuh.',
      ],
      pembelaan: 'Saya sudah bilang jangan. Pelan sekali, tapi sudah.',
    },
    en: {
      judul: 'The Golden Ticket Mystery',
      terdakwa: 'Willy Wonka',
      dakwaan: 'Letting children come to harm in his chocolate factory.',
      bukti: [
        ['Golden ticket contract', 0, 'The warning page was added after the tour.'],
        ['Chocolate room footage', 0, ''],
        ['Factory warning signs', 1, ''],
      ],
      saksi: [
        ['Charlie', 'Tour guest', 0, 'events on the tour', 'He hopes to inherit the factory.'],
        ['Oompa Loompa', 'Factory worker', 1, 'safety rules', 'He fears losing his job.'],
      ],
      twist: 'Signs were posted but a rival’s spy removed them.',
      pasal: 'Negligence endangering children',
      profil: 'An eccentric chocolatier who loves riddles.',
      kronologi: ['Tickets are found.', 'The tour starts.', 'Children vanish one by one.'],
      keterangan: ['He did not look surprised.', 'We sang them a warning.'],
      uraianBukti: ['A tiny-print contract.', 'Video of the chocolate river.', 'A do-not-touch sign.'],
      pembelaan: 'I did say no. Very quietly, but I did.',
    },
  },
  {
    kategori: ['populer'],
    kunci: null,
    sulit: false,
    id: {
      judul: 'Kutukan Jarum Pintal',
      terdakwa: 'Maleficent',
      dakwaan: 'Mengutuk Putri Aurora hingga tertidur.',
      bukti: [
        ['Jarum pintal terkutuk', 0, 'Jarum yang disita bukan jarum di menara.'],
        ['Saksi mata pesta kelahiran', 0, ''],
        ['Perintah raja membakar alat pintal', 1, ''],
      ],
      saksi: [
        ['Flora', 'Peri baik', 0, 'hari pesta kelahiran', 'Ia yang lupa mengundang Maleficent.'],
        ['Diaval', 'Pengikut', 1, 'keberadaan Maleficent', 'Ia setia karena berutang nyawa.'],
      ],
      twist: 'Kutukan diucapkan, tetapi jarum di menara disiapkan orang istana yang mengincar takhta.',
      pasal: 'Sihir yang membahayakan',
      profil: 'Peri bertanduk yang tersinggung tidak diundang.',
      kronologi: ['Pesta digelar.', 'Kutukan diucapkan.', 'Aurora tertidur.'],
      keterangan: ['Kami semua mendengarnya.', 'Ia tidak ke menara hari itu.'],
      uraianBukti: ['Jarum dalam kotak kaca.', 'Daftar tamu pesta.', 'Maklumat kerajaan.'],
      pembelaan: 'Saya marah soal undangan. Itu saja yang saya akui.',
    },
    en: {
      judul: 'The Spindle Curse',
      terdakwa: 'Maleficent',
      dakwaan: 'Cursing Princess Aurora into sleep.',
      bukti: [
        ['Cursed spindle', 0, 'The seized needle is not the one from the tower.'],
        ['Christening eyewitness', 0, ''],
        ['Royal order to burn spinning wheels', 1, ''],
      ],
      saksi: [
        ['Flora', 'Good fairy', 0, 'the christening', 'She forgot to invite Maleficent.'],
        ['Diaval', 'Follower', 1, 'where Maleficent was', 'He owes her his life.'],
      ],
      twist: 'The curse was spoken, but a courtier after the throne set up the tower needle.',
      pasal: 'Harmful sorcery',
      profil: 'A horned fairy offended at not being invited.',
      kronologi: ['A feast is held.', 'The curse is spoken.', 'Aurora sleeps.'],
      keterangan: ['We all heard it.', 'She did not go to the tower.'],
      uraianBukti: ['A needle in a glass box.', 'The guest list.', 'A royal decree.'],
      pembelaan: 'I was cross about the invitation. That is all I admit.',
    },
  },
  {
    kategori: ['populer'],
    kunci: null,
    sulit: false,
    cerita: true,
    id: {
      judul: 'Kira di Kursi Terdakwa',
      terdakwa: 'Light Yagami',
      dakwaan: 'Membunuh ratusan orang dengan sebuah buku catatan.',
      twist: 'Ada buku kedua. Sebagian nama ditulis tangan lain yang ingin Light menanggung semuanya.',
      pasal: 'Pembunuhan berencana',
      profil: 'Siswa teladan, anak polisi.',
      kronologi: ['Penjahat mati serentak.', 'L menyiarkan jebakan.', 'Light ditangkap.'],
      pembelaan: 'Sejak kapan menulis itu membunuh?',
      pengantar: 'Bab 1. Detektif terbaik dunia yakin. Buktikan ia terburu-buru.',
      bukti: [
        ['Rekaman kamera di kamar Light', 0, 'Rekaman dipotong tepat saat nama-nama korban muncul.'],
        ['Buku catatan hitam', 0, ''],
        ['Catatan belajar Light', 1, ''],
      ],
      uraianBukti: [
        'Light menulis sambil makan keripik.',
        'Berisi ratusan nama.',
        'Jadwal les saat beberapa kematian.',
      ],
      saksi: [
        ['L', 'Detektif', 0, 'pola kematian', 'Ia mempertaruhkan reputasinya.'],
        ['Misa Amane', 'Model', 1, 'malam penyiaran', 'Ia rela berbohong demi Light.'],
      ],
      keterangan: ['Kematian mengikuti jam pulang sekolahnya.', 'Dia bersama saya.'],
    },
    en: {
      judul: 'Kira in the Dock',
      terdakwa: 'Light Yagami',
      dakwaan: 'Killing hundreds with a notebook.',
      twist: 'There is a second notebook. Another hand wrote some names so Light takes all the blame.',
      pasal: 'Premeditated murder',
      profil: 'Top student, a policeman’s son.',
      kronologi: ['Criminals die at once.', 'L airs a trap.', 'Light is arrested.'],
      pembelaan: 'Since when does writing kill?',
      pengantar: 'Chapter 1. The world’s best detective is sure. Prove he rushed.',
      bukti: [
        ['Camera footage of Light’s room', 0, 'It is cut exactly when victim names appear.'],
        ['Black notebook', 0, ''],
        ['Light’s study log', 1, ''],
      ],
      uraianBukti: [
        'Light writes while eating chips.',
        'Hundreds of names.',
        'Tutoring during several deaths.',
      ],
      saksi: [
        ['L', 'Detective', 0, 'the death pattern', 'His reputation is at stake.'],
        ['Misa Amane', 'Model', 1, 'broadcast night', 'She would lie for Light.'],
      ],
      keterangan: ['Deaths follow his school hours.', 'He was with me.'],
    },
  },
  {
    kategori: ['populer'],
    kunci: null,
    sulit: false,
    cerita: true,
    id: {
      judul: 'Malam Klan Uchiha',
      terdakwa: 'Itachi Uchiha',
      dakwaan: 'Membantai klannya sendiri dalam satu malam.',
      twist:
        'Itachi menjalankan perintah rahasia untuk mencegah perang saudara, dan memilih dibenci demi adiknya.',
      pasal: 'Pembunuhan massal',
      profil: 'Jenius Anbu yang pendiam.',
      kronologi: ['Klan merencanakan kudeta.', 'Perintah turun diam-diam.', 'Desa mengumumkan pengkhianat.'],
      pembelaan: 'Biarkan adik saya tidak mendengar ini.',
      pengantar: 'Bab 2. Terdakwa tidak mau dibela. Lawan juga rahasia desanya.',
      bukti: [
        ['Kesaksian tertulis warga desa', 0, 'Ditulis sehari sebelum kejadian.'],
        ['Pedang berlambang Anbu', 0, ''],
        ['Gulungan perintah tanpa nama', 1, ''],
      ],
      uraianBukti: ['Menyebut Itachi sendirian.', 'Ditemukan di lokasi.', 'Bersegel dewan desa.'],
      saksi: [
        ['Sasuke Uchiha', 'Adik terdakwa', 0, 'malam pembantaian', 'Dendamnya sudah jadi tujuan hidup.'],
        ['Danzo Shimura', 'Tetua desa', 1, 'isi perintah', 'Ia sendiri yang meneken perintah.'],
      ],
      keterangan: ['Dia menyuruh saya membencinya.', 'Saya tidak tahu apa-apa.'],
    },
    en: {
      judul: 'The Night of the Uchiha',
      terdakwa: 'Itachi Uchiha',
      dakwaan: 'Massacring his own clan in one night.',
      twist: 'Itachi obeyed a secret order to stop a civil war and chose to be hated for his brother.',
      pasal: 'Mass murder',
      profil: 'A quiet Anbu prodigy.',
      kronologi: ['The clan plots a coup.', 'A secret order is given.', 'The village names a traitor.'],
      pembelaan: 'Do not let my brother hear this.',
      pengantar: 'Chapter 2. Your client refuses defence, and the village hides secrets.',
      bukti: [
        ['Villagers’ written statement', 0, 'It is dated a day before the event.'],
        ['Anbu blade', 0, ''],
        ['Unsigned order scroll', 1, ''],
      ],
      uraianBukti: ['Says Itachi acted alone.', 'Found at the scene.', 'Sealed by the council.'],
      saksi: [
        ['Sasuke Uchiha', 'His brother', 0, 'that night', 'Revenge is his whole life.'],
        ['Danzo Shimura', 'Village elder', 1, 'the order', 'He signed it himself.'],
      ],
      keterangan: ['He told me to hate him.', 'I know nothing.'],
    },
  },
  {
    kategori: ['populer'],
    kunci: null,
    sulit: false,
    cerita: true,
    id: {
      judul: 'Planet yang Hilang',
      terdakwa: 'Darth Vader',
      dakwaan: 'Menghancurkan planet Alderaan.',
      twist: 'Tarkin yang memberi perintah. Vader hadir dan diam, dan diam itu yang harus ditimbang.',
      pasal: 'Kejahatan perang',
      profil: 'Tangan kanan Kaisar.',
      kronologi: ['Leia ditawan.', 'Meriam diarahkan.', 'Alderaan lenyap.'],
      pembelaan: 'Kurangnya imanmu pada pembelaanku mengganggu.',
      pengantar: 'Bab 3. Semua orang ingin ia bersalah, termasuk juri.',
      bukti: [
        ['Hologram perintah tembak', 0, 'Suara Vader ditempel: napas topengnya tidak terdengar.'],
        ['Daftar kru stasiun', 0, ''],
        ['Log komando stasiun', 1, ''],
      ],
      uraianBukti: ['Perintah menembak.', 'Vader tercatat hadir.', 'Kode tembak milik Grand Moff Tarkin.'],
      saksi: [
        ['Putri Leia', 'Penyintas', 0, 'detik penembakan', 'Planetnya musnah dan ia ingin ada yang dihukum.'],
        [
          'Admiral Motti',
          'Perwira tinggi stasiun',
          1,
          'rantai perintah',
          'Ia sendiri mendukung penembakan itu.',
        ],
      ],
      keterangan: ['Dia menahan saya saat itu.', 'Perintah datang dari Tarkin.'],
    },
    en: {
      judul: 'The Missing Planet',
      terdakwa: 'Darth Vader',
      dakwaan: 'Destroying the planet Alderaan.',
      twist: 'Tarkin gave the order. Vader stood by in silence, and that silence must be weighed.',
      pasal: 'War crimes',
      profil: 'The Emperor’s right hand.',
      kronologi: ['Leia is captured.', 'The cannon turns.', 'Alderaan is gone.'],
      pembelaan: 'I find your doubt in my defence disturbing.',
      pengantar: 'Chapter 3. Everyone wants him guilty, the jury too.',
      bukti: [
        ['Hologram of the firing order', 0, 'Vader’s voice is pasted in: no mask breathing.'],
        ['Station crew list', 0, ''],
        ['Station command log', 1, ''],
      ],
      uraianBukti: ['The order to fire.', 'Vader was aboard.', 'The firing code is Grand Moff Tarkin’s.'],
      saksi: [
        ['Princess Leia', 'Survivor', 0, 'the moment of firing', 'Her world is gone and someone must pay.'],
        ['Admiral Motti', 'Senior station officer', 1, 'chain of command', 'He backed the firing himself.'],
      ],
      keterangan: ['He held me there.', 'Tarkin gave the order.'],
    },
  },
  {
    kategori: ['populer'],
    kunci: null,
    sulit: false,
    cerita: true,
    id: {
      judul: 'Gemuruh Terakhir',
      terdakwa: 'Eren Yeager',
      dakwaan: 'Melepaskan barisan raksasa yang meratakan dunia.',
      twist: 'Eren sengaja menjadikan dirinya musuh dunia agar teman-temannya dikenang sebagai penyelamat.',
      pasal: 'Genosida',
      profil: 'Pejuang kebebasan yang berubah.',
      kronologi: ['Marley menyerang pulau.', 'Tembok runtuh.', 'Dunia terinjak.'],
      pembelaan: 'Saya terus maju. Itu saja.',
      pengantar: 'Bab final. Kesalahannya nyata. Seberapa jauh bisa Anda bela?',
      bukti: [
        ['Surat pengakuan Eren', 0, 'Tulisan tangannya milik orang lain.'],
        ['Peta jalur raksasa', 0, ''],
        ['Ingatan yang dibagikan', 1, ''],
      ],
      uraianBukti: [
        'Menyatakan benci pada semua manusia.',
        'Jalur dari pulau ke daratan.',
        'Eren menangis sebelum berangkat.',
      ],
      saksi: [
        ['Reiner Braun', 'Prajurit Marley', 0, 'niat terdakwa', 'Ia ingin dosanya sendiri terlupakan.'],
        ['Mikasa Ackerman', 'Saudari angkat', 1, 'sikap Eren', 'Ia tidak sanggup melihatnya bersalah.'],
      ],
      keterangan: ['Dia bilang akan terus maju.', 'Itu bukan seluruh dirinya.'],
    },
    en: {
      judul: 'The Last Rumbling',
      terdakwa: 'Eren Yeager',
      dakwaan: 'Unleashing the giants that flattened the world.',
      twist: 'Eren made himself the world’s enemy so his friends would be remembered as saviours.',
      pasal: 'Genocide',
      profil: 'A freedom fighter who turned.',
      kronologi: ['Marley attacks.', 'The walls fall.', 'The world is trampled.'],
      pembelaan: 'I keep moving forward. That is all.',
      pengantar: 'Final chapter. The harm is real. How far can you defend him?',
      bukti: [
        ['Eren’s confession letter', 0, 'The handwriting is someone else’s.'],
        ['Map of the march', 0, ''],
        ['Shared memory', 1, ''],
      ],
      uraianBukti: [
        'Declares hatred of all people.',
        'Route from island to mainland.',
        'Eren wept before leaving.',
      ],
      saksi: [
        ['Reiner Braun', 'Marley soldier', 0, 'his intent', 'He wants his own sins forgotten.'],
        ['Mikasa Ackerman', 'Adoptive sister', 1, 'how Eren was', 'She cannot bear his guilt.'],
      ],
      keterangan: ['He said he would keep moving.', 'That is not all of him.'],
    },
  },
  {
    kategori: ['dongeng'],
    kunci: 0,
    sulit: false,
    id: {
      judul: 'Tiga Babi Kecil Menggugat',
      terdakwa: 'Serigala Besar',
      dakwaan: 'Merobohkan dua rumah dan mengancam penghuninya.',
      bukti: [
        ['Surat flu dari tabib', 0, 'Tanggalnya sehari setelah rumah roboh.'],
        ['Bulu serigala di puing jerami', 0, ''],
        ['Catatan angin kencang', 1, ''],
      ],
      saksi: [
        ['Babi Ketiga', 'Pemilik rumah bata', 0, 'malam perobohan', 'Ia menjual jasa bangun rumah bata.'],
        [
          'Si Tudung Merah',
          'Warga hutan',
          1,
          'kebiasaan Serigala',
          'Ia ingin terlihat adil kepada bekas musuhnya.',
        ],
      ],
      twist: 'Serigala sengaja meniup kedua rumah, lalu memakai flu sebagai alasan.',
      pasal: 'Perusakan dan pengancaman',
      profil: 'Serigala, punya riwayat buruk di hutan.',
      kronologi: [
        'Serigala mengetuk pintu.',
        'Rumah jerami dan kayu roboh.',
        'Ketiga babi berlindung di rumah bata.',
      ],
      keterangan: ['Saya dengar dia mengancam akan meniup.', 'Akhir-akhir ini dia memang sering bersin.'],
      uraianBukti: [
        'Surat sakit bercap tabib.',
        'Bulu abu-abu di antara jerami.',
        'Laporan cuaca malam itu.',
      ],
      pembelaan: 'Saya cuma bersin.',
    },
    en: {
      judul: 'The Three Little Pigs Press Charges',
      terdakwa: 'Big Bad Wolf',
      dakwaan: 'Flattening two houses and threatening those inside.',
      bukti: [
        ['Healer’s flu note', 0, 'It is dated a day after the houses fell.'],
        ['Wolf fur in the straw', 0, ''],
        ['Strong wind record', 1, ''],
      ],
      saksi: [
        [
          'Third Little Pig',
          'Owner of the brick house',
          0,
          'the night of the collapse',
          'He sells brick house building.',
        ],
        [
          'Red Riding Hood',
          'Forest resident',
          1,
          'the Wolf’s habits',
          'She wants to look fair to an old enemy.',
        ],
      ],
      twist: 'The Wolf blew down both houses on purpose and used the flu as cover.',
      pasal: 'Property damage and threats',
      profil: 'The Wolf has a bad record in the forest.',
      kronologi: [
        'The Wolf knocks.',
        'The straw and stick houses fall.',
        'The pigs shelter in the brick house.',
      ],
      keterangan: ['I heard him threaten to blow.', 'He has been sneezing a lot lately.'],
      uraianBukti: [
        'A sick note with a healer’s stamp.',
        'Grey fur in the straw.',
        'That night’s weather report.',
      ],
      pembelaan: 'I only sneezed.',
    },
  },
];

// 20 perkara tambahan (teks Indonesia; mode EN memakai teks yang sama)
`Timun Emas dan Garam~Buto Ijo~Mengejar dan mengancam seorang anak.~Jejak di halaman~Jejaknya jejak kerbau.~Kantong garam kosong~Surat janji Mbok Srini~Timun Mas~Ingin Buto dijauhkan selamanya.~Dia mengejar saya sampai lumpur.~Mbok Srini~Takut janjinya terbongkar.~Dulu saya memang berjanji padanya.~Buto menagih janji, tetapi tetap mengejar dengan ancaman.~Petani,Pertapa,Burung Gagak
Selendang yang Hilang~Jaka Tarub~Menyembunyikan selendang milik bidadari.~Sehelai benang di sungai~Warnanya tidak sama dengan selendang.~Selendang di lumbung padi~Catatan bantuan untuk Nawang Wulan~Nawang Wulan~Ingin kembali ke kahyangan.~Selendang itu ada di lumbungnya.~Nawang Asih~Tidak mau kehilangan ayah.~Ayah selalu merawat ibu.~Jaka menyimpan selendang dengan sengaja.~Ki Ageng,Bidadari,Tetangga
Seribu Candi Kurang Satu~Roro Jonggrang~Menggagalkan pekerjaan dengan fajar palsu.~Patung tanpa kepala~Sudah rusak sebelum malam itu.~Lesung dan jerami terbakar~Surat paksaan menikah~Bandung Bondowoso~Merasa dipermalukan.~Ayam berkokok sebelum waktunya.~Dayang Istana~Takut pada Bandung.~Putri dipaksa menerima lamaran.~Fajar palsu dibuat karena Roro dipaksa menikah.~Prabu Baka,Jin Pekerja,Penumbuk Padi
Lulur Hitam di Istana~Purbararang~Meracuni kulit adiknya.~Botol kosong di taman~Botol itu berisi minyak rambut.~Mangkuk lulur hitam~Catatan sakit dari tabib~Purbasari~Ingin takhtanya kembali.~Kulit saya berubah setelah dilulur.~Indrajaya~Ingin menjadi pendamping ratu.~Purbararang bersama saya malam itu.~Purbararang memesan lulur itu demi takhta.~Lutung Kasarung,Ni Ronde,Prabu Tapa
Keong di Tempayan~Dewi Galuh~Menyuruh penyihir mengutuk saudarinya.~Cangkang di pantai~Cangkang biasa dari pasar.~Surat kepada penyihir~Catatan perjalanan istana~Candra Kirana~Ingin kembali kepada tunangannya.~Saya dikutuk setelah dia datang.~Mbok Rondo~Takut kehilangan teman serumah.~Keong itu memasak untuk saya.~Surat Galuh memang meminta kutukan.~Raden Inu,Nenek Sihir,Burung Gagak
Bubur Tiga Mangkuk~Goldilocks~Masuk rumah dan merusak perabot.~Rambut di pagar~Itu bulu jagung.~Kursi kecil patah~Pintu yang tidak terkunci~Papa Bear~Ingin ganti rugi penuh.~Bubur saya dicicipi.~Baby Bear~Ingin punya teman.~Dia bilang tersesat dan lapar.~Ia tersesat, tetapi kursi patah karena ulahnya.~Mama Bear,Tupai,Tukang Kayu
Harpa di Atas Awan~Jack~Mengambil harpa emas milik raksasa.~Sidik jari di awan~Awan tidak menyimpan sidik jari.~Harpa di rumah Jack~Daftar harta ayah Jack~Raksasa~Ingin hartanya kembali.~Bocah itu membawa harpaku.~Ibu Jack~Takut hidup miskin lagi.~Harpa itu dulu milik suami saya.~Harta itu memang pernah dirampas dari ayah Jack.~Penjual Kacang,Istri Raksasa,Sapi Milky
Apel Merah~Ratu Jahat~Memberi apel beracun.~Cermin retak~Retaknya sudah lama.~Sisa apel beracun~Jadwal jamuan istana~Putri Salju~Ingin Ratu dihukum.~Nenek itu memaksa saya mencicipi.~Pemburu~Takut pada Ratu.~Ratu bersamaku sore itu.~Ratu menyamar sebagai nenek penjual apel.~Doc,Grumpy,Cermin Ajaib
Hidung yang Memanjang~Pinocchio~Menjual buku sekolah dan berbohong.~Serpihan kayu di pasar~Kayu peti biasa.~Tiket pertunjukan boneka~Daftar hadir sekolah~Geppetto~Ingin anaknya jera.~Buku itu saya beli dengan mantel saya.~Jiminy Cricket~Ingin dianggap pembimbing yang berhasil.~Dia sudah menyesal.~Buku memang dijual demi tiket.~Peri Biru,Figaro,Rubah
Jendela Kamar Anak~Peter Pan~Membawa anak pergi tanpa izin.~Debu berkilau di jalan~Itu serbuk kaca.~Jendela terbuka dari luar~Surat ajakan Wendy~Nyonya Darling~Ingin anaknya tidak pergi lagi.~Tempat tidur mereka kosong.~Wendy~Takut dimarahi.~Saya yang ingin ikut.~Wendy setuju, tetapi orang tuanya tidak dimintai izin.~Tinker Bell,John,Nana
Tart Sang Ratu~Knave of Hearts~Mencuri kue tart kerajaan.~Sajak tanpa nama~Tulisannya bukan tulisan terdakwa.~Remah di saku~Daftar tamu dapur~Ratu Hati~Ingin ada yang dihukum cepat.~Tartku hilang sebelum teh.~Alice~Ingin sidang yang adil.~Tart itu masih ada di meja.~Tart hanya dipindahkan juru masak.~Kelinci Putih,Mad Hatter,Cheshire Cat
Panah di Hutan~Robin Hood~Merampok kereta pajak.~Anak panah tanpa bulu~Bukan buatan kelompok Robin.~Karung koin berstempel~Buku pajak ganda~Sheriff Nottingham~Menutupi pungutan liarnya.~Dia mencegat keretaku.~Little John~Setia pada pemimpinnya.~Uang itu kembali ke warga.~Pajaknya dipungut dua kali, tetapi perampokan terjadi.~Marian,Friar Tuck,Pangeran John
Lampu Tukar Baru~Aladdin~Menguasai lampu milik orang lain.~Kain sorban di gua~Sorban pedagang lewat.~Lampu di kamar Aladdin~Cerita gua terkunci~Penyihir Maghribi~Ingin lampu itu untuk berkuasa.~Aku yang menemukan gua itu.~Putri Badroulbadour~Melindungi suaminya.~Penyihir meninggalkannya di dalam gua.~Penyihir meninggalkan Aladdin dan haknya gugur.~Jin Lampu,Sultan,Ibu Aladdin
Seruling Hamelin~Peniup Seruling~Membawa pergi anak-anak kota.~Sepatu di sungai~Ukurannya sepatu orang dewasa.~Saksi nada seruling~Kontrak upah yang diingkari~Wali Kota~Menutupi utang upah.~Dia meniup dan mereka mengikuti.~Anak Pincang~Ingin teman-temannya pulang.~Wali kota menertawakan tagihannya.~Upah diingkari, tetapi anak dibawa sebagai balasan.~Penjual Roti,Ibu Kota,Tikus
Tempayan Minyak~Morgiana~Melukai tamu di rumah tuannya.~Tanda kapur di pintu~Ditulis setelah kejadian.~Belati tamu~Tempayan berisi penyamun~Pemimpin Penyamun~Membalas kelompoknya.~Saya hanya pedagang minyak.~Ali Baba~Takut rahasia gua terbongkar.~Dia menyelamatkan nyawa kami.~Morgiana bertindak membela penghuni rumah.~Kasim,Tukang Sepatu,Abdullah
Daging di Kapal~Monkey D. Luffy~Menghabiskan persediaan daging kapal.~Tulang di dek~Tulang ikan, bukan daging.~Gembok kulkas rusak~Jadwal jaga malam~Sanji~Ingin Luffy dijatah.~Persediaan seminggu lenyap.~Zoro~Malas ikut disalahkan.~Kapten tidur di sebelahku.~Luffy makan saat Zoro tertidur.~Nami,Usopp,Chopper
Permata Tengah Malam~Kaito Kid~Mencuri permata museum.~Kartu pemberitahuan~Fontnya berbeda dari kartu asli.~Kawat luncur di atap~Permata kembali esok pagi~Inspektur Nakamori~Ingin akhirnya menangkap Kid.~Aku melihat jubah putihnya.~Conan~Ingin kebenaran lengkap.~Permata di etalase sudah palsu sejak sore.~Kid mengambil yang palsu dan membongkar penipuan pemilik.~Ran,Kogoro,Sonoko
Rawa yang Diduduki~Shrek~Mengusir paksa warga negeri dongeng.~Papan peringatan baru~Catnya dibuat setelah pengusiran.~Rekaman teriakan~Surat kepemilikan rawa~Lord Farquaad~Ingin menguasai rawa.~Ogre itu mengaum pada warga.~Donkey~Ingin diakui sebagai sahabat.~Dia cuma ingin tidur tenang.~Farquaad yang membuang warga ke rawa Shrek.~Fiona,Gingy,Puss in Boots
Jatuh dari Jendela~Woody~Mendorong mainan lain dari jendela.~Goresan di meja~Goresan lama dari pensil.~Lampu belajar bergeser~Niat hanya menggeser~Buzz Lightyear~Ingin nama baik pasukannya pulih.~Lampu itu menghantamku.~Rex~Takut memihak yang salah.~Dia tidak bermaksud sejauh itu.~Woody sengaja menggeser, tetapi tidak berniat menjatuhkan.~Slinky,Bo Peep,Hamm
Kota Alengka Terbakar~Hanuman~Membakar kota Alengka.~Abu dari dapur istana~Abu itu dari tungku biasa.~Ekor yang hangus~Perintah menyulut ekor~Rahwana~Ingin Hanuman dihukum mati.~Kera itu melompat membawa api.~Sinta~Ingin utusan Rama selamat.~Pengawal Rahwana yang menyalakan ekornya.~Api disulut pengawal, lalu disebarkan Hanuman.~Wibisana,Trijata,Indrajit
Ijazah Sang Presiden (Fiksi)~Presiden Wiratama~Digugat memakai ijazah tidak sah saat mencalonkan diri.~Foto salinan ijazah viral~Capnya ditempel secara digital.~Buku induk dengan halaman longgar~Arsip wisuda kampus~Peneliti Dokumen Ratih~Yakin ada yang disembunyikan.~Salinan resmi tidak pernah diperlihatkan kepada saya.~Mantan Dekan Surono~Menjaga nama baik kampus.~Saya sendiri menyerahkan ijazah itu saat wisuda.~Ijazahnya asli, tetapi staf kampanye mengubah salinannya asal-asalan sehingga memicu curiga.~Wartawan,Alumni,Arsiparis
Korupsi MBG: Susu yang Menguap (Fiksi)~Kepala Badan Gizi Darmo~Menggelembungkan anggaran makan bergizi gratis.~Foto gudang kosong~Gudang itu milik perusahaan lain.~Faktur susu berharga dua kali lipat~Memo peringatan yang diabaikan~Guru Laras~Muridnya menerima kotak tanpa susu.~Kotaknya datang tanpa susu berminggu-minggu.~Bendahara Seno~Mencari keringanan hukuman.~Pak Darmo meneken tanpa membaca.~Wakilnya memakai katering keluarga sendiri, dan Darmo mengabaikan peringatan demi target.~Ibu Kantin,Sopir Boks,Auditor
Hadiah Kuda Kayu~Odysseus~Menipu kota Troya dengan hadiah berisi pasukan.~Surat damai palsu~Ditulis bertahun-tahun setelah perang.~Rongga di perut kuda~Peringatan yang tidak digubris~Cassandra~Ingin akhirnya dipercaya.~Saya sudah bilang kuda itu berisi.~Diomedes~Setia kepada rekan seperjuangan.~Mereka sendiri yang menarik kuda itu masuk.~Tipu muslihatnya nyata, meski warga mengabaikan peringatan.~Priam,Helen,Sinon
Wabah di Desa Girah~Calon Arang~Menyebarkan wabah ke desa.~Kendi air beracun~Kendinya baru dibuat minggu lalu.~Kitab mantra~Lamaran untuk putrinya yang ditolak semua~Mpu Bharada~Ingin desa pulih.~Kitab itu dipakai pada malam wabah.~Ratna Manggali~Tidak ingin kehilangan ibu.~Ibu marah karena aku dikucilkan.~Ia memang mengirim wabah karena putrinya dihina.~Airlangga,Bahula,Murid Calon Arang
Ongkos Menyeberang~Yuyu Kangkang~Memeras para gadis di sungai.~Capit patah di perahu~Itu capit kepiting kecil.~Daftar tarif di batu~Jembatan yang sengaja dirusak~Klenting Kuning~Ingin sungai aman dilewati.~Saya menolak bayarannya dan diancam.~Klenting Abang~Malu mengaku membayar.~Dia cuma menawarkan tumpangan.~Ia merusak jembatan agar semua harus lewat dirinya.~Ande-Ande Lumut,Klenting Ijo,Mbok Randa
Prajurit Bernama Ping~Mulan~Menyamar dan menipu tentara kekaisaran.~Surat pengakuan~Bukan tulisan tangannya.~Baju zirah ayahnya~Surat panggilan wajib militer~Chi-Fu~Ingin aturan ditegakkan.~Dia berbohong soal namanya.~Kapten Li Shang~Berutang nyawa padanya.~Tanpa dia pasukan saya habis.~Ia menyamar, demi menggantikan ayahnya yang sakit.~Mushu,Yao,Kaisar
Mawar yang Dipetik~Beast~Menyekap tamu di kastelnya.~Jejak cakar di gerbang~Jejaknya milik serigala.~Kunci sel bawah tanah~Janji pertukaran tahanan~Maurice~Trauma dikurung.~Saya dikurung hanya karena setangkai mawar.~Belle~Melihat perubahan hatinya.~Saya tinggal atas pilihan saya, lalu dilepaskan.~Ia memang menyekap Maurice, kemudian melepaskan Belle.~Lumière,Cogsworth,Gaston
Menara Tanpa Pintu~Mother Gothel~Menculik dan mengurung anak raja.~Rambut emas di pasar~Itu benang sutra.~Menara tanpa tangga~Catatan perawatan bertahun-tahun~Rapunzel~Ingin hidup bebas.~Aku tidak pernah boleh keluar.~Flynn Rider~Ingin namanya dibersihkan.~Perempuan itu sempat memberi makan dia tiap hari.~Perawatan itu demi kekuatan rambut, bukan kasih sayang.~Pascal,Maximus,Raja
Harga Sebuah Suara~Ursula~Membuat kontrak yang menjebak.~Cangkang perekam rusak~Rusak sebelum kontrak dibuat.~Kontrak bertanda tangan~Klausul tiga hari~Ariel~Ingin suaranya diakui dicuri.~Dia bilang ini kesempatan yang adil.~Flotsam~Setia pada majikan.~Putri itu membaca dan setuju.~Ursula menyabotase syarat agar kontrak mustahil dipenuhi.~Sebastian,Flounder,Raja Triton
Takhta Musim Dingin~Hans~Berusaha merebut takhta Arendelle.~Sarung tangan tertinggal~Ukurannya tidak cocok.~Pedang terhunus di teluk~Perapian yang sengaja dipadamkan~Anna~Merasa dikhianati.~Dia meninggalkanku kedinginan.~Duke Weselton~Menjaga kepentingan dagang.~Dia mengurus rakyat saat ratu pergi.~Ia menolong rakyat sambil menyusun rencana kudeta.~Olaf,Kristoff,Sven
Jurang Kawanan Banteng~Scar~Mendalangi kematian raja.~Bulu surai di batu~Warnanya surai singa lain.~Janji kepada kawanan hyena~Cerita tentang latihan auman~Simba~Ingin kebenaran tentang ayahnya.~Paman menyuruhku menunggu di jurang.~Shenzi~Takut tidak diberi makan.~Kami cuma lapar, tidak ada rencana.~Scar menyuruh hyena menggiring kawanan.~Nala,Rafiki,Zazu
Ikan di Ruang Tunggu~Dokter P. Sherman~Mengambil anak ikan dari laut.~Kacamata selam baru~Dibeli setelah kejadian.~Akuarium klinik~Catatan niat menolong~Marlin~Takut kehilangan anaknya lagi.~Dia membawa anakku ke dalam kantong.~Gill~Ingin semua penghuni akuarium bebas.~Ia mengira anak itu terdampar.~Niatnya menolong, tetapi Nemo diambil tanpa izin.~Dory,Nigel,Bloat
Pintu di Lantai Kerja~Henry Waternoose~Merencanakan penculikan anak demi energi.~Pintu tanpa nomor~Pintu latihan biasa.~Mesin penyedot jeritan~Rekaman pengakuan di ruang simulasi~Sulley~Ingin Boo pulang.~Dia mengaku di depan kamera.~Roz~Menjaga prosedur.~Perusahaan sedang hampir bangkrut.~Krisis energi nyata, tetapi ia memilih menculik.~Mike,Celia,Boo
Pagar yang Mati~John Hammond~Lalai sehingga dinosaurus lepas.~Telur retak di hutan~Itu telur reptil biasa.~Sistem pagar satu operator~Laporan risiko yang diabaikan~Ian Malcolm~Ingin peringatannya dicatat.~Saya sudah bilang ini tidak bisa dikendalikan.~Ellie Sattler~Ingin penilaian yang adil.~Pagar dimatikan karyawan yang disuap.~Sabotase terjadi, tetapi pengamanannya memang lemah.~Alan Grant,Lex,Tim
Kawah di Ladang~Vegeta~Merusak ladang warga saat latihan.~Rambut hitam di kawah~Rambut itu milik petani.~Alat pengukur tenaga pecah~Tawaran ganti rugi Bulma~Chi-Chi~Ladangnya hancur.~Dia menembak tepat ke kebun saya.~Trunks~Membela ayahnya.~Ayah membelokkan serangan dari rumah warga.~Ladang rusak karena ia melindungi rumah.~Goku,Bulma,Piccolo
Tirai Hijau~Penyihir Oz~Menipu warga dengan sihir palsu.~Topi terbang di alun-alun~Topi milik pedagang.~Mesin suara di balik tirai~Janji tertulis kepada Dorothy~Dorothy~Ingin pulang.~Dia menyuruh kami bertaruh nyawa dulu.~Scarecrow~Berterima kasih atas pengakuan.~Dia membuatku percaya pada akalku.~Sihirnya palsu dan janjinya kosong, meski nasihatnya berguna.~Tin Man,Lion,Glinda
Telur di Lembah Berlian~Sinbad~Meninggalkan awak kapal di pulau.~Peta bertinta basah~Digambar ulang kemarin.~Kantong berlian~Catatan badai nakhoda~Awak Kapal Hasan~Menuntut bagian harta.~Dia pergi membawa berlian.~Saudagar Hindbad~Kagum pada ceritanya.~Burung raksasa membawanya pergi.~Ia terbawa burung, lalu tidak kembali mencari.~Kapten,Kuli,Saudagar
Persik Keabadian~Sun Wukong~Mencuri persik kebun langit.~Bulu kera di gerbang~Itu bulu monyet penjaga.~Biji persik di sakunya~Surat tugas penjaga kebun~Ibu Ratu Barat~Pestanya kacau.~Persikku habis sebelum jamuan.~Dewa Bumi~Takut disalahkan.~Dia memang ditugasi menjaga kebun.~Ia penjaga kebun yang memakan jagaannya sendiri.~Zhu Bajie,Sha Wujing,Tang Sanzang
Uang Jimat Palsu~Si Kabayan~Menjual jimat yang tidak berkhasiat.~Jimat berlogo dukun~Logonya milik pedagang lain.~Sekantong kerikil berbungkus kain~Ucapan Kabayan di depan pembeli~Juragan Dahlan~Malu karena tertipu.~Katanya jimat itu mendatangkan emas.~Nyi Iteung~Membela suaminya.~Kang Kabayan bilang emasnya datang kalau kerja.~Ia menjual kerikil dengan janji yang sengaja dibuat licin.~Abah,Ambu,Armasan
Jam yang Berhenti di Tengah Malam~Kepala Pelayan Istana~Menyembunyikan sepatu kaca bukti identitas.~Serbuk kaca di dapur~Itu pecahan gelas.~Sepatu di laci pribadi~Perintah tertulis menunda pencarian~Pangeran~Ingin menemukan pasangannya.~Sepatu itu hilang dari bantalnya.~Grand Duke~Takut disalahkan raja.~Dia cuma menjalankan perintah.~Ratu memerintahkan sepatu disimpan, dan pelayan menurut tanpa bertanya.~Raja,Gus,Jaq`
  .split('\n')
  .forEach((b, n) => {
    const [judul, terdakwa, dakwaan, c, alasan, b2, b3, s0, m0, k0, s1, m1, k1, twist, cameo] = b.split('~');
    const x = {
      judul,
      terdakwa,
      dakwaan,
      twist,
      bukti: [
        [c, 0, alasan],
        [b2, 0, ''],
        [b3, 1, ''],
      ],
      saksi: [
        [s0, 'Saksi penuntut', 0, 'kejadian itu', m0],
        [s1, 'Saksi pembela', 1, 'peran terdakwa', m1],
      ],
      pasal: dakwaan,
      profil: terdakwa + ', baru kali ini diadili di sini.',
      kronologi: ['Kejadian berlangsung.', 'Laporan dibuat.', 'Perkara dibawa ke sidang.'],
      keterangan: [k0, k1],
      uraianBukti: [c + ' yang diajukan penuntut.', b2 + ' dari lokasi.', b3 + ' dari pihak pembela.'],
      pembelaan: 'Dengarkan cerita saya sampai selesai.',
    };
    window.KASUS.push({
      kategori: ['populer'],
      kunci: null,
      sulit: false,
      cameo: cameo.split(','),
      id: x,
      en: x,
    });
  });

// Tambahan: 30 perkara agar tiap level berisi 10.
`Kopi Tengah Malam~Kogoro Mouri~Membocorkan rahasia klien saat mabuk.~Rekaman suara di kedai~Suaranya tiruan dasi pengubah suara.~Tagihan kopi~Catatan jadwal tidur~Klien Rina~Rahasianya tersebar.~Besoknya semua orang sudah tahu.~Ran~Membela ayahnya.~Ayah tertidur sejak pukul sembilan.~Rekaman itu dibuat pemilik kedai demi gosip.~Conan,Eri,Azusa
Belut Nasi Raksasa~Genta~Menghabiskan bekal sekelas.~Butiran nasi di bangku~Nasinya dari menu kantin.~Kotak bekal kosong~Surat izin piknik~Ayumi~Ingin bekalnya diganti.~Bekalku hilang setelah istirahat.~Mitsuhiko~Takut klub detektif bubar.~Genta bersamaku di perpustakaan.~Kucing sekolah membongkar kotaknya, Genta hanya memungutnya.~Haibara,Profesor,Bu Guru
Apel yang Terlewat~Misa Amane~Membuat janji palsu kepada ribuan penggemar.~Poster acara~Posternya cetakan penggemar.~Jadwal manajer~Pesan pembatalan yang tak terkirim~Ketua Fans~Ingin uang tiket kembali.~Dia tidak pernah muncul.~Rem~Sangat melindungi Misa.~Dia menunggu kabar manajernya.~Manajer membatalkan acara tanpa memberi tahu siapa pun.~Ryuk,Matsuda,Mogi
Permen di Markas~L~Menyadap ruang istirahat tanpa izin.~Bungkus permen di ventilasi~Mereknya tidak pernah ia makan.~Kamera mungil~Surat perintah terbatas~Matsuda~Merasa dipermalukan.~Tarian saya terekam.~Watari~Setia pada L.~Kamera itu untuk mengawasi brankas.~Kameranya sah untuk brankas, tetapi arahnya digeser melewati batas.~Aizawa,Soichiro,Ryuk
Berkas Tengah Malam~Harvey Specter~Menyembunyikan bukti dari pihak lawan.~Amplop bersegel~Segelnya dipasang ulang hari ini.~Tanda terima kurir~Surel pengiriman~Travis Tanner~Ingin menang sekali saja.~Berkas itu tidak pernah sampai.~Donna~Melindungi nama firma.~Saya sendiri memanggil kurirnya.~Berkas terkirim, tetapi resepsionis lawan salah menaruhnya.~Mike,Jessica,Louis
Stempel Kucing~Louis Litt~Merusak arsip rekan kerja.~Cakaran pada map~Cakarnya bekas pembuka surat.~Bulu kucing~Rekaman lift~Katrina~Arsipnya hilang.~Semalam mapku masih utuh.~Rachel~Kasihan pada Louis.~Dia cuma mencari kucingnya.~Louis menjatuhkan arsip saat mengejar kucing lalu diam karena malu.~Harold,Gretchen,Mike
Ijazah Ingatan~Mike Ross~Berpraktik tanpa gelar resmi.~Foto wisuda~Latar fotonya hasil tempelan.~Daftar alumni diretas~Nilai ujian advokat~Jaksa Anita~Ingin meruntuhkan firma.~Namanya tidak ada di angkatan itu.~Trevor~Utang budi.~Dia memang pintar sejak dulu.~Ia lulus ujian, tetapi tidak pernah kuliah hukum.~Harvey,Jessica,Rachel
Teka-teki Lampu Kota~Riddler~Memadamkan lampu seluruh Gotham.~Kartu teka-teki~Kertasnya baru dicetak polisi.~Jadwal perbaikan gardu~Pesan ancaman lama~Komisaris Gordon~Kota ingin pelaku.~Ini persis gayanya.~Petugas Gardu~Takut dipecat.~Kabel itu sudah rapuh.~Gardu rusak karena anggaran dipangkas, ancamannya pesan lama.~Batman,Bullock,Vicki
Kalung Berkilau~Catwoman~Mencuri kalung dari pelelangan.~Bekas cakar di kaca~Cakarnya dari alat pemotong.~Sertifikat ganda~Surat warisan~Pemilik Lelang~Ingin klaim asuransi.~Saya melihat ekor hitam.~Selina Fan~Mengagumi Catwoman.~Kalung itu milik ibunya.~Ia mengambilnya kembali, tetapi tanpa jalur hukum.~Batman,Alfred,Gordon
Taco Berserakan~Deadpool~Merusak restoran saat makan siang.~Lubang di dinding~Lubang lama bekas paku.~Saus di langit-langit~Nota pembayaran lunas~Pemilik Resto~Ingin renovasi gratis.~Dia berteriak pada kamera.~Weasel~Teman lama.~Dia membayar di muka.~Ia merusak meja, tetapi dinding sudah bolong sebelumnya.~Domino,Cable,Dopinder
Arsip Merah~Black Widow~Membobol server lembaga.~Jejak sepatu~Ukurannya milik teknisi.~Kartu akses duplikat~Perintah misi tertulis~Direktur Ross~Menutupi arsipnya sendiri.~Data kami disalin.~Hawkeye~Berutang nyawa.~Dia mengembalikan data korban.~Ia membobol server untuk menyelamatkan saksi.~Fury,Steve,Yelena
Tiga Pedang Tersesat~Zoro~Menerobos kediaman bangsawan.~Goresan pedang di gerbang~Arahnya dari dalam.~Peta terbalik~Daftar tamu~Kepala Penjaga~Malu gerbangnya lemah.~Dia masuk tanpa permisi.~Chopper~Percaya kaptennya.~Dia cuma mencari toilet.~Ia benar-benar tersesat, pintunya memang terbuka.~Luffy,Nami,Usopp
Alis yang Terbakar~Sanji~Membakar dapur restoran pesaing.~Puntung di lantai~Mereknya berbeda.~Kompor bocor~Laporan gas lama~Koki Rival~Ingin pesaingnya tutup.~Kakinya menyala.~Zeff~Membela murid.~Dia mematikan apinya.~Kompor bocor menyalakan api, Sanji justru memadamkannya.~Franky,Robin,Brook
Ramen Utang~Naruto~Tidak membayar seratus mangkuk ramen.~Kupon palsu~Kuponnya cetakan kedai sendiri.~Buku utang~Janji bayar setelah misi~Penagih Baru~Mengejar komisi.~Seratus mangkuk, nol bayaran.~Iruka~Seperti ayah baginya.~Saya sudah membayar separuhnya.~Ada utang, tetapi jumlahnya digandakan penagih.~Sakura,Kakashi,Teuchi
Sekolah yang Runtuh~Gojo Satoru~Menghancurkan gedung latihan.~Retakan pondasi~Retaknya sudah tahunan.~Lubang besar di atap~Izin latihan~Kepala Sekolah~Butuh dana gedung.~Atapnya hilang sekejap.~Megumi~Segan pada gurunya.~Dia menahan serangan agar tak kena kami.~Ia melubangi atap, pondasinya memang sudah rapuh.~Yuji,Nobara,Nanami
Nilai Rahasia~Anya Forger~Menyontek saat ujian.~Kertas contekan~Tulisannya bukan milik Anya.~Jawaban yang mirip~Buku latihan~Damian~Gengsi kalah nilai.~Dia melirik terus.~Becky~Sahabat setia.~Dia belajar semalaman.~Ia menebak dengan cara aneh, contekan itu milik siswa lain.~Loid,Yor,Bond
Meteor Diskon~Saitama~Menghancurkan atap pasar.~Pecahan genting~Gentingnya dari proyek lain.~Kupon diskon~Rekaman meteor~Ketua Pasar~Ingin ganti rugi.~Dia meloncat lalu atap ambruk.~Genos~Murid setia.~Guru menghalau batu dari langit.~Atap rusak akibat lompatan yang menyelamatkan pasar.~King,Fubuki,Mumen Rider
Kotak di Punggung~Tanjiro~Menyelundupkan penumpang di kereta.~Goresan kotak~Goresan dari rak barang.~Tiket tunggal~Surat rekomendasi~Kondektur~Takut ditegur atasan.~Kotaknya bergerak sendiri.~Zenitsu~Menyukai Nezuko.~Adiknya tidak mengganggu siapa pun.~Ia membawa adiknya tanpa tiket demi keselamatan.~Inosuke,Rengoku,Giyu
Jerami Jadi Emas~Rumpelstiltskin~Menuntut anak sebagai upah.~Jerami berkilau~Itu cat kuning.~Cincin upah~Kontrak lisan~Ratu Muda~Ingin membatalkan janji.~Dia meminta anakku.~Kurir Hutan~Mendengar namanya.~Ratu setuju waktu terdesak.~Janji itu ada, tetapi dibuat di bawah ancaman raja.~Raja,Penggiling,Dayang
Kereta Salju~Ratu Salju~Membawa pergi seorang anak.~Serpihan es di jendela~Itu embun beku biasa.~Jejak kereta~Surat anak itu~Gerda~Rindu sahabatnya.~Dia lenyap bersama badai.~Rusa Kutub~Ingin pulang ke utara.~Anak itu naik sendiri.~Anak itu ikut sendiri, tetapi Ratu menahannya pulang.~Kai,Nenek,Gagak
Jamur Terlarang~Mario~Merusak blok batu milik warga.~Jejak sepatu besar~Ukurannya milik Wario.~Koin di saku~Permintaan tolong Putri~Toad~Rumahnya retak.~Dia memukul blok dengan kepala.~Luigi~Membela kakak.~Kami buru-buru menolong Putri.~Ia memecahkan blok demi penyelamatan darurat.~Peach,Yoshi,Wario
Listrik Padam~Pikachu~Menyetrum gardu desa.~Kabel gosong~Gosongnya karena petir lama.~Catatan lonjakan daya~Laporan cuaca~Kepala Desa~Butuh kambing hitam.~Ada kilat kuning.~Ash~Partner setia.~Dia tidur di ranselku.~Petir menyambar gardu, Pikachu hanya lewat.~Misty,Brock,Meowth
Kepiting yang Terkunci~Mr. Krabs~Memotong upah karyawan diam-diam.~Slip gaji~Angkanya ditulis ulang Plankton.~Brankas penuh receh~Buku jam kerja~SpongeBob~Ingin lembur dihargai.~Upahku tinggal dua koin.~Squidward~Tak mau repot.~Potongannya untuk seragam.~Ia memang memotong upah, slip terparah dipalsukan Plankton.~Patrick,Sandy,Pearl
Ramuan Terkunci~Profesor Snape~Menyita barang murid tanpa alasan.~Botol kosong~Itu botol tinta.~Daftar sitaan~Peraturan sekolah~Harry~Kesal pada gurunya.~Dia mengambil tanpa penjelasan.~Dumbledore~Mempercayainya.~Botol itu berisiko meledak.~Penyitaannya sah, tetapi ia menahan barang terlalu lama.~Ron,Hermione,Draco
Kartu di Kantin~Han Solo~Curang dalam permainan kartu.~Kartu cadangan~Coraknya berbeda dari dek meja.~Saksi pelayan~Catatan taruhan~Lando~Ingin kapalnya kembali.~Kartunya muncul dari lengan.~Chewbacca~Sobat setia.~Ia menang dengan jujur.~Lawan menyelipkan kartu untuk menjebaknya.~Luke,Leia,Greedo
Kompas Pinjaman~Jack Sparrow~Membawa kabur kapal pelabuhan.~Topi di dermaga~Topi tiruan pedagang.~Kompas rusak~Surat pinjam kapal~Komodor~Malu kapalnya lepas.~Dia melambai sambil berlayar.~Gibbs~Awak setia.~Suratnya ditandatangani.~Surat pinjam itu asli, tetapi batas waktunya dilanggar.~Will,Elizabeth,Barbossa
Biola Tengah Malam~Irene Adler~Memeras bangsawan dengan foto.~Foto kabur~Bayangannya tempelan.~Surat beraroma~Buku harian perjalanan~Bangsawan~Takut reputasinya.~Dia meminta bayaran.~Watson~Menjunjung fakta.~Foto itu ia simpan untuk melindungi diri.~Ia menyimpan foto sebagai perisai, bukan untuk memeras.~Holmes,Lestrade,Hudson
Papan Iklan Saul~Saul Goodman~Memasang iklan yang menyesatkan.~Brosur janji menang~Brosur dicetak pesaing.~Papan iklan~Rekaman klien puas~Howard~Merasa ditiru.~Logonya mirip milik kami.~Kim~Mengenalnya baik.~Ia tidak menjanjikan hasil.~Desainnya sengaja meniru, tetapi brosur janji menang palsu.~Mike,Nacho,Chuck
Catur Balai Kota~Lelouch~Menghasut warga berdemo ricuh.~Topeng hitam~Topeng cendera mata pasar.~Naskah pidato~Izin unjuk rasa~Kepala Keamanan~Menutupi tindakan kasar.~Pidatonya membakar massa.~Suzaku~Sahabat lama.~Ia meminta massa tetap damai.~Aksi itu berizin, ricuh dimulai petugas.~C.C.,Kallen,Nunnally
Mantel Berbintik~Cruella~Menculik anak anjing tetangga.~Bulu di mantel~Bulunya sintetis.~Mobil di gang~Kuitansi pembelian~Roger~Ingin anjingnya aman.~Mobilnya terparkir semalam.~Jasper~Takut dipecat.~Kami yang disuruh.~Ia menyuruh penculikan meski mantelnya sintetis.~Anita,Pongo,Perdita`
  .split('\n')
  .forEach((b, n) => {
    const [judul, terdakwa, dakwaan, c, alasan, b2, b3, s0, m0, k0, s1, m1, k1, twist, cameo] = b.split('~');
    const x = {
      judul,
      terdakwa,
      dakwaan,
      twist,
      bukti: [
        [c, 0, alasan],
        [b2, 0, ''],
        [b3, 1, ''],
      ],
      saksi: [
        [s0, 'Saksi penuntut', 0, 'kejadian itu', m0],
        [s1, 'Saksi pembela', 1, 'peran terdakwa', m1],
      ],
      pasal: dakwaan,
      profil: terdakwa + ', baru kali ini diadili di sini.',
      kronologi: ['Kejadian berlangsung.', 'Laporan dibuat.', 'Perkara dibawa ke sidang.'],
      keterangan: [k0, k1],
      uraianBukti: [c + ' yang diajukan penuntut.', b2 + ' dari lokasi.', b3 + ' dari pihak pembela.'],
      pembelaan: 'Dengarkan cerita saya sampai selesai.',
    };
    window.KASUS.push({
      kategori: ['populer'],
      kunci: null,
      sulit: false,
      cameo: cameo.split(','),
      id: x,
      en: x,
    });
  });

// Pengganti kasus lemah: [indeks, data]
[
  [
    87,
    `Lukisan yang Tersenyum~Mr. Bean~Merusak lukisan galeri.~Rekaman bersin~Jam rekamannya sebelum lukisan dipajang.~Cat basah di dasi~Sketsa wajah pengganti di saku~Kurator~Takut dipecat.~Ibu di lukisan itu kini nyengir.~Penjaga Malam~Tertidur saat tugas.~Dia cuma mencoba mengelapnya.~Ia merusaknya tanpa sengaja, lalu diam-diam menimpa dengan gambarnya sendiri.~Teddy,Irma,Satpam~Bean diminta menjaga lukisan.;Ia bersin di depan kanvas.;Paginya wajah lukisan berubah.~Saya hanya ingin membersihkannya.`,
  ],
  [
    83,
    `Rapor yang Hilang~Shinchan~Membuang rapor teman sekelas.~Jejak krayon di tas~Warna itu tidak ada di kotak Shinchan.~Sobekan kertas di kandang~Foto kelinci sekolah mengunyah~Kazama~Malu nilainya turun.~Dia terakhir memegang tasku.~Nene~Penanggung jawab kandang.~Pintu kandang lupa kukunci.~Shinchan hanya meminjam tas; raporku jatuh ke kandang kelinci.~Masao,Bo,Bu Guru~Rapor dibagikan.;Tas tertukar saat bermain.;Rapor ditemukan tercabik.~Aku cuma cari biskuit!`,
  ],
  [
    76,
    `Peti Uang Paman Gober~Donal Bebek~Mencuri koin keberuntungan.~Bulu putih di brankas~Semua keluarga bebek berbulu putih.~Koin di kantong baju kerja~Daftar cucian hari itu~Paman Gober~Tidak mau membayar upah.~Koinku hilang setelah dia mengepel.~Kwik~Membela pamannya.~Baju itu dicuci bersama kain lap brankas.~Koin terbawa kain lap ke cucian; Donal tidak pernah tahu.~Kwek,Kwak,Desi~Donal membersihkan brankas.;Koin dinyatakan hilang.;Koin muncul di jemuran.~Upah saya saja belum dibayar!`,
  ],
  [
    101,
    `Tanda Tangan Nenek~Saul Goodman~Memalsukan surat kuasa klien lansia.~Surat kuasa berkop firma~Kopnya desain yang belum dipakai saat itu.~Transfer ke rekening Saul~Rekaman klien membaca surat~Howard~Ingin klien itu kembali.~Nenek itu tidak pernah setuju.~Kim~Mengenal cara kerjanya.~Dia membacakan surat itu dua kali.~Persetujuannya sah, tetapi Saul menagih biaya terlalu besar.~Chuck,Francesca,Mike~Klien pindah ke Saul.;Surat kuasa diteken.;Keluarga menemukan transfer besar.~Saya licik, bukan pemalsu.`,
  ],
  [
    74,
    `Kota yang Melayang~Tony Stark~Lalai menciptakan Ultron hingga Sokovia hancur.~Foto Stark di reruntuhan~Diambil saat ia mengevakuasi warga.~Catatan uji tanpa izin~Log Ultron mengubah kodenya sendiri~Warga Sokovia~Kehilangan rumah.~Mesin itu berlogo Stark.~Bruce Banner~Merasa ikut bersalah.~Kami menyalakannya tanpa memberi tahu tim.~Ultron bertindak sendiri, tetapi Stark melewati semua pengaman.~Steve,Natasha,Thor~Proyek dijalankan diam-diam.;Ultron bangkit.;Ibu kota terangkat dari tanah.~Saya ingin melindungi bumi.`,
  ],
  [
    77,
    `Abu di Ibu Kota~Daenerys Targaryen~Membakar kota yang sudah menyerah.~Peta serangan bertanda tangan~Peta itu rencana lama sebelum pengepungan.~Lonceng tanda menyerah~Gudang api liar di bawah kota~Arya~Melihat warga terbakar.~Lonceng berbunyi, api tetap turun.~Grey Worm~Setia pada ratunya.~Ledakan hijau muncul dari bawah tanah.~Api liar memperparah, tetapi ia menyerang setelah kota menyerah.~Tyrion,Jon,Davos~Kota dikepung.;Lonceng menyerah berbunyi.;Naga terus menyembur.~Saya datang untuk membebaskan.`,
  ],
  [
    86,
    `Jembatan Terangkat~Magneto~Menyerang pusat penahanan dengan jembatan raksasa.~Sidik jari pada kabel baja~Ia mengendalikan logam tanpa menyentuh.~Siaran ancamannya~Berkas eksperimen terhadap tahanan~Sipir Kepala~Menutupi eksperimen.~Jembatan itu jatuh di halaman kami.~Mystique~Pengikutnya.~Di dalam, anak-anak mutan dijadikan bahan uji.~Eksperimen itu nyata, tetapi ia membahayakan ribuan warga.~Charles,Logan,Storm~Tahanan hilang.;Jembatan dicabut.;Fasilitas dibobol.~Tidak ada hukum yang membela kami.`,
  ],
  [
    90,
    `Damai Seharga Kota~Ozymandias~Memalsukan serangan monster dan menewaskan warga.~Foto makhluk dari luar angkasa~Jaringannya hasil rekayasa laboratorium.~Daftar ilmuwan yang lenyap~Data perang nuklir yang batal~Rorschach~Menolak kompromi.~Catatan saya mengarah ke perusahaannya.~Dr. Manhattan~Takut damai runtuh.~Setelah serangan, perang berhenti.~Perang memang batal, tetapi ia sengaja membunuh demi itu.~Nite Owl,Silk,Comedian~Ilmuwan hilang.;Monster muncul.;Negara berdamai.~Saya menyelamatkan miliaran orang.`,
  ],
  [
    94,
    `Wabah Raccoon City~Albert Wesker~Menyebarkan virus ke seluruh kota.~Rekaman tabung pecah~Stempel waktunya disunting.~Perintah menghapus saksi~Laporan kebocoran dari laboratorium~Jill~Selamat dari kota itu.~Dia tahu dan membiarkan kami.~Petinggi Umbrella~Mencari kambing hitam.~Kebocoran terjadi saat dia tidak di sana.~Kebocoran bukan ulahnya, tetapi ia menahan peringatan demi data.~Chris,Leon,Claire~Virus bocor.;Kota dikarantina.;Saksi diburu.~Saya hanya pengamat.`,
  ],
  [
    95,
    `Pabrik Senyum Dressrosa~Doflamingo~Mengudeta raja dan memperbudak rakyat.~Video raja menyerang warga~Raja digerakkan benang tak terlihat.~Buku penjualan senjata~Kesaksian mainan yang kembali jadi manusia~Riku~Ingin takhta dan nama baik.~Tanganku bergerak sendiri.~Trebol~Loyal pada bosnya.~Rakyat sendiri yang memintanya berkuasa.~Kudeta itu direkayasa, raja hanya boneka.~Luffy,Law,Rebecca~Raja mendadak mengamuk.;Bajak laut jadi penyelamat.;Warga mulai terlupakan.~Saya memberi negeri ini ketertiban.`,
  ],
  [
    98,
    `Api Hijau di Kuil Agung~Cersei Lannister~Meledakkan kuil saat sidang berlangsung.~Surat perintah bersegel singa~Segelnya dicetak setelah ledakan.~Ketidakhadirannya di sidang~Jalur tong api liar ke istana~Tyrell~Kehilangan pewaris.~Hanya dia yang tidak datang.~Qyburn~Berutang jabatan.~Tong itu peninggalan raja lama.~Tongnya warisan lama, tetapi ia yang menyuruh menyalakannya.~Jaime,Tyrion,Tommen~Sidang dijadwalkan.;Ratu tidak hadir.;Kuil meledak.~Saya menunggu di menara.`,
  ],
  [
    102,
    `Rencana Zero~Lelouch~Merebut takhta dunia dan menebar teror.~Rekaman eksekusi massal~Rekaman itu rekayasa propaganda.~Perintah penahanan para pemimpin~Surat rahasia kepada Suzaku~Schneizel~Menginginkan takhta.~Dunia kini di bawah satu tangan.~C.C.~Menyimpan rahasianya.~Dia ingin semua kebencian tertuju padanya.~Tirani itu disengaja agar dunia bersatu setelah ia jatuh.~Suzaku,Nunnally,Kallen~Takhta direbut.;Pemimpin dunia ditahan.;Surat rahasia terungkap.~Hanya yang siap ditembak boleh menembak.`,
  ],
].forEach(([i, b]) => {
  const [judul, terdakwa, dakwaan, c, alasan, b2, b3, s0, m0, k0, s1, m1, k1, twist, cameo, kron, pembelaan] =
    b.split('~');
  const x = {
    judul,
    terdakwa,
    dakwaan,
    twist,
    pembelaan,
    bukti: [
      [c, 0, alasan],
      [b2, 0, ''],
      [b3, 1, ''],
    ],
    saksi: [
      [s0, 'Saksi penuntut', 0, 'peristiwanya', m0],
      [s1, 'Saksi pembela', 1, 'peran terdakwa', m1],
    ],
    pasal: dakwaan,
    profil: terdakwa + ': ' + dakwaan,
    kronologi: kron.split(';'),
    keterangan: [k0, k1],
    uraianBukti: [c + ', diajukan penuntut.', b2 + ', diajukan penuntut.', b3 + ', diajukan pembela.'],
  };
  window.KASUS[i] = {
    kategori: ['populer'],
    kunci: null,
    sulit: false,
    cameo: cameo.split(','),
    id: x,
    en: x,
  };
});

// Level 10 tambahan: jaksa (104-109), pembela (110)
`Planet Vegeta Lenyap~Frieza~Memusnahkan bangsa Saiya beserta planetnya.~Rekaman meteor jatuh~Rekaman itu dibuat pasukannya untuk menutupi tembakan.~Perintah armada untuk menghancurkan planet~Laporan ramalan pemberontakan~Vegeta~Kehilangan bangsa dan takhta.~Ia bilang meteor, lalu menertawakan kami.~Zarbon~Takut pada tuannya.~Tuanku yakin Saiya akan memberontak.~Pemberontakan hanya dugaan; ia memusnahkan seluruh bangsa demi menjaga kuasanya.~Goku,Piccolo,Krillin~Saiya dipaksa bekerja sebagai pasukan.;Frieza mendengar ramalan tentang pejuang legendaris.;Satu planet hancur dari orbit.~Aku hanya mencegah ancaman.~Penguasa armada yang menjual planet taklukan.
Perintah 66~Palpatine~Merekayasa perang dan membasmi Ordo Jedi.~Video Jedi menyerang kanselir~Video itu dipotong sebelum ia menyerang balik.~Kode perintah di chip pasukan klon~Surat resmi status darurat~Yoda~Selamat dari pembantaian.~Kedua pihak perang dipimpin tangan yang sama.~Mas Amedda~Jabatannya bergantung pada kaisar.~Senat sendiri yang memberinya kuasa darurat.~Kuasa daruratnya disahkan, tetapi perang dan kudetanya ia rancang sendiri.~Obi-Wan,Padme,Vader~Perang klon pecah.;Kanselir mengumpulkan kuasa darurat.;Pasukan menembak para jenderalnya.~Republik menyerahkannya kepadaku.~Senator santun yang menjadi kaisar.
Perang Cincin~Sauron~Memperbudak bangsa-bangsa dan membumihanguskan Dunia Tengah.~Menara hitam yang runtuh~Puingnya tidak bisa membuktikan siapa pemberi perintah.~Palantir berisi perintah perang~Perjanjian dagang dengan Harad~Aragorn~Memulihkan kerajaannya.~Pasukannya membakar setiap desa yang menolak tunduk.~Mulut Sauron~Juru bicaranya.~Banyak bangsa bergabung dengan sukarela.~Sebagian sekutu sukarela, tetapi perang dan perbudakan atas perintahnya.~Frodo,Gandalf,Galadriel~Cincin ditempa.;Kerajaan demi kerajaan jatuh.;Gerbang hitam mengirim bala tentara.~Aku membawa keteraturan.~Penguasa Mordor yang tak pernah tampil langsung.
Satu Negeri Jadi Tumbal~Father~Mengorbankan seluruh rakyat Amestris demi keabadian.~Peta perang perbatasan~Peta itu disebar untuk menyembunyikan pola sebenarnya.~Lingkaran transmutasi seluas negara~Arsip pembantaian Ishval~Edward Elric~Menemukan pola berdarah itu.~Setiap perang terjadi tepat di titik lingkarannya.~King Bradley~Dibesarkan untuk melayaninya.~Perang itu pilihan manusia sendiri.~Manusia yang berperang, tetapi ia menata setiap medan demi tumbal.~Alphonse,Mustang,Hohenheim~Negara didirikan.;Perang pecah di titik tertentu.;Jiwa jutaan orang terisap sekaligus.~Manusia hanya bahan.~Sosok di balik pemerintahan selama berabad-abad.
Malam Gerhana~Griffith~Menyerahkan seluruh pasukannya sebagai tumbal demi takhta.~Surat perintah pembubaran pasukan~Surat itu dipalsukan bangsawan sebelum ia dipenjara.~Bekas tanda tumbal pada penyintas~Kesaksian tentang batu merah~Guts~Kehilangan semua kawannya.~Dia menatap kami lalu berkata setuju.~Zodd~Mengakui takdirnya.~Takdir sudah memilih dia sejak awal.~Ia digiring takdir, tetapi persetujuan itu keluar dari mulutnya sendiri.~Casca,Rickert,Charlotte~Griffith dibebaskan dalam keadaan lumpuh.;Gerhana turun.;Satu pasukan dibantai.~Aku mengejar mimpiku.~Komandan karismatik yang ingin punya kerajaan.
Tsukuyomi Tak Berujung~Madara Uchiha~Mengobarkan perang dunia untuk memerangkap umat manusia dalam mimpi.~Bendera desa di lokasi serangan~Bendera sengaja ditanam untuk adu domba.~Rencana mata bulan bertulis tangan~Catatan perang masa kecilnya~Hashirama~Sahabat yang dikhianati.~Ia menginginkan dunia tanpa pilihan.~Obito~Pernah percaya padanya.~Ia ingin perang berhenti selamanya.~Tujuannya damai, caranya merampas kesadaran seluruh manusia.~Naruto,Sasuke,Kakashi~Dalang bergerak lewat murid.;Aliansi ninja diserang.;Bulan memantulkan mata.~Di dalam mimpi tak ada yang terluka.~Legenda yang dikira sudah mati.
Hujan di Konoha~Pain~Meratakan Desa Konoha beserta warganya.~Selebaran ancaman berlambang awan~Selebaran itu dicetak sesudah serangan.~Kawah selebar desa~Arsip perang yang menghancurkan Ame~Tsunade~Desanya rata.~Ia datang tanpa memberi waktu mengungsi.~Konan~Sahabat setianya.~Desa kami lebih dulu dihancurkan negara besar.~Penderitaan Ame nyata, tetapi ia membalas pada warga sipil.~Naruto,Jiraiya,Shizune~Ame jadi medan perang negara besar.;Penyusup masuk ke Konoha.;Satu jurus meratakan desa.~Dunia harus merasakan sakit kami.~Yatim perang yang menjadi pemimpin Akatsuki.`
  .split('\n')
  .forEach((b) => {
    const [
      judul,
      terdakwa,
      dakwaan,
      c,
      alasan,
      b2,
      b3,
      s0,
      m0,
      k0,
      s1,
      m1,
      k1,
      twist,
      cameo,
      kron,
      pembelaan,
      profil,
    ] = b.split('~');
    const x = {
      judul,
      terdakwa,
      dakwaan,
      twist,
      pembelaan,
      profil,
      pasal: 'Kejahatan terhadap kemanusiaan',
      bukti: [
        [c, 0, alasan],
        [b2, 0, ''],
        [b3, 1, ''],
      ],
      saksi: [
        [s0, 'Saksi penuntut', 0, c.toLowerCase(), m0],
        [s1, 'Saksi pembela', 1, b3.toLowerCase(), m1],
      ],
      kronologi: kron.split(';'),
      keterangan: [k0, k1],
      uraianBukti: ['', '', ''],
    };
    window.KASUS.push({
      kategori: ['berat'],
      kunci: null,
      sulit: false,
      cameo: cameo.split(','),
      id: x,
      en: x,
    });
  });

// Kalimat khas tiap perkara: indeks~kronologi~pembelaan~profil
`34~Mbok Srini berjanji pada raksasa.;Timun Mas tumbuh dewasa.;Buto datang menagih.~Aku cuma menagih janji.~Raksasa penagih yang tak sabaran.
35~Para bidadari mandi di telaga.;Satu selendang raib.;Selendang ditemukan di lumbung.~Aku takut kesepian.~Pemuda hutan yang hidup sendiri.
36~Lamaran disertai syarat seribu candi.;Ayam berkokok terlalu cepat.;Pangeran murka.~Aku tak punya cara menolak.~Putri dari kerajaan yang baru ditaklukkan.
37~Tabib diminta meramu lulur.;Kulit adiknya menghitam.;Adik diusir ke hutan.~Takhta itu hakku sebagai sulung.~Putri sulung yang haus mahkota.
38~Pertunangan diumumkan.;Penyihir menerima surat.;Candra Kirana lenyap.~Aku hanya ingin dicintai.~Putri yang iri pada saudarinya.
39~Keluarga beruang pergi jalan pagi.;Seorang anak masuk.;Kursi ditemukan patah.~Pintunya tidak dikunci!~Anak tersesat yang sangat lapar.
40~Kacang ajaib ditanam.;Jack memanjat ke awan.;Harpa dibawa turun.~Itu milik ayahku.~Anak janda miskin yang nekat.
41~Cermin menyebut nama lain.;Penjual apel mengetuk pondok.;Sang putri rebah.~Banyak nenek berjualan apel.~Ratu yang takut kalah cantik.
42~Geppetto menjual mantelnya.;Teater boneka tiba di kota.;Buku sekolah hilang.~Aku cuma mau nonton sekali.~Boneka kayu yang mudah tergoda.
43~Jendela kamar terbuka tengah malam.;Anak-anak belajar terbang.;Ranjang ditemukan kosong.~Mereka yang minta ikut.~Bocah yang menolak dewasa.
44~Tart dipanggang untuk jamuan.;Nampan mendadak kosong.;Kartu prajurit menangkapnya.~Aku hanya lewat dapur.~Pelayan istana yang gemar makan.
45~Pajak dinaikkan.;Kereta dicegat di hutan.;Warga menerima koin.~Uang itu milik rakyat.~Pemanah buronan dari Sherwood.
46~Lampu diambil dari gua.;Aladdin terkurung.;Penyihir menuntut kembali.~Siapa meninggalkan, tak berhak menagih.~Pemuda pasar yang mendadak kaya.
47~Kota diserbu tikus.;Upah ditolak Wali Kota.;Anak-anak berbaris pergi.~Mereka yang ingkar lebih dulu.~Musisi keliling bermantel belang.
48~Pedagang minyak menumpang menginap.;Morgiana memeriksa tempayan.;Tamu itu terluka saat menari.~Tuanku hampir dibunuh.~Abdi rumah yang sangat awas.
49~Jatah daging dihitung.;Penjaga malam tertidur.;Kulkas terbuka.~Aku cuma mencicipi... semuanya.~Kapten bajak laut berperut karet.
50~Kartu peringatan tiba.;Lampu museum padam.;Permata kembali pagi hari.~Aku mencuri yang palsu.~Pesulap yang beraksi saat purnama.
51~Warga dongeng dibuang ke rawa.;Pemilik rawa mengamuk.;Gerobak warga terusir.~Itu rumahku.~Ogre penyendiri yang butuh tenang.
52~Lampu belajar digeser.;Buzz terpental.;Mainan lain menuduh.~Aku tak bermaksud sejauh itu.~Koboi mainan yang takut tergantikan.
53~Utusan ditangkap di taman.;Ekornya disulut.;Api menjalar ke atap.~Mereka yang menyalakan apinya.~Utusan Rama berwujud kera putih.
54~Pencalonan diumumkan.;Salinan ijazah beredar.;Buku induk diperiksa.~Ijazah saya sah.~Kepala negara fiktif yang sedang disorot.
55~Anggaran gizi disahkan.;Kotak makan datang tanpa susu.;Auditor menemukan faktur ganda.~Saya hanya mengejar target.~Pejabat fiktif pengelola program makan.
56~Armada pura-pura pulang.;Kuda ditinggalkan di pantai.;Troya terbakar malam itu.~Perang memang butuh akal.~Raja Ithaca yang terkenal licik.
57~Lamaran putrinya ditolak.;Upacara digelar di kuburan.;Desa diserang wabah.~Kalian menghina anakku.~Janda sakti dari Girah.
58~Jembatan mendadak putus.;Gadis-gadis menyeberang dengan bayaran.;Klenting Kuning menolak.~Aku cuma ojek sungai.~Kepiting raksasa penjaga penyeberangan.
59~Surat wajib militer datang.;Seorang pemuda bernama Ping mendaftar.;Rahasianya terbongkar setelah perang.~Ayah tak sanggup berperang.~Anak perempuan keluarga Fa.
60~Maurice memetik mawar.;Ia dikurung.;Belle menggantikannya.~Ia mencuri dari tamanku.~Pangeran terkutuk yang pemarah.
61~Bayi raja hilang.;Menara dihuni diam-diam.;Lampion naik tiap tahun.~Aku yang membesarkannya.~Perempuan yang takut menua.
62~Kontrak diteken di gua.;Suara disimpan dalam cangkang.;Batas tiga hari habis.~Semua tertulis jelas.~Penyihir laut pedagang janji.
63~Ratu meninggalkan istana.;Pangeran membagikan selimut.;Anna dikunci dalam kamar dingin.~Arendelle butuh pemimpin.~Anak bungsu tanpa warisan.
64~Simba diajak ke jurang.;Kawanan digiring.;Raja jatuh.~Itu kecelakaan tragis.~Adik raja yang iri.
65~Penyelam turun di karang.;Seekor anak ikan masuk kantong.;Ayahnya menyeberangi samudra.~Kukira dia terdampar.~Dokter gigi penggemar akuarium.
66~Pasokan jeritan menipis.;Mesin rahasia dirakit.;Pengakuannya terekam.~Saya menyelamatkan kota.~Direktur pabrik yang terdesak krisis.
67~Taman dibuka untuk penilai.;Listrik pagar mati.;Penghuni kandang berkeliaran.~Ada yang menyabotase.~Pengusaha pemimpi taman purba.
68~Latihan digelar dekat desa.;Ledakan terdengar.;Ladang jadi kawah.~Rumahmu kuselamatkan.~Pangeran Saiya yang gengsian.
69~Balon mendarat di negeri zamrud.;Tamu disuruh melawan penyihir.;Tirai tersingkap.~Aku memberi mereka harapan.~Pesulap sirkus yang jadi penguasa.
70~Kapal singgah di pulau.;Burung raksasa muncul.;Sinbad pulang sendirian.~Aku diterbangkan paksa.~Pelaut yang selalu selamat.
71~Kera diangkat jadi penjaga kebun.;Persik menyusut.;Jamuan batal.~Buah matang jangan sampai busuk.~Raja kera yang bosan diatur.
72~Jimat digelar di pasar.;Juragan membayar mahal.;Isinya ternyata kerikil.~Emas datang pada yang rajin.~Pemuda banyak akal dari kampung.
73~Pesta bubar tengah malam.;Sepatu kaca tertinggal.;Sepatu itu lalu raib.~Saya hanya patuh.~Abdi istana puluhan tahun.
75~Bekal ditaruh di bangku.;Lonceng istirahat berbunyi.;Kotak kosong ditemukan.~Aku memang lapar, tapi bukan itu!~Anggota detektif cilik bertubuh besar.
78~Gugatan didaftarkan.;Amplop dikirim lewat kurir.;Pihak lawan mengaku tak menerima.~Saya menang tanpa perlu curang.~Pengacara penutup kesepakatan.
79~Louis lembur sendirian.;Kucing kantor kabur.;Arsip Katrina tercecer.~Aku panik, bukan jahat.~Partner yang sensitif dan teliti.
80~Penggugat mengadu ke dewan advokat.;Daftar alumni diperiksa.;Ijazah tak ditemukan.~Kemampuan saya nyata.~Pemuda berdaya ingat luar biasa.
81~Kartu teka-teki muncul.;Kota mendadak gelap.;Gardu diperiksa.~Kalau aku, pasti ada petunjuk cerdasnya.~Pencinta teka-teki yang haus pengakuan.
82~Lelang dibuka.;Kaca etalase tergores.;Kalung berpindah tangan.~Aku mengambil milik keluarga itu.~Pencuri berkostum hitam.
84~Misi diturunkan diam-diam.;Server diakses dini hari.;Saksi dipindahkan.~Ada nyawa yang dipertaruhkan.~Mantan agen dengan catatan merah.
85~Zoro mencari toilet.;Gerbang bangsawan terbuka.;Alarm berbunyi.~Pintunya yang pindah.~Pendekar tiga pedang buta arah.
88~Latihan dimulai sore.;Kutukan muncul.;Atap gedung jebol.~Muridku lebih mahal daripada atap.~Guru terkuat yang seenaknya.
89~Ujian mendadak digelar.;Kertas jatuh dekat mejanya.;Nilainya melonjak.~Aku cuma menebak dari muka orang!~Murid kecil pencinta kacang.
91~Kereta malam berangkat.;Kondektur mendengar garukan.;Kotak diperiksa.~Dia adikku, bukan barang.~Pembasmi iblis yang penyayang.
92~Raja menuntut emas.;Gadis menerima bantuan.;Bayi ditagih setahun kemudian.~Janji tetap janji.~Manusia kerdil yang merahasiakan namanya.
93~Kereta putih melintas.;Kai mengikat kereta luncurnya.;Badai menelan keduanya.~Dia sendiri yang mengejarku.~Penguasa negeri es yang dingin.
96~Gajian tiba.;SpongeBob menghitung dua koin.;Plankton terlihat dekat arsip.~Setiap sen ada alasannya.~Pemilik restoran yang sangat hemat.
97~Botol dibawa ke kelas.;Snape menyitanya.;Seminggu belum kembali.~Kalian nyaris meledakkan ruang bawah tanah.~Guru ramuan yang ketus.
99~Surat pinjam diteken.;Kapal berlayar.;Tenggat lewat.~Aku meminjam, agak lama.~Kapten tanpa kapal tetap.
100~Foto diambil bertahun lalu.;Pesan dikirim ke bangsawan.;Penggeledahan dilakukan.~Itu satu-satunya pelindungku.~Penyanyi opera yang mengalahkan detektif.
103~Anak anjing hilang.;Mobil terlihat di gang.;Mantel baru dipamerkan.~Mantelku sintetis, sayang.~Perancang busana yang eksentrik.
74~~~Penemu jenius yang gemar bertindak sendiri.
76~~~Pekerja serabutan bersuara serak.
77~~~Ratu pembebas yang membawa naga.
83~~~Bocah TK paling usil di Kasukabe.
86~~~Penyintas kamp yang memimpin mutan.
87~~~Penjaga galeri yang ceroboh.
90~~~Pengusaha jenius mantan pahlawan.
94~~~Ilmuwan korporasi berkacamata hitam.
95~~~Panglima laut yang merangkap raja.
98~~~Ibu suri yang terpojok.
101~~~Pengacara licin dari Albuquerque.
102~~~Pangeran buangan bermata Geass.`
  .split('\n')
  .forEach((b) => {
    const [i, kron, pembelaan, profil] = b.split('~'),
      k = window.KASUS[+i],
      x = k.id;
    x.profil = profil;
    if (kron) {
      x.kronologi = kron.split(';');
      x.pembelaan = pembelaan;
    }
    x.uraianBukti = ['', '', ''];
    x.saksi[0][3] = x.bukti[0][0].toLowerCase();
    x.saksi[1][3] = x.bukti[2][0].toLowerCase();
    k.en = x;
  });
// Judul dan dakwaan level 10 yang dipertegas
[
  [29, 'Rakyat Dunia Melawan Kira', 'Menghabisi ribuan orang tanpa pengadilan demi menguasai dunia.'],
  [86, 'Jembatan Terangkat', 'Menyerang pusat tahanan dan merencanakan pemusnahan manusia biasa.'],
  [94, 'Kota yang Dikorbankan', 'Membiarkan seluruh Raccoon City mati demi data senjata biologis.'],
  [95, 'Negeri Boneka Dressrosa', 'Mengudeta raja, membantai penentang, dan memperbudak rakyat.'],
].forEach(([i, j, d]) => {
  Object.assign(window.KASUS[i].id, { judul: j, dakwaan: d, pasal: 'Kejahatan terhadap kemanusiaan' });
});

// Pengganti Daenerys (77), Ozymandias (90), Doflamingo (95)
[
  [
    77,
    `Seribu Tahun Malam~Muzan Kibutsuji~Membantai manusia selama seribu tahun dan membentuk pasukan iblis.~Kimono bernoda di rumah korban~Noda itu cat, ditinggalkan peniru.~Daftar orang yang diubah paksa~Catatan tabib tentang obat yang belum selesai~Tanjiro~Keluarganya dibantai.~Bau darahnya ada di rumah kami.~Kokushibo~Pengikut tertuanya.~Ia sakit dan hanya ingin bertahan hidup.~Penyakitnya nyata, tetapi ia memilih mengorbankan manusia demi hidup abadi.~Nezuko,Giyu,Tamayo~Seorang pemuda sakit diberi obat.;Iblis pertama lahir.;Keluarga demi keluarga lenyap.~Aku hanya bencana alam, bukan penjahat.~Pemimpin iblis yang bersembunyi di balik wajah saudagar.`,
  ],
  [
    90,
    `Tragedi Shibuya~Ryomen Sukuna~Meratakan satu distrik Shibuya beserta warganya.~Rekaman wajah Yuji di lokasi~Tubuhnya Yuji, tetapi kendalinya sedang direbut.~Jejak tebasan selebar distrik~Kesaksian tentang jari yang dipaksa ditelan~Nobara~Menyaksikan kekacauan malam itu.~Tanda di wajahnya muncul, lalu kota terbelah.~Uraume~Melayaninya sejak lama.~Tuanku dibangunkan orang lain.~Ia dibangunkan paksa, tetapi pembantaian itu pilihannya sendiri.~Yuji,Megumi,Gojo~Jari kutukan dijejalkan.;Kendali tubuh berpindah.;Satu distrik rata.~Yang lemah tak perlu dipikirkan.~Raja kutukan yang menumpang di tubuh remaja.`,
  ],
  [
    95,
    `Perang Alengka~Rahwana~Menculik Sinta dan menyeret seluruh Alengka ke perang pemusnahan.~Selendang Sinta di hutan~Selendang itu dijatuhkan Sinta sebagai petunjuk, bukan tanda ikut sukarela.~Perintah mengerahkan seluruh rakyat~Nasihat damai Wibisana yang ditolak~Hanuman~Utusan yang pernah ditawannya.~Ia menolak mengembalikan Sinta walau kotanya terbakar.~Sarpakenaka~Adik yang merasa dihina.~Kakakku membalas penghinaan terhadap keluarga.~Keluarganya memang dilukai, tetapi ia mengorbankan seluruh negeri demi nafsunya.~Rama,Sinta,Wibisana~Sinta dibawa terbang.;Utusan datang meminta damai.;Alengka hancur oleh perang.~Aku tidak pernah menyentuhnya.~Raja Alengka berkepala sepuluh.`,
  ],
].forEach(([i, b]) => {
  const [
    judul,
    terdakwa,
    dakwaan,
    c,
    alasan,
    b2,
    b3,
    s0,
    m0,
    k0,
    s1,
    m1,
    k1,
    twist,
    cameo,
    kron,
    pembelaan,
    profil,
  ] = b.split('~');
  const x = {
    judul,
    terdakwa,
    dakwaan,
    twist,
    pembelaan,
    profil,
    pasal: 'Kejahatan terhadap kemanusiaan',
    bukti: [
      [c, 0, alasan],
      [b2, 0, ''],
      [b3, 1, ''],
    ],
    saksi: [
      [s0, 'Saksi penuntut', 0, c.toLowerCase(), m0],
      [s1, 'Saksi pembela', 1, b3.toLowerCase(), m1],
    ],
    kronologi: kron.split(';'),
    keterangan: [k0, k1],
    uraianBukti: ['', '', ''],
  };
  window.KASUS[i] = { kategori: ['berat'], kunci: null, sulit: false, cameo: cameo.split(','), id: x, en: x };
});

// Klan Yamazaki (77), Megatron (90), Hydra (106)
[
  [
    77,
    `Perang Dunia Bawah~Klan Yamazaki~Mengobarkan perang berdarah untuk menguasai dunia bawah Jepang dan Korea.~Lambang klan di markas yang hangus~Lambang itu juga dipakai faksi pemberontak.~Buku setoran wilayah taklukan~Catatan perpecahan di dalam klan~Gapryong Kim~Memimpin pihak yang melawan.~Orang berlambang Yamazaki datang lebih dulu.~Gun Park~Pewaris klan.~Klan kami sudah terbelah saat markas itu dibakar.~Klan memang menaklukkan wilayah, tetapi pembakaran itu dilakukan faksi pemberontak.~Shingen,Shintaro,James~Klan memperluas wilayah.;Keluarga terbelah.;Markas lawan dibakar.~Kekuatan adalah hukum kami.~Sindikat yakuza paling ditakuti di Lookism.`,
  ],
  [
    90,
    `Runtuhnya Cybertron~Megatron~Mengobarkan perang yang memusnahkan planetnya sendiri.~Rekaman ledakan inti planet~Rekaman itu disusun dari dua peristiwa berbeda.~Perintah perang Decepticon~Arsip kasta yang menindas para pekerja~Optimus Prime~Sahabat yang menjadi lawan.~Ia memilih perang ketika damai masih ditawarkan.~Soundwave~Setia sejak masa tambang.~Dewan menindas kami jauh sebelum perang.~Penindasan itu nyata, tetapi ia mengubah perlawanan menjadi pemusnahan.~Bumblebee,Starscream,Ratchet~Pekerja tambang angkat bicara.;Dewan menolak.;Planet hancur oleh perang.~Damai versi mereka adalah rantai.~Bekas gladiator yang memimpin Decepticon.`,
  ],
  [
    106,
    `Proyek Penertiban Dunia~Red Skull~Memimpin Hydra menjalankan eksperimen manusia dan rencana pemusnahan kota.~Seragam tentara di laboratorium~Seragam itu samaran, bukan bukti siapa pemimpinnya.~Peta sasaran bertanda tangannya~Catatan pendanaan resmi dari atasan~Captain America~Menghentikan pesawatnya.~Di petanya, kota-kota sudah dilingkari.~Arnim Zola~Ilmuwan bawahannya.~Awalnya proyek ini didanai dan disetujui atasan.~Ia memang didanai, lalu membelot dan merancang pemusnahan atas kemauannya sendiri.~Bucky,Peggy,Howard~Hydra dibentuk sebagai divisi riset.;Tahanan dijadikan percobaan.;Pesawat pengebom disiapkan.~Manusia perlu ditertibkan.~Pendiri organisasi rahasia Hydra.`,
  ],
].forEach(([i, b]) => {
  const [
    judul,
    terdakwa,
    dakwaan,
    c,
    alasan,
    b2,
    b3,
    s0,
    m0,
    k0,
    s1,
    m1,
    k1,
    twist,
    cameo,
    kron,
    pembelaan,
    profil,
  ] = b.split('~');
  const x = {
    judul,
    terdakwa,
    dakwaan,
    twist,
    pembelaan,
    profil,
    pasal: 'Kejahatan terhadap kemanusiaan',
    bukti: [
      [c, 0, alasan],
      [b2, 0, ''],
      [b3, 1, ''],
    ],
    saksi: [
      [s0, 'Saksi penuntut', 0, c.toLowerCase(), m0],
      [s1, 'Saksi pembela', 1, b3.toLowerCase(), m1],
    ],
    kronologi: kron.split(';'),
    keterangan: [k0, k1],
    uraianBukti: ['', '', ''],
  };
  window.KASUS[i] = { kategori: ['berat'], kunci: null, sulit: false, cameo: cameo.split(','), id: x, en: x };
});

// Sekte Raminom (107, jaksa L10) dan sekte bertopeng (56, L8)
[
  [
    107,
    `Perjanjian Raminom~Sekte Pengabdi Raminom~Menumbalkan warga lintas generasi demi perjanjian dengan Raminom.~Rekaman badai di rumah susun~Badainya nyata, rekaman itu tidak menunjukkan siapa pelakunya.~Deretan foto korban bertanggal~Surat perjanjian yang mengancam keturunan anggota~Rini~Keluarganya diincar.~Mereka menunggu lampu padam sebelum menjemput.~Bahri~Ingin anak-anaknya selamat.~Kami terikat, menolak berarti anak kami mati.~Sebagian anggota dipaksa, tetapi pimpinan sekte sendiri yang memilih para korban.~Toni,Bondi,Budiman~Perjanjian dibuat demi keturunan.;Korban berjatuhan puluhan tahun.;Penghuni rumah susun dikepung saat gelap.~Kami hanya menepati janji.~Perkumpulan pemuja yang menyusup ke keluarga biasa.`,
    'berat',
  ],
  [
    56,
    `Topeng Tengah Malam~Perkumpulan Bertopeng~Melenyapkan pianis yang membocorkan pertemuan rahasia.~Surat ancaman tanpa nama~Diketik setelah sang pianis menghilang.~Catatan hotel tentang dua pria pengawal~Tiket kereta atas nama sang pianis~Bill Harford~Menyusup ke pertemuan itu.~Mereka tahu nama saya sebelum saya menyebutnya.~Victor Ziegler~Kenal para anggotanya.~Dia hanya dipulangkan ke kotanya.~Ia dipulangkan hidup-hidup, tetapi dibawa paksa dan diancam agar bungkam.~Alice,Nick,Milich~Pianis memberi kata sandi.;Tamu asing terbongkar.;Pagi harinya pianis lenyap dari hotel.~Semua itu hanya sandiwara.~Kelompok orang berpengaruh yang selalu bertopeng.`,
    'berat',
  ],
].forEach(([i, b, kat]) => {
  const [
    judul,
    terdakwa,
    dakwaan,
    c,
    alasan,
    b2,
    b3,
    s0,
    m0,
    k0,
    s1,
    m1,
    k1,
    twist,
    cameo,
    kron,
    pembelaan,
    profil,
  ] = b.split('~');
  const x = {
    judul,
    terdakwa,
    dakwaan,
    twist,
    pembelaan,
    profil,
    pasal: dakwaan,
    bukti: [
      [c, 0, alasan],
      [b2, 0, ''],
      [b3, 1, ''],
    ],
    saksi: [
      [s0, 'Saksi penuntut', 0, c.toLowerCase(), m0],
      [s1, 'Saksi pembela', 1, b3.toLowerCase(), m1],
    ],
    kronologi: kron.split(';'),
    keterangan: [k0, k1],
    uraianBukti: ['', '', ''],
  };
  window.KASUS[i] = { kategori: [kat], kunci: null, sulit: false, cameo: cameo.split(','), id: x, en: x };
});

// Perkara spesial (wajib bintang 3), satu per level per jalur.
// Format: level~sisi (0 jaksa, 1 pengacara)~...
`1~0~Guci Madu Terakhir~Winnie the Pooh~Menghabiskan madu simpanan tetangga.~Bulu kuning di jendela~Bulunya dari bantal jemuran.~Jejak kaki lengket ke rumah Pooh~Undangan minum teh~Rabbit~Persediaan musim dinginnya ludes.~Guciku kosong sore itu.~Piglet~Sahabat yang tak tega.~Undangannya untuk besok.~Pooh datang sehari lebih awal dan menghabiskan madu saat rumah kosong.~Piglet,Eeyore,Tigger~Madu disimpan.;Pooh mampir.;Guci ditemukan kosong.~Perut saya yang keroncongan.~Beruang penggemar madu.
1~1~Kue yang Menghilang~Patrick Star~Memakan kue ulang tahun tetangga.~Krim di wajah Patrick~Itu krim cukur, bukan krim kue.~Piring kosong di meja~Jejak siput ke piring~SpongeBob~Kuenya dibuat semalaman.~Kulihat wajahnya putih semua.~Sandy~Menjunjung bukti.~Patrick tadi main tukang cukur.~Gary si siput yang memakan kue itu.~Gary,Squidward,Mr. Krabs~Kue dipanggang.;Patrick bermain.;Piring kosong.~Kalau saya makan, pasti saya ingat rasanya.~Bintang laut yang polos.
2~0~Keju di Dahan~Si Rubah~Memperdaya Gagak untuk merebut kejunya.~Bulu hitam di sarang Rubah~Bulu itu rontok sejak musim lalu.~Sisa keju di moncongnya~Catatan pujian sebagai hadiah seni~Gagak~Malu tertipu.~Dia memintaku bernyanyi.~Musang~Berbagi makanan dengan Rubah.~Rubah memang suka musik.~Pujian itu disiapkan khusus agar paruh Gagak terbuka.~Tupai,Landak,Kelinci~Gagak membawa keju.;Rubah memuji.;Keju jatuh.~Memuji bukan kejahatan.~Penjilat ulung di hutan.
2~1~Nilai Seratus yang Mencurigakan~Nobita~Menyontek saat ulangan.~Kertas kecil di bawah meja~Itu daftar belanja titipan ibunya.~Nilai seratus yang mendadak~Buku latihan penuh coretan~Pak Guru~Sulit percaya nilainya naik.~Nilaimu tidak pernah setinggi ini.~Shizuka~Teman belajarnya.~Dia berlatih tiga malam.~Nobita benar-benar belajar, kertas itu cuma daftar belanja.~Giant,Suneo,Doraemon~Ulangan digelar.;Kertas ditemukan.;Nobita dituduh.~Sekali ini saya sungguh belajar!~Anak pemalas yang sedang berusaha.
3~0~Janji di Tepi Danau~Pak Toba~Melanggar sumpah dan menghina asal-usul anaknya.~Sisik ikan di dapur~Sisik itu dari ikan belanjaan.~Bekal anak yang habis dimakan~Janji tertulis pada istri~Istri Toba~Kepercayaannya dikhianati.~Dia mengucapkan kata terlarang itu.~Tetangga~Kasihan pada petani lelah.~Dia sedang lapar dan khilaf.~Toba sadar akan sumpahnya, tetapi tetap menghina di depan anaknya.~Samosir,Warga Ladang,Nelayan~Janji diikat.;Bekal dimakan anak.;Sumpah dilanggar.~Saya hanya marah sesaat.~Petani yang beristri jelmaan ikan.
3~1~Ladang Istana yang Rusak~Lutung Kasarung~Merusak kebun istana pada malam hari.~Bulu hitam di pagar~Lutung memang bermain di sana tiap siang.~Tanaman yang tercabut~Jejak kuku babi hutan~Purbararang~Ingin Lutung diusir dari sisi adiknya.~Kera itu pembuat onar.~Purbasari~Setia pada sahabatnya.~Semalaman dia menjaga pondokku.~Babi hutan masuk lewat pagar yang sengaja dibuka suruhan Purbararang.~Dayang,Indrajaya,Penjaga~Pagar dibuka.;Kebun rusak.;Lutung dituduh.~Saya menanam, bukan mencabut.~Lutung sakti yang disayang Purbasari.
4~0~Holocron yang Hilang~Anakin Skywalker~Mencuri holocron rahasia dari arsip Jedi.~Jubah cokelat di rekaman arsip~Semua Jedi memakai jubah yang sama.~Holocron di kotak perkakas Anakin~Catatan izin pinjam arsip~Jocasta Nu~Arsipnya dibobol.~Raknya kosong setelah dia lewat.~Padmé~Sangat mempercayainya.~Katanya dia sudah mendapat izin.~Izin pinjam itu dipalsukan Anakin untuk menutupi pencurian holocron.~Obi-Wan,Yoda,R2-D2~Akses arsip ditolak.;Alarm mati tengah malam.;Holocron raib.~Dewan tidak pernah mempercayai saya.~Jedi muda yang tak sabaran.
4~1~Pedang Pusaka yang Raib~Heiji Hattori~Mencuri pedang pusaka dari rumah kolektor.~Sarung tangan kendo di lantai~Ukurannya bukan ukuran Heiji.~Lemari pedang terbuka~Tiket kereta dan foto stasiun~Kolektor~Mengincar uang asuransi.~Anak itu yang terakhir melihat pedangku.~Kazuha~Teman masa kecilnya.~Kami sudah di stasiun sebelum pedang hilang.~Kolektor menyembunyikan pedangnya sendiri demi klaim asuransi.~Conan,Ran,Kogoro~Pedang dipamerkan.;Heiji pamit.;Lemari kosong.~Detektif kok dituduh maling!~Detektif SMA dari Osaka.
5~0~Jembatan yang Diledakkan~Green Goblin~Meledakkan jembatan kota saat jam sibuk.~Foto bayangan peluncur~Foto itu dari pameran tahun lalu.~Sisa bom berbentuk labu~Surat izin uji senjata~Spider-Man~Menyelamatkan korban di lokasi.~Dia menertawakan kami sambil melempar bom.~Harry~Membela ayahnya.~Ayah tidak sadar waktu itu.~Ia merencanakan ledakan untuk menjatuhkan saingan bisnisnya.~Jameson,Mary Jane,Polisi~Rapat direksi gagal.;Peluncur terlihat.;Jembatan meledak.~Sisi lain saya yang melakukannya.~Pengusaha bertopeng goblin.
5~1~Menara yang Runtuh~Superman~Merobohkan gedung saat bertarung.~Foto jubah di reruntuhan~Diambil saat ia menyangga gedung.~Retakan pada tiang utama~Laporan bom di fondasi~Lex Luthor~Ingin pahlawan itu dibenci.~Dia menabrak menaraku.~Lois Lane~Dekat dengan terdakwa.~Ledakan terdengar sebelum dia datang.~Bom suruhan Luthor merobohkan tiang, Superman justru menahan runtuhan.~Jimmy Olsen,Perry White,Warga~Ledakan terjadi.;Superman datang.;Menara runtuh.~Saya datang untuk menahannya.~Pahlawan dari Krypton.
6~0~Anak-anak di Geladak~Captain Hook~Menculik anak-anak dan mengancam menenggelamkan mereka.~Kait di jendela kamar~Itu gantungan tirai.~Tali dan papan di geladak~Surat undangan pesta kapal~Wendy~Disekap di kapal.~Dia menyuruh kami berjalan di papan.~Smee~Setia pada kapten.~Kami cuma mengundang mereka.~Undangan itu jebakan untuk memancing Peter Pan.~Peter Pan,Tinker Bell,Bajak Laut~Undangan dikirim.;Anak-anak diikat.;Kapal diserbu.~Mereka tamu saya.~Kapten bajak laut berkait.
6~1~Musim Dingin Tanpa Akhir~Elsa~Sengaja membekukan kerajaan untuk menyiksa rakyat.~Jejak es di gudang pangan~Es itu bongkahan dari gudang pendingin.~Salju menutupi seluruh negeri~Surat Elsa yang memilih mengasingkan diri~Duke Weselton~Ingin menguasai dagang Arendelle.~Dia menyerang kami dengan es.~Anna~Adiknya.~Kakak lari karena takut melukai orang.~Sihirnya lepas karena panik, bukan niat, dan ia menjauh demi melindungi rakyat.~Olaf,Kristoff,Sven~Penobatan digelar.;Sihir terlepas.;Negeri membeku.~Saya tidak pernah ingin menyakiti siapa pun.~Ratu muda berkekuatan es.
7~0~Utang Seratus Tahun~Davy Jones~Menjebak pelaut dalam perbudakan jiwa.~Lumut di kontrak palsu~Kontrak itu tiruan pedagang.~Daftar awak yang tak bisa pulang~Tanda tangan sukarela para pelaut~Will Turner~Ayahnya diperbudak.~Ayahku tak boleh pergi.~Bootstrap~Takut hukuman kapten.~Kami memilih sendiri.~Tanda tangan diambil saat para pelaut hampir tenggelam, di bawah ancaman.~Jack Sparrow,Elizabeth,Gibbs~Kapal karam.;Tawaran diberikan.;Jiwa terikat.~Saya memberi mereka hidup.~Penguasa laut bertentakel.
7~1~Tiga Permintaan Berdarah~Jin Lampu~Menenggelamkan armada kerajaan dengan sihir.~Asap biru di pelabuhan~Asap itu dari suar kapal.~Armada karam dalam semalam~Lampu yang berpindah tangan~Wazir~Menutupi permintaannya sendiri.~Jin itu bertindak sesukanya.~Aladdin~Sahabatnya.~Lampu dicuri dua hari sebelumnya.~Wazir memegang lampu dan memaksa Jin lewat perintah yang mengikat.~Jasmine,Sultan,Abu~Lampu hilang.;Armada karam.;Jin ditangkap.~Saya terikat pada pemegang lampu.~Jin yang mendambakan kebebasan.
8~0~Raja Bawah Tanah~Kingpin~Mengendalikan pemerasan dan suap seluruh kota.~Foto jabat tangan di pesta~Itu acara amal terbuka.~Buku setoran bersandi~Laporan pajak bersih~Daredevil~Melihat korban berjatuhan.~Semua setoran bermuara padanya.~Wesley~Tangan kanannya.~Tuan Fisk hanya dermawan.~Laporan bersih hanya kedok, sandi di buku setoran cocok dengan rekeningnya.~Foggy,Karen,Wartawan~Toko diperas.;Saksi dibungkam.;Buku sandi ditemukan.~Saya mencintai kota ini.~Penguasa kejahatan berjas putih.
8~1~Buronan dari Azkaban~Sirius Black~Mengkhianati sahabat dan menewaskan warga dalam ledakan.~Tongkat sihir di lokasi~Tongkat itu tidak pernah diperiksa mantra terakhirnya.~Jalan hancur dan korban~Tikus kehilangan satu jari~Menteri Sihir~Ingin kasus cepat ditutup.~Dia tertawa di tengah reruntuhan.~Lupin~Sahabat lamanya.~Penjaga rahasianya diganti diam-diam.~Peter Pettigrew berkhianat, meledakkan jalan, lalu kabur sebagai tikus.~Harry,Ron,Hermione~Rahasia dibocorkan.;Jalan meledak.;Sirius ditangkap.~Saya tidak pernah mengkhianati James.~Tahanan yang dipenjara tanpa sidang adil.
9~0~Desa Daun Berdarah~Orochimaru~Mendalangi serbuan ke Konoha dan membunuh pemimpinnya.~Kulit ular di gerbang~Itu dari ular hutan biasa.~Jubah pemimpin desa sekutu di markasnya~Perjanjian aliansi resmi~Sasuke~Diincar tubuhnya.~Dia menyamar dan memulai serangan.~Kabuto~Pengikut setianya.~Tuan hanya tamu undangan.~Ia membunuh pemimpin Suna, menyamar, lalu memakai aliansi palsu untuk menyerbu.~Naruto,Sakura,Kakashi~Ujian digelar.;Penyamaran terbuka.;Konoha diserbu.~Desa ini sudah lama membusuk.~Ninja buronan peneliti jurus terlarang.
9~1~Desa yang Menjadi Abu~Pangeran Zuko~Membakar desa sebagai panglima penjajah.~Lambang pangeran di zirah~Zirah itu dicuri prajurit lain.~Puing desa terbakar~Surat pengasingan dan log kapal~Komandan Zhao~Menutupi perbuatannya.~Pangeran sendiri memimpin api.~Iroh~Pamannya.~Kapal kami jauh di selatan hari itu.~Zhao membakar desa memakai zirah curian, Zuko sedang berlayar.~Aang,Katara,Mai~Zuko diasingkan.;Zirah hilang.;Desa terbakar.~Banyak salah saya, tapi bukan yang ini.~Pangeran buangan bercodet.
10~0~Takhta di Atas Langit~Sosuke Aizen~Mengorbankan satu kota dan para arwah demi takhta semesta.~Rekaman wajahnya di kota~Itu ilusi yang bisa dibuat siapa saja.~Rancangan permata dari ribuan jiwa~Laporan resmi bahwa ia sudah tewas~Ichigo~Melawannya langsung.~Dia bilang kota itu bahan baku.~Gin~Menyimpan dendam dan rahasia.~Kapten itu mati hari itu.~Kematiannya ilusi, rancangan tumbal ditulis tangannya sendiri.~Rukia,Urahara,Yamamoto~Kapten dinyatakan tewas.;Arwah menghilang.;Pengkhianatan terbongkar.~Tak ada yang sejak awal berdiri di langit.~Mantan kapten ahli ilusi.
10~1~Pembawa Kiamat~Silver Surfer~Memusnahkan planet berpenghuni bagi Galactus.~Jejak perak di orbit~Jejak itu dibuat setelah planet hancur.~Planet yang tinggal puing~Peta rute menuju dunia kosong~Ronan~Butuh pelaku yang bisa diadili.~Di mana dia muncul, dunia mati.~Alicia~Mengenal nuraninya.~Dia menuntun Galactus menjauh.~Surfer memilih dunia kosong, planet itu hancur oleh senjata Ronan sendiri.~Reed Richards,Thing,Nova~Planet hancur.;Surfer melintas.;Ia ditangkap.~Saya mencari dunia tanpa kehidupan.~Utusan kosmik yang terikat tugas.`
  .split('\n')
  .forEach((b) => {
    const [
      lv,
      sisi,
      judul,
      terdakwa,
      dakwaan,
      c,
      alasan,
      b2,
      b3,
      s0,
      m0,
      k0,
      s1,
      m1,
      k1,
      twist,
      cameo,
      kron,
      pembelaan,
      profil,
    ] = b.split('~');
    const x = {
      judul,
      terdakwa,
      dakwaan,
      twist,
      pembelaan,
      profil,
      pasal: dakwaan,
      bukti: [
        [c, 0, alasan],
        [b2, 0, ''],
        [b3, 1, ''],
      ],
      saksi: [
        [s0, 'Saksi penuntut', 0, c.toLowerCase(), m0],
        [s1, 'Saksi pembela', 1, b3.toLowerCase(), m1],
      ],
      kronologi: kron.split(';'),
      keterangan: [k0, k1],
      uraianBukti: ['', '', ''],
    };
    const kat = lv >= 9 ? 'berat' : 'populer';
    window.KASUS.push({
      spesial: +sisi,
      tingkat: lv - 1,
      kategori: [kat],
      kunci: null,
      sulit: false,
      cameo: cameo.split(','),
      id: x,
      en: x,
    });
  });

// Pendalaman perkara spesial: level~sisi~uraian 3 bukti~keterangan 2 saksi~kronologi
`1~0~Ditemukan di kusen, ringan dan berbau sabun cuci.~Jejak madu berderet dari lemari sampai pintu rumah Pooh.~Kartu bertuliskan hari Jumat, sedangkan madu hilang hari Kamis.~Guci itu penuh saat saya pergi berkebun Kamis siang. Sorenya tinggal tutupnya.~Saya memang lihat undangannya. Pooh bilang dia tak sabar menunggu besok.~Rabbit menyimpan madu.;Rabbit mengundang Pooh untuk Jumat.;Kamis, Pooh lewat saat rumah kosong.;Guci ditemukan kosong.
1~1~Gumpalan putih di pipi, berbau mentol, bukan vanila.~Piring saji dengan remah dan bekas lendir di tepinya.~Garis lendir berkilau dari meja menuju kandang Gary.~Kue itu saya tinggal sebentar. Waktu kembali, Patrick berdiri di dekat meja, mukanya putih.~Patrick mencukur bintang laut yang tak berjanggut. Saya sendiri yang meminjamkan cermin.~Kue dihias pagi hari.;Patrick datang membawa krim cukur.;SpongeBob ke dapur sebentar.;Piring kosong dan Patrick dituduh.
2~0~Beberapa helai bulu hitam yang sudah kusam dan berdebu.~Serpihan keju yang sama dengan bekal Gagak pagi itu.~Secarik daun berisi catatan bahwa pujian dibalas keju.~Dia bilang suaraku terindah di hutan. Begitu paruhku terbuka, kejuku sudah di mulutnya.~Catatan itu baru ditulisnya sore hari, sesudah keju habis. Katanya supaya adil.~Gagak bertengger membawa keju.;Rubah berlatih pujian.;Gagak bernyanyi.;Keju jatuh dan disambar.
2~1~Sepuluh keping bercap bengkel tempat Abu bekerja hari itu.~Cerita dari mulut ke mulut, tanpa seorang pun melihat koin berpindah.~Bon bertulisan tangan saudagar: harga mencium aroma gulai.~Sebelum dia datang, pundi saya berat. Setelah dia membunyikan koin, rasanya ringan.~Saya cuma berdiri dekat dapurnya. Saya ditagih, lalu Abu menggoyang kantongnya di telinga saudagar.~Pengemis mencium aroma gulai.;Saudagar menagih.;Abu membunyikan koin sebagai bayaran.;Saudagar melapor kehilangan.
3~0~Sisik kering menempel di talenan, sejenis ikan pasar.~Bungkus bekal kosong yang seharusnya diantar Samosir ke ladang.~Sumpah yang disepakati sebelum menikah: asal-usul istri tak boleh disebut.~Dia menyebut anak kami keturunan ikan. Anak itu mendengarnya.~Ia memang kelaparan sejak pagi, tetapi saya dengar jelas bentakannya.~Sumpah diucapkan.;Samosir disuruh mengantar bekal.;Bekal dimakan di jalan.;Toba membentak dan menyebut asal-usul.
3~1~Gumpalan bulu di pagar bambu, sudah basah berhari-hari.~Singkong tercabut dengan tanah terbongkar seperti disungkur.~Deretan jejak berkuku belah masuk dari pintu pagar yang terbuka.~Siapa lagi yang berkeliaran malam? Kera hitam itu selalu dekat kebun.~Ia menunggui pondok sampai fajar. Saya terjaga karena demam dan melihatnya.~Purbasari sakit.;Lutung berjaga di pondok.;Palang pagar istana dilepas orang.;Kebun rusak dan Lutung dituduh.
4~0~Merah tua di bibir gelas, tanpa sidik jari yang terbaca.~Seragam seukuran Fujiko, ada serpihan beludru kotak safir.~Kuitansi tanpa nama toko, tintanya masih baru.~Petugas itu bersuara lembut. Sehabis minum, saya tertidur sampai terowongan.~Dia pamit sebentar tepat sebelum lampu gelap. Ya, saya tidak melihatnya.~Safir dipamerkan di gerbong.;Minuman diantar.;Lampu padam di terowongan.;Kotak safir ditemukan kosong.
4~1~Topi fedora dengan label harga museum masih menempel.~Bingkai tanpa kanvas, sekrupnya dilepas rapi memakai kunci petugas.~Dokumen yang menunjukkan lukisan itu dirampas semasa perang.~Sosok bertopi merah lari ke atap. Wajahnya tidak sempat saya lihat.~Carmen tiba setelah dinding itu sudah kosong. Saya pandu dia lewat kamera.~Negara asal menuntut pengembalian.;Kunci gudang dipakai malam hari.;Carmen masuk dan mendapati bingkai kosong.;Kurator melapor.
5~0~Gambar kabur sosok hijau di langit senja.~Pecahan bom labu dengan nomor seri gudang Oscorp.~Izin uji yang hanya berlaku di gurun, bukan di kota.~Dia menyebut nama pesaingnya sambil tertawa, lalu menekan tombol.~Ayah pulang linglung. Saya ingin percaya dia tidak ingat apa-apa.~Osborn disingkirkan rapat direksi.;Nomor seri bom dikeluarkan.;Peluncur muncul di jembatan.;Ledakan terjadi.
5~1~Jubah merah terlihat di antara balok yang runtuh.~Tiang retak dengan serat logam terlontar ke luar.~Temuan jelaga bahan peledak di ruang bawah gedung.~Dia menembus dinding, lalu seluruh menara saya ambruk.~Saya merekam dentuman pukul 09.12. Superman baru tampak pukul 09.14.~Bom dipasang di fondasi.;Dentuman pertama terdengar.;Superman menahan lantai atas.;Menara tetap runtuh sebagian.
6~0~Pengait logam kecil tersangkut di bingkai jendela.~Papan menjorok ke laut dan tali bekas simpul di tiang.~Undangan bertinta emas tanpa jam pulang.~Kami ditawari pesta. Begitu naik, tali diikat dan jangkar diangkat.~Saya yang menulis undangannya. Kapten bilang, tambahkan saja kata kue.~Undangan diletakkan di kamar.;Anak-anak naik kapal.;Kapal berlayar.;Peter Pan datang menyelamatkan.
6~1~Bongkahan es bergerigi dengan cap gudang pendingin.~Seluruh pelabuhan membeku sejak malam penobatan.~Pesan singkat: ia pergi ke gunung agar tak ada yang terluka.~Di depan para tamu, es muncul dari tangannya ke arah kami.~Sarung tangannya ditarik paksa. Dia panik, lalu lari sambil menangis.~Penobatan berlangsung.;Sarung tangan terlepas.;Elsa lari ke gunung.;Negeri tertutup salju.
7~0~Lembaran berlumut dengan cap yang keliru eja.~Deretan nama, sebagian dibubuhkan dengan tangan gemetar.~Catatan awak yang diperbudak, termasuk tanggal karamnya.~Ayah saya dijanjikan seratus tahun hidup, bukan seratus tahun kurungan.~Air sudah setinggi dada saat dia menyodorkan pena. Itu yang kalian sebut memilih?~Kapal dihantam badai.;Davy Jones muncul.;Pelaut menandatangani.;Jiwa terikat di kapalnya.
7~1~Sisa asap kebiruan di tiang dermaga.~Puluhan kapal tenggelam tanpa badai tercatat.~Catatan penjaga istana tentang lampu yang dibawa ke ruang Wazir.~Makhluk biru itu mengangkat ombak. Saya cuma menonton dari menara.~Lampu hilang dari kamar saya. Jin tak bisa menolak siapa pun pemegangnya.~Lampu dicuri.;Wazir memberi perintah.;Armada karam.;Jin ditangkap sebagai pelaku.
8~0~Fisk menyalami pejabat di acara amal yang disiarkan.~Buku bersandi berisi tanggal, toko, dan jumlah setoran.~Laporan tahunan rapi yang disusun akuntannya sendiri.~Tiga saksi saya bungkam setelah namanya disebut. Uangnya selalu lewat orang yang sama.~Saya mengurus jadwalnya, bukan bukunya. Kode itu tidak saya kenal.~Toko dipaksa setor.;Saksi diancam.;Buku sandi disita.;Kode dicocokkan dengan rekening Fisk.
8~1~Tongkat patah di jalan, belum diuji mantra terakhir.~Kawah di tengah jalan dan korban yang tak sempat lari.~Seekor tikus tanpa satu jari, muncul bertahun-tahun kemudian.~Laporan yang masuk ke meja saya jelas: ia tertawa, maka ia pelakunya.~Kami semua mengira Sirius penjaga rahasia. Ternyata diganti Peter.~Penjaga rahasia diganti.;James dikhianati.;Sirius mengejar Peter.;Jalan meledak dan Peter lenyap.
9~0~Sisik ular di gerbang timur, dari jenis lokal.~Jubah dan topi Kazekage tersimpan di ruang rahasianya.~Naskah aliansi bercap Suna, ditandatangani setelah pemimpinnya hilang.~Orang di balik jubah itu membuka penyamarannya. Saat itu serangan sudah dimulai.~Undangannya resmi. Soal siapa yang memakai jubah, saya tidak ditanya.~Kazekage dibunuh.;Orochimaru menyamar.;Ujian digelar.;Konoha diserbu.
9~1~Pelat zirah berlambang pangeran tertinggal di lumbung.~Rumah dan lumbung hangus, warga mengungsi.~Log kapal dengan cap pelabuhan selatan pada tanggal kebakaran.~Kami melihat lambang pangeran di balik api. Wajahnya tertutup helm.~Keponakanku sedang minum teh denganku di geladak, sambil mengeluh.~Zuko diasingkan.;Zirahnya dicuri.;Zhao mendatangi desa.;Desa terbakar.
10~0~Sosok berwajah Aizen berdiri di atas kota.~Gambar permata dengan perhitungan jumlah jiwa, bertulisan tangannya.~Surat kematian resmi yang disahkan sebelum ia muncul lagi.~Dia menunjukkan permata itu dan menyebut warga kota sebagai bahannya.~Saya melihat mayatnya. Belakangan baru saya sadar itu ilusi.~Aizen memalsukan kematian.;Arwah mulai menghilang.;Kota dijadikan sasaran.;Ichigo menghadangnya.
10~1~Garis energi perak mengelilingi sisa planet.~Sabuk puing dengan bekas hantaman senjata buatan.~Peta rute yang hanya menandai dunia tanpa kehidupan.~Sensor armada saya melihat kilau perak. Itu cukup.~Ia bilang lebih baik menanggung lapar tuannya daripada mengorbankan satu dunia.~Surfer menandai dunia kosong.;Ronan menembakkan senjatanya.;Planet hancur.;Surfer melintas dan ditangkap.`
  .split('\n')
  .forEach((b) => {
    const [lv, sisi, u0, u1, u2, k0, k1, kron] = b.split('~');
    const x = window.KASUS.find((k) => k.spesial === +sisi && k.tingkat === lv - 1).id;
    Object.assign(x, { uraianBukti: [u0, u1, u2], keterangan: [k0, k1], kronologi: kron.split(';') });
  });

// Pendalaman perkara lama (kelompok 1): indeks~uraian 3 bukti~keterangan 2 saksi~kronologi
`75~Butiran nasi kuning, sama dengan menu kantin hari itu.~Kotak terbuka dengan tutup tergores cakar kecil.~Surat piknik yang membuktikan bekal dibawa dari rumah.~Kotakku penuh waktu lonceng berbunyi. Pulang dari halaman, sudah bersih.~Kami di perpustakaan. Dia cuma keluar sebentar mengembalikan kotak yang jatuh.~Bekal ditaruh di bangku.;Kucing masuk lewat jendela.;Genta memungut kotaknya.;Ayumi melihat dan menuduhnya.
39~Serat kuning di pagar, kasar seperti bulu jagung.~Kaki kursi patah dari sambungannya, seperti diduduki beban berlebih.~Engsel pintu utuh, tidak ada bekas congkelan.~Mangkuk saya tinggal setengah, padahal masih panas waktu kami pergi.~Dia menangis, katanya dari pagi belum makan dan tak tahu jalan pulang.~Beruang pergi berjalan.;Anak tersesat masuk.;Bubur dicicipi dan kursi patah.;Ia tertidur dan ketahuan.
49~Duri dan tulang halus, sisa sarapan ikan.~Gembok bengkok ditarik paksa dari gagangnya.~Daftar jaga: Zoro bertugas malam itu.~Kemarin sore rak daging penuh. Pagi ini gemboknya melar seperti karet.~Aku memang di sebelahnya. Soal mata terbuka atau tidak, itu lain.~Daging dikunci.;Zoro tertidur saat jaga.;Gembok ditarik.;Sanji menemukan rak kosong.
87~Suara bersin terekam, tetapi jamnya saat galeri belum memajang lukisan.~Cat minyak segar di ujung dasi, warnanya sama dengan lukisan.~Gambar wajah seperti coretan anak, ukurannya pas menutup wajah asli.~Kemarin wajahnya anggun. Pagi ini menyeringai dengan garis spidol.~Saya terbangun sebentar. Dia sedang panik menggosok kanvas dengan sapu tangan.~Bean bersin ke lukisan.;Ia mengelap dan cat luntur.;Sketsa pengganti ditempel.;Kurator menemukan wajah baru.
97~Botol kosong berbau tinta.~Daftar sitaan bertanggal, barang Harry belum ditandai dikembalikan.~Aturan: barang berbahaya boleh disita, wajib dikembalikan dalam seminggu.~Dia ambil botol itu di tengah pelajaran, dan sudah sebulan tidak kembali.~Severus berhak curiga. Soal tenggat, itu pertanyaan yang berbeda.~Botol dibawa ke kelas.;Snape menyitanya.;Seminggu berlalu.;Harry mengadu.
72~Cap dukun yang biasa dijual bebas di kios pasar.~Kerikil kali dibungkus kain mori, diikat rapi.~Saksi pasar mencatat janji emas datang sesudah jimat dibeli.~Saya bayar tiga keping. Dia bilang emas akan datang, tidak bilang harus macul.~Akang memang bilang soal kerja, tetapi pelan sekali, setelah uang diterima.~Kabayan menggelar lapak.;Juragan tergiur.;Uang berpindah.;Jimat dibuka berisi kerikil.
42~Serutan kayu pinus, sama dengan peti dagangan.~Sobekan tiket bertanggal hari buku itu hilang.~Kolom nama Pinocchio kosong pada hari yang sama.~Musim dingin itu saya pulang tanpa mantel supaya dia punya buku.~Waktu ditanya, hidungnya memanjang dulu, baru ia menangis mengaku.~Geppetto membeli buku.;Teater boneka datang.;Buku dijual.;Pinocchio bolos dan berbohong.
44~Sajak ancaman bertulisan miring, beda dari tulisan Knave.~Remah mentega di saku rompi.~Daftar menunjukkan juru masak masuk paling akhir.~Nampan itu kosong sebelum teko diangkat. Siapa lagi kalau bukan dia?~Saya melihat tart utuh di meja pendingin dapur belakang.~Tart dipanggang.;Knave mencicipi remahnya.;Juru masak memindahkan nampan.;Ratu berteriak kehilangan.
96~Slip dengan angka tindihan, tinta hijaunya khas Chum Bucket.~Receh disusun per karyawan, ada kantong berlabel potongan.~Jam lembur tercatat penuh, upahnya tidak sebanding.~Saya lembur tujuh malam. Yang saya terima dua koin dan selembar tagihan udara.~Seragamku juga dipotong. Aku malas protes, bukan berarti setuju.~Lembur dicatat.;Krabs memotong upah.;Plankton memperparah slip.;SpongeBob menghitung dua koin.
89~Kertas kecil berisi rumus, huruf tegaknya bukan gaya Anya.~Dua jawaban benar sama, sisanya jauh berbeda.~Buku latihan penuh coretan sampai larut malam.~Tiap soal sulit, kepalanya menoleh ke arahku.~Dia belajar sampai ketiduran di atas bukunya. Aku yang membangunkannya.~Ujian dimulai.;Contekan milik siswa lain jatuh.;Anya melirik Damian.;Guru mencurigainya.
83~Garis krayon ungu, warna yang tak ada di kotak Shinchan.~Potongan kertas berangka di alas kandang.~Kelinci tertangkap kamera mengunyah sampul rapor.~Dia pinjam tasku buat jadi topeng. Sesudah itu raporku lenyap.~Aku lupa menutup kandang karena dipanggil Bu Guru.~Shinchan meminjam tas.;Rapor jatuh.;Kelinci keluar kandang.;Rapor ditemukan tercabik.
52~Goresan tipis yang sudah berdebu.~Lampu bergeser sejengkal ke arah tempat Buzz berdiri.~Pengakuan Woody: ia ingin Buzz jatuh ke belakang meja saja.~Aku sedang menghadap jendela. Tahu-tahu lampu berayun dan aku melayang.~Dia memang menggesernya. Mukanya kaget sekali waktu Buzz terlempar.~Andy akan pergi.;Woody menggeser lampu.;Lampu berayun.;Buzz terpental keluar.
58~Patahan capit seukuran jari, terlalu kecil untuknya.~Batu pipih bertulis ongkos yang naik tiap hari.~Tiang jembatan terpotong rapi bekas jepitan besar.~Saya bilang mau lewat jembatan saja. Dia tertawa: jembatan yang mana?~Saya sudah menyeberang. Ongkosnya bukan uang, dan saya terpaksa setuju.~Jembatan dirusak.;Tarif dipasang.;Para gadis terpaksa menumpang.;Klenting Kuning menolak.
40~Bekas lembap di awan yang hilang sendiri.~Harpa emas berukir lambang keluarga Jack.~Daftar tua mencantumkan harpa sebagai milik mendiang ayah Jack.~Aku tertidur diiringi harpaku, bangun dan bocah itu sudah lari.~Suami saya hilang pada hari yang sama dengan harpa itu, bertahun-tahun lalu.~Harta ayah Jack dirampas.;Kacang ajaib tumbuh.;Jack membawa harpa.;Raksasa mengejar.
46~Sobekan kain tenun murah khas pedagang keliling.~Lampu tua disimpan terbungkus kain di lemari.~Kisah mulut gua yang ditutup dari luar dengan mantra.~Aku yang mencari gua itu bertahun-tahun. Bocah itu hanya kusuruh masuk.~Suami saya dikurung di dalam. Orang itu pergi tanpa menoleh.~Penyihir menyuruh Aladdin turun.;Lampu diminta.;Gua ditutup.;Aladdin keluar membawa lampu.
35~Benang biru, sedangkan selendangnya hijau.~Selendang terlipat rapi di dasar tumpukan padi.~Catatan tentang bantuan Jaka selama Nawang tak bisa pulang.~Bertahun-tahun dia bilang tak tahu. Lumbung menipis, selendangku muncul.~Ayah merawat ibu dengan baik, tetapi melarang siapa pun menguras lumbung.~Bidadari mandi.;Selendang diambil.;Mereka menikah.;Padi menipis dan rahasia terbuka.
38~Cangkang keong sawah yang dijual per keranjang.~Surat bersegel Galuh berisi permintaan agar saudarinya dibuat lenyap.~Catatan bahwa Galuh pergi ke gubuk penyihir malam hari.~Ia datang membawa senyum. Malamnya tubuh saya mengecil dalam cangkang.~Tiap pagi ada nasi matang. Saya mengintip, seorang putri keluar dari keong.~Pertunangan diumumkan.;Galuh menemui penyihir.;Candra dikutuk.;Mbok Rondo memungut keong.
79~Goresan lurus dan rapi, seperti bilah pembuka surat.~Bulu jingga di bawah meja Katrina.~Louis terlihat keluar lift menggendong kucing, kertas terselip di sepatunya.~Berkas saya tersusun per tanggal. Pagi ini berserakan dan dua hilang.~Dia mengetuk pintu saya sambil memanggil nama kucingnya, hampir menangis.~Kucing lepas.;Louis mengejarnya.;Tumpukan arsip jatuh.;Ia diam dan pulang.
101~Kop dengan logo baru yang belum resmi dipakai.~Tagihan jasa tiga kali tarif wajar.~Rekaman klien membaca pelan dan menyatakan setuju.~Klien itu bilang tak paham kenapa tabungannya terkuras.~Saya ada di sana. Surat kuasanya dia pahami, lampiran biayanya tidak dibacakan.~Klien didatangi.;Surat kuasa diteken.;Biaya ditarik.;Howard mengajukan aduan.
50~Huruf kartu lebih tebal daripada kartu Kid sebelumnya.~Kawat tipis terpasang ke gedung seberang.~Permata dikembalikan bersama hasil uji yang menyebutnya kaca.~Jubah putih melayang dari atap. Aku sendiri yang mengejarnya!~Pantulan cahayanya sudah aneh sejak pameran dibuka.~Pemilik menukar permata.;Kartu tiba.;Lampu padam.;Permata kembali dengan bukti palsu.`
  .split('\n')
  .forEach((b) => {
    const [i, u0, u1, u2, k0, k1, kron] = b.split('~');
    const k = window.KASUS[+i];
    Object.assign(k.id, { uraianBukti: [u0, u1, u2], keterangan: [k0, k1], kronologi: kron.split(';') });
    k.en = k.id;
  });

// Pendalaman perkara lama (kelompok 2): indeks~uraian 3 bukti~keterangan 2 saksi~kronologi
`82~Goresan lingkaran sempurna, khas alat pemotong kaca.~Dua sertifikat dengan nomor sama tetapi nama pemilik berbeda.~Wasiat yang menyebut kalung untuk anak perempuan keluarga itu.~Lampu mati, lalu saya lihat ekor hitam menyapu etalase.~Ibunya memakai kalung itu di foto lama. Lelang tak pernah bertanya asalnya.~Warisan hilang.;Kalung muncul di lelang.;Etalase dipotong.;Kalung berpindah tangan.
45~Anak panah polos buatan bengkel kota.~Karung berisi koin bercap pajak, sebagian sudah dibagikan.~Dua buku dengan setoran berbeda untuk desa yang sama.~Ia turun dari dahan, menahan kudaku, dan membawa semua karung.~Tiap keping kami antar ke rumah yang pajaknya dipungut dua kali.~Pajak dipungut ganda.;Kereta masuk hutan.;Robin menghadang.;Koin dibagikan.
48~Kapur serupa ada di semua pintu sederet, dibuat menyusul.~Belati tersembunyi di balik jubah tamu.~Deretan tempayan besar, hanya satu yang benar berisi minyak.~Saya menumpang semalam, lalu gadis itu menyerang tanpa sebab.~Dia melihat belatinya saat menari. Kalau terlambat, saya sudah mati.~Pedagang menginap.;Morgiana mendengar suara di tempayan.;Belati terlihat.;Tamu dilumpuhkan.
91~Goresan lurus sejajar, cocok dengan tepi rak bagasi.~Hanya satu karcis untuk satu penumpang.~Surat yang menerangkan adiknya dalam pengawasan resmi.~Saya dengar garukan dari dalam kotak, padahal tiketnya cuma satu.~Nezuko tidur sepanjang jalan dan malah melindungi penumpang.~Tanjiro naik kereta.;Kotak disimpan di pangkuan.;Terdengar garukan.;Kotak diperiksa.
85~Goresan mengarah keluar, seolah dibuat saat mencari jalan.~Peta dipegang terbalik, ada lingkaran di gambar toilet.~Namanya tak ada di daftar undangan.~Tahu-tahu dia sudah di ruang dalam membawa tiga pedang.~Dia bertanya toilet, lalu belok ke arah yang berlawanan tiga kali.~Kapal merapat.;Zoro mencari toilet.;Ia masuk lewat pintu terbuka.;Alarm berbunyi.
78~Segel dengan bekas lem lama di bawah lem baru.~Tanda terima bercap meja resepsionis pihak lawan.~Surel otomatis yang mencatat jam kurir berangkat.~Tidak ada di meja saya, jadi Harvey pasti menahannya.~Saya pesan kurirnya pukul empat, dan dia kembali membawa tanda terima.~Berkas diminta.;Kurir dikirim.;Resepsionis salah menaruh.;Travis mengadu.
76~Bulu putih pendek, bisa milik bebek mana pun di rumah itu.~Koin kusam terselip bersama serat kain lap.~Catatan cucian: baju kerja dan lap brankas satu ember.~Kuminta dia mengepel brankas. Sorenya koin pertamaku tak ada!~Aku yang memasukkan semuanya ke ember, tanpa memeriksa kantong.~Donal mengepel.;Lap masuk kantongnya.;Pakaian dicuci.;Gober mendapati koin hilang.
81~Kertas masih hangat dari mesin cetak kantor polisi.~Perbaikan gardu ditunda tiga kali karena dana.~Surat ancaman bertanggal setahun lalu.~Teka-teki, lampu mati, ancaman. Buat saya itu cukup.~Sudah saya laporkan kabelnya getas. Jawabannya: tidak ada anggaran.~Perbaikan ditunda.;Kabel terbakar.;Kota gelap.;Ancaman lama diangkat lagi.
103~Serat mantel buatan pabrik, bukan bulu hewan.~Mobil berpelat khusus terparkir di gang belakang rumah.~Kuitansi sewa karung dan kandang atas namanya.~Semalaman mobil itu di sana, dan paginya anak-anak anjing hilang.~Nyonya yang kasih alamat dan bayaran. Kami cuma angkut.~Cruella menawar anjing.;Ditolak.;Suruhan dikirim.;Anak anjing hilang.
100~Bayangan wajah jatuh ke arah yang salah.~Kertas wangi berisi permintaan uang tanpa tanda tangan.~Buku harian mencatat ancaman yang diterimanya sendiri.~Ada surat minta bayaran. Siapa lagi yang punya foto itu?~Ia tak pernah mengedarkannya. Foto itu disimpan sebagai jaminan keselamatan.~Hubungan berakhir.;Irene diancam.;Foto disimpan.;Bangsawan menuduh pemerasan.
88~Retakan lama yang sudah pernah ditambal.~Lubang bundar bersih dari lantai atas sampai langit.~Izin latihan yang tidak mencakup jurus skala besar.~Satu kibasan tangan, dan saya bisa melihat awan dari ruang kerja.~Kalau sensei tidak mengarahkannya ke atas, kami yang kena.~Latihan dimulai.;Kutukan muncul.;Gojo menembak ke atas.;Atap jebol.
68~Rambut hitam pendek bercampur tanah cangkul.~Alat ukur retak karena lonjakan tenaga.~Penawaran tertulis untuk mengganti panen dan tanah.~Cahayanya menukik ke kebun saya. Lobaknya jadi abu!~Kalau Ayah tidak menepisnya, rumah mereka yang kena.~Latihan digelar.;Serangan melenceng.;Vegeta menepisnya.;Ladang jadi kawah.
69~Topi pedagang yang tertiup saat balon mendarat.~Corong, tuas, dan mesin asap di balik tirai hijau.~Janji memulangkan Dorothy setelah penyihir dikalahkan.~Kami pulang membawa sapu itu, dan dia bilang datang besok saja.~Ijazah dari dia cuma kertas, tetapi sejak itu aku berani berpikir.~Tamu meminta tolong.;Syarat berbahaya diberikan.;Tugas selesai.;Tirai tersingkap.
43~Serbuk berkilau yang tajam bila dipegang.~Kait jendela dibuka dari luar tanpa rusak.~Catatan Wendy meminta Peter menjemputnya.~Saya pulang dan menemukan tiga ranjang kosong serta jendela terbuka.~Saya yang mengajaknya. Saya tidak berpikir Ibu akan menangis.~Wendy bercerita.;Peter mengetuk jendela.;Anak-anak terbang.;Orang tua mendapati ranjang kosong.
34~Jejak kaki berkuku, milik kerbau tetangga.~Kantong kain yang garamnya sudah ditebar menjadi laut.~Perjanjian: anak diserahkan setelah dewasa.~Dia berteriak akan memakanku sambil mengejar menembus lumpur.~Saya berjanji karena ingin sekali punya anak. Saya menyesal.~Janji dibuat.;Timun Mas dewasa.;Buto menagih.;Pengejaran terjadi.
36~Patung berlumut, patahannya sudah lama.~Abu jerami segar di sisi timur, berdekatan dengan lesung.~Pesan yang menyiratkan penolakan akan berakibat bagi rakyatnya.~Langit timur merah dan lesung berbunyi. Jin-jinku lari sebelum candi keseribu.~Ayahnya gugur di tangan pelamar itu. Mana bisa Putri berkata tidak?~Lamaran diajukan.;Syarat candi diberikan.;Jerami dibakar.;Pekerjaan terhenti.
37~Botol berisi sisa minyak wangi rambut.~Endapan hitam berbau getah yang membuat kulit gatal.~Tabib mencatat ruam muncul sehari setelah luluran.~Kakak sendiri yang mengoleskannya, katanya supaya kulitku halus.~Kami makan malam bersama. Soal lulur itu dibuat kapan, saya tidak tahu.~Takhta diwariskan ke adik.;Lulur dipesan.;Purbasari dilulur.;Ia diusir ke hutan.
41~Retakan berdebu yang sudah ada sejak pesta tahun lalu.~Belahan merah apel mengandung ramuan tidur.~Jadwal menunjukkan jamuan sore dibatalkan mendadak.~Suara nenek itu lembut, tetapi matanya seperti pernah kulihat di istana.~Hari itu saya diperintah mengaku bersamanya. Saya takut membantah.~Cermin menjawab.;Ratu menyamar.;Apel diberikan.;Putri tak sadarkan diri.
59~Surat dengan tulisan yang jauh berbeda dari catatan Ping.~Zirah tua berukir nama keluarga Fa.~Panggilan resmi atas nama ayahnya yang berjalan pincang.~Namanya Ping di daftar. Nama itu tidak pernah ada.~Dia menimbun musuh dengan salju ketika kami sudah pasrah.~Panggilan tiba.;Mulan menyamar.;Ia bertempur.;Rahasianya terbongkar.
60~Cakaran kecil berkuku empat di kayu gerbang.~Kunci sel yang tergantung di ikat pinggang tuan rumah.~Kesepakatan lisan yang disaksikan para pelayan: putri menggantikan ayah.~Saya cuma memetik satu untuk anak saya. Tahu-tahu pintu besi menutup.~Awalnya saya menukar diri demi Ayah. Belakangan pintunya dibukakan.~Maurice berteduh.;Mawar dipetik.;Ia dikurung.;Belle menggantikan lalu dibebaskan.`
  .split('\n')
  .forEach((b) => {
    const [i, u0, u1, u2, k0, k1, kron] = b.split('~');
    const k = window.KASUS[+i];
    Object.assign(k.id, { uraianBukti: [u0, u1, u2], keterangan: [k0, k1], kronologi: kron.split(';') });
    k.en = k.id;
  });

// Pendalaman perkara lama (kelompok 3): indeks~uraian 3 bukti~keterangan 2 saksi~kronologi
`61~Benang keemasan yang tidak bereaksi saat dinyanyikan.~Jendela tinggi satu-satunya jalan, tanpa anak tangga.~Jadwal menyisir dan bernyanyi, tanpa satu pun tentang hari lahir anak itu.~Tiap kuminta keluar, dia bilang dunia akan menyakitiku.~Makanannya ada, pintunya tidak. Itu yang kulihat waktu memanjat.~Bayi diambil.;Menara disembunyikan.;Bertahun-tahun dikurung.;Rapunzel turun.
62~Cangkang retak dengan lumut yang lebih tua dari kontrak.~Tulisan kecil di bawah menyita suara sejak hari pertama.~Tenggat tiga hari, sementara syaratnya sulit dipenuhi tanpa suara.~Dia bilang adil, lalu mengirim dirinya sendiri untuk menggagalkanku.~Kami hanya mengawasi. Perahunya terbalik, ya, itu perintah.~Kontrak diteken.;Suara diambil.;Usaha Ariel disabotase.;Tenggat habis.
65~Label toko bertanggal dua hari sesudah penyelaman.~Akuarium bersih dengan beberapa ikan tangkapan lain.~Buku klinik menulis: anak ikan sendirian dekat perahu.~Aku hanya beberapa meter darinya dan berteriak. Perahu itu tetap pergi.~Dia sungguh mengira menolong. Tetapi ia tak mencari induknya.~Nemo mendekati perahu.;Dokter memasukkannya ke kantong.;Marlin mengejar.;Nemo masuk akuarium.
51~Cat papan masih lengket, ditulis sesudah warga pergi.~Auman keras, diikuti suara gerobak pasukan.~Sertifikat rawa atas nama Shrek.~Pasukanku hanya mengantar. Yang mengaum dan mengusir itu dia.~Dia mengaum karena halamannya mendadak jadi penampungan.~Farquaad membuang warga.;Rawa penuh.;Shrek mengaum.;Ia mendatangi Farquaad.
70~Tinta peta masih lengket saat diserahkan.~Berlian kasar dari lembah yang penuh ular.~Nakhoda mencatat badai memaksa kapal segera berlayar.~Kami menunggu di pulau. Kapalnya hilang, dia pulang membawa permata.~Ia mengikat diri pada kaki burung. Setelah itu tak pernah bicara soal kawannya.~Kapal singgah.;Sinbad tertinggal.;Burung membawanya.;Ia pulang tanpa mencari awak.
71~Bulu pendek abu-abu, milik monyet penjaga gerbang.~Biji persik yang baru matang sekali dalam ribuan tahun.~Surat yang menugaskannya menjaga, bukan memakan.~Kuhitung sendiri. Pohon yang paling tua tinggal daun.~Tugasnya sah. Tiap sore ia menyuruhku pergi agar bisa beristirahat di dahan.~Ia diangkat penjaga.;Penjaga lain disuruh pergi.;Persik dimakan.;Jamuan batal.
73~Pecahan kaca tipis dari gelas minum.~Sepatu kaca terbungkus sapu tangan istana.~Perintah bersegel Ratu agar pencarian ditunda.~Sepatu itu kutaruh di bantal. Paginya hanya bantal.~Perintahnya tertulis. Ia tidak bertanya, dan tidak memberi tahu Pangeran.~Pesta bubar.;Sepatu disimpan Pangeran.;Ratu memberi perintah.;Pelayan menyembunyikannya.
92~Noda kuning yang luntur terkena air.~Cincin yang diserahkan pada malam kedua.~Janji anak pertama, diucapkan pada malam ketiga.~Raja mengancam nyawaku bila jerami tak jadi emas. Aku akan menjanjikan apa saja.~Saya dengar dia berkata ya. Saya juga dengar dia menangis.~Raja mengancam.;Jerami dipintal.;Anak dijanjikan.;Bayi ditagih.
93~Butiran beku biasa di kusen.~Jejak luncur ganda, kereta kecil terikat di belakang kereta besar.~Tulisan anak itu: ia ingin melihat negeri salju.~Aku memanggilnya berkali-kali, tetapi badai menutup semuanya.~Dia sendiri yang mengikat tali. Waktu minta pulang, Ratu diam saja.~Kai mengikat keretanya.;Kereta melaju.;Ia minta pulang.;Ratu menahannya.
84~Sol sepatu dua nomor lebih besar dari ukurannya.~Kartu tiruan dengan nomor seri petugas malam.~Perintah mengevakuasi saksi yang namanya akan dihapus.~Log menunjukkan salinan keluar pukul tiga pagi.~Nama di berkas itu orang yang masih bernapas karena dia.~Misi diturunkan.;Server dibobol.;Data disalin.;Saksi dipindahkan.
99~Topi dengan jahitan baru dari kios pelabuhan.~Kompas yang jarumnya tidak menunjuk utara.~Surat bercap komodor: pinjam tiga hari.~Tiga bulan! Kapal terbaikku belum juga kembali.~Capnya asli. Kapten bilang tanggal itu cuma saran.~Surat diteken.;Kapal berlayar.;Tenggat lewat.;Jack tidak kembali.
80~Bayangan kepala tidak searah dengan gedung di belakangnya.~Nama Mike disisipkan dengan format berbeda dari baris lain.~Lembar ujian advokat atas namanya, nilainya tinggi.~Kami cek arsip kampus. Ia tak pernah mendaftar satu mata kuliah pun.~Dia hafal satu buku sekali baca. Ijazahnya, itu cerita lain.~Mike ikut ujian.;Daftar alumni diubah.;Ia berpraktik.;Jaksa memeriksa.
54~Cap digital dengan tepi kotak yang jelas.~Halaman lepas, tetapi nomor induknya berurutan.~Foto dan daftar hadir wisuda memuat namanya.~Yang beredar cuma salinan, dan capnya jelas tempelan.~Saya ingat dia, karena toganya kebesaran dan ia naik panggung dua kali dipanggil.~Pencalonan diumumkan.;Salinan diubah staf.;Gugatan masuk.;Arsip kampus dibuka.
55~Gudang dengan papan nama perusahaan lain.~Faktur dari katering milik keluarga wakilnya.~Memo berparaf Darmo yang meminta audit, tak pernah ditindak.~Anak-anak menunggu susu. Di laporan, semuanya sudah diterima.~Memo itu saya antar sendiri. Jawabnya: target dulu, periksa belakangan.~Anggaran disahkan.;Wakil menunjuk katering.;Peringatan diabaikan.;Auditor turun.
67~Cangkang kecil dari kadal biasa.~Seluruh pagar bergantung pada satu komputer dan satu orang.~Laporan yang menyarankan cadangan, dicoret demi biaya.~Alam mencari jalan. Dia memilih tidak mendengarnya.~Ada yang dibayar mematikan sistem. Tetapi tak boleh satu orang bisa mematikan semuanya.~Risiko dilaporkan.;Saran ditolak.;Pagar dimatikan.;Dinosaurus lepas.
66~Daun pintu latihan tanpa sambungan ke dunia manusia.~Mesin tersembunyi dengan sabuk pengikat seukuran anak.~Suaranya mengaku rela menculik demi menyelamatkan pabrik.~Dia bilang akan menculik seribu anak kalau perlu.~Grafik pasokan memang turun. Itu bukan izin untuk apa pun.~Pasokan menipis.;Mesin dirakit.;Anak diincar.;Pengakuan diputar.
47~Sepatu besar berlumut milik tukang perahu.~Warga mendengar lagu yang berbeda dari lagu pengusir tikus.~Kontrak upah seribu keping bertanda Wali Kota.~Seruling ditiup, anak-anak berbaris keluar gerbang tanpa menoleh.~Tikus sudah pergi. Bayarannya tawa. Besoknya lagu itu terdengar lagi.~Tikus diusir.;Upah ditolak.;Lagu kedua dimainkan.;Anak-anak pergi.
57~Kendi tanah yang baru keluar dari pembakaran.~Halaman mantra wabah terbuka dengan bekas sesaji.~Catatan penolakan atas Ratna karena takut pada ibunya.~Malam itu mantranya dibaca di kuburan. Paginya desa jatuh sakit.~Tak seorang pun mau meminangku. Ibu menangis, lalu diam terlalu lama.~Lamaran tak datang.;Calon Arang murka.;Mantra dibaca.;Wabah menyebar.
56~Huruf ketikan dari mesin yang baru dibeli sesudahnya.~Petugas hotel melihat memar di wajah sang pianis.~Tiket sekali jalan ke kota asalnya, sudah terpakai.~Saya diperingatkan agar berhenti bertanya, demi keluarga saya.~Ia naik kereta dalam keadaan hidup. Caranya naik, saya tak akan membela.~Rahasia bocor.;Pianis dibawa dua pria.;Ia dipulangkan.;Ancaman beredar.
53~Abu kayu bakar biasa.~Kain terbakar yang dililitkan dan diberi minyak.~Titah Rahwana agar ekor utusan itu disulut.~Ia melompat dari atap ke atap sambil tertawa.~Mereka yang membelitkan kain. Sesudah itu ia memilih ke mana melompat.~Hanuman ditangkap.;Ekor disulut.;Ia lepas.;Api menjalar.`
  .split('\n')
  .forEach((b) => {
    const [i, u0, u1, u2, k0, k1, kron] = b.split('~');
    const k = window.KASUS[+i];
    Object.assign(k.id, { uraianBukti: [u0, u1, u2], keterangan: [k0, k1], kronologi: kron.split(';') });
    k.en = k.id;
  });

// Pendalaman perkara lama (kelompok 4): indeks~uraian 3 bukti~keterangan 2 saksi~kronologi
`63~Sarung tangan dua nomor lebih kecil dari tangannya.~Pedang terayun ke arah sang ratu, disaksikan pasukan asing.~Abu basah, air disiramkan saat Anna menggigil di ruangan itu.~Aku minta tolong. Dia memadamkan api, mengunci pintu, lalu pergi.~Selimut dan sup hangat ia bagikan sendiri. Kami semua memujinya.~Ratu pergi.;Hans mengurus rakyat.;Anna dikunci.;Pedang diangkat.
64~Helai surai cokelat muda, bukan hitam.~Kesepakatan: hyena diberi wilayah berburu bila raja tiada.~Cerita bahwa Simba disuruh menunggu untuk sebuah kejutan.~Katanya Ayah punya kejutan. Lalu tanah bergetar.~Kami lapar, dia datang menawarkan makan selamanya. Siapa menolak?~Hyena dijanjikan wilayah.;Simba ditinggal di jurang.;Kawanan digiring.;Raja jatuh.
74~Stark menggendong anak keluar dari debu.~Catatan uji di luar jam kerja tanpa persetujuan tim.~Baris kode yang ditulis ulang Ultron sendiri, menghapus batasnya.~Di dada robot-robot itu ada nama perusahaannya.~Tony bilang tak ada waktu untuk rapat. Saya ikut, dan saya juga salah.~Uji rahasia dimulai.;Ultron bangun.;Batasnya dihapus.;Sokovia terangkat.
98~Lilin segel masih bersih, tanpa bekas jelaga.~Ia tinggal di menara, mengenakan gaun hitam sejak pagi.~Peta lorong bawah tanah dengan jalur tong menuju kuil.~Seluruh keluarga saya hadir. Kursinya kosong.~Tongnya sudah ada sejak raja lama. Perintah menyalakannya baru.~Sidang dijadwalkan.;Cersei tidak datang.;Lilin dinyalakan di lorong.;Kuil meledak.
95~Selendang tersangkut rendah, diikat rapi di ranting.~Genderang memanggil semua lelaki, termasuk petani.~Wibisana menasihati agar Sinta dikembalikan, lalu diusir.~Ekor saya terbakar, kotanya juga. Ia tetap berkata tidak.~Hidungku dilukai. Perangnya untukku, sampai dia melihat perempuan itu.~Sinta diculik.;Utusan datang.;Nasihat ditolak.;Perang pecah.
94~Angka jam di rekaman melompat dua belas menit.~Perintah membungkam saksi bertanda kode Wesker.~Peringatan kebocoran diterima dan ditahan berjam-jam.~Kami di kota itu. Tak ada sirene, padahal dia sudah tahu.~Saat tabung pecah, ia di kota lain. Laporannya sampai kepadanya malam itu juga.~Tabung pecah.;Laporan dikirim.;Peringatan ditahan.;Kota terjangkit.
77~Lambang klan yang biasa ditiru faksi sempalan.~Daftar setoran dari wilayah yang direbut paksa.~Surat pemisahan diri kelompok pemberontak.~Orang-orang berlambang itu masuk lebih dulu, baru api menyala.~Perintah dari pusat tidak lagi dipatuhi separuh anggota.~Wilayah direbut.;Klan terpecah.;Markas dibakar.;Perang meluas.
104~Gambar meteor disusun dari sudut kapal pasukannya.~Perintah tembak pada seluruh planet, tanpa pengecualian.~Ramalan tentang pejuang legendaris, tanpa bukti rencana apa pun.~Kami diberi tahu ada meteor. Bertahun-tahun saya percaya.~Ramalan itu membuat Tuan gelisah. Rencana pemberontakan tidak pernah kami temukan.~Ramalan beredar.;Armada berkumpul.;Planet ditembak.;Rekaman meteor disebarkan.
90~Dua ledakan dengan latar bintang berbeda disatukan.~Perintah menyerang sumber energi inti planet.~Daftar pekerja yang nasibnya ditentukan sejak dibuat.~Kami menawarkan sidang dewan. Ia menjawab dengan pasukan.~Kami bangkit karena tak pernah didengar. Sesudah itu ia tak mau berhenti.~Kasta ditegakkan.;Pekerja bangkit.;Damai ditolak.;Inti planet rusak.
105~Rekaman dimulai sesudah pedang Jedi terhunus.~Perintah tersembunyi tertanam di tiap prajurit klon.~Pemungutan suara Senat yang sah memberi kuasa darurat.~Siapa untung dari perang, lihatlah. Satu orang saja.~Senat bertepuk tangan. Tak seorang pun dipaksa memberi suara.~Perang direkayasa.;Kuasa darurat diberikan.;Perintah diaktifkan.;Ordo dibasmi.
106~Seragam tanpa nomor satuan.~Lingkaran merah pada kota-kota besar, berparaf Red Skull.~Anggaran resmi yang berhenti setelah ia membelot.~Sasarannya warga sipil, dan tanggalnya sudah ditulis.~Dana awal memang resmi. Setelah dihentikan, ia meneruskan sendiri.~Proyek didanai.;Ia membelot.;Eksperimen diperluas.;Kota ditandai.
107~Atap tersibak dalam badai, wajah pelaku tak terlihat.~Foto korban diberi tanggal sebelum mereka hilang.~Perjanjian yang menyebut anak anggota sebagai jaminan.~Lampu padam, pintu diketuk. Tetangga saya tak pernah kembali.~Nama korban tidak kami pilih. Daftarnya turun dari pimpinan.~Perjanjian diwariskan.;Korban dipilih.;Lampu padam.;Warga dijemput.
102~Wajah dan suara disunting untuk siaran propaganda.~Daftar pemimpin dunia yang ditahan atas perintahnya.~Surat yang mengatur akhir pemerintahannya di tangan Suzaku.~Tak ada parlemen, tak ada lawan. Semua tunduk padanya.~Ia sengaja menjadi yang paling dibenci. Itu tidak mengembalikan kebebasan mereka.~Takhta direbut.;Pemimpin ditahan.;Teror disiarkan.;Rencana Zero disiapkan.
108~Cap bangsawan pada surat yang bukan tulisannya.~Tanda yang sama pada tubuh mereka yang selamat.~Cerita tentang batu yang berdenyut saat ia putus asa.~Kami datang menyelamatkannya. Ia membalas dengan satu kata.~Jalannya memang disiapkan. Mulutnya tidak digerakkan siapa pun.~Ia dipenjara.;Pasukan menyelamatkannya.;Batu aktif.;Persetujuan diucapkan.
86~Kabel terpelintir tanpa satu pun sidik jari.~Siaran yang mengancam akan menghabisi manusia biasa.~Berkas uji paksa pada tahanan, disahkan kepala sipir.~Ribuan orang di atas dan sekitar jembatan itu bisa mati.~Aku melihat anak-anak itu diikat. Tak ada pengadilan yang mau mendengar.~Eksperimen berlangsung.;Ancaman disiarkan.;Jembatan diangkat.;Pusat tahanan diserbu.
109~Bendera baru tanpa debu di lokasi yang hangus.~Rancangan ilusi yang mencakup setiap manusia.~Kenangan tentang adik yang gugur dalam perang antarklan.~Ia bilang manusia tak perlu memilih bila semua sudah bahagia.~Ia lelah melihat anak-anak dikubur. Saya pun dulu begitu.~Perang diadu.;Desa diserang.;Rencana dijalankan.;Dunia hendak ditidurkan.
110~Kertas selebaran kering di atas tanah yang masih hangus.~Cekungan raksasa berpusat di tengah desa.~Catatan perang negara besar yang berulang kali melindas Ame.~Warga masih di rumah saat langit seperti runtuh.~Kami mengubur keluarga kami. Saya tetap tidak bisa bilang anak-anak Konoha bersalah.~Ame hancur.;Akatsuki dibentuk.;Pain datang.;Konoha diratakan.`
  .split('\n')
  .forEach((b) => {
    const [i, u0, u1, u2, k0, k1, kron] = b.split('~');
    const k = window.KASUS[+i];
    Object.assign(k.id, { uraianBukti: [u0, u1, u2], keterangan: [k0, k1], kronologi: kron.split(';') });
    k.en = k.id;
  });

// ===== Karier, atasan, cameo, dan pasal (dipindah dari index.html) =====
// Urutan perkara per level, "a/b" = perkara jaksa / pembela
const SKALA = [
  '0,75,14,18,39,49,33/11,15,87,97',
  '72,42,44,96,89,26,83,4,52,3',
  '2,58,40,46,19,35,38,1,79,101',
  '5,50,82,45,48,91,85,78,27,76',
  '23,21,20,81,103,100,88,68,69,43',
  '34,36,37,41,28,59,60,61,62,65',
  '22,51,70,71,73,92,93,84,99,80',
  '54,55,67,66,47,57,56,24,53,7/8',
  // Level 9, lalu level 10 (jaksa/pembela berbeda seluruhnya)
  '13,17,25,63,64,74,98,12/9,95/16,94/31',
  '6/32,16/30,31/10,29/77,104/90,105/94,106/95,107/102,108/86,109/110',
];

const KANTOR = [
  [
    ['Pos Kejaksaan Desa Beika', 'Pos Kejaksaan Desa Beika'],
    ['Kejaksaan Cabang Pasar Poirot', 'Kejaksaan Cabang Pasar Poirot'],
    ['Kejaksaan Cabang Albuquerque', 'Kejaksaan Cabang Albuquerque'],
    ['Kejaksaan Negeri Kurain', 'Kejaksaan Negeri Kurain'],
    ['Unit Pidana Khusus Gotham', 'Unit Pidana Khusus Gotham'],
    ['Kejaksaan Tinggi Pearson Hardman', 'Kejaksaan Tinggi Pearson Hardman'],
    ['Satgas Wammy', 'Satgas Wammy'],
    ['Kejaksaan Agung St. Mary Mead', 'Kejaksaan Agung St. Mary Mead'],
    ['Penuntut Khusus Anti-Kira', 'Penuntut Khusus Anti-Kira'],
    ['Mahkamah Internasional Baker Street', 'Mahkamah Internasional Baker Street'],
  ],
  [
    ['LBH Beika', 'LBH Beika'],
    ['Posbakum Kafe Poirot', 'Posbakum Kafe Poirot'],
    ['Wexler-McGill', 'Wexler-McGill'],
    ['Wright Anything Agency', 'Wright Anything Agency'],
    ['Advokat Balai Kota Gotham', 'Advokat Balai Kota Gotham'],
    ['Pearson Specter Litt', 'Pearson Specter Litt'],
    ['Wammy’s House', 'Wammy’s House'],
    ['Mitra Hukum Marple', 'Mitra Hukum Marple'],
    ['Firma Hukum Yagami', 'Firma Hukum Yagami'],
    ['221B Baker Street Partners', '221B Baker Street Partners'],
  ],
];

// Briefing atasan per level: [nama, id, en]
const ATASAN = [
  [
    'Profesor Agasa',
    'Kantor kita kecil, jadi tiap perkara penting. Baca berkasnya sampai habis.',
    'We are small, so every case matters. Read the whole file.',
  ],
  [
    'Kogoro Mouri',
    'Orang pasar pandai bercerita. Cocokkan ucapan saksi dengan bukti.',
    'People here tell good stories. Check words against exhibits.',
  ],
  ['Kim Wexler', 'Selalu tanya motif saksi: siapa untung kalau kita kalah?', 'Ask what each witness gains.'],
  ['Phoenix Wright', 'Periksa tanggal dan asal barang bukti.', 'Check the date and origin of every exhibit.'],
  [
    'Komisaris Gordon',
    'Balai Kota mengawasi. Keberatan hanya kalau Anda punya alasan.',
    'City Hall is watching. Object only with a reason.',
  ],
  [
    'Jessica Pearson',
    'Klien terkenal membawa prasangka. Nilai perbuatannya, bukan namanya.',
    'Judge the act, not the famous name.',
  ],
  ['Watari', 'Lawan kita makin tajam. Jaga kredibilitas.', 'Opponents are sharper. Guard your credibility.'],
  ['Miss Marple', 'Siapkan jawaban sebelum lawan bicara.', 'Prepare your answer before they speak.'],
  ['Soichiro Yagami', 'Tidak ada ruang untuk tebakan di level ini.', 'No guessing at this level.'],
  [
    'Sherlock Holmes',
    'Ini puncaknya. Tenang, teliti, dan jujur.',
    'This is the summit. Stay calm, careful and honest.',
  ],
];

// Cameo penonton dari franchise kasus: [nama, ucapan id, ucapan en], urut sesuai indeks kasus
const CAMEO =
  `Kura-Kura,Gajah,Monyet|Ayah Malin,Pedagang Rantau,Warga Dermaga|Si Tumang,Sungging Perbangkara,Celeng Wayungyang|Ayah Bawang,Nenek Sungai,Ikan Mas|Dasher,Comet,Blitzen|Victoire,Herlock Sholmès,Grognard|Wartawan,Penerjemah,Juru Ketik|Sherlock Holmes,Dr. Watson,Mrs. Hudson|Mina Harker,Jonathan Harker,Dr. Seward|Elizabeth Lavenza,Henry Clerval,Felix De Lacey|Warga Distrik,Wartawan,Prajurit|Hansip,Tukang Ojek,Penjual Bakso|Peeta Mellark,Haymitch,Caesar Flickerman|Julia,Parsons,Syme|Tyke,Nibbles,Butch|Shizuka,Giant,Suneo|Steve Rogers,Gamora,Rocket|Hermione,Ron,McGonagall|Patrick,Sandy,Plankton|Drizella,Ibu Peri,Gus|Betty Ross,Rick Jones,She-Hulk|Mary Jane,Bibi May,Robbie Robertson|Odin,Frigga,Sif|Alfred,Robin,Catwoman|Komisaris Gordon,Alfred,Penguin|Clark Kent,Jimmy Olsen,Perry White|Cal Hockley,Ruth,Kapten Smith|Kakek Joe,Veruca Salt,Mike Teavee|Aurora,Fauna,Merryweather|Ryuk,Soichiro Yagami,Near|Naruto,Kakashi,Shisui|Luke Skywalker,Han Solo,C-3PO|Armin,Levi,Hange|Babi Pertama,Babi Kedua,Pemburu`
    .split('|')
    .map((x) => x.split(','));

const CELETUK = [
  ['Saya kenal dia!', 'I know them!'],
  ['Tegang sekali...', 'So tense...'],
  ['Keberatan, dong!', 'Object already!'],
];

// Pasal memberatkan (0) dan meringankan (1): [pasal, arti awam, fakta], masing-masing [id, en]
const PASAL = {
  id: [
    [
      [
        'KUHP Ps. 58 huruf a',
        'pejabat menyalahgunakan jabatannya',
        'Terdakwa memanfaatkan jabatan atau wewenang yang dipercayakan kepadanya.',
      ],
      [
        'KUHP Ps. 58 huruf c jo. Ps. 23',
        'mengulangi tindak pidana (residivis)',
        'Terdakwa pernah dipidana dan mengulangi perbuatan dalam masa pengulangan.',
      ],
      [
        'KUHP Ps. 54 ayat (1) huruf d',
        'perbuatan direncanakan',
        'Ada catatan bahwa terdakwa menyusun rencana beberapa hari sebelumnya.',
      ],
    ],
    [
      [
        'KUHP Ps. 54 ayat (1) huruf f',
        'sikap baik sesudah kejadian',
        'Sesudah kejadian, terdakwa datang sendiri dan berusaha mengganti kerugian.',
      ],
      [
        'KUHP Ps. 54 ayat (1) huruf j',
        'korban sudah memaafkan',
        'Korban atau keluarganya menyatakan sudah memaafkan terdakwa.',
      ],
      [
        'KUHP Ps. 54 ayat (1) huruf g',
        'riwayat hidup dan keadaan ekonomi',
        'Terdakwa hidup dalam kesulitan ekonomi berat sejak kecil.',
      ],
    ],
  ],
  us: [
    [
      [
        'USSG §3A1.1',
        'korban yang rentan',
        'Korban sedang sakit dan tidak mampu melindungi diri, dan terdakwa tahu itu.',
      ],
      [
        'USSG §3B1.3',
        'menyalahgunakan posisi kepercayaan',
        'Terdakwa dipercaya memegang kunci dan memakai kepercayaan itu.',
      ],
      ['USSG §4A1.1', 'punya catatan pidana', 'Terdakwa sudah pernah divonis pada perkara sebelumnya.'],
    ],
    [
      [
        'USSG §3B1.2',
        'hanya berperan kecil',
        'Terdakwa hanya membantu sedikit; orang lain yang mengatur semuanya.',
      ],
      ['§3553(a)(1): paksaan', 'dipaksa atau diancam', 'Terdakwa diancam orang lain sebelum kejadian.'],
      [
        '18 U.S.C. §3553(a)(1)',
        'riwayat dan watak terdakwa',
        'Terdakwa bertahun-tahun merawat keluarga dan dikenal berkelakuan baik.',
      ],
    ],
  ],
};

const EN = {
  id: [
    [
      ['abuse of public office', 'The defendant exploited an office or authority.'],
      ['repeat offending', 'The defendant was punished before and offended again.'],
      ['the act was planned', 'Notes show the defendant planned it days ahead.'],
    ],
    [
      ['good conduct afterwards', 'The defendant came forward and tried to repay the loss.'],
      ['the victim forgave', 'The victim or family has forgiven the defendant.'],
      ['life history and hardship', 'The defendant has lived in severe hardship since childhood.'],
    ],
  ],
  us: [
    [
      ['vulnerable victim', 'The victim was ill and defenceless, and the defendant knew.'],
      ['abuse of trust', 'The defendant was trusted with the keys and used that trust.'],
      ['criminal history', 'The defendant has a prior conviction.'],
    ],
    [
      ['minor role', 'The defendant only helped a little; others ran it.'],
      ['coercion and duress', 'The defendant was threatened beforehand.'],
      ['history and character', 'The defendant cared for family for years and is well regarded.'],
    ],
  ],
};

[
  [
    'id',
    0,
    [
      'KUHP Ps. 54 ayat (1) huruf b',
      'motif dan tujuan yang buruk',
      'Terdakwa berbuat demi keuntungan pribadi.',
    ],
    ['bad motive', 'The defendant acted for personal gain.'],
  ],
  [
    'id',
    0,
    [
      'KUHP Ps. 54 ayat (1) huruf e',
      'cara melakukannya kejam atau licik',
      'Terdakwa memakai tipu muslihat agar korban tidak curiga.',
    ],
    ['cruel or cunning method', 'The defendant used a trick so the victim would not suspect.'],
  ],
  [
    'id',
    0,
    [
      'KUHP Ps. 54 ayat (1) huruf i',
      'dampak berat bagi korban',
      'Sejak kejadian, korban kehilangan mata pencaharian.',
    ],
    ['serious harm to the victim', 'Since then the victim has lost their livelihood.'],
  ],
  [
    'id',
    1,
    [
      'KUHP Ps. 54 ayat (1) huruf a',
      'kesalahan karena lalai, bukan sengaja',
      'Saksi mata menilai terdakwa ceroboh, tidak berniat.',
    ],
    ['carelessness, not intent', 'A bystander says it was careless, not intended.'],
  ],
  [
    'id',
    1,
    [
      'KUHP Ps. 54 ayat (1) huruf c',
      'sikap batin: menyesal',
      'Terdakwa tampak sangat menyesal dalam surat pribadinya.',
    ],
    ['remorse', 'A private letter shows deep remorse.'],
  ],
  [
    'id',
    1,
    [
      'KUHP Ps. 54 ayat (1) huruf h',
      'hukuman akan merusak masa depannya',
      'Terdakwa masih muda dan baru diterima bersekolah.',
    ],
    ['effect on the future', 'The defendant is young and was just admitted to school.'],
  ],
  [
    'us',
    0,
    ['USSG §3B1.1', 'menjadi otak atau pemimpin', 'Terdakwa yang membagi tugas kepada orang lain.'],
    ['leader role', 'The defendant gave the others their tasks.'],
  ],
  [
    'us',
    0,
    ['USSG §3C1.1', 'menghalangi penyidikan', 'Terdakwa mencoba menghilangkan barang bukti.'],
    ['obstruction of justice', 'The defendant tried to destroy evidence.'],
  ],
  [
    'us',
    0,
    ['USSG §3A1.2', 'korbannya petugas negara', 'Korban adalah petugas yang sedang berdinas.'],
    ['official victim', 'The victim was an official on duty.'],
  ],
  [
    'us',
    1,
    ['USSG §3E1.1', 'mengakui tanggung jawab', 'Sejak awal terdakwa mengakui perbuatannya kepada penyidik.'],
    ['acceptance of responsibility', 'The defendant admitted the conduct early on.'],
  ],
  [
    'us',
    1,
    ['§3553(a)(1): provokasi', 'dipancing oleh korban', 'Korban lebih dulu memprovokasi terdakwa.'],
    ['victim provoked it', 'The victim provoked the defendant first.'],
  ],
  [
    'us',
    1,
    [
      '§3553(a)(1): kondisi mental',
      'kemampuan berpikir terganggu',
      'Dokter mencatat terdakwa sedang terganggu kemampuan berpikirnya.',
    ],
    ['diminished capacity', 'A doctor noted impaired mental capacity.'],
  ],
].forEach(([sys, s, id, en]) => {
  PASAL[sys][s].push(id);
  EN[sys][s].push(en);
});

// Pasal dakwaan asli: [kata kunci, KUHP (UU 1/2023), isi, padanan federal AS, isi]
const DAKWA = [
  [/genosida|pemusnahan massal/, 'KUHP Ps. 598', 'genosida', '18 U.S.C. §1091', 'genocide'],
  [/kemanusiaan/, 'KUHP Ps. 599', 'tindak pidana terhadap kemanusiaan', '', ''],
  [/kejahatan perang|perdamaian/, '', '', '18 U.S.C. §2441', 'war crimes'],
  [
    /\b(korupsi|anggaran|suap)\b/,
    'KUHP Ps. 603',
    'korupsi',
    '18 U.S.C. §666',
    'federal programme theft or bribery',
  ],
  [
    /pembunuhan|melenyapkan|menewaskan|membunuh|menumbalkan|kematian/,
    'KUHP Ps. 458',
    'pembunuhan',
    '18 U.S.C. §1111',
    'murder',
  ],
  [/merampok|perampokan/, 'KUHP Ps. 479', 'pencurian dengan kekerasan', '18 U.S.C. §2111', 'robbery'],
  [/dengan pemberatan/, 'KUHP Ps. 477', 'pencurian dengan pemberatan', '18 U.S.C. §661', 'theft'],
  [/pemerasan|memeras/, 'KUHP Ps. 482', 'pemerasan', '18 U.S.C. §875', 'extortionate threats'],
  [
    /menculik|penculikan|membawa pergi|membawa anak/,
    'KUHP Ps. 450',
    'penculikan',
    '18 U.S.C. §1201',
    'kidnapping',
  ],
  [
    /kemerdekaan|menyekap|mengurung/,
    'KUHP Ps. 446',
    'perampasan kemerdekaan',
    '18 U.S.C. §1201',
    'kidnapping',
  ],
  [
    /membakar|pembakaran|meledakkan/,
    'KUHP Ps. 308',
    'menimbulkan kebakaran atau ledakan',
    '18 U.S.C. §81',
    'arson',
  ],
  [/penggelapan/, 'KUHP Ps. 486', 'penggelapan', '', ''],
  [/menipu|penipuan|memalsu|berbohong/, 'KUHP Ps. 492', 'penipuan', '18 U.S.C. §1341', 'mail fraud'],
  [/penganiayaan|melukai|kekerasan/, 'KUHP Ps. 466', 'penganiayaan', '18 U.S.C. §113', 'assault'],
  [/pencurian|mencuri|mengambil|merampok|perampokan/, 'KUHP Ps. 476', 'pencurian', '18 U.S.C. §661', 'theft'],
  [
    /perusakan|merusak|menghancurkan|merobohkan/,
    'KUHP Ps. 521',
    'perusakan barang',
    '18 U.S.C. §1363',
    'destruction of property',
  ],
];

// Pasal tambahan: [kode, arti, catatan id, arti en, catatan en]
[
  ['id', 0, 'KUHP Ps. 54 ayat (1) huruf b', 'motif mencari untung', 'Terdakwa mengharapkan keuntungan pribadi dari perbuatan ini.', 'motive of gain', 'The defendant expected to profit from this.'],
  ['id', 0, 'KUHP Ps. 54 ayat (1) huruf e', 'cara yang kejam atau licik', 'Cara Terdakwa berbuat sengaja membuat korban tak berdaya atau terkecoh.', 'cruel or cunning method', 'The defendant’s method was meant to trap or deceive the victim.'],
  ['id', 0, 'KUHP Ps. 54 ayat (1) huruf i', 'dampak berat pada korban', 'Korban kehilangan nafkah atau rasa aman berbulan-bulan sesudahnya.', 'serious harm to the victim', 'The victim lost income or safety for months.'],
  ['id', 0, 'KUHP Ps. 54 ayat (1) huruf c', 'sikap batin tanpa penyesalan', 'Sesudah tahu akibatnya, Terdakwa malah membanggakan perbuatannya.', 'no remorse', 'Knowing the harm, the defendant boasted about it.'],
  ['id', 1, 'KUHP Ps. 54 ayat (1) huruf a', 'lalai, bukan sengaja', 'Akibat itu tidak pernah dikehendaki; Terdakwa hanya kurang hati-hati.', 'careless, not intentional', 'The harm was never wanted; the defendant was only careless.'],
  ['id', 1, 'KUHP Ps. 54 ayat (1) huruf h', 'masa depan terdakwa', 'Pidana berat akan memutus sekolah atau nafkah orang yang bergantung pada Terdakwa.', 'the defendant’s future', 'A heavy sentence would ruin schooling or support for dependants.'],
  ['id', 1, 'KUHP Ps. 39', 'kurang mampu bertanggung jawab', 'Ahli menerangkan Terdakwa punya disabilitas mental yang mengurangi kendali dirinya.', 'diminished responsibility', 'An expert says a mental disability reduced the defendant’s control.'],
  ['id', 1, 'KUHP Ps. 21', 'hanya membantu', 'Terdakwa cuma memberi sarana; pelaku utamanya orang lain.', 'only an accessory', 'The defendant only supplied the means; someone else was the main actor.'],
  ['us', 0, 'USSG §3A1.3', 'korban dikekang', 'Korban sempat dikurung atau diikat saat kejadian.', 'victim restrained', 'The victim was locked in or tied during the offense.'],
  ['us', 0, 'USSG §3B1.4', 'memperalat anak di bawah umur', 'Terdakwa menyuruh seorang anak ikut menjalankan rencananya.', 'used a minor', 'The defendant used a child to carry out the plan.'],
  ['us', 0, 'USSG §2B1.1(b)(1)', 'kerugian bernilai besar', 'Hitungan auditor menunjukkan kerugian jauh di atas batas dasar.', 'large loss amount', 'An auditor puts the loss far above the base level.'],
  ['us', 0, 'USSG §3C1.2', 'kabur secara membahayakan', 'Saat dikejar, Terdakwa lari dengan cara yang nyaris mencelakai warga.', 'reckless flight', 'While fleeing, the defendant nearly injured bystanders.'],
  ['us', 1, '18 U.S.C. §3553(a)(1): riwayat hidup', 'latar hidup yang berat', 'Terdakwa tumbuh tanpa pengasuh tetap dan sering telantar.', 'hard personal history', 'The defendant grew up neglected, without a steady carer.'],
  ['us', 1, '18 U.S.C. §3553(a)(2)(D)', 'butuh perawatan atau pelatihan', 'Dokter menyarankan perawatan yang lebih efektif daripada kurungan lama.', 'needs treatment or training', 'A doctor says treatment would work better than long custody.'],
  ['us', 1, 'USSG §5K1.1', 'membantu penyidik secara berarti', 'Jaksa sendiri mengakui keterangan Terdakwa membongkar pelaku lain.', 'substantial assistance', 'The government confirms the defendant helped expose others.'],
  ['us', 1, '18 U.S.C. §3553(a)(6)', 'kesetaraan hukuman', 'Rekan dengan peran sama hanya dijatuhi hukuman ringan.', 'avoiding sentence disparity', 'A partner with the same role got a light sentence.'],
].forEach(([sys, s, kode, arti, cat, en, catEn]) => {
  PASAL[sys][s].push([kode, arti, cat]);
  EN[sys][s].push([en, catEn]);
});

// Pendalaman perkara awal
const dalami = (i, id, en) => (Object.assign(window.KASUS[i].id, id), Object.assign(window.KASUS[i].en, en));
dalami(0, {
  kronologi: ['Pak Tani berutang pada tengkulak, jatuh tempo saat panen.', 'Tiga malam berturut-turut timun hilang sekarung-sekarung.', 'Kancil tertangkap dekat pagar, membawa satu timun.', 'Pak Tani menuntut ganti rugi seluruh panen.'],
  keterangan: ['Saya lihat bayangan kecil berlari. Karung? Saya... tidak sempat memperhatikan.', 'Malam itu dia menyeberang di punggung saya, tangannya kosong. Tapi malam yang mana, ya?'],
  pembelaan: 'Satu timun itu upah jaga kebun. Mana mungkin saya menggendong berkarung-karung?',
}, {
  kronologi: ['The Farmer owes a middleman, due at harvest.', 'Sacks of cucumbers vanish three nights running.', 'Kancil is caught by the fence holding one cucumber.', 'The Farmer claims the whole harvest as damages.'],
  keterangan: ['I saw a small shadow run. Sacks? I... did not look.', 'He crossed on my back empty-handed. But which night was it?'],
  pembelaan: 'That one cucumber was my guard wage. How would I carry sacks?',
});
dalami(1, {
  kronologi: ['Malin merantau dengan bekal hasil jual kambing ibunya.', 'Bertahun-tahun ia menitipkan uang lewat seorang nakhoda.', 'Ibunya tidak pernah menerima sepeser pun dan jatuh miskin.', 'Malin pulang, mengira ibunya menghabiskan kiriman lalu meminta lagi.', 'Ibunya dibentak dan diusir di depan umum.'],
  pembelaan: 'Saya kira uang saya sudah sampai. Saya malu... dan kata-kata itu tidak bisa saya tarik.',
}, {
  kronologi: ['Malin leaves, funded by the sale of his mother’s goat.', 'For years he sends money through a ship captain.', 'His mother never gets a coin and falls into poverty.', 'Malin returns, thinking she spent it and wants more.', 'He shouts at her and drives her off in public.'],
  pembelaan: 'I thought my money reached her. I was ashamed, and I cannot take those words back.',
});
dalami(3, {
  kronologi: ['Ayah wafat; lemari wasiat dikunci Ibu Tiri.', 'Wasiat baru muncul, memihak Bawang Merah.', 'Bawang Putih dipaksa bekerja hingga larut.', 'Labu dibelah dan warga menuduh Bawang Merah serakah.', 'Perhiasan ditemukan di kamarnya.'],
  pembelaan: 'Saya ikut menyuruhnya bekerja, itu salah saya. Tapi wasiat itu bukan tulisan saya.',
}, {
  kronologi: ['The father dies; the stepmother locks the will cabinet.', 'A new will appears, favoring Bawang Merah.', 'Bawang Putih is made to work late into the night.', 'The pumpkin is split and villagers call Bawang Merah greedy.', 'Jewels turn up in her room.'],
  pembelaan: 'I ordered her around too, and that was wrong. But I did not write that will.',
});

// Pendalaman level 10 (Indonesia): nomor|kronologi|saksi 1|saksi 2|pembelaan
`32|Eren kecil melihat ibunya tewas saat tembok jebol/Ia tahu dunia luar ingin bangsanya lenyap/Marley menyerang pulau/Eren pergi tanpa pamit pada kawannya/Barisan raksasa berjalan melintasi benua|Dia bilang akan terus maju. Tapi sebelumnya dia menangis, minta maaf pada anak yang belum ia injak.|Itu bukan seluruh dirinya. Dia mengusir kami supaya tidak ikut. Itu tidak menghidupkan siapa pun.|Kalau saya berhenti, orang-orang yang saya sayangi yang mati. Saya tidak minta dimaafkan.
30|Perang meninggalkan luka pada Itachi sejak kecil/Klannya merasa disingkirkan desa/Rapat rahasia klan digelar malam hari/Itachi menjadi penghubung dua pihak/Dalam satu malam hanya adiknya yang tersisa|Dia menyuruh saya membencinya. Tapi saya lihat dia menangis sebelum pergi.|Saya tidak tahu apa-apa. Anak itu datang sendiri menawarkan diri... atau begitulah laporannya.|Saya yang melakukannya. Jangan cari alasan untuk saya di depan adik saya.
10|Musim kering membuat provinsi bergantung pada lumbung negara/Marsekal menahan pasokan ke desa yang dianggap membangkang/Kolonel Dray mengambil alih urusan stempel/Lumbung terbakar tengah malam/Ribuan keluarga kelaparan|Marsekal yang memberi perintah. Saya hanya meneruskan, dan saya tidak bertanya.|Stempel keluar dari mejanya minggu itu. Kolonel yang memintanya, katanya atas nama Marsekal.|Saya menahan jatah mereka, itu saya akui. Membakar lumbung, tidak.
77|Klan tumbuh dari penagih jalanan/Wilayah demi wilayah dipaksa setor/Sebagian anggota menolak perintah pusat/Sebuah markas saingan dibakar saat penghuninya tidur/Perang menyeberang ke Korea|Orang-orang berlambang itu masuk lebih dulu, baru api menyala. Wajah mereka tertutup.|Perintah dari pusat tidak lagi dipatuhi separuh anggota. Tapi setorannya tetap kami terima.|Wilayah kami rebut, itu benar. Api malam itu bukan perintah kami.
90|Cybertron membagi warga menurut kasta sejak lahir/Megatron, bekas pekerja tambang, berpidato menuntut kesetaraan/Dewan menunda jawaban berulang kali/Perang pecah/Inti planet rusak dan warga mengungsi|Kami menawarkan sidang dewan. Terlambat, saya akui, tetapi ia menjawab dengan pasukan.|Kami bangkit karena tak pernah didengar. Sesudah itu ia tak mau berhenti, bahkan saat kami memintanya.|Tanyakan siapa yang pertama memasang rantai, baru tanyakan siapa yang memutusnya.
94|Umbrella mendanai rumah sakit dan lapangan kerja kota/Riset senjata berjalan di bawah tanah/Sebuah tabung pecah/Wesker menerima laporan dan meminta data uji/Sirene tak berbunyi sampai kota terjangkit|Kami di kota itu. Tak ada sirene. Saya melihat antrean di rumah sakit sejak sore.|Saat tabung pecah, ia di kota lain. Laporannya sampai malam itu juga, dan ia membalas: tunggu.|Bukan saya yang memecahkan tabung. Peringatan kota bukan tugas saya.
95|Sarpakenaka pulang dengan wajah terluka/Rahwana mendengar tentang kecantikan Sinta/Sinta dibawa lewat udara/Wibisana menasihati lalu diusir/Perang menelan para kesatria dan rakyat Alengka|Ekor saya dibakar, kotanya ikut terbakar. Ia tetap berkata tidak, padahal damai cukup dengan mengembalikan Sinta.|Hidungku dilukai. Perangnya untukku, sampai dia melihat perempuan itu dan lupa padaku.|Adikku dilukai lebih dulu. Dan selama Sinta di tamanku, aku tidak pernah menyentuhnya.
102|Lelouch melihat adiknya hidup sebagai sandera politik/Ia memimpin pemberontakan bertopeng/Takhta direbut/Parlemen dibubarkan dan lawan ditahan/Teror disiarkan ke seluruh dunia|Tak ada parlemen, tak ada lawan. Keluarga saya dibawa tanpa surat apa pun.|Ia sengaja menjadi yang paling dibenci. Aku tahu alasannya, tapi mereka yang dipenjara tidak pernah ditanya.|Damai tidak lahir dari tangan bersih. Hukum saya kalau mau, asal dunia tetap bersatu.
86|Magneto selamat dari kamp saat kecil/Undang-undang pendataan mutan disahkan/Anak-anak dijadikan bahan eksperimen/Ia menyiarkan ultimatum/Jembatan diangkat dan pusat tahanan diserbu|Ribuan orang di atas dan sekitar jembatan itu bisa mati. Di antaranya ambulans berisi pasien.|Aku melihat anak-anak itu diikat. Tak ada pengadilan yang mau mendengar. Tapi ultimatumnya bukan soal mereka saja.|Saya pernah menunggu hukum menolong. Keluarga saya habis selagi menunggu.
110|Desa Ame dijadikan medan perang negara besar/Nagato kehilangan orang tua lalu sahabatnya, Yahiko/Akatsuki berubah haluan/Pain mendatangi Konoha mencari sasarannya/Desa diratakan|Warga masih di rumah saat langit seperti runtuh. Murid akademi ada di antara mereka.|Kami mengubur keluarga kami. Saya tetap tidak bisa bilang anak-anak Konoha bersalah.|Saat desa kami hancur, tak ada sidang. Sekarang kalian ingin satu?
130|Galactus menuntut dunia baru untuk dimakan/Surfer pernah menukar kebebasannya demi planet asalnya/Ia memindai dan menandai satu sasaran/Planet hancur/Surfer ditangkap saat melintas|Sensor armada saya melihat kilau perak. Saya tidak menunggu pemeriksaan ulang; rakyat saya sudah mati.|Ia bilang lebih baik menanggung lapar tuannya daripada mengorbankan satu dunia. Tapi ia pernah melakukannya dulu.|Tangan saya tidak bersih dari masa lalu. Dunia yang ini bukan saya yang hancurkan.
6|Nov 1937: tujuan perang dipaparkan kepada panglima/22 Agu 1939: para jenderal diminta bersiap/23 Agu: pakta dan protokol rahasia dengan Uni Soviet/31 Agu: serangan palsu di Gleiwitz/1 Sep: Polandia diserbu|Saya memimpin serangan ke pemancar atas perintah. Kami diminta berpura-pura sebagai orang Polandia.|Saya mengumumkan naskah yang diberikan kepada saya. Naskah itu tiba sangat cepat.|Jerman hanya membalas serangan.
16|Planet asal Thanos runtuh karena krisis/Usulnya dulu ditolak sebagai kegilaan/Ia mengumpulkan batu, mengorbankan putrinya/Jentikan/Separuh makhluk hidup lenyap, termasuk pilot dan dokter yang sedang bertugas|Temanku hilang di depan mataku. Ia tidak memilih siapa, dan menyebut itu adil.|Ia sudah lama merencanakannya. Ia percaya angkanya, tak pernah mau memeriksa ulang.|Kalian menyebutnya pembantaian karena kalian tidak pernah melihat sebuah dunia mati kelaparan.
31|Leia ditawan membawa rencana stasiun/Tarkin mengancam planetnya demi lokasi markas/Leia memberi jawaban/Meriam tetap diarahkan/Alderaan lenyap|Dia menahan saya saat itu. Tangannya di bahu saya. Ia tidak berkata apa-apa.|Perintah datang dari Tarkin. Lord Vader bisa membantah siapa pun di ruangan itu, kalau mau.|Saya bukan pemegang komando stasiun.
29|Light menemukan buku jatuh di halaman sekolah/Korban pertama penjahat di berita/Lalu penyelidik yang memburunya ikut mati/L menyiarkan jebakan/Light ditangkap|Kematian mengikuti jam pulang sekolahnya. Sesudah diburu, sasarannya bukan lagi penjahat.|Dia bersama saya. Saya akan mengatakan apa saja untuknya... maksud saya, itu benar.|Angka kejahatan turun. Berapa korban yang diselamatkan hukum kalian?
104|Bangsa Saiya lama bekerja sebagai pasukan Frieza/Ramalan tentang prajurit legendaris beredar/Para Saiya dipanggil pulang/Armada berkumpul/Planet ditembak|Kami diberi tahu ada meteor. Bertahun-tahun saya percaya, sambil bekerja untuk dia.|Ramalan itu membuat Tuan gelisah. Rencana pemberontakan tidak pernah kami temukan.|Mereka penakluk bayaran. Saya hanya lebih cepat dari mereka.
105|Perang pecah di dua sisi yang diam-diam ia kendalikan/Senat memberinya kuasa darurat/Masa jabatan diperpanjang berulang kali/Perintah diaktifkan/Para Jedi, termasuk anak didik, dibasmi|Siapa untung dari perang, lihatlah. Kami pun memimpin pasukannya tanpa bertanya.|Senat bertepuk tangan. Tak seorang pun dipaksa memberi suara.|Republik menyerahkannya kepadaku. Jedi datang ke kantorku membawa pedang.
106|Negara mendanai riset prajurit unggul/Red Skull mencoba serum pada dirinya/Proyek dihentikan atasan/Ia membawa ilmuwan dan senjata, lalu membelot/Kota-kota ditandai di peta|Sasarannya warga sipil, dan tanggalnya sudah ditulis.|Dana awal memang resmi. Setelah dihentikan, ia meneruskan sendiri. Saya ikut karena takut.|Mereka yang membayar saya untuk memulai. Sekarang mereka jadi korban?
107|Leluhur membuat perjanjian saat paceklik/Keturunan anggota diancam bila ingkar/Daftar nama turun dari pimpinan/Lampu rumah susun padam saat badai/Warga dijemput dan tak kembali|Lampu padam, pintu diketuk. Tetangga saya tak pernah kembali. Yang mengetuk suaranya saya kenal.|Nama korban tidak kami pilih. Daftarnya turun dari pimpinan. Saya tetap mengantarnya.|Kalau kami menolak, anak kami yang diambil.
108|Griffith membangun pasukan dari anak jalanan/Ia dipenjara dan disiksa setahun/Pasukan menyelamatkannya/Ia sadar tubuhnya tak akan pulih/Gerhana datang dan persetujuan diucapkan|Kami datang menyelamatkannya. Ia membalas dengan satu kata. Sebelumnya ia sempat mencoba mengakhiri hidupnya.|Jalannya memang disiapkan. Mulutnya tidak digerakkan siapa pun.|Mereka mengikuti mimpiku dengan sukarela.
109|Madara kehilangan adik-adiknya dalam perang klan/Desa berdiri tetapi perang tetap datang/Ia memalsukan kematiannya/Ia membina Obito untuk meneruskan rencana/Perang dunia pecah|Ia bilang manusia tak perlu memilih bila semua sudah bahagia. Saya tanya: siapa yang memberinya hak?|Ia lelah melihat anak-anak dikubur. Saya pun dulu begitu. Saya juga diperalatnya.|Kalian menawarkan perdamaian yang selalu runtuh. Aku menawarkan yang tidak bisa runtuh.
129|Aizen menjadi kapten yang dipercaya semua orang/Arwah mulai menghilang dan rekannya disalahkan/Ia ditemukan tewas/Sebuah kota dijadikan sasaran/Ichigo menghadangnya|Dia menunjukkan permata itu dan menyebut warga kota sebagai bahannya. Adik-adik saya tinggal di sana.|Saya melihat mayatnya. Belakangan baru saya sadar itu ilusi. Saya ikut dia, dengan alasan saya sendiri.|Kalian memuja takhta kosong. Saya hanya berniat mengisinya.`
  .split('\n')
  .forEach((baris) => {
    const [n, k, a, b, p] = baris.split('|');
    Object.assign(window.KASUS[n].id, { kronologi: k.split('/').map((x) => x + '.'), keterangan: [a, b], pembelaan: p });
  });

// Pendalaman level 9 (Indonesia)
`13|Partai memasang layar di tiap rumah atas nama keamanan/Tetangga dan anak didorong saling melapor/Winston menulis catatan diam-diam/O’Brien mendekatinya sebagai kawan/Winston ditangkap|Layar itu tidak bisa dimatikan. Saya sampai takut mengigau.|Semua demi keamanan. Saya sendiri tidak pernah bertemu beliau; perintah datang tertulis.|Orang yang tidak bersalah tidak perlu takut diawasi.
17|Sebuah ramalan menyebut anak yang kelak menandinginya/Potongan ramalan sampai ke telinganya/Keluarga Potter bersembunyi/Tempat persembunyian dikhianati/Rumah diserang dan Harry selamat|Lukaku sakit setiap dia dekat. Orang tuaku tidak sempat memegang tongkat mereka.|Saya menyampaikan yang saya dengar. Saya memohon agar ibunya diampuni... hanya ibunya.|Aku tidak perlu membela diri.
25|Lex membangun citra dermawan Metropolis/LexCorp menimbun Kryptonite dengan alasan pertahanan/Kunci gudang dipegang segelintir orang/Senjata beredar di jalanan/Kontrak bocor ke pers|Sumber saya tepercaya. Saya tidak sempat memeriksa tanda tangannya sebelum berita terbit.|Pak Luthor jarang ke gudang. Urusan kunci dan surat, saya yang pegang.|Aku menyimpan Kryptonite untuk hari ketika Superman berbalik melawan kalian.
63|Hans anak bungsu tanpa peluang mewarisi takhta/Ia melamar Anna di hari pertemuan/Ratu pergi dan Hans mengurus rakyat/Anna pulang membeku dan dikunci/Pedang diangkat ke arah Elsa|Aku minta tolong. Dia memadamkan api, mengunci pintu, lalu pergi.|Selimut dan sup hangat ia bagikan sendiri. Kami semua memujinya, jadi tak ada yang memeriksa kamar itu.|Ratunya pergi dan negeri membeku. Harus ada yang memerintah.
64|Scar tersisih dari garis takhta sejak Simba lahir/Hyena hidup lapar di perbatasan/Simba diajak menunggu di dasar jurang/Kawanan banteng berlari/Raja jatuh dan Scar menyuruh Simba pergi|Katanya Ayah punya kejutan. Lalu tanah bergetar. Sesudahnya Paman bilang itu salahku.|Kami lapar, dia datang menawarkan makan selamanya. Kami cuma mengejar, katanya tak perlu bertanya.|Itu kecelakaan tragis, dan seseorang harus memimpin sesudahnya.
74|Stark dihantui bayangan serangan dari langit/Ia mengusulkan perisai otomatis untuk bumi/Uji dijalankan tanpa persetujuan tim/Ultron bangun dan melarikan diri/Sokovia terangkat|Di dada robot-robot itu ada nama perusahaannya. Rumah saya ikut melayang.|Tony bilang tak ada waktu untuk rapat. Saya ikut, dan saya juga salah.|Ancamannya nyata. Menunggu izin bisa berarti terlambat.
98|Cersei memberi kuasa pada kelompok agama/Kuasa itu berbalik menahannya/Sidang dijadwalkan di Kuil Agung/Cersei tidak datang/Kuil meledak bersama ratusan orang|Seluruh keluarga saya hadir. Kursinya kosong.|Tongnya sudah ada sejak raja lama. Perintah menyalakannya baru, dan saya tidak bertanya untuk kapan.|Mereka mengarak saya telanjang di jalan. Tak seorang pun menyebut itu kejahatan.
12|Panen distrik disetor ke Capitol/Bantuan pangan diumumkan di televisi/Kereta tiba kosong/Capitol menggelar pesta besar/Seorang ajudan dituding|Distrik kami tidak menerima apa pun. Adik-adik tetangga saya tidur lapar.|Saya hanya melihat daftar menu. Yah... ada gandum distrik di sana. Saya kira itu biasa.|Kalau Capitol goyah, distrik ikut runtuh. Ketertiban ada harganya.
9|Victor menciptakan Makhluk lalu meninggalkannya/Makhluk diusir dari tiap desa/Senja: Makhluk terlihat/Tengah malam: lumbung terbakar/Subuh: massa berkumpul membawa obor|Saya melihat sosok besar dekat api. Saya mengenalnya; sayalah yang membuatnya.|Ia duduk bersama saya sampai subuh. Saya buta, tetapi saya hafal napasnya.|Saya takut api. Kalian takut pada wajah saya.
128|Zuko diasingkan ayahnya/Zirah kebesarannya tertinggal di gudang/Desa menolak menyerahkan upeti/Pasukan berzirah pangeran datang malam hari/Desa terbakar|Kami melihat lambang pangeran di balik api. Wajahnya tertutup helm.|Keponakanku sedang minum teh denganku di geladak, sambil mengeluh. Aku pamannya, silakan curigai, tapi periksa log kapalnya.|Banyak salah saya. Saya pernah memburu orang demi diterima ayah. Tapi bukan yang ini.
127|Orochimaru diusir dari Konoha karena eksperimennya/Desa Suna kecewa dan diajak bersekutu/Ujian bersama digelar/Sosok berjubah pemimpin duduk di samping Hokage/Konoha diserbu|Orang di balik jubah itu membuka penyamarannya. Saat itu serangan sudah dimulai.|Undangannya resmi. Soal siapa yang memakai jubah, saya tidak ditanya... dan lebih aman tidak tahu.|Desa ini sudah lama membusuk. Saya hanya mendorong pintunya.`
  .split('\n')
  .forEach((baris) => {
    const [n, k, a, b, p] = baris.split('|');
    Object.assign(window.KASUS[n].id, { kronologi: k.split('/').map((x) => x + '.'), keterangan: [a, b], pembelaan: p });
  });

// Pendalaman level 8 (Indonesia)
`54|Wiratama mengumumkan pencalonan/Lawan mempertanyakan ijazahnya/Staf kampanye buru-buru menyiapkan salinan baru/Salinan itu viral dan diperdebatkan/Penggugat meminta arsip kampus dibuka|Yang beredar cuma salinan, dan capnya jelas tempelan. Aslinya belum pernah diperlihatkan kepada saya.|Saya ingat dia, karena toganya kebesaran dan dua kali dipanggil naik panggung. Tapi ingatan bukan dokumen.|Ijazah saya sah. Kalau tiap tuduhan harus saya layani, kapan saya bekerja?
55|Anggaran makan bergizi gratis disahkan dengan tenggat ketat/Wakil kepala badan menunjuk katering/Sekolah melaporkan susu tidak datang/Bendahara mengirim memo peringatan/Auditor turun|Anak-anak menunggu susu. Di laporan, semuanya sudah diterima, dan saya diminta ikut tanda tangan.|Memo itu saya antar sendiri. Jawabnya: target dulu, periksa belakangan.|Jutaan porsi harus jalan dalam hitungan minggu. Saya mengejar target, bukan uang.
67|Taman dibangun dengan sistem serba otomatis/Ahli memperingatkan risiko/Saran pengaman tambahan ditolak karena biaya/Pagar dimatikan saat badai/Dinosaurus lepas saat ada anak-anak di taman|Alam mencari jalan. Saya sudah bilang di meja makannya, dan dia tertawa.|Ada yang dibayar mematikan sistem. Tetapi tak boleh satu orang bisa mematikan semuanya.|Ada yang menyabotase. Cucu saya sendiri ada di taman itu; mana mungkin saya sengaja ceroboh?
66|Pasokan energi kota menipis/Pabrik terancam tutup dan ribuan pekerja cemas/Sebuah mesin penyedot jeritan dirakit diam-diam/Seorang anak diincar/Pengakuan diputar di depan umum|Dia bilang akan menculik seribu anak kalau perlu. Dia dulu mentor saya.|Grafik pasokan memang turun. Saya yang membuatnya. Itu bukan izin untuk apa pun.|Tanpa energi, kota ini mati. Siapa yang mau bertanggung jawab saat lampu padam?
47|Kota diserbu tikus/Wali Kota menjanjikan upah/Tikus diusir dengan lagu/Upah ditolak di depan warga/Lagu kedua dimainkan dan anak-anak pergi|Seruling ditiup, anak-anak berbaris keluar gerbang tanpa menoleh. Kami menertawakan tagihannya pagi itu.|Tikus sudah pergi, bayarannya tawa. Besoknya lagu itu terdengar lagi. Saya tertinggal karena kaki saya.|Mereka yang ingkar lebih dulu. Baru sekarang mereka tahu rasanya kehilangan.
57|Calon Arang hidup sebagai janda yang ditakuti/Tak seorang pun meminang putrinya/Gunjingan menyebar di pasar/Mantra dibaca di kuburan/Wabah menelan warga desa|Malam itu mantranya dibaca di kuburan. Yang mati banyak yang tak pernah bergunjing, termasuk bayi.|Tak seorang pun mau meminangku. Ibu menangis, lalu diam terlalu lama.|Kalian menghina anakku bertahun-tahun. Adakah yang diadili untuk itu?
56|Pertemuan rahasia digelar di sebuah rumah besar/Seorang pianis membocorkan kata sandinya/Dua pria menjemputnya dari hotel/Ia tidak terlihat lagi/Orang yang bertanya menerima ancaman|Saya diperingatkan agar berhenti bertanya, demi keluarga saya.|Ia naik kereta dalam keadaan hidup, dengan memar di pipi. Caranya naik, saya tak akan membela.|Semua itu sandiwara untuk menakuti. Orang penting perlu rahasianya dijaga.
24|Joker kembali ditahan di Arkham/Air kota berubah hijau/Warga dilarikan ke rumah sakit/Kartu joker ditemukan di pompa/Seluruh kota langsung menuding Joker|Ini ciri khasnya. Ia pernah mengancam air kota, dan saya tidak mau terlambat lagi.|Puddin’ main kartu denganku... lewat jeruji. Siapa mau percaya aku? Itu masalahnya.|Kalau itu ulahku, pasti lebih lucu! Lucu ya, sekali aku jujur, tak ada yang percaya.
53|Hanuman menyusup mencari Sinta/Ia merusak taman istana dan tertangkap/Sidang istana memerintahkan ekornya disulut/Ia lepas dari ikatan/Api menjalar dari atap ke atap|Ia melompat dari atap ke atap sambil tertawa. Rumah tukang kebun saya ikut habis.|Mereka yang membelitkan kain. Sesudah itu ia memilih ke mana melompat, dan taman tempatku dilewatinya.|Mereka yang menyalakan apinya. Saya utusan, dan utusan tidak semestinya disiksa.
8|Seorang tamu datang mengurus pembelian rumah/Malam 1: tamu dijamu/Malam 3: luka ditemukan di lehernya/Malam 4: pintu kamarnya terkunci dari luar/Malam 5: tamu kabur|Dua tusukan dengan jarak rapi. Saya sudah lama memburu jenisnya, itu saya akui.|Tuan sedang menerima kiriman. Pintu tamu? Saya disuruh menguncinya, demi keselamatannya, kata Tuan.|Menjadi aneh bukan kejahatan. Sudah berabad-abad orang datang ke rumah saya membawa pasak.
126|Keluarga Potter bersembunyi/Penjaga rahasia diganti diam-diam/James dan Lily dikhianati/Sirius mengejar Peter/Jalan meledak dan Peter lenyap|Laporan di meja saya jelas: ia tertawa, maka ia pelakunya. Sidang? Waktu itu masa perang.|Kami mengira Sirius penjaga rahasia. Saya sahabatnya, dan saya pun percaya ia bersalah.|Saya tidak pernah mengkhianati James. Salah saya hanya satu: menyuruhnya memilih orang lain.
7|Kamis: brankas bank dipelajari/Jumat: telegram dikirim/Sabtu malam: brankas dikuras/Minggu: terowongan ditemukan/Senin: pembayaran dibagikan|Kami menemukan terowongan pada hari Minggu. Semua benang menuju satu orang, meski tak satu pun menyentuhnya.|Ia sedang mengajar. Saya melihatnya. Berapa saya dibayar untuk bersaksi, itu urusan lain.|Saya hanya mengajar matematika. Dugaan Tuan Holmes bukan persamaan yang terbukti.
125|Toko-toko dipaksa membayar setoran keamanan/Fisk tampil sebagai dermawan pembangunan kota/Saksi diancam/Buku sandi disita/Kode dicocokkan dengan rekeningnya|Tiga saksi bungkam setelah saya sebut namanya. Uangnya selalu lewat orang yang sama.|Saya mengurus jadwalnya, bukan bukunya. Kode itu tidak saya kenal. Keluarga saya hidup dari gaji beliau.|Saya mencintai kota ini. Saya membangunnya saat yang lain hanya mengeluh.`
  .split('\n')
  .forEach((baris) => {
    const [n, k, a, b, p] = baris.split('|');
    Object.assign(window.KASUS[n].id, { kronologi: k.split('/').map((x) => x + '.'), keterangan: [a, b], pembelaan: p });
  });

// Pendalaman level 7 dan sebagian level 6 (Indonesia)
`22|Loki tahu ia bukan anak kandung Odin/Utusan Thanos menemuinya diam-diam/Pesta istana digelar/Penjaga melihat bayangan di ruang harta/Tesseract hilang dan Loki ditangkap|Adikku selalu begini. Tapi malam itu ia tampak takut, dan Loki jarang takut.|Ada saat ia luput dari pandanganku. Sebagai penjaga gerbang, itu kegagalanku juga.|Untuk sekali ini, aku jujur. Sayang kalian sudah terlalu sering kudustai.
51|Shrek hidup sendirian di rawanya/Farquaad menertibkan negeri/Warga dongeng dibuang ke rawa/Shrek mengaum mengusir mereka/Ia mendatangi Farquaad menuntut haknya|Pasukanku hanya mengantar. Mereka punya perintah tertulis; yang mengaum dan mengusir itu dia.|Dia mengaum karena halamannya mendadak jadi penampungan. Aku juga diusir, lho, tapi aku balik lagi.|Itu rumahku. Seumur hidup orang mengusirku, sekali ini aku yang minta mereka pergi.
70|Sinbad berlayar bersama awak mencari dagangan/Kapal singgah di pulau asing/Sinbad tertidur dan tertinggal/Burung raksasa membawanya ke lembah berlian/Ia pulang kaya tanpa mencari awaknya|Kami menunggu di pulau dengan air tinggal sehari. Dia pulang membawa permata.|Ia mengikat diri pada kaki burung. Setelah selamat, ia tak pernah bicara soal kawannya.|Aku diterbangkan paksa. Kembali ke laut itu berarti mempertaruhkan kapal lain.
71|Sun Wukong menuntut jabatan di langit/Ia diberi tugas menjaga kebun/Penjaga lain disuruh pergi tiap sore/Persik matang berkurang/Jamuan abadi batal|Kuhitung sendiri. Pohon yang paling tua tinggal daun, padahal butuh ribuan tahun untuk berbuah.|Tugasnya sah. Tiap sore ia menyuruhku pergi agar bisa beristirahat di dahan.|Buah matang jangan sampai busuk. Lagi pula, kalian memberiku kebun tapi tak pernah mengundangku.
73|Seorang gadis tak dikenal hadir di pesta/Pesta bubar tengah malam/Pangeran menyimpan sepatu yang tertinggal/Ratu memanggil Kepala Pelayan/Sepatu hilang dan pencarian tertunda|Sepatu itu kutaruh di bantal. Paginya hanya bantal. Aku kehilangan satu-satunya jalan mencarinya.|Perintahnya tertulis. Ia tidak bertanya, dan tidak memberi tahu Pangeran.|Tiga puluh tahun saya patuh. Pelayan yang bertanya tidak bertahan lama.
92|Ayah si gadis membual soal memintal emas/Raja mengurungnya dan mengancam/Orang kecil datang menawarkan bantuan/Anak pertama dijanjikan/Bayi lahir lalu ditagih|Raja mengancam nyawaku bila jerami tak jadi emas. Aku akan menjanjikan apa saja.|Saya dengar dia berkata ya. Saya juga dengar dia menangis, dan orang itu tetap memintanya.|Tiga malam saya menyelamatkan lehernya. Janji tetap janji.
93|Hati Kai tertusuk serpihan cermin/Ia mengikat keretanya pada kereta Ratu/Kereta melaju jauh ke utara/Kai minta pulang/Ratu menahannya di istana es|Aku memanggilnya berkali-kali. Sebelum hari itu dia sudah berubah, kasar padaku.|Dia sendiri yang mengikat tali. Waktu minta pulang, Ratu diam saja lalu mencium keningnya sampai ia lupa.|Dia sendiri yang mengejarku. Di rumah ia tak lagi bahagia.
84|Seorang saksi terancam bocor identitasnya/Misi diturunkan lewat jalur khusus/Server lembaga dibobol pukul tiga pagi/Data disalin/Saksi dipindahkan sebelum fajar|Log menunjukkan salinan keluar pukul tiga pagi. Berkas lain ikut tersalin, bukan hanya milik saksi.|Nama di berkas itu orang yang masih bernapas karena dia. Lewat prosedur resmi, butuh sembilan hari.|Ada nyawa yang dipertaruhkan. Kalau harus dihukum, hukum saya.
99|Pelabuhan meminjamkan kapal dengan surat/Surat diteken dengan tenggat/Kapal berlayar/Tenggat lewat berbulan-bulan/Jack tidak kembali|Tiga bulan! Tanpa kapal itu, perairan kami dijarah perompak.|Capnya asli. Kapten bilang tanggal itu cuma saran. Saya sempat mengingatkannya dua kali.|Aku meminjam, agak lama. Bedakan itu dengan mencuri, Komodor.
80|Mike dikeluarkan sebelum sempat kuliah hukum/Ia ikut ujian advokat demi orang lain, lalu untuk dirinya/Namanya muncul di daftar alumni/Ia menangani klien bertahun-tahun/Jaksa mulai memeriksa|Kami cek arsip kampus. Ia tak pernah mendaftar satu mata kuliah pun. Kliennya berhak tahu.|Dia hafal satu buku sekali baca. Saya dulu yang menjual jasanya ikut ujian, jadi jangan tanya soal jujur.|Saya memenangkan perkara orang yang tak sanggup membayar siapa pun. Kemampuan saya nyata.
124|Aladdin menyimpan lampu di kamarnya/Lampu dicuri/Wazir memberi perintah dari menara/Armada kerajaan karam dalam semalam/Jin ditangkap sebagai pelaku|Makhluk biru itu mengangkat ombak. Saya cuma menonton dari menara, di tengah malam, kebetulan.|Lampu hilang dari kamar saya. Jin tak bisa menolak siapa pun pemegangnya. Saya pun pernah memerintahnya sesuka hati.|Saya terikat pada pemegang lampu. Saya mendengar mereka tenggelam dan tak bisa berhenti.
123|Kapal dihantam badai/Davy Jones muncul saat kapal miring/Pelaut disodori kontrak/Mereka menandatangani/Jiwa terikat di kapalnya|Ayah saya dijanjikan seratus tahun hidup, bukan seratus tahun kurungan.|Air sudah setinggi dada saat dia menyodorkan pena. Saya tanda tangan. Itu yang kalian sebut memilih?|Tanpa saya mereka jadi santapan ikan. Saya memberi mereka hidup.
34|Mbok Srini merindukan anak/Buto memberi biji mentimun dengan syarat/Timun Mas tumbuh dewasa/Buto datang menagih/Pengejaran melintasi sawah dan lumpur|Dia berteriak akan memakanku sambil mengejar menembus lumpur. Aku tak pernah ikut berjanji.|Saya berjanji karena ingin sekali punya anak. Saya menyesal, lalu membekalinya garam.|Aku cuma menagih janji. Kalau tak ada aku, anak itu tak pernah lahir.
36|Bandung Bondowoso mengalahkan ayah Roro/Ia meminang sang putri/Roro mensyaratkan seribu candi dalam semalam/Jerami dibakar dan lesung ditumbuk/Pekerjaan terhenti di candi ke-999|Langit timur merah dan lesung berbunyi. Jin-jinku lari sebelum candi keseribu.|Ayahnya gugur di tangan pelamar itu. Mana bisa Putri berkata tidak? Kami disuruh membakar jerami, dan kami mau.|Aku tak punya cara menolak. Menipu atau menikahi pembunuh ayahku, itu pilihanku.
37|Raja mewariskan takhta kepada putri bungsu/Si sulung merasa disingkirkan/Lulur dipesan/Purbasari dilulur dan kulitnya menghitam/Ia diusir ke hutan|Kakak sendiri yang mengoleskannya, katanya supaya kulitku halus. Aku percaya padanya.|Kami makan malam bersama. Soal lulur itu dibuat kapan, saya tidak tahu. Saya diam saat ia diusir.|Takhta itu hakku sebagai sulung. Seumur hidup aku disiapkan, lalu disingkirkan dengan satu kalimat.
41|Cermin menyebut Putri Salju lebih cantik/Ratu mengutus Pemburu/Sang Putri lolos ke rumah kurcaci/Seorang nenek datang membawa apel/Putri tak sadarkan diri|Suara nenek itu lembut, tetapi matanya seperti pernah kulihat di istana.|Hari itu saya diperintah mengaku bersamanya. Saya pernah melepaskan Putri, dan saya tahu apa akibatnya membantah lagi.|Banyak nenek berjualan apel. Mengapa selalu ibu tiri yang dicurigai?
28|Kerajaan merayakan kelahiran Aurora/Maleficent tidak diundang/Kutukan diucapkan di depan tamu/Raja membakar semua alat pintal/Di menara masih ada satu jarum, dan Aurora tertidur|Kami semua mendengarnya. Saya hanya bisa melunakkan kutukan itu, tidak mencabutnya.|Ia tidak ke menara hari itu. Saya matanya, tapi saya juga setia padanya, silakan timbang sendiri.|Saya marah soal undangan. Itu saja yang saya akui.
59|Kaisar memanggil satu lelaki tiap keluarga/Ayah Mulan yang pincang mendapat panggilan/Mulan mengambil zirahnya/Ia bertempur sebagai Ping/Rahasianya terbongkar saat terluka|Namanya Ping di daftar. Nama itu tidak pernah ada. Aturan militer tidak mengenal pengecualian.|Dia menimbun musuh dengan salju ketika kami sudah pasrah. Tetap saja, dia membohongi saya.|Ayah tak sanggup berperang. Kalau jujur, saya dipulangkan dan ayah yang mati.
60|Maurice tersesat dan berteduh di kastel/Ia memetik mawar untuk putrinya/Ia dikurung/Belle menukar diri/Belakangan Belle dibebaskan|Saya cuma memetik satu untuk anak saya. Tahu-tahu pintu besi menutup, padahal saya sedang demam.|Awalnya saya menukar diri demi Ayah. Belakangan pintunya dibukakan. Saya kembali atas kemauan sendiri, tapi itu tidak menghapus yang pertama.|Ia mencuri dari tamanku. Mawar itu satu-satunya sisa waktuku.
61|Ratu sembuh berkat bunga ajaib/Bayi berambut emas diambil/Menara disembunyikan di lembah/Delapan belas tahun tanpa keluar/Rapunzel turun dibantu orang asing|Tiap kuminta keluar, dia bilang dunia akan menyakitiku. Aku masih memanggilnya Ibu.|Makanannya ada, pintunya tidak. Itu yang kulihat waktu memanjat, sebagai pencuri, kuakui.|Aku yang membesarkannya, menyuapi dan menyisirnya. Di luar, orang akan memanfaatkan rambutnya.`
  .split('\n')
  .forEach((baris) => {
    const [n, k, a, b, p] = baris.split('|');
    Object.assign(window.KASUS[n].id, { kronologi: k.split('/').map((x) => x + '.'), keterangan: [a, b], pembelaan: p });
  });

// Pendalaman sisa level 6, level 5, dan sebagian level 4 (Indonesia)
`62|Ariel mendambakan hidup di daratan/Ursula menawarkan kaki dengan bayaran suara/Kontrak diteken dengan tenggat tiga hari/Usaha Ariel berkali-kali digagalkan/Tenggat habis|Dia bilang adil, lalu mengirim dirinya sendiri untuk menggagalkanku. Aku memang tanda tangan tanpa membaca.|Kami hanya mengawasi. Perahunya terbalik, ya, itu perintah. Nyonya bilang cuma jaga-jaga.|Semua tertulis jelas. Aku tidak pernah memaksanya memegang pena.
65|Marlin sudah kehilangan keluarga dan sangat protektif/Nemo nekat mendekati perahu/Dokter memasukkannya ke kantong/Marlin mengejar/Nemo masuk akuarium klinik|Aku hanya beberapa meter darinya dan berteriak. Perahu itu tetap pergi. Dia satu-satunya anakku.|Dia sungguh mengira menolong. Tetapi ia tak mencari induknya, dan anak itu mau dijadikan kado.|Kukira dia terdampar, siripnya kecil sebelah. Di laut dia tak akan bertahan.
122|Sejak kecil Elsa diajari menyembunyikan sihirnya/Penobatan berlangsung/Sarung tangan terlepas/Elsa lari ke gunung/Negeri tertutup salju dan warga kedinginan|Di depan para tamu, es muncul dari tangannya ke arah kami.|Sarung tangannya ditarik paksa, olehku. Dia panik, lalu lari sambil menangis.|Saya tidak pernah ingin menyakiti siapa pun. Saya pergi supaya kalian aman.
121|Hook menyimpan dendam pada Peter Pan/Undangan diletakkan di kamar anak-anak/Anak-anak naik ke kapal/Kapal berlayar/Peter Pan datang menyelamatkan|Kami ditawari pesta. Begitu naik, tali diikat dan jangkar diangkat. Adik saya disuruh berdiri di papan.|Saya yang menulis undangannya. Kapten bilang tambahkan saja kata kue. Saya tidak berani bertanya.|Mereka tamu saya. Anak itu yang membuat saya kehilangan tangan, bukan mereka.
23|Gotham diteror perampokan/Alarm toko berbunyi/Sinyal kelelawar dinyalakan/Pengejaran melintasi pasar/Toko hancur dan pemiliknya kehilangan nafkah|Saya lihat jubahnya! Toko itu tabungan sepuluh tahun, dan asuransi menolak bayar.|Dia datang setelah sinyal dinyalakan. Saya yang menyalakannya, tanpa surat tugas apa pun.|Aku Batman. Aku tidak merusak toko itu. Tapi pemiliknya tetap harus dibantu.
21|Koran sudah lama menyebut Spider-Man ancaman/Alarm bank berbunyi/Spider-Man terlihat membawa tas/Foto diambil/Koran terbit dengan judul besar|Dia ancaman! Foto itu saya beli dan saya potong sendiri, eh, saya rapikan sendiri. Cetak di halaman depan!|Saya memotret apa adanya. Saya butuh uang sewa, jadi semua hasil saya serahkan.|Saya datang untuk menghentikan mereka. Membuka topeng untuk membuktikannya berarti membahayakan bibi saya.
20|Proyek jembatan selesai lebih cepat dan lebih murah/Retakan dilaporkan warga/Hulk muncul/Sebuah bus melintas/Jembatan runtuh|Makhluk itu ancaman. Laporan retakan? Masuk ke dinas lain.|Saya hanya ingat teriakan orang, dan beban yang berat sekali di punggung.|Hulk tidak rusak jembatan. Hulk tahan jembatan. Orang selalu teriak, tidak pernah lihat.
81|Anggaran perawatan gardu dipangkas/Perbaikan ditunda/Kabel terbakar/Kota gelap dan rumah sakit memakai genset/Ancaman lama Riddler diangkat lagi|Teka-teki, lampu mati, ancaman. Ada pasien yang nyaris tak tertolong, dan saya butuh jawaban malam itu.|Sudah saya laporkan kabelnya getas. Jawabannya: tidak ada anggaran. Sekarang mereka mencari orang lain.|Kalau aku, pasti ada petunjuk cerdasnya. Kalian menghina karyaku dengan menuduh yang sekasar ini.
103|Cruella terobsesi pada corak bintik/Ia menawar anak anjing tetangga/Tawaran ditolak/Suruhan dikirim malam hari/Anak anjing hilang|Semalaman mobil itu di sana, dan paginya anak-anak anjing hilang. Dia sempat bilang akan mendapatkannya juga.|Nyonya yang kasih alamat dan bayaran. Kami cuma angkut. Katanya cuma pinjam.|Mantelku sintetis, sayang. Kalian menghakimi seleraku, bukan bukti.
100|Hubungan rahasia berakhir/Irene mulai dibuntuti dan rumahnya digeledah/Ia menyimpan foto di tempat aman/Pertunangan sang bangsawan diumumkan/Ia menuduh Irene memeras|Ada surat minta bayaran. Siapa lagi yang punya foto itu? Orang suruhan saya? Mereka hanya mencari.|Ia tak pernah mengedarkannya. Ia bicara soal jaminan keselamatan, tapi saya tak bisa membaca hatinya.|Itu satu-satunya pelindungku. Tanyakan dia siapa yang membobol rumahku dua kali.
88|Latihan digelar di gedung tua/Kutukan muncul di dekat murid/Gojo menembak ke atas/Atap jebol/Kegiatan sekolah dipindahkan|Satu kibasan tangan, dan saya bisa melihat awan dari ruang kerja. Retakan lama? Sudah saya catat, belum diperbaiki.|Kalau sensei tidak mengarahkannya ke atas, kami yang kena. Tapi dia memang suka berlebihan.|Muridku lebih mahal daripada atap. Kirim tagihannya, jangan kirim sidang.
68|Latihan digelar dekat permukiman/Sebuah serangan melenceng/Vegeta menepisnya/Cahaya menukik ke ladang/Ladang jadi kawah menjelang panen|Cahayanya menukik ke kebun saya. Lobaknya jadi abu! Itu uang sekolah anak saya.|Kalau Ayah tidak menepisnya, rumah mereka yang kena. Tapi memang Ibu sudah melarang latihan di situ.|Rumahmu kuselamatkan. Kau mengeluh soal lobak?
69|Seluruh negeri percaya Oz mahakuasa/Tamu datang meminta tolong/Syarat berbahaya diberikan/Tugas diselesaikan dengan taruhan nyawa/Tirai tersingkap|Kami pulang membawa sapu itu, dan dia bilang datang besok saja. Saya cuma ingin pulang.|Ijazah dari dia cuma kertas, tetapi sejak itu aku berani berpikir. Meski aku hampir terbakar untuk mendapatkannya.|Aku memberi mereka harapan. Kalau tirai itu tetap tertutup, negeri ini tetap tenang.
43|Wendy bercerita tiap malam di dekat jendela/Peter mengetuk jendela/Ia mengajak ke negeri tanpa orang dewasa/Anak-anak terbang/Orang tua mendapati ranjang kosong|Saya pulang dan menemukan tiga ranjang kosong serta jendela terbuka. Tiap malam saya menunggu.|Saya yang mengajaknya bicara duluan. Saya tidak berpikir Ibu akan menangis, dan di sana aku hampir lupa pulang.|Mereka yang minta ikut. Ibuku dulu menutup jendela, jadi kukira orang dewasa tak peduli.
120|Luthor bersumpah membuktikan Superman berbahaya/Dentuman terdengar dari fondasi/Superman datang/Pertarungan menjalar ke lantai atas/Menara runtuh sebagian|Dia menembus dinding, lalu seluruh menara saya ambruk. Siapa yang akan menagih ganti rugi pada dewa?|Saya merekam dentuman pukul 09.12. Superman baru tampak pukul 09.14. Saya pacarnya atau bukan, jam itu tidak berubah.|Saya datang untuk menahannya. Tetap saja, tidak semua orang sempat keluar, dan itu saya pikirkan.
119|Osborn disingkirkan rapat direksi/Perlengkapan uji hilang dari gudang/Peluncur muncul di jembatan jam sibuk/Ledakan terjadi/Puluhan warga terluka|Dia menyebut nama pesaingnya sambil tertawa, lalu menekan tombol. Ada bus sekolah di belakang saya.|Ayah pulang linglung. Saya ingin percaya dia tidak ingat apa-apa. Tapi minggu itu dia mengunci ruang kerjanya.|Sisi lain saya yang melakukannya. Saya bangun dan tangan saya sudah bau mesiu.
5|Countess terlilit utang diam-diam/20.00 opera dimulai/22.00 brankas kosong/Esoknya sebuah kartu ditemukan/Klaim asuransi diajukan|Ini gaya dia. Sudah bertahun-tahun ia mempermalukan saya, kali ini tidak akan lolos.|Saya menyimpannya sendiri. Kalung itu warisan keluarga; menuduh saya sama saja menghina nama kami.|Kalau saya pelakunya, kalian tidak akan menemukan kartu. Reputasi saya memang buruk, mutu kerja saya tidak.
50|Permata dipamerkan dengan pengamanan ketat/Kartu pemberitahuan tiba/Lampu padam/Permata lenyap/Esok pagi permata kembali disertai tuduhan terhadap pemilik|Jubah putih melayang dari atap. Aku sendiri yang mengejarnya! Alasan apa pun, masuk tanpa izin tetap kejahatan.|Pantulan cahayanya sudah aneh sejak pameran dibuka. Pencurinya tahu itu, tapi ia memilih pertunjukan daripada lapor.|Aku mencuri yang palsu. Kalau kulapor dulu, siapa yang akan percaya pada pencuri?
82|Kalung keluarga hilang puluhan tahun lalu/Kalung muncul di katalog lelang/Permintaan keluarga diabaikan/Etalase dipotong/Kalung berpindah tangan|Lampu mati, lalu saya lihat ekor hitam menyapu etalase. Asal barang? Itu urusan penjual.|Ibunya memakai kalung itu di foto lama. Lelang tak pernah bertanya asalnya. Saya bilang gugat saja, dia bilang gugatan butuh uang.|Aku mengambil milik keluarga itu. Hukum kalian bergerak setelah barangnya terjual.
45|Panen gagal tetapi pajak dipungut dua kali/Kereta pajak masuk hutan/Robin menghadang/Karung dibawa/Koin dibagikan ke desa|Ia turun dari dahan, menahan kudaku, dan membawa semua karung. Kusirku terluka saat jatuh.|Tiap keping kami antar ke rumah yang pajaknya dipungut dua kali. Kusirnya? Kami tidak sempat menolong.|Uang itu milik rakyat. Hakim di sini makan semeja dengan Sheriff, ke mana lagi mereka mengadu?`
  .split('\n')
  .forEach((baris) => {
    const [n, k, a, b, p] = baris.split('|');
    Object.assign(window.KASUS[n].id, { kronologi: k.split('/').map((x) => x + '.'), keterangan: [a, b], pembelaan: p });
  });

// Pendalaman level 4, 3, dan awal level 2 (Indonesia)
`48|Penyamun mengintai rumah Ali Baba/Pintu ditandai kapur/Seorang pedagang minyak menumpang menginap/Morgiana mendengar bisikan dari tempayan/Saat menari ia melihat belati lalu melumpuhkan sang tamu|Saya menumpang semalam, lalu gadis itu menyerang tanpa sebab. Belati? Semua pedagang membawanya.|Dia melihat belatinya saat menari. Kalau terlambat, saya sudah mati. Dia tidak sempat memanggil siapa pun, atau tidak mau.|Tuanku hampir dibunuh. Kalau saya berteriak dulu, belati itu lebih cepat.
91|Keluarga Tanjiro diserang dan adiknya berubah/Ia naik kereta malam dengan satu tiket/Kotak disimpan di pangkuan/Terdengar garukan/Kotak diperiksa di depan penumpang|Saya dengar garukan dari dalam kotak, padahal tiketnya cuma satu. Saya bertanggung jawab atas semua penumpang.|Nezuko tidur sepanjang jalan dan malah melindungi penumpang. Waktu pertama tahu, aku juga ketakutan.|Dia adikku, bukan barang. Kalau jujur, dia akan dibunuh di peron.
85|Kapal merapat di kota pelabuhan/Zoro turun mencari toilet/Ia masuk lewat pintu samping/Alarm berbunyi/Penjaga terluka saat mencoba menangkapnya|Tahu-tahu dia sudah di ruang dalam membawa tiga pedang. Siapa pun akan mengira itu serangan.|Dia bertanya toilet, lalu belok ke arah berlawanan tiga kali. Tapi waktu dibentak, dia balas menghunus.|Pintunya yang pindah. Orang itu menyerang duluan.
78|Pihak lawan meminta berkas sebelum tenggat/Harvey menunda sampai sore terakhir/Kurir dikirim pukul empat/Berkas tidak sampai ke meja lawan/Travis mengadu|Tidak ada di meja saya, jadi Harvey pasti menahannya. Ia pernah mengakali saya sebelumnya.|Saya pesan kurirnya pukul empat, dan dia kembali membawa tanda terima. Menunggu sampai sore? Itu perintah Harvey.|Saya menang tanpa perlu curang. Membuat lawan berkeringat bukan pelanggaran.
27|Tiket emas disebar ke seluruh dunia/Tur pabrik dimulai/Peringatan diucapkan cepat-cepat/Anak-anak celaka satu per satu/Orang tua menuntut penjelasan|Dia tidak terlihat kaget. Saya takut, tapi saya butuh hadiahnya untuk keluarga.|Kami sudah bernyanyi memperingatkan. Lagunya memang sudah siap sebelum kejadian.|Saya sudah bilang jangan. Pelan sekali, tapi sudah.
76|Donal bekerja di brankas untuk melunasi utang/Ia mengepel sambil mengeluh soal upah/Lap masuk kantongnya/Pakaian dicuci/Gober mendapati koin pertamanya hilang|Kuminta dia mengepel brankas. Sorenya koin pertamaku tak ada! Dia baru saja mengomel soal upah.|Aku yang memasukkan semuanya ke ember, tanpa memeriksa kantong. Paman Donal memang kesal hari itu.|Upah saya saja belum dibayar! Kalau mau mencuri, saya ambil sekarung, bukan satu.
117|Holocron rahasia disimpan di arsip terbatas/Anakin ditolak Dewan untuk mengaksesnya/Sosok berjubah terekam memasuki arsip malam hari/Rak holocron ditemukan kosong/Holocron muncul di kotak perkakas Anakin|Jubah cokelat itu masuk larut malam. Izin yang ditunjukkan sesudahnya tidak ada dalam daftar saya.|Dia menunjukkan catatan izinnya kepada saya. Saya percaya dia, dan saya tidak memeriksa tanda tangannya.|Dewan tidak pernah mempercayai saya. Ada nyawa yang ingin saya selamatkan.
118|Pedang pusaka diasuransikan dengan nilai tinggi/Heiji datang melihatnya siang hari/Kolektor mengunci rumah/Malamnya lemari pedang ditemukan terbuka/Klaim asuransi segera diajukan|Anak itu memegang pedang saya lama sekali dan bertanya soal kuncinya. Sarung tangannya tertinggal.|Malam itu kami di stasiun; ada tiket dan fotonya. Tapi sorenya dia sempat bilang mau kembali ke sana.|Detektif kok dituduh maling! Saya bertanya soal kunci justru karena kuncinya lemah.
2|Sangkuriang meminang Dayang Sumbi tanpa tahu ia ibunya/Syarat perahu dalam semalam diucapkan/Pasukan jin bekerja/Ayam berkokok dan langit memerah/Perahu ditendang dan lembah desa rusak|Dia mengamuk di depan kami. Upah belum dibayar, kerja sudah disuruh berhenti.|Saya hanya menenun kain. Saya ibunya; syarat itu satu-satunya cara saya menolak.|Saya ditipu, lalu saya kehilangan akal. Tak seorang pun memberi tahu saya siapa dia.
58|Jembatan desa rusak dalam semalam/Yuyu Kangkang memasang tarif/Para gadis terpaksa menumpang/Ongkos yang diminta bukan uang/Klenting Kuning menolak dan melapor|Saya bilang mau lewat jembatan saja. Dia tertawa: jembatan yang mana?|Saya sudah menyeberang. Ongkosnya bukan uang, dan saya terpaksa setuju. Saya malu menceritakannya.|Aku cuma ojek sungai. Tak ada yang kuseret naik perahuku.
40|Harta ayah Jack dirampas bertahun-tahun lalu/Keluarga jatuh miskin/Kacang ajaib tumbuh/Jack membawa harpa saat raksasa tidur/Raksasa mengejar dan batang kacang ditebang|Aku tertidur diiringi harpaku, bangun dan bocah itu sudah lari. Ia sudah tiga kali masuk rumahku.|Suami saya hilang pada hari yang sama dengan harpa itu. Saya melarang Jack naik lagi, dia tetap naik.|Itu milik ayahku. Hakim mana yang bisa memanggil raksasa di atas awan?
46|Penyihir mencari gua harta bertahun-tahun/Aladdin disuruh turun/Lampu diminta sebelum ia dikeluarkan/Gua ditutup/Aladdin keluar membawa lampu dan memakainya|Aku yang mencari gua itu bertahun-tahun. Bocah itu hanya kusuruh masuk, dan ia menahan lampunya.|Suami saya dikurung di dalam. Orang itu pergi tanpa menoleh. Sesudahnya suami saya tak pernah mencari pemiliknya.|Siapa meninggalkan, tak berhak menagih. Ia meninggalkanku untuk mati.
19|Ayah Cinderella wafat/Ia dijadikan pelayan di rumahnya sendiri/Undangan istana tiba/Gaun dirusak/Pintu kamar menara dikunci|Saya dikunci sampai utusan datang. Bertahun-tahun saya bekerja tanpa sekeping pun.|Ibu cuma ingin kami menang. Soal gaun itu... tangan saya juga ada di sana.|Saya hanya mendidiknya disiplin. Siapa yang memberinya makan setelah ayahnya tiada?
35|Jaka Tarub mengintip bidadari mandi/Selendang diambil/Nawang Wulan tak bisa pulang lalu menikah dengannya/Lumbung menipis/Selendang ditemukan di bawah padi|Bertahun-tahun dia bilang tak tahu. Lumbung menipis, selendangku muncul. Aku mencintai anakku, bukan kebohongannya.|Ayah merawat ibu dengan baik, tetapi melarang siapa pun menguras lumbung.|Aku takut kesepian. Lalu aku takut dia tahu.
38|Pertunangan Candra Kirana diumumkan/Galuh merasa tersisih/Ia menemui penyihir/Candra dikutuk menjadi keong/Mbok Rondo memungut keong dari sungai|Ia datang membawa senyum. Malamnya tubuh saya mengecil dalam cangkang.|Tiap pagi ada nasi matang. Saya mengintip, seorang putri keluar dari keong dan menangis menyebut nama saudarinya.|Aku hanya ingin dicintai. Seisi istana tak pernah melihatku.
79|Kucing kesayangan Louis lepas di kantor/Ia mengejarnya sampai ruang arsip/Tumpukan berkas jatuh/Ia diam dan pulang/Paginya dua berkas hilang|Berkas saya tersusun per tanggal. Pagi ini berserakan, dua hilang, dan sidang saya besok.|Dia mengetuk pintu saya sambil memanggil nama kucingnya, hampir menangis. Soal berkas dia tidak bilang apa-apa.|Aku panik, bukan jahat. Aku mau mengaku, tapi semua orang pasti tertawa.
101|Saul mendatangi klien lansia/Surat kuasa diteken/Biaya ditarik berkala/Tabungan klien terkuras/Howard mengajukan aduan|Klien itu bilang tak paham kenapa tabungannya terkuras. Nama firma kami ikut dipertaruhkan.|Saya ada di sana. Surat kuasanya dia pahami, lampiran biayanya tidak dibacakan. Saya tidak menghentikannya.|Saya licik, bukan pemalsu. Dia tanda tangan sendiri dan memberi saya kue.
116|Purbasari diasingkan ke hutan dan jatuh sakit/Lutung berjaga di pondoknya/Palang pagar istana dilepas orang/Kebun rusak semalam/Lutung dituduh|Siapa lagi yang berkeliaran malam? Kera hitam itu selalu dekat kebun. Adikku memeliharanya.|Ia menunggui pondok sampai fajar. Saya terjaga karena demam dan melihatnya, meski pandangan saya kabur.|Saya menanam, bukan mencabut. Tanyakan siapa yang memegang kunci pagar.
115|Toba berjanji tak akan menyebut asal-usul istrinya/Samosir lahir/Samosir disuruh mengantar bekal/Bekal dimakan di jalan/Toba membentak dan menyebut asal-usul itu|Dia menyebut anak kami keturunan ikan. Anak itu mendengarnya, dan lari menangis.|Ia memang kelaparan sejak pagi, tetapi saya dengar jelas bentakannya.|Saya hanya marah sesaat. Seharian di ladang tanpa makan.
72|Kabayan menggelar lapak di pasar/Juragan tergiur janji emas/Tiga keping berpindah tangan/Jimat dibuka berisi kerikil/Juragan melapor|Saya bayar tiga keping. Dia bilang emas akan datang, tidak bilang harus macul.|Akang memang bilang soal kerja, tetapi pelan sekali, setelah uang diterima. Berasnya sudah kami masak.|Emas datang pada yang rajin. Juragan mau kaya tanpa keringat, saya cuma menyediakan kerikilnya.`
  .split('\n')
  .forEach((baris) => {
    const [n, k, a, b, p] = baris.split('|');
    Object.assign(window.KASUS[n].id, { kronologi: k.split('/').map((x) => x + '.'), keterangan: [a, b], pembelaan: p });
  });

// Perbaikan data perkara 117 dan 118 yang tertukar dengan cerita lain
Object.assign(window.KASUS[117].id, {
  uraianBukti: ['Rekaman malam hari, wajah tertutup tudung.', 'Holocron terselip di antara perkakas milik Anakin.', 'Izin peminjaman dengan tanda tangan seorang master.'],
});
Object.assign(window.KASUS[118].id, {
  uraianBukti: ['Sarung tangan tanpa nama di dekat lemari.', 'Lemari terbuka tanpa bekas congkelan.', 'Tiket dan foto bertanda waktu dari stasiun.'],
});

// Pendalaman 22 perkara terakhir (Indonesia)
`4|Dito mengirim surat/Ia menyembunyikan rapor merahnya/Gudang hadiah kejar target/Malam Natal tiba/Pagi hari kaus kaki kosong|Aku sudah tidur cepat dan minum susuku. Rapor itu... aku mau bilang sesudah Natal.|Semua kado keluar sesuai label. Ada ribuan kotak malam itu, dan saya sendirian di gudang.|Ho ho... saya tidak pernah melewatkan anak baik. Siapa yang mengubah daftar saya?
11|Januari: lampu jalan mati/Februari: warga mulai membawa sesajen/Maret: perbaikan diajukan/April: kecelakaan ketiga/Warga menuntut si Penunggu diusir|Setiap kecelakaan selalu ada bau melati. Anak saya jatuh di situ, saya butuh ada yang disalahkan.|Pengendaranya ngebut dan jalannya gelap gulita. Surat warga saya antar, tak pernah dibalas.|Saya cuma duduk di pohon beringin. Rem saja saya tidak punya. Tanyakan ke mana uang lampunya.
14|Tom ditugasi menjaga rumah, gagal berarti diusir/Keju hilang/Kejar-kejaran dimulai/Vas kesayangan pecah/Tom terancam kehilangan rumah|Dia mengejarku tanpa alasan! Yah, mungkin ada soal keju sedikit.|Aku dibangunkan oleh suara pecah. Yang kulihat Tom di bawah rak; sebelumnya aku tidur.|(Tom mengangkat papan: saya cuma bekerja. Kalau dipecat, saya tidur di mana?)
15|Doraemon datang untuk membantu/Alat dipinjam tiap hari/Nobita berhenti belajar/Ibu menemukan nilai nol/Kantong ajaib ketahuan sering dibuka|Dia selalu memberi kalau aku menangis. Jadi buat apa belajar?|Nobita jarang membuka buku. Tapi dia pernah minta diajari, sekali, lalu menyerah.|Aku sudah bilang jangan sembarangan! Aku cuma tidak tega melihatnya menangis.
18|Jam makan siang penuh/Pesanan dibuat/Saus dituang dari botol di rak/Pelanggan protes dan minta uang kembali/Botol aneh ditemukan di loker|Aku lihat dia dekat panggangan! Dia bilang pekerjaan ini membuatnya muak.|Uangku! Pelanggan minta kembali uang! Loker itu? Kuncinya rusak, belum kuganti, mahal.|Kalau mau sabotase, saya tidak akan capek-capek masak. Saya cuma ingin pulang tepat waktu.
26|Kapal menabrak gunung es/Sekoci tidak cukup/Rose naik ke pintu/Jack mencoba naik dan pintu miring/Jack tetap di air|Masih ada tempat di sebelahnya! Aku cuma coba sekali... demi dia.|Gelap sekali malam itu. Sekoci kami pun setengah kosong dan takut kembali.|Aku sudah berjanji tidak akan melepaskannya. Tiap malam aku bertanya apakah kami bisa mencoba lagi.
33|Serigala mengetuk pintu rumah jerami/Rumah jerami roboh/Rumah kayu roboh/Ketiga babi berlindung di rumah bata/Serigala mencoba lewat cerobong|Saya dengar dia mengancam akan meniup. Kakak-kakak saya kehilangan semua yang mereka punya.|Akhir-akhir ini dia memang sering bersin. Waktu mengetuk, katanya mau pinjam gula.|Saya cuma bersin. Sekali orang melihat taring, apa pun penjelasannya tak didengar.
39|Beruang pergi berjalan/Seorang anak tersesat sejak pagi/Ia masuk lewat pintu tak terkunci/Bubur dimakan dan kursi patah/Ia tertidur dan ketahuan|Mangkuk saya tinggal setengah, padahal masih panas waktu kami pergi. Anak saya takut tidur sejak itu.|Dia menangis, katanya dari pagi belum makan dan tak tahu jalan pulang.|Pintunya tidak dikunci! Saya lapar dan takut. Maaf soal kursinya.
42|Geppetto menjual mantelnya demi buku/Teater boneka datang/Buku dijual/Pinocchio bolos/Ia berbohong dan hidungnya memanjang|Musim dingin itu saya pulang tanpa mantel supaya dia punya buku. Saya tidak ingin dia dihukum berat.|Waktu ditanya, hidungnya memanjang dulu, baru ia menangis mengaku. Aku sudah memperingatkan.|Aku cuma mau nonton sekali. Semua anak boleh, aku tidak punya uang.
44|Ratu memanggang tart untuk jamuan/Knave mencicipi remahnya/Juru masak memindahkan nampan/Ratu berteriak kehilangan/Hukuman diminta sebelum sidang|Nampan itu kosong sebelum teko diangkat. Siapa lagi kalau bukan dia? Penggal dulu!|Saya melihat tart utuh di meja pendingin dapur belakang. Tak ada yang bertanya, semua takut pada Ratu.|Aku hanya lewat dapur. Remah, iya. Seluruh tart, tidak.
49|Persediaan daging dikunci untuk pelayaran panjang/Zoro mendapat jaga malam/Zoro tertidur/Gembok ditarik/Sanji menemukan rak kosong|Kemarin sore rak daging penuh. Sekarang awak terancam kelaparan sebelum pelabuhan berikutnya.|Aku memang di sebelahnya. Soal mata terbuka atau tidak, itu lain.|Aku cuma mencicipi... semuanya. Nanti kucarikan yang lebih besar!
52|Andy memilih satu mainan untuk dibawa/Woody takut tersisih/Ia menggeser lampu/Lampu berayun/Buzz terpental keluar jendela|Aku sedang menghadap jendela. Tahu-tahu lampu berayun dan aku melayang.|Dia memang menggesernya. Mukanya kaget sekali waktu Buzz terlempar, tapi sebelumnya dia cemburu berat.|Aku tak bermaksud sejauh itu. Aku cuma takut dilupakan.
75|Bekal ditaruh di bangku/Lonceng istirahat berbunyi/Kucing masuk lewat jendela/Genta memungut kotaknya/Ayumi melihat dan menuduhnya|Kotakku penuh waktu lonceng berbunyi. Ibu bangun subuh untuk memasaknya.|Kami di perpustakaan. Dia cuma keluar sebentar mengembalikan kotak yang jatuh.|Aku memang lapar, tapi bukan itu! Karena badanku besar, semua langsung menuduhku.
83|Rapor dibagikan/Shinchan meminjam tas/Rapor jatuh/Kelinci keluar kandang/Rapor ditemukan tercabik|Dia pinjam tasku buat jadi topeng. Sesudah itu raporku lenyap. Ayah pasti marah.|Aku lupa menutup kandang karena dipanggil Bu Guru. Aku takut bilang.|Aku cuma cari biskuit! Kalau aku yang buang, masa raporku sendiri masih ada?
87|Bean ditugasi menjaga lukisan sebelum pameran/Ia bersin ke kanvas/Ia mengelap dan cat luntur/Gambar pengganti ditempel/Kurator menemukan wajah baru|Kemarin wajahnya anggun. Pagi ini menyeringai dengan garis spidol. Karier saya ikut hancur.|Saya terbangun sebentar. Dia sedang panik menggosok kanvas dengan sapu tangan.|Saya hanya ingin membersihkannya. Lalu saya ingin memperbaikinya.
89|Anya cemas harus dapat nilai bagus/Ujian dimulai/Secarik contekan jatuh/Anya melirik Damian/Guru mencurigainya|Tiap soal sulit, kepalanya menoleh ke arahku. Kertas itu? Bukan punyaku, kurasa.|Dia belajar sampai ketiduran di atas bukunya. Dia bilang keluarganya bergantung pada nilai ini.|Aku cuma menebak dari muka orang! Menebak bukan menyontek... kan?
96|Lembur dicatat tujuh malam/Krabs memotong upah/Slip diubah lagi oleh tangan lain/SpongeBob menerima dua koin/Squidward membuka buku jam kerja|Saya lembur tujuh malam. Yang saya terima dua koin dan selembar tagihan udara. Saya tetap sayang pekerjaan ini.|Seragamku juga dipotong. Aku malas protes, bukan berarti setuju.|Setiap sen ada alasannya. Restoran ini nyaris bangkrut tiga kali, tahu?
97|Botol dibawa ke kelas/Snape menyitanya/Seminggu berlalu/Harry meminta kembali dan ditolak/Harry mengadu|Dia ambil botol itu di tengah pelajaran, dan sudah sebulan tidak kembali. Dia memang tidak suka saya.|Severus berhak curiga. Soal tenggat, itu pertanyaan yang berbeda.|Kalian nyaris meledakkan ruang bawah tanah. Lebih baik saya dibenci daripada ada murid terluka.
111|Rabbit menimbun madu untuk musim dingin/Ia mengundang Pooh untuk Jumat/Kamis, Rabbit pergi berkebun/Pooh lewat saat rumah kosong/Guci ditemukan kosong|Guci itu penuh saat saya pergi Kamis siang. Itu bekal saya sampai musim semi.|Saya memang lihat undangannya. Pooh bilang dia tak sabar menunggu besok.|Perut saya yang keroncongan. Saya kira... berkunjung lebih awal itu sopan.
112|Kue dihias pagi hari/Patrick datang membawa krim cukur/SpongeBob ke dapur sebentar/Piring ditemukan kosong/Patrick dituduh|Kue itu saya tinggal sebentar. Waktu kembali, Patrick berdiri di dekat meja, mukanya putih.|Patrick mencukur bintang laut yang tak berjanggut. Saya sendiri yang meminjamkan cermin.|Kalau saya makan, pasti saya ingat rasanya. Eh, biasanya saya ingat.
113|Gagak bertengger membawa keju/Rubah berlatih pujian/Rubah memuji suaranya/Gagak bernyanyi/Keju jatuh dan disambar|Dia bilang suaraku terindah di hutan. Tak pernah ada yang memujiku. Itu bekal anak-anakku.|Catatan itu baru ditulisnya sore hari, sesudah keju habis. Katanya supaya adil.|Memuji bukan kejahatan. Dia sendiri yang membuka paruhnya.
114|Nobita sering mendapat nilai nol/Semalaman ia belajar/Ulangan dibagikan/Nilainya seratus/Secarik kertas ditemukan di bawah mejanya|Nilai dia biasanya nol, lalu tiba-tiba seratus dan ada kertas di bawah mejanya. Apa yang harus saya pikirkan?|Bukunya penuh coretan. Dia menelepon saya sampai malam menanyakan soal.|Sekali ini saya sungguh belajar! Kenapa waktu saya berhasil malah tidak dipercaya?`
  .split('\n')
  .forEach((baris) => {
    const [n, k, a, b, p] = baris.split('|');
    Object.assign(window.KASUS[n].id, { kronologi: k.split('/').map((x) => x + '.'), keterangan: [a, b], pembelaan: p });
  });
window.KASUS[114].id.uraianBukti = ['Kertas lusuh, tulisannya belum diperiksa.', 'Lembar ulangan bernilai seratus, jauh dari biasanya.', 'Coretan latihan sampai halaman terakhir.'];

// Deeper English text: levels 10, 9 and part of 8
`32|Young Eren sees his mother die as the wall falls/He learns the outside world wants his people gone/Marley attacks the island/Eren leaves his friends without a word/A column of giants marches across the continent|He said he would keep moving forward. But first he cried and begged pardon of a child he had not yet crushed.|That is not all of him. He drove us away so we would not join. It brings no one back.|If I stop, the people I love die. I am not asking to be forgiven.
30|War scars Itachi as a child/His clan feels pushed aside by the village/The clan meets in secret at night/Itachi becomes the link between both sides/In one night only his brother is left|He told me to hate him. But I saw him crying before he left.|I knew nothing. The boy volunteered on his own... or so the report says.|I did it. Do not look for excuses for me in front of my brother.
10|A dry season leaves the province relying on state granaries/The Marshal withholds supplies from villages he calls defiant/Colonel Dray takes charge of the seal/The granaries burn at midnight/Thousands of families starve|The Marshal gave the order. I only passed it on, and I did not ask.|The seal left his desk that week. The Colonel asked for it, in the Marshal’s name, he said.|I held back their rations, I admit that. I did not burn the granaries.
6|Nov 1937: war aims are set out to commanders/22 Aug 1939: the generals are told to prepare/23 Aug: a pact and secret protocol with the Soviet Union/31 Aug: a staged attack at Gleiwitz/1 Sep: Poland is invaded|I led the raid on the transmitter under orders. We were told to pose as Poles.|I read out the script I was given. It arrived remarkably fast.|Germany was only returning fire.
16|Thanos’s home world collapses in a crisis/His plan is rejected as madness/He gathers the stones and sacrifices his daughter/The snap/Half of all life vanishes, including pilots and doctors on duty|My friend vanished in front of me. Thanos did not choose who, and called that fair.|He planned it for years. He trusted his numbers and would never check them again.|You call it slaughter because you have never watched a world starve.
31|Leia is captured carrying the station plans/Tarkin threatens her planet for the base’s location/Leia gives an answer/The weapon stays aimed/Alderaan is gone|He was holding me then. His hand on my shoulder. He said nothing.|The order came from Tarkin. Lord Vader could overrule anyone in that room, if he wished.|I did not command the station.
29|Light finds a notebook in the school yard/The first victims are criminals on the news/Then the investigators hunting him die too/L broadcasts a trap/Light is arrested|The deaths follow his school hours. Once hunted, his targets were no longer criminals.|He was with me. I would say anything for him... I mean, it is true.|Crime has fallen. How many victims has your law saved?
13|The Party puts a screen in every home for security/Neighbours and children are urged to report each other/Winston writes in secret/O’Brien approaches him as a friend/Winston is arrested|That screen cannot be switched off. I grew afraid of talking in my sleep.|It is all for security. I have never met him; the orders arrive in writing.|The innocent need not fear being watched.
17|A prophecy names a child who may rival him/Part of it reaches his ears/The Potters go into hiding/The hiding place is betrayed/The house is attacked and Harry survives|My scar hurts whenever he is near. My parents had no time to raise their wands.|I passed on what I heard. I begged for the mother to be spared... only the mother.|I need not defend myself.
25|Lex builds an image as the city’s benefactor/LexCorp stockpiles Kryptonite in the name of defence/Few people hold the warehouse keys/Weapons appear on the streets/A contract leaks to the press|My source is reliable. I did not check the signature before we published.|Mr. Luthor rarely visits the warehouse. Keys and letters are my job.|I keep Kryptonite for the day Superman turns on you.
12|District harvests are sent to the Capitol/Food aid is announced on television/The train arrives empty/The Capitol holds a great feast/An aide is blamed|Our district received nothing. My neighbour’s children went to bed hungry.|I only saw the menu. Well... district wheat was on it. I thought that was normal.|If the Capitol wavers, the districts fall too. Order has a price.
9|Victor creates the Creature, then abandons him/He is driven out of village after village/Dusk: the Creature is seen/Midnight: the barn burns/Dawn: a mob gathers with torches|I saw a large figure by the fire. I knew him; I made him.|He sat with me until dawn. I am blind, but I know his breathing.|I fear fire. You fear my face.`
  .split('\n')
  .forEach((row) => {
    const [n, k, a, b, p] = row.split('|');
    Object.assign(window.KASUS[n].en, { kronologi: k.split('/').map((x) => x + '.'), keterangan: [a, b], pembelaan: p });
  });

// Deeper English text: remaining cases that have their own English version
`2|Sangkuriang courts Dayang Sumbi, not knowing she is his mother/She demands a boat in one night/The spirit crew sets to work/Roosters crow and the sky turns red/The boat is kicked and the valley is wrecked|He raged in front of us. Unpaid, and suddenly told to stop.|I was only weaving cloth. I am his mother; that condition was my only way to refuse.|I was tricked, then I lost my head. No one told me who she was.
4|Dito sends a letter/He hides his bad report card/The gift warehouse races to meet its target/Christmas Eve arrives/The stocking is empty in the morning|I slept early and drank my milk. The report card... I was going to tell after Christmas.|Every gift left as labeled. There were thousands of boxes that night, and I was alone.|Ho ho... I never skip a good child. Who changed my list?
5|The Countess is secretly in debt/20.00 the opera begins/22.00 the safe is empty/Next day a calling card is found/An insurance claim is filed|This is his style. He has humiliated me for years; not this time.|I kept it myself. It is a family heirloom; accusing me insults our name.|If I had done it, you would not have found a card. My reputation is bad, my work is not.
7|Thursday: the bank vault is studied/Friday: a telegram is sent/Saturday night: the vault is emptied/Sunday: a tunnel is found/Monday: payments are shared out|We found the tunnel on Sunday. Every thread leads to one man, though none touches him.|He was lecturing. I saw him. What I am paid to testify is another matter.|I only teach mathematics. Mr. Holmes’s guess is not a proven equation.
8|A guest arrives to settle a house purchase/Night 1: the guest is dined/Night 3: wounds are found on his neck/Night 4: his door is locked from outside/Night 5: the guest flees|Two punctures, neatly spaced. I admit I have long hunted his kind.|My master was receiving a delivery. The guest’s door? I was told to lock it, for his safety.|Being strange is no crime. For centuries people have come to my house carrying stakes.
11|January: the street lamps die/February: villagers start leaving offerings/March: a repair request is filed/April: the third crash/Villagers demand the Guardian be driven out|Every crash came with a smell of jasmine. My child fell there; I need someone to blame.|The riders were speeding and the road was pitch black. I delivered the letters; no one replied.|I only sit in the banyan tree. I do not even have brakes. Ask where the lamp money went.
14|Tom is told to guard the house or be thrown out/The cheese goes missing/The chase begins/A favourite vase breaks/Tom faces losing his home|He chased me for no reason! Well, there may have been a little cheese.|A crash woke me. I saw Tom under the shelf; before that I was asleep.|(Tom holds up a sign: I was only doing my job. If I am sacked, where do I sleep?)
15|Doraemon arrives to help/Gadgets are borrowed daily/Nobita stops studying/Mother finds a zero/The magic pocket turns out to be opened often|He always gives in when I cry. So why study?|Nobita rarely opens a book. But he asked me to teach him once, then gave up.|I told him not to use them carelessly! I just could not bear to see him cry.
18|The lunch rush is on/The order is cooked/Sauce is poured from a shelf bottle/A customer complains and wants a refund/A strange bottle is found in a locker|I saw him by the grill! He said this job makes him sick.|My money! The customer wanted it back! That locker? The lock is broken, repairs cost money.|If I wanted sabotage, I would not bother cooking. I only want to go home on time.
19|Cinderella’s father dies/She is made a servant in her own home/The palace invitation arrives/The gown is ruined/The tower door is locked|I was locked in until the envoy came. I worked for years without a coin.|Mother only wanted us to win. About the gown... my hands were on it too.|I only taught her discipline. Who fed her after her father was gone?
20|The bridge is finished early and cheaply/Residents report cracks/Hulk appears/A bus crosses/The bridge collapses|That creature is a menace. A crack report? It went to another office.|I only remember people screaming, and a great weight on my back.|Hulk not break bridge. Hulk hold bridge. People always scream, never look.
21|The paper has long called Spider-Man a menace/The bank alarm rings/Spider-Man is seen holding a bag/A photo is taken/The paper runs a huge headline|He is a menace! I bought that photo and trimmed, er, tidied it myself. Front page!|I shot what I saw. I needed rent money, so I handed in everything.|I came to stop them. Unmasking to prove it would put my aunt in danger.
22|Loki learns he is not Odin’s true son/Thanos’s envoy meets him in secret/A palace feast is held/A guard sees a shadow in the vault/The Tesseract vanishes and Loki is arrested|My brother is always like this. But that night he looked afraid, and Loki seldom is.|There was a moment he slipped from my sight. As gatekeeper, that is my failure too.|For once I am telling the truth. A pity I have lied to you so often.
23|Gotham is plagued by robberies/A shop alarm rings/The bat signal is lit/A chase tears through the market/The shop is wrecked and its owner loses her living|I saw the cape! That shop was ten years of savings, and the insurer refused to pay.|He came after the signal. I lit it myself, with no warrant of any kind.|I am Batman. I did not wreck that shop. But its owner still needs help.
24|Joker is back in Arkham/The city water turns green/Residents are rushed to hospital/A joker card is found on a pump/The whole city points at Joker|This is his signature. He has threatened the water before, and I will not be too late again.|Puddin’ played cards with me... through the bars. Who would believe me? That is the problem.|If it were me it would be funnier! The one time I am honest, nobody believes it.
26|The ship hits an iceberg/There are too few lifeboats/Rose climbs onto the door/Jack tries to climb up and it tips/Jack stays in the water|There was room beside her! I only tried once... for her sake.|It was so dark. Our boat was half empty and afraid to go back.|I promised never to let go. Every night I ask whether we could have tried again.
27|Golden tickets are scattered across the world/The factory tour begins/Warnings are rattled off/The children come to harm one by one/Parents demand answers|He did not look surprised. I was scared, but I needed the prize for my family.|We sang them a warning. The song was ready before anything happened.|I did say no. Very quietly, but I said it.
28|The kingdom celebrates Aurora’s birth/Maleficent is not invited/The curse is spoken before the guests/The king burns every spinning wheel/One needle remains in the tower and Aurora falls asleep|We all heard it. I could only soften the curse, not lift it.|She did not go to the tower that day. I am her eyes, but also loyal to her; weigh that yourself.|I was angry about the invitation. That is all I admit.
33|The Wolf knocks at the straw house/The straw house falls/The stick house falls/All three pigs shelter in the brick house/The Wolf tries the chimney|I heard him threaten to blow. My brothers lost everything they had.|He has been sneezing a lot lately. When he knocked, he said he wanted to borrow sugar.|I only sneezed. Once people see fangs, no explanation is heard.`
  .split('\n')
  .forEach((row) => {
    const [n, k, a, b, p] = row.split('|');
    Object.assign(window.KASUS[n].en, { kronologi: k.split('/').map((x) => x + '.'), keterangan: [a, b], pembelaan: p });
  });

// Full English versions, batch 1 (level 10)
// no^title^accused^charge^twist^profile^evidence~flaw^witnesses=motive^details^timeline^testimony 1^testimony 2^defence
`77^War for the Underworld^The Yamazaki Clan^Waging a bloody war to rule the underworld of Japan and Korea.^The clan did conquer territory, but the burning was done by a rebel faction.^The most feared yakuza syndicate in Lookism.^Clan crest at the burned base~The rebel faction used that crest too.;Tribute ledger of conquered areas;Notes on the split inside the clan^Gapryong Kim=Led the side that fought back.;Gun Park=Heir to the clan.^A clan crest that splinter groups often copy.;Payments from territory taken by force.;The rebel group’s letter of separation.^The clan grows out of street debt collectors/Territory after territory is forced to pay/Some members reject orders from the top/A rival base is burned while people sleep inside/The war crosses into Korea^The men with that crest went in first, then the fire started. Their faces were covered.^Half the members stopped obeying the centre. We still took their payments.^We took territory, that is true. The fire that night was not our order.
90^The Fall of Cybertron^Megatron^Waging a war that destroyed his own planet.^The oppression was real, but he turned resistance into annihilation.^A former gladiator who leads the Decepticons.^Recording of the core explosion~It was spliced from two different events.;Decepticon war order;Caste archive oppressing workers^Optimus Prime=A friend turned opponent.;Soundwave=Loyal since the mining days.^Two blasts against different star fields, joined together.;An order to strike the planet’s core energy source.;A list of workers whose fate was set at creation.^Cybertron sorts citizens into castes at birth/Megatron, a former miner, speaks out for equality/The Council delays its answer again and again/War breaks out/The planet’s core is damaged and people flee^We offered a council hearing. Too late, I admit, but he answered with an army.^We rose because no one listened. After that he would not stop, even when we asked.^Ask who fastened the chains first, then ask who broke them.
94^The City That Was Sacrificed^Albert Wesker^Letting all of Raccoon City die for bioweapon data.^The leak was not his doing, but he held back the warning to get the data.^A corporate scientist in dark glasses.^Recording of the vial breaking~Its time stamp was edited.;Order to remove witnesses;Leak report from the laboratory^Jill=Survived the city.;Umbrella Executive=Looking for a scapegoat.^The clock in the footage jumps twelve minutes.;An order to silence witnesses, marked with Wesker’s code.;A leak warning received and held for hours.^Umbrella funds the city’s hospital and jobs/Weapons research runs underground/A vial breaks/Wesker receives the report and asks for test data/No siren sounds until the city is infected^We were in the city. There was no siren. I saw queues at the hospital since afternoon.^When the vial broke he was in another city. The report reached him that night, and he replied: wait.^I did not break the vial. Warning the city was not my job.
95^The War of Alengka^Ravana^Abducting Sita and dragging all Alengka into a war of ruin.^His family really was hurt, but he sacrificed a whole nation to his desire.^The ten-headed king of Alengka.^Sita’s shawl in the forest~Sita dropped it as a clue, not a sign she went willingly.;Order to mobilise every subject;Wibisana’s rejected counsel of peace^Hanuman=An envoy he once held captive.;Sarpakenaka=A sister who felt insulted.^The shawl was caught low, tied neatly to a branch.;Drums summoning every man, farmers included.;Wibisana urged him to return Sita and was cast out.^Sarpakenaka comes home with a wounded face/Ravana hears of Sita’s beauty/Sita is carried off through the air/Wibisana advises him and is cast out/War swallows the knights and people of Alengka^My tail was set alight and the city burned with it. He still said no, when returning Sita meant peace.^My nose was cut. The war was for me, until he saw that woman and forgot me.^My sister was hurt first. And while Sita was in my garden, I never touched her.
102^The Zero Plan^Lelouch^Seizing the world’s throne and spreading terror.^The tyranny was deliberate, so the world would unite after his fall.^An exiled prince with the power of Geass.^Recording of a mass execution~The footage was staged propaganda.;Order to detain world leaders;Secret letter to Suzaku^Schneizel=Wants the throne.;C.C.=Keeps his secrets.^Faces and voices edited for a propaganda broadcast.;A list of world leaders held on his order.;A letter arranging the end of his rule at Suzaku’s hands.^Lelouch sees his sister live as a political hostage/He leads a masked rebellion/The throne is seized/Parliament is dissolved and opponents are jailed/Terror is broadcast to the world^No parliament, no opposition. My family was taken without a single paper.^He made himself the most hated on purpose. I know why, but those he jailed were never asked.^Peace is not born from clean hands. Punish me if you like, so long as the world stays united.
86^The Lifted Bridge^Magneto^Attacking a detention centre and planning to wipe out ordinary humans.^The experiments were real, but he endangered thousands of civilians.^A camp survivor who leads mutants.^Fingerprints on the steel cable~He controls metal without touching it.;His broadcast threat;Files on experiments on detainees^Chief Warden=Covering up the experiments.;Mystique=His follower.^Twisted cables without a single fingerprint.;A broadcast threatening to destroy ordinary humans.;Files on forced tests, approved by the warden.^Magneto survives a camp as a child/A mutant registration law passes/Children are used as test subjects/He broadcasts an ultimatum/The bridge is lifted and the detention centre stormed^Thousands on and around that bridge could have died. Among them, an ambulance with a patient.^I saw those children strapped down. No court would listen. But his ultimatum was not only about them.^I once waited for the law to help. My family was gone while I waited.
110^Rain over Konoha^Pain^Flattening Konoha village and its people.^Ame’s suffering was real, but he took revenge on civilians.^A war orphan who came to lead the Akatsuki.^Threat leaflet with a cloud emblem~The leaflets were printed after the attack.;A crater the width of the village;War archive of the ruin of Ame^Tsunade=Her village was flattened.;Konan=His loyal friend.^Dry leaflets lying on still scorched ground.;A huge hollow centred on the village.;Records of great nations trampling Ame again and again.^Ame village becomes the battlefield of great nations/Nagato loses his parents, then his friend Yahiko/The Akatsuki changes course/Pain comes to Konoha hunting his target/The village is flattened^People were still at home when the sky seemed to fall. Academy pupils were among them.^We buried our families. I still cannot say the children of Konoha were guilty.^When our village was destroyed there was no trial. Now you want one?
130^The Herald of Doom^Silver Surfer^Destroying an inhabited planet for Galactus.^Surfer chose an empty world; the planet was destroyed by Ronan’s own weapon.^A cosmic herald bound by duty.^Silver trail in orbit~The trail was made after the planet was destroyed.;A planet reduced to rubble;Route map to an empty world^Ronan=Needs someone to put on trial.;Alicia=Knows his conscience.^Lines of silver energy circle what remains.;A debris belt scarred by a built weapon.;A route map marking only lifeless worlds.^Galactus demands a new world to consume/Surfer once traded his freedom for his home planet/He scans and marks a target/The planet is destroyed/Surfer is caught passing by^My fleet’s sensors saw a silver gleam. I did not wait to check; my people were dead.^He said he would bear his master’s hunger before sacrificing a world. But he had done it once.^My past is not clean. This world I did not destroy.
104^The Loss of Planet Vegeta^Frieza^Wiping out the Saiyans along with their planet.^The rebellion was only suspected; he destroyed a whole people to keep power.^A fleet overlord who sells conquered planets.^Recording of a falling meteor~His troops made it to hide the shot.;Fleet order to destroy the planet;Report on the rebellion prophecy^Vegeta=Lost his people and his throne.;Zarbon=Afraid of his master.^Meteor images assembled from his own ships’ viewpoint.;An order to fire on the whole planet, no exceptions.;A prophecy of a legendary warrior, with no proof of any plot.^The Saiyans long serve as Frieza’s troops/A prophecy of a legendary warrior spreads/The Saiyans are called home/The fleet gathers/The planet is fired upon^We were told it was a meteor. I believed it for years while working for him.^The prophecy unsettled my lord. We never found any plan of rebellion.^They were conquerors for hire. I was only quicker than they were.
105^Order 66^Palpatine^Engineering a war and wiping out the Jedi Order.^His emergency powers were voted through, but he designed the war and the coup.^A courteous senator who became emperor.^Video of Jedi attacking the Chancellor~It was cut before he struck back.;Order code in the clone troopers’ chips;Official letter of emergency status^Yoda=Survived the massacre.;Mas Amedda=His post depends on the emperor.^The footage starts after the Jedi drew their swords.;A hidden order planted in every clone soldier.;A lawful Senate vote granting emergency powers.^War breaks out between two sides he secretly controls/The Senate grants him emergency powers/His term is extended again and again/The order is activated/The Jedi, pupils included, are wiped out^See who profits from the war. We too led his armies without asking.^The Senate applauded. No one was forced to vote.^The Republic handed it to me. The Jedi came to my office with swords.
106^The World Order Project^Red Skull^Leading Hydra in human experiments and a plan to destroy cities.^He was funded, then broke away and planned the destruction of his own will.^Founder of the secret organisation Hydra.^Soldier’s uniform in the laboratory~A disguise, not proof of who led.;Target map bearing his signature;Official funding records from superiors^Captain America=Stopped his aircraft.;Arnim Zola=A scientist under him.^A uniform with no unit number.;Red circles on major cities, initialled by Red Skull.;An official budget that ends when he defects.^The state funds super-soldier research/Red Skull tests the serum on himself/His superiors shut the project down/He defects with scientists and weapons/Cities are marked on a map^The targets are civilians, and the dates are already written.^The first money was official. After the shutdown he carried on alone. I went along out of fear.^They paid me to begin. Now they are the victims?
107^The Raminom Pact^The Raminom Cult^Sacrificing residents across generations for a pact with Raminom.^Some members were forced, but the cult leaders chose the victims themselves.^A circle of worshippers hidden among ordinary families.^Storm recording at the flats~The storm was real, but the footage does not show who did it.;Dated photos of the victims;Pact letter threatening members’ descendants^Rini=Her family is targeted.;Bahri=Wants his children safe.^A roof torn open in the storm, no face visible.;Victims’ photos dated before they vanished.;A pact naming members’ children as surety.^An ancestor makes a pact during a famine/Members’ descendants are threatened if it is broken/A list of names comes down from the leaders/The lights fail in the flats during a storm/Residents are taken and never return^The lights went out and there was a knock. My neighbour never came back. I knew the voice.^We did not choose the names. The list came from the leaders. I still delivered them.^If we refused, our own children would be taken.
108^The Night of the Eclipse^Griffith^Offering up his whole army as a sacrifice for a throne.^Fate steered him, but the consent came from his own mouth.^A charismatic commander who wants a kingdom.^Order disbanding the army~Nobles forged it before he was jailed.;Sacrificial brand on the survivors;Testimony about the red stone^Guts=Lost all his comrades.;Zodd=Acknowledges his destiny.^A noble’s seal on a letter not in his hand.;The same brand on the bodies of those who survived.;An account of a stone that pulsed as he despaired.^Griffith builds an army from street children/He is jailed and tortured for a year/His soldiers rescue him/He learns his body will not recover/The eclipse comes and consent is spoken^We came to save him. He answered with one word. Before that he had tried to end his life.^His road was laid out. No one moved his mouth for him.^They followed my dream willingly.
109^The Infinite Tsukuyomi^Madara Uchiha^Waging a world war to trap humanity in a dream.^His goal was peace; his method stripped all humanity of awareness.^A legend believed long dead.^Village flag at the attack site~Planted to set the villages against each other.;Handwritten Eye of the Moon plan;Notes on his childhood wars^Hashirama=A betrayed friend.;Obito=Once believed in him.^A clean new flag on scorched ground.;A design for an illusion covering every human.;Memories of a brother killed in clan warfare.^Madara loses his brothers in clan wars/A village is founded but war still comes/He fakes his death/He grooms Obito to carry on the plan/World war erupts^He said people need not choose if all are happy. I ask: who gave him that right?^He was tired of seeing children buried. So was I. He used me too.^You offer a peace that always collapses. I offer one that cannot.
129^The Throne Above the Sky^Sosuke Aizen^Sacrificing a town and its souls for the throne of the universe.^His death was an illusion, and the sacrifice design is in his own hand.^A former captain and master of illusion.^Recording of his face in the town~An illusion anyone could create.;Design for a gem made of thousands of souls;Official report that he was dead^Ichigo=Fought him directly.;Gin=Holds a grudge and a secret.^A figure with Aizen’s face standing above the town.;A drawing of the gem with a soul count, in his handwriting.;An official death notice approved before he reappeared.^Aizen becomes a captain everyone trusts/Souls begin to vanish and a colleague is blamed/Aizen is found dead/A town is chosen as the target/Ichigo stands in his way^He showed me the gem and called the townspeople its material. My little sisters live there.^I saw his body. Only later did I learn it was an illusion. I followed him for reasons of my own.^You worship an empty throne. I merely meant to fill it.`
  .split('\n')
  .forEach((row) => {
    const [n, judul, terdakwa, dakwaan, twist, profil, ev, wit, det, time, a, b, pembelaan] = row.split('^');
    const id = window.KASUS[n].id;
    const bukti = ev.split(';').map((x, i) => [x.split('~')[0], id.bukti[i][1], x.split('~')[1] || '']);
    const saksi = wit.split(';').map((x, i) => {
      const [nama, motif] = x.split('='), s = id.saksi[i];
      const j = id.bukti.findIndex((e) => e[0].toLowerCase() == s[3]);
      return [nama, s[2] ? 'Defence witness' : 'Prosecution witness', s[2], bukti[j][0].toLowerCase(), motif];
    });
    window.KASUS[n].en = {
      judul, terdakwa, dakwaan, twist, profil, bukti, saksi, pembelaan,
      pasal: id.pasal == 'Kejahatan terhadap kemanusiaan' ? 'Crimes against humanity' : dakwaan,
      kronologi: time.split('/').map((x) => x + '.'),
      keterangan: [a, b],
      uraianBukti: det.split(';'),
    };
  });

// Full English versions, batch 2 (all remaining cases)
// no^title^accused^charge^twist^profile^defence^evidence~flaw^witnesses=motive^details^timeline^testimony 1^testimony 2
`34^Golden Cucumber and the Salt^The Green Giant^Chasing and threatening a child.^The giant was collecting on a promise, but still hunted her with threats.^An impatient debt-collecting giant.^I only came for what was promised. Without me that child would never have been born.^Tracks in the yard~They are buffalo tracks.;Empty salt pouch;Mbok Srini's written promise^Golden Cucumber=Wants the giant kept away forever.;Mbok Srini=Afraid her promise will come out.^Cloven hoofprints from a neighbour's buffalo.;A cloth pouch whose salt was thrown and became a sea.;The pact: the child to be handed over once grown.^Mbok Srini longs for a child/The giant gives a cucumber seed on one condition/Golden Cucumber grows up/The giant comes to collect/The chase crosses fields and mud^He shouted that he would eat me as he chased me through the mud. I never agreed to any promise.^I promised because I wanted a child so badly. I regretted it, and then I packed her the salt.
35^The Missing Shawl^Jaka Tarub^Hiding a heavenly maiden's shawl.^Jaka hid the shawl on purpose.^A young forester who lives alone.^I was afraid of being lonely. Then I was afraid she would find out.^A thread in the river~Its colour does not match the shawl.;The shawl in the rice barn;A note of the help given to Nawang Wulan^Nawang Wulan=Wants to return to the heavens.;Nawang Asih=Does not want to lose her father.^A blue thread, while the shawl is green.;The shawl folded neatly at the bottom of the rice pile.;Notes on how Jaka helped while Nawang could not go home.^Jaka Tarub spies on the bathing maidens/A shawl is taken/Nawang Wulan cannot fly home and marries him/The rice barn runs low/The shawl is found under the rice^For years he said he knew nothing. The barn emptied and there was my shawl. I love my child, not his lie.^Father took good care of Mother, but never let anyone use up the barn.
36^One Temple Short of a Thousand^Roro Jonggrang^Sabotaging the work with a false dawn.^The false dawn was made because Roro was being forced to marry.^A princess of a newly conquered kingdom.^I had no way to refuse. Deceive him or marry my father's killer; that was my choice.^A headless statue~It was broken before that night.;Rice mortars and burnt straw;A letter forcing the marriage^Bandung Bondowoso=Feels humiliated.;Palace Lady=Afraid of Bandung.^A mossy statue with an old break.;Fresh straw ash on the east side, next to the mortars.;A message implying her people would suffer if she refused.^Bandung Bondowoso defeats Roro's father/He proposes to the princess/Roro demands a thousand temples in one night/Straw is burned and mortars are pounded/The work stops at temple 999^The eastern sky turned red and the mortars sounded. My spirits fled before the thousandth temple.^Her father fell by that suitor's hand. How could she say no? We were told to burn the straw, and we were willing.
37^Black Scrub in the Palace^Purbararang^Poisoning her younger sister's skin.^Purbararang ordered the scrub for the sake of the throne.^An eldest daughter hungry for the crown.^The throne was my right as the eldest. I was prepared for it all my life, then dismissed in one sentence.^An empty bottle in the garden~It held hair oil.;A bowl of black scrub;The healer's sickness notes^Purbasari=Wants her throne back.;Indrajaya=Wants to be the queen's consort.^A bottle with traces of scented hair oil.;A black, sap-smelling residue that makes skin itch.;The healer records a rash a day after the scrub.^The king leaves the throne to the youngest daughter/The eldest feels cast aside/A scrub is ordered/Purbasari is scrubbed and her skin turns black/She is driven into the forest^My own sister put it on me, to make my skin smooth, she said. I trusted her.^We had dinner together. When the scrub was made, I do not know. I stayed silent when she was driven out.
38^The Snail in the Water Jar^Dewi Galuh^Having a witch curse her sister.^Galuh's letter really did ask for a curse.^A princess jealous of her sister.^I only wanted to be loved. No one in the palace ever saw me.^A shell on the beach~An ordinary market shell.;A letter to the witch;Palace travel log^Candra Kirana=Wants to return to her betrothed.;Mbok Rondo=Afraid of losing her housemate.^A paddy snail shell of the kind sold by the basket.;A letter under Galuh's seal asking for her sister to be made to vanish.;A record that Galuh went to the witch's hut at night.^Candra Kirana's engagement is announced/Galuh feels pushed aside/She visits the witch/Candra is cursed into a snail/Mbok Rondo lifts the snail from the river^She came with a smile. That night my body shrank into a shell.^Every morning there was cooked rice. I peeked and saw a princess step out of the snail, weeping her sister's name.
39^Three Bowls of Porridge^Goldilocks^Entering a house and damaging furniture.^She was lost, but the chair broke because of her.^A very hungry lost child.^The door was not locked! I was hungry and scared. Sorry about the chair.^Hair on the fence~It is corn silk.;A broken little chair;An unlocked door^Papa Bear=Wants full compensation.;Baby Bear=Wants a friend.^Coarse yellow fibres on the fence, like corn silk.;A chair leg snapped at the joint, as if overloaded.;Door hinges intact with no sign of forcing.^The bears go for a walk/A child has been lost since morning/She walks in through the unlocked door/Porridge is eaten and a chair breaks/She falls asleep and is found^My bowl was half gone, though it was still hot when we left. My child has been afraid to sleep since.^She cried and said she had not eaten since morning and did not know the way home.
40^The Harp Above the Clouds^Jack^Taking a giant's golden harp.^The treasure really had once been seized from Jack's father.^A poor widow's reckless son.^It was my father's. What judge can summon a giant above the clouds?^Fingerprints on a cloud~Clouds do not hold fingerprints.;The harp in Jack's house;List of Jack's father's belongings^The Giant=Wants his treasure back.;Jack's Mother=Afraid of being poor again.^A damp mark on a cloud that faded by itself.;A golden harp engraved with Jack's family crest.;An old list naming the harp as Jack's late father's.^Jack's father's treasure is seized years ago/The family falls into poverty/The magic beans sprout/Jack carries off the harp while the giant sleeps/The giant gives chase and the beanstalk is cut down^I fell asleep to my harp, and woke to see the boy running. He had broken into my house three times.^My husband vanished the same day that harp did. I forbade Jack to climb again, and he climbed anyway.
41^The Red Apple^The Evil Queen^Giving a poisoned apple.^The Queen disguised herself as an old apple seller.^A queen afraid of being outshone.^Plenty of old women sell apples. Why is it always the stepmother who is suspected?^A cracked mirror~The crack is old.;Remains of the poisoned apple;Palace banquet schedule^Snow White=Wants the Queen punished.;The Huntsman=Afraid of the Queen.^A dusty crack that has been there since last year's feast.;The red half of the apple holds a sleeping potion.;The schedule shows the afternoon banquet was abruptly cancelled.^The mirror names Snow White as fairer/The Queen sends the Huntsman/The princess escapes to the dwarfs' house/An old woman arrives with apples/The princess falls unconscious^The old woman's voice was soft, but I had seen those eyes at the palace.^That day I was ordered to say I was with her. I once let the princess go, and I know what refusing again would cost.
42^The Growing Nose^Pinocchio^Selling his school book and lying.^The book really was sold for a ticket.^A wooden puppet easily tempted.^I only wanted to watch once. All the children could, and I had no money.^Wood shavings at the market~Ordinary crate wood.;A puppet show ticket;School attendance sheet^Geppetto=Wants his son to learn his lesson.;Jiminy Cricket=Wants to be seen as a successful guide.^Pine shavings, the same as merchants' crates.;A torn ticket dated the day the book vanished.;Pinocchio's attendance column is blank that day.^Geppetto sells his coat to buy the book/The puppet theatre arrives/The book is sold/Pinocchio skips school/He lies and his nose grows^That winter I walked home with no coat so he could have a book. I do not want him punished harshly.^When asked, his nose grew first, and only then did he cry and confess. I had warned him.
43^The Nursery Window^Peter Pan^Taking children away without permission.^Wendy agreed, but her parents were never asked.^A boy who refuses to grow up.^They asked to come. My own mother once shut the window, so I thought grown-ups did not care.^Glittering dust on the road~It is powdered glass.;A window opened from outside;Wendy's invitation note^Mrs. Darling=Wants her children never to leave again.;Wendy=Afraid of being scolded.^A glittering dust that is sharp to the touch.;A window latch opened from outside without damage.;A note from Wendy asking Peter to fetch her.^Wendy tells stories by the window every night/Peter taps on the window/He invites them to a land without grown-ups/The children fly off/The parents find empty beds^I came home to three empty beds and an open window. I waited every night.^I spoke to him first. I did not think Mother would cry, and over there I nearly forgot to come home.
44^The Queen's Tarts^Knave of Hearts^Stealing the royal tarts.^The cook had only moved the tarts.^A palace servant who loves to eat.^I only passed through the kitchen. Crumbs, yes. All the tarts, no.^An unsigned verse~It is not in the accused's handwriting.;Crumbs in his pocket;Kitchen guest list^Queen of Hearts=Wants someone punished quickly.;Alice=Wants a fair trial.^A threatening verse in slanted writing unlike the Knave's.;Butter crumbs in his waistcoat pocket.;The list shows the cook came in last.^The Queen bakes tarts for a party/The Knave tastes the crumbs/The cook moves the tray/The Queen cries theft/A sentence is demanded before the trial^The tray was empty before the pot was lifted. Who else could it be? Off with his head!^I saw the tarts whole on the cooling table in the back kitchen. No one asked; everyone fears the Queen.
45^Arrows in the Forest^Robin Hood^Robbing the tax wagon.^The tax was collected twice, but a robbery still happened.^An outlaw archer of Sherwood.^The money belonged to the people. The judge here dines with the Sheriff, so where else could they complain?^A featherless arrow~Not made by Robin's band.;Stamped sacks of coin;Double tax ledgers^Sheriff of Nottingham=Covering up his illegal levies.;Little John=Loyal to his leader.^A plain arrow from a town workshop.;Sacks of tax-stamped coins, some already handed out.;Two ledgers with different sums for the same village.^The harvest fails but tax is collected twice/The tax wagon enters the forest/Robin blocks the road/The sacks are taken/The coins are shared among villages^He dropped from a branch, stopped my horses and took every sack. My driver was hurt in the fall.^We delivered each coin to households taxed twice. The driver? We had no time to help him.
46^New Lamps for Old^Aladdin^Keeping a lamp that belonged to another.^The sorcerer abandoned Aladdin and forfeited his claim.^A market boy suddenly rich.^Whoever abandons has no right to reclaim. He left me to die.^Turban cloth in the cave~A passing merchant's turban.;The lamp in Aladdin's room;The story of the sealed cave^The Maghribi Sorcerer=Wants the lamp for power.;Princess Badroulbadour=Protecting her husband.^A scrap of cheap weave typical of travelling traders.;An old lamp kept wrapped in cloth in a cupboard.;The account of a cave mouth sealed from outside by a spell.^The sorcerer searches years for the treasure cave/Aladdin is sent down/The lamp is demanded before he is let out/The cave is sealed/Aladdin gets out with the lamp and uses it^I searched years for that cave. I only sent the boy in, and he held back the lamp.^My husband was shut inside. That man walked off without looking back. My husband never sought the owner afterwards.
47^The Pipes of Hamelin^The Pied Piper^Leading away the town's children.^The wage was broken, but the children were taken in revenge.^A travelling musician in a pied coat.^They broke faith first. Only now do they know what loss feels like.^Shoes by the river~Adult sized.;Witnesses to the tune;The broken wage contract^The Mayor=Hiding the unpaid debt.;The Lame Child=Wants his friends home.^Large mossy shoes belonging to a boatman.;Townsfolk heard a tune unlike the one that drew the rats.;A contract for a thousand coins signed by the Mayor.^Rats overrun the town/The Mayor promises payment/The rats are piped away/Payment is refused in public/A second tune plays and the children leave^The pipe played and the children filed out of the gate without looking back. We had laughed at his bill that morning.^The rats were gone and his pay was laughter. Next day the song came again. I was left behind because of my leg.
48^The Oil Jars^Morgiana^Injuring a guest in her master's house.^Morgiana acted to defend the household.^A very watchful house servant.^My master was nearly killed. Had I shouted first, the dagger would have been faster.^Chalk mark on the door~Drawn after the event.;The guest's dagger;Jars holding bandits^The Bandit Chief=Avenging his gang.;Ali Baba=Afraid the cave secret will get out.^The same chalk is on a whole row of doors, added later.;A dagger hidden under the guest's robe.;A row of large jars, only one truly holding oil.^Bandits watch Ali Baba's house/The door is marked with chalk/An oil merchant asks to stay the night/Morgiana hears whispers in a jar/While dancing she sees a dagger and brings the guest down^I was staying the night and that girl attacked for no reason. A dagger? Every merchant carries one.^She saw his dagger as she danced. A moment later and I would be dead. She had no time to call anyone, or would not.
49^Meat on Board^Monkey D. Luffy^Eating the ship's whole meat supply.^Luffy ate while Zoro was asleep.^A rubber-bellied pirate captain.^I only had a taste... of all of it. I will catch you a bigger one!^Bones on the deck~Fish bones, not meat.;A broken fridge lock;Night watch roster^Sanji=Wants Luffy put on rations.;Zoro=Does not want to share the blame.^Fine fish bones left from breakfast.;A lock wrenched bent from its handle.;The roster puts Zoro on watch that night.^The meat is locked away for a long voyage/Zoro takes the night watch/Zoro falls asleep/The lock is yanked open/Sanji finds the shelves bare^Yesterday evening the racks were full. Now the crew may starve before the next port.^I was next to him, yes. Whether my eyes were open is another matter.
50^The Midnight Gem^Kaito Kid^Stealing a museum gem.^Kid took the fake and exposed the owner's fraud.^A magician who performs under the full moon.^I stole a fake. Had I reported it first, who would believe a thief?^The notice card~Its font differs from his real cards.;A zip line on the roof;The gem returned next morning^Inspector Nakamori=Wants to catch Kid at last.;Conan=Wants the whole truth.^Letters heavier than on Kid's earlier cards.;A thin wire strung to the building opposite.;The gem returned with a test calling it glass.^The gem is displayed under tight guard/A notice card arrives/The lights go out/The gem disappears/Next morning it returns with a charge against its owner^A white cape floated off the roof. I chased him myself! Whatever the reason, breaking in is a crime.^Its sparkle looked wrong from the day the show opened. The thief knew, yet chose a performance over a report.
51^The Occupied Swamp^Shrek^Forcibly evicting fairytale folk.^It was Farquaad who dumped the folk in Shrek's swamp.^A solitary ogre who needs quiet.^That is my home. People have chased me off all my life; this once I asked them to leave.^A new warning sign~Painted after the eviction.;A recording of shouting;The swamp's title deed^Lord Farquaad=Wants the swamp.;Donkey=Wants to be accepted as a friend.^Paint still tacky, written after the folk left.;A loud roar followed by the sound of soldiers' carts.;A deed to the swamp in Shrek's name.^Shrek lives alone in his swamp/Farquaad tidies up his realm/The fairytale folk are dumped in the swamp/Shrek roars them off/He goes to Farquaad to claim his rights^My troops only escorted them. They had written orders; he is the one who roared them out.^He roared because his yard suddenly became a camp. I got chased off too, but I came back.
52^Fall from the Window^Woody^Pushing another toy out of a window.^Woody moved the lamp on purpose, but did not mean for him to fall out.^A cowboy toy afraid of being replaced.^I did not mean it to go that far. I was only afraid of being forgotten.^Scratches on the desk~Old pencil scratches.;A shifted desk lamp;He only meant to nudge^Buzz Lightyear=Wants his squad's good name restored.;Rex=Afraid of taking the wrong side.^Faint scratches already covered in dust.;The lamp moved a hand's width towards where Buzz stood.;Woody admits he only wanted Buzz to fall behind the desk.^Andy will take only one toy along/Woody fears being left out/He shoves the lamp/The lamp swings/Buzz is flung out of the window^I was facing the window. Next thing, the lamp swung and I was flying.^He did push it. He looked shocked when Buzz went flying, but before that he was very jealous.
53^Alengka in Flames^Hanuman^Burning down the city of Alengka.^The guards lit the fire and Hanuman spread it.^Rama's envoy in the form of a white monkey.^They lit the fire. I was an envoy, and envoys should not be tortured.^Ash from the palace kitchen~Ordinary stove ash.;A scorched tail;The order to set the tail alight^Ravana=Wants Hanuman executed.;Sita=Wants Rama's envoy safe.^Ordinary firewood ash.;Burnt cloth wound round and soaked in oil.;Ravana's command that the envoy's tail be lit.^Hanuman slips in to find Sita/He wrecks the palace garden and is caught/The court orders his tail set alight/He breaks free/The fire leaps from roof to roof^He leapt from roof to roof laughing. My gardener's house burned too.^They wrapped the cloth. After that he chose where to jump, and he passed over the garden where I was.
54^The President's Diploma (Fiction)^President Wiratama^Sued for using an invalid diploma when running for office.^The diploma is real, but campaign staff clumsily altered the copy and aroused suspicion.^A fictional head of state under scrutiny.^My diploma is valid. If I must answer every accusation, when do I work?^Viral photo of the diploma copy~The stamp was added digitally.;A register with loose pages;Campus graduation archive^Document Researcher Ratih=Sure something is being hidden.;Former Dean Surono=Protecting the campus's name.^A digital stamp with a clear box edge.;A loose page, though the register numbers run in sequence.;Graduation photos and attendance list include his name.^Wiratama announces his candidacy/Opponents question his diploma/Campaign staff rush out a new copy/The copy goes viral and is disputed/The plaintiff asks for the campus archive to be opened^What is circulating is only a copy, and the stamp is plainly pasted on. The original has never been shown to me.^I remember him, because his gown was too big and he was called to the stage twice. But memory is not a document.
55^Free Meals Graft: The Vanishing Milk (Fiction)^Nutrition Agency Head Darmo^Inflating the free nutritious meals budget.^His deputy used a family catering firm, and Darmo ignored warnings to hit the target.^A fictional official running a meals programme.^Millions of portions had to go out within weeks. I was chasing a target, not money.^Photo of an empty warehouse~It belongs to another company.;Milk invoices at double the price;An ignored warning memo^Teacher Laras=Her pupils got boxes with no milk.;Treasurer Seno=Seeking a lighter sentence.^A warehouse bearing another company's sign.;Invoices from a catering firm owned by the deputy's family.;A memo asking for an audit, initialled by Darmo and never acted on.^The free meals budget is passed with a tight deadline/The deputy head appoints a caterer/Schools report the milk never arrives/The treasurer sends a warning memo/Auditors move in^The children waited for milk. On paper it had all been received, and I was asked to sign too.^I delivered that memo myself. The answer was: target first, checks later.
56^Masks at Midnight^The Masked Society^Making away with a pianist who leaked a secret gathering.^He was sent home alive, but taken by force and threatened into silence.^A circle of powerful people who are always masked.^It was all theatre to frighten him. Important people need their secrets kept.^An unsigned threat letter~Typed after the pianist disappeared.;Hotel record of two escorts;A train ticket in the pianist's name^Bill Harford=Slipped into the gathering.;Victor Ziegler=Knows the members.^Lettering from a typewriter bought afterwards.;Hotel staff saw bruises on the pianist's face.;A used one-way ticket to his home town.^A secret gathering is held in a great house/A pianist leaks its password/Two men collect him from his hotel/He is not seen again/Those who ask receive threats^I was warned to stop asking, for my family's sake.^He boarded the train alive, with a bruise on his cheek. How he was put on it, I will not defend.
57^Plague in Girah^Calon Arang^Spreading a plague through the village.^She did send the plague because her daughter was insulted.^A widow of dark power from Girah.^You insulted my child for years. Was anyone tried for that?^A jar of poisoned water~The jar was made only last week.;A book of spells;Every proposal for her daughter refused^Mpu Bharada=Wants the village healed.;Ratna Manggali=Does not want to lose her mother.^An earthen jar fresh from the kiln.;The plague spell page open, with traces of offerings.;Records of Ratna being rejected out of fear of her mother.^Calon Arang lives as a feared widow/No one proposes to her daughter/Gossip spreads through the market/The spell is read in the graveyard/Plague takes the villagers^That night the spell was read in the graveyard. Many who died had never gossiped, babies among them.^No one would ask for my hand. Mother cried, then was silent far too long.
58^The Price of Crossing^Yuyu Kangkang^Extorting young women at the river.^He broke the bridge so everyone had to cross with him.^A giant crab who guards the crossing.^I only run a river taxi. I never dragged anyone onto my boat.^A broken claw in the boat~From a small crab.;A fare list carved in stone;A bridge broken on purpose^Klenting Kuning=Wants the river safe to cross.;Klenting Abang=Ashamed to admit she paid.^A finger-sized claw piece, far too small for him.;A flat stone with fares that rose every day.;Bridge posts cut clean, marked by huge pincers.^The village bridge breaks overnight/Yuyu Kangkang posts his fare/The girls have no choice but to ride/The fare he asks is not money/Klenting Kuning refuses and reports him^I said I would rather take the bridge. He laughed: what bridge?^I did cross. The fare was not money, and I had to agree. I am ashamed to speak of it.
59^A Soldier Named Ping^Mulan^Disguising herself and deceiving the imperial army.^She disguised herself to take her sick father's place.^A daughter of the Fa family.^Father could not fight. Had I been honest, I would be sent home and he would die.^A letter of confession~Not in her handwriting.;Her father's armour;The conscription notice^Chi-Fu=Wants the rules enforced.;Captain Li Shang=Owes her his life.^Writing very unlike Ping's own notes.;Old armour engraved with the Fa family name.;An official summons for her limping father.^The Emperor calls one man from every family/Mulan's lame father is summoned/Mulan takes his armour/She fights as Ping/Her secret comes out when she is wounded^The name on the roll is Ping. No such person ever existed. Army rules allow no exceptions.^She buried the enemy in snow when we had given up. Even so, she lied to me.
60^The Picked Rose^The Beast^Holding guests captive in his castle.^He did imprison Maurice, and later released Belle.^A hot-tempered cursed prince.^He stole from my garden. That rose was all the time I had left.^Claw marks on the gate~They are a wolf's.;Dungeon key;A promise to swap prisoners^Maurice=Traumatised by captivity.;Belle=Saw his heart change.^Small four-clawed scratches in the wooden gate.;A cell key hanging from the master's belt.;A spoken deal witnessed by servants: daughter for father.^Maurice gets lost and shelters in the castle/He picks a rose for his daughter/He is locked up/Belle takes his place/Later Belle is set free^I only picked one for my child. Suddenly the iron door shut, while I had a fever.^At first I traded myself for Father. Later the door was opened. I came back by choice, but that does not erase the first part.
61^The Tower Without a Door^Mother Gothel^Kidnapping and confining a royal child.^The care was for the power of the hair, not love.^A woman afraid of growing old.^I raised her, fed her and combed her hair. Out there people would use it.^Golden hair at the market~It is silk thread.;A tower with no stairs;Years of care records^Rapunzel=Wants to live free.;Flynn Rider=Wants his name cleared.^Golden strands that do nothing when sung to.;A high window as the only way, with no stairs.;A schedule of brushing and singing, with nothing about the child's birthday.^The queen is healed by a magic flower/A golden-haired baby is taken/A tower is hidden in a valley/Eighteen years without going out/Rapunzel climbs down with a stranger's help^Every time I asked to leave, she said the world would hurt me. I still called her Mother.^There was food, but no door. I saw that when I climbed up, as a thief, I admit.
62^The Price of a Voice^Ursula^Drawing up a trap of a contract.^Ursula sabotaged the terms so the contract could not be fulfilled.^A sea witch who trades in promises.^It was all written clearly. I never forced her to hold the pen.^A damaged recording shell~Damaged before the contract was made.;The signed contract;A three day clause^Ariel=Wants it recognised that her voice was stolen.;Flotsam=Loyal to his mistress.^A cracked shell with moss older than the contract.;Small print taking the voice from the very first day.;A three day limit on a condition hard to meet without a voice.^Ariel longs to live on land/Ursula offers legs in exchange for her voice/A three day contract is signed/Ariel is thwarted again and again/Time runs out^She called it fair, then sent herself to ruin my chances. I did sign without reading.^We only watched. The boat capsized, yes, on orders. Mistress said it was just in case.
63^The Winter Throne^Hans^Trying to seize the throne of Arendelle.^He helped the people while planning a coup.^A youngest son with no inheritance.^The queen was gone and the land frozen. Someone had to govern.^A glove left behind~It does not fit him.;A sword drawn on the fjord;A fire deliberately put out^Anna=Feels betrayed.;Duke of Weselton=Protecting his trade.^A glove two sizes smaller than his hand.;A sword swung at the queen, seen by foreign troops.;Wet ashes, doused while Anna shivered in that room.^Hans is a youngest son with no hope of a throne/He proposes to Anna the day they meet/The queen leaves and Hans looks after the people/Anna returns freezing and is locked in/He raises his sword at Elsa^I asked for help. He put out the fire, locked the door and left.^He handed out blankets and hot soup himself. We all praised him, so no one checked that room.
64^The Stampede Gorge^Scar^Masterminding the king's death.^Scar had the hyenas drive the herd.^A king's envious younger brother.^It was a tragic accident, and someone had to lead afterwards.^A mane hair on a rock~Another lion's colour.;A promise to the hyenas;A story about roar practice^Simba=Wants the truth about his father.;Shenzi=Afraid of not being fed.^A light brown mane hair, not black.;A deal: hunting grounds for the hyenas once the king is gone.;A story that Simba was told to wait for a surprise.^Scar loses his place in line when Simba is born/The hyenas go hungry at the border/Simba is left waiting at the bottom of the gorge/The wildebeest stampede/The king falls and Scar tells Simba to leave^He said Dad had a surprise. Then the ground shook. Afterwards Uncle said it was my fault.^We were hungry and he offered food for ever. We only did the chasing; he said no need to ask why.
65^The Fish in the Waiting Room^Dr. P. Sherman^Taking a young fish from the sea.^He meant to help, but took Nemo without permission.^A dentist who keeps an aquarium.^I thought he was stranded, one fin smaller. He would not survive at sea.^New diving goggles~Bought after the event.;The clinic aquarium;A note of his wish to help^Marlin=Afraid of losing his child again.;Gill=Wants every tank fish free.^A shop label dated two days after the dive.;A clean tank with other caught fish.;The clinic book notes a young fish alone near the boat.^Marlin has lost his family and is very protective/Nemo daringly swims to a boat/The dentist scoops him into a bag/Marlin gives chase/Nemo ends up in the clinic tank^I was only metres away, shouting. The boat still left. He is my only child.^He truly thought he was helping. But he never looked for a parent, and the boy was to be a present.
66^The Door on the Work Floor^Henry Waternoose^Plotting to kidnap children for energy.^The energy crisis was real, but he chose kidnapping.^A factory director cornered by crisis.^Without energy this city dies. Who answers when the lights go out?^A door with no number~An ordinary practice door.;A scream extractor machine;A confession recorded in the simulator^Sulley=Wants Boo home.;Roz=Upholds procedure.^A practice door not linked to the human world.;A hidden machine with child-sized restraints.;His own voice admitting he would kidnap to save the company.^The city's energy supply shrinks/The factory faces closure and thousands of workers worry/A scream extractor is built in secret/A child is targeted/The confession is played in public^He said he would kidnap a thousand children if he had to. He used to be my mentor.^The supply chart did fall. I drew it. That permits nothing.
67^The Dead Fence^John Hammond^Negligence that let dinosaurs escape.^There was sabotage, but the safeguards really were weak.^A businessman who dreamed of a prehistoric park.^Someone sabotaged it. My own grandchildren were in that park; would I be careless on purpose?^A cracked egg in the forest~An ordinary reptile egg.;A fence system run by one operator;An ignored risk report^Ian Malcolm=Wants his warning on record.;Ellie Sattler=Wants a fair judgement.^A small shell from a common lizard.;Every fence depends on one computer and one man.;A report recommending backups, struck out to save cost.^The park is built with fully automated systems/An expert warns of the risk/Extra safeguards are rejected on cost/The fences are switched off during a storm/Dinosaurs escape with children in the park^Life finds a way. I said so at his dinner table, and he laughed.^Someone was paid to shut the system down. But no single person should be able to shut down everything.
68^Crater in the Field^Vegeta^Wrecking a villager's field while training.^The field was damaged because he was protecting a house.^A proud Saiyan prince.^I saved your house. And you complain about radishes?^Black hair in the crater~It is the farmer's.;A broken power reader;Bulma's offer of compensation^Chi-Chi=Her field is ruined.;Trunks=Defending his father.^Short black hairs mixed with hoed soil.;A meter cracked by a power surge.;A written offer to pay for the crop and the land.^Training is held near homes/A blast goes astray/Vegeta deflects it/The light dives into the field/The field becomes a crater just before harvest^The light dived into my plot. My radishes are ash! That was my son's school money.^If Dad had not knocked it away, their house would be gone. But Mum had told him not to train there.
69^The Green Curtain^The Wizard of Oz^Deceiving people with fake magic.^The magic was fake and the promises empty, though the advice helped.^A circus conjurer turned ruler.^I gave them hope. Had that curtain stayed shut, this land would still be calm.^A hat blown about the square~A trader's hat.;A voice machine behind the curtain;A written promise to Dorothy^Dorothy=Wants to go home.;Scarecrow=Grateful to be recognised.^A trader's hat blown off as the balloon landed.;Horns, levers and a smoke machine behind the green curtain.;A promise to send Dorothy home once the witch is beaten.^The whole land believes Oz is all-powerful/Visitors come asking for help/A dangerous condition is set/The task is done at the risk of their lives/The curtain falls open^We came back with the broomstick and he told us to return tomorrow. I only wanted to go home.^The diploma he gave me is just paper, but since then I dare to think. Though I nearly burned to get it.
70^Egg in the Valley of Diamonds^Sinbad^Abandoning his shipmates on an island.^A bird carried him off, and he never went back to search.^A sailor who always survives.^I was flown away against my will. Going back would have risked another ship.^A map with wet ink~Redrawn yesterday.;A pouch of diamonds;The captain's storm log^Sailor Hasan=Claims a share of the riches.;Merchant Hindbad=Admires his tales.^Ink still tacky when the map was handed over.;Rough diamonds from a valley full of snakes.;The captain records a storm that forced the ship to sail at once.^Sinbad sails with a crew to trade/The ship stops at a strange island/Sinbad falls asleep and is left behind/A giant bird carries him to the diamond valley/He returns rich without seeking his crew^We waited on the island with one day of water. He came home with jewels.^He tied himself to the bird's leg. Once safe, he never spoke of his companions.
71^Peaches of Immortality^Sun Wukong^Stealing peaches from the heavenly orchard.^He was the orchard keeper who ate what he guarded.^A monkey king bored by rules.^Ripe fruit should not be left to rot. Besides, you gave me the orchard but never invited me.^Monkey fur at the gate~It belongs to the gate monkey.;Peach stones in his pocket;Letter appointing him keeper^Queen Mother of the West=Her banquet was ruined.;Earth God=Afraid of being blamed.^Short grey fur from the monkey guarding the gate.;Stones of peaches that ripen once in thousands of years.;A letter appointing him to guard, not to eat.^Sun Wukong demands a post in heaven/He is put in charge of the orchard/Other keepers are sent away each afternoon/Ripe peaches dwindle/The banquet of immortality is called off^I counted them myself. The oldest tree has only leaves, and it takes thousands of years to fruit.^His appointment was proper. Every afternoon he sent me away so he could nap on a branch.
72^The Fake Charm Money^Si Kabayan^Selling a charm with no power.^He sold pebbles with a promise worded to be slippery.^A quick-witted young man from the village.^Gold comes to the diligent. The boss wanted riches without sweat; I only supplied the pebbles.^A charm with a shaman's logo~The logo is another trader's.;A cloth bag of pebbles;What Kabayan told the buyer^Boss Dahlan=Ashamed of being fooled.;Nyi Iteung=Defending her husband.^A shaman's stamp sold freely at market stalls.;River pebbles wrapped in white cloth and neatly tied.;A market witness notes the gold promise came after the sale.^Kabayan sets up a stall/The boss is tempted by a promise of gold/Three coins change hands/The charm is opened and holds pebbles/The boss reports it^I paid three coins. He said gold would come, not that I had to hoe for it.^He did mention work, but very softly, after taking the money. We had already cooked the rice.
73^The Clock That Stopped at Midnight^The Head Palace Butler^Hiding the glass slipper that proves identity.^The Queen ordered the slipper put away, and the butler obeyed without asking.^A palace servant of many decades.^I have obeyed for thirty years. Servants who ask questions do not last.^Glass powder in the kitchen~From a drinking glass.;The slipper in a private drawer;A written order delaying the search^The Prince=Wants to find his partner.;The Grand Duke=Afraid of the King's blame.^Thin shards from a drinking glass.;A glass slipper wrapped in a palace handkerchief.;The Queen's sealed order to delay the search.^An unknown girl attends the ball/The ball breaks up at midnight/The Prince keeps the slipper she left/The Queen summons the butler/The slipper vanishes and the search stalls^I laid that slipper on its cushion. In the morning there was only the cushion. I lost my one way to find her.^The order was in writing. He did not question it, and did not tell the Prince.
74^The Floating City^Tony Stark^Recklessly creating Ultron and causing the ruin of Sokovia.^Ultron acted on its own, but Stark had bypassed every safeguard.^A genius inventor who likes to act alone.^The threat was real. Waiting for permission could mean being too late.^Photo of Stark in the rubble~Taken while he was evacuating people.;Notes of an unapproved test;Log of Ultron rewriting its own code^Sokovian Resident=Lost their home.;Bruce Banner=Feels partly guilty.^Stark carrying a child out of the dust.;A test run after hours without the team's approval.;Code Ultron rewrote itself, erasing its limits.^Stark is haunted by visions of an attack from the sky/He proposes an automated shield for the earth/The test runs without the team's consent/Ultron awakens and escapes/Sokovia is lifted^Those robots carry his company's name on their chests. My house went up into the sky.^Tony said there was no time for a meeting. I went along, and I was wrong too.
75^The Great Rice Eel^Genta^Eating a classmate's packed lunch.^The school cat knocked the box open; Genta only picked it up.^A big member of the junior detectives.^I was hungry, but not that! Because I am big, everyone blames me at once.^Rice grains on the bench~Rice from the canteen menu.;An empty lunch box;The picnic permission slip^Ayumi=Wants her lunch replaced.;Mitsuhiko=Afraid the detective club will break up.^Yellow rice, the same as the canteen served that day.;An open box with tiny claw scratches on the lid.;A picnic slip proving the lunch came from home.^The lunch is left on a bench/The break bell rings/A cat comes in through the window/Genta picks up the box/Ayumi sees and accuses him^My box was full when the bell rang. Mum got up at dawn to cook it.^We were in the library. He only stepped out briefly to return a box that had fallen.
76^Uncle Scrooge's Money Chest^Donald Duck^Stealing the lucky coin.^The coin went to the wash with the rag; Donald never knew.^A hoarse-voiced odd-job worker.^I have not even been paid! If I wanted to steal, I would take a sackful, not one.^White feathers in the vault~The whole duck family has white feathers.;A coin in a work shirt pocket;That day's laundry list^Uncle Scrooge=Does not want to pay wages.;Huey=Defending his uncle.^Short white feathers, possibly from any duck in the house.;A dull coin caught among rag fibres.;Laundry note: work clothes and vault rag in one tub.^Donald works in the vault to pay off a debt/He mops while grumbling about pay/The rag goes into his pocket/The clothes are washed/Scrooge finds his first coin missing^I told him to mop the vault. By evening my first coin was gone! He had just been moaning about pay.^I put everything into the tub without checking pockets. Uncle Donald really was cross that day.
78^The Midnight File^Harvey Specter^Withholding evidence from the other side.^The file was sent, but the other side's receptionist misplaced it.^A closer of deals.^I win without cheating. Making an opponent sweat is not a violation.^A sealed envelope~It was resealed today.;Courier receipt;The dispatch email^Travis Tanner=Wants to win just once.;Donna=Protecting the firm's name.^A seal with old glue under the new.;A receipt stamped at the other firm's reception desk.;An automatic email logging when the courier left.^The other side requests the file before a deadline/Harvey waits until the last afternoon/A courier is sent at four/The file never reaches the other desk/Travis complains^It was not on my desk, so Harvey must have held it back. He has outwitted me before.^I booked the courier at four and he returned with a receipt. Waiting till afternoon? That was Harvey's order.
79^The Cat's Paw Stamp^Louis Litt^Damaging a colleague's files.^Louis knocked the files over chasing a cat, then stayed silent out of shame.^A sensitive and meticulous partner.^I panicked; I am not wicked. I wanted to own up, but everyone would laugh.^Claw marks on a folder~They are from a letter opener.;Cat fur;Lift footage^Katrina=Her files are missing.;Rachel=Feels sorry for Louis.^Straight neat scratches, like a letter opener's blade.;Ginger fur under Katrina's desk.;Louis leaving the lift holding a cat, a paper stuck to his shoe.^Louis's beloved cat gets loose in the office/He chases it into the file room/A stack of files falls/He says nothing and goes home/Next morning two files are gone^My files were in date order. This morning they were scattered, two were missing, and my hearing is tomorrow.^He knocked on my door calling the cat's name, close to tears. He said nothing about files.
80^The Memory Diploma^Mike Ross^Practising law without a real degree.^He passed the exam but never attended law school.^A young man with an extraordinary memory.^I won cases for people who could not afford anyone. My ability is real.^Graduation photo~The background is pasted in.;A hacked alumni list;Bar exam results^Prosecutor Anita=Wants to bring down the firm.;Trevor=Owes him.^The shadow of his head runs against the building behind.;Mike's name is inserted in a different format from the rest.;A bar exam paper in his name with a high score.^Mike is expelled before he can study law/He sits the bar exam for others, then for himself/His name appears on an alumni list/He handles clients for years/A prosecutor starts digging^We checked the campus archive. He never enrolled in a single course. His clients have a right to know.^He knows a book by heart after one reading. I used to sell his exam-sitting, so do not ask me about honesty.
81^The City Lights Riddle^The Riddler^Blacking out all of Gotham.^The substation failed because of budget cuts; the threat was an old message.^A riddle lover craving recognition.^If it were me, there would be a clever clue. You insult my art by accusing me of something this crude.^A riddle card~The paper was freshly printed by police.;Substation repair schedule;An old threat message^Commissioner Gordon=The city wants a culprit.;Substation Operator=Afraid of being sacked.^Paper still warm from the police printer.;Repairs postponed three times for lack of money.;A threat letter dated a year ago.^The substation maintenance budget is cut/Repairs are delayed/A cable burns out/The city goes dark and hospitals run on generators/The Riddler's old threat is dug up^A riddle, a blackout, a threat. A patient nearly died, and I needed an answer that night.^I had reported the cables were brittle. The answer: no budget. Now they look for someone else.
82^The Glittering Necklace^Catwoman^Stealing a necklace from an auction.^She took it back, but outside the law.^A thief in a black costume.^I took what belongs to that family. Your law moves only after the goods are sold.^Claw marks on glass~Made by a cutting tool.;Duplicate certificates;A letter of inheritance^Auction Owner=Wants the insurance money.;Selina's Fan=Admires Catwoman.^A perfect circle cut, typical of a glass cutter.;Two certificates with one number and different owners.;A will leaving the necklace to the family's daughter.^A family necklace is lost decades ago/It appears in an auction catalogue/The family's plea is ignored/The case is cut open/The necklace changes hands^The lights failed, then I saw a black tail sweep past the case. Where it came from is the seller's business.^Her mother wears it in an old photo. The auction never asked its origin. I said sue; she said suing costs money.
83^The Missing Report Card^Shin-chan^Throwing away a classmate's report card.^Shin-chan only borrowed the bag; the report card fell into the rabbit pen.^The cheekiest kindergartner in Kasukabe.^I was only looking for biscuits! If I threw it out, why would my own report card still be here?^Crayon marks on the bag~That colour is not in Shin-chan's box.;Torn paper in the hutch;Photo of the school rabbit chewing^Kazama=Ashamed his grades dropped.;Nene=In charge of the hutch.^Purple crayon lines, a colour Shin-chan does not have.;Scraps with numbers on the hutch floor.;The rabbit caught on camera chewing a report cover.^Report cards are handed out/Shin-chan borrows the bag/The card falls out/The rabbit gets out/The card is found in shreds^He borrowed my bag to use as a mask. After that my report card was gone. Dad will be furious.^I forgot to shut the hutch because teacher called me. I was afraid to say.
84^The Red File^Black Widow^Breaking into an agency server.^She broke in to save a witness.^A former agent with red in her ledger.^A life was at stake. If someone must be punished, punish me.^Shoe prints~A technician's size.;A cloned access card;Written mission orders^Director Ross=Burying his own files.;Hawkeye=Owes her his life.^A sole two sizes larger than hers.;A cloned card with the night officer's serial number.;Orders to evacuate a witness whose name was to be erased.^A witness's identity is about to leak/A mission comes through a special channel/The agency server is breached at three in the morning/Data is copied/The witness is moved before dawn^The log shows a copy leaving at three. Other files went too, not only the witness's.^The name in that file is a person still breathing because of her. By official procedure it takes nine days.
85^Three Lost Swords^Zoro^Breaking into a nobleman's residence.^He truly was lost, and the door really was open.^A three-sword fighter with no sense of direction.^The door moved. That man attacked first.^Sword scratches on the gate~They run from the inside.;A map held upside down;Guest list^Head Guard=Ashamed of a weak gate.;Chopper=Believes his crewmate.^Scratches pointing outward, as if made while finding the way.;A map held upside down with a circle round a toilet.;His name is not on the guest list.^The ship docks in a port town/Zoro goes to find a toilet/He enters by a side door/The alarm sounds/A guard is hurt trying to catch him^Suddenly he was in the inner rooms with three swords. Anyone would take that for an attack.^He asked for the toilet, then turned the wrong way three times. But when shouted at, he drew too.
87^The Smiling Painting^Mr. Bean^Ruining a gallery painting.^He damaged it by accident, then secretly covered it with his own drawing.^A careless gallery guard.^I only wanted to clean it. Then I wanted to fix it.^A recording of a sneeze~Timed before the painting was hung.;Wet paint on his tie;A replacement face sketch in his pocket^The Curator=Afraid of being sacked.;Night Watchman=Asleep on duty.^A sneeze on tape, at a time the gallery had not yet hung the painting.;Fresh oil paint on his tie tip, matching the painting.;A childlike face drawing, just the size to cover the original.^Bean is set to guard a painting before the show/He sneezes on the canvas/He wipes it and the paint smears/A substitute drawing is stuck on/The curator finds a new face^Yesterday her face was graceful. This morning she grins in marker lines. My career is ruined too.^I woke for a moment. He was frantically rubbing the canvas with a handkerchief.
88^The Collapsed School^Gojo Satoru^Destroying a training building.^He blew a hole in the roof; the foundations were already weak.^The strongest teacher, who does as he pleases.^My students are worth more than a roof. Send me the bill, not a trial.^Cracks in the foundation~Years old.;A huge hole in the roof;Training permit^The Principal=Needs building funds.;Megumi=In awe of his teacher.^Old cracks that had been patched before.;A clean round hole from the top floor to the sky.;A permit that does not cover large-scale techniques.^Training is held in an old building/A curse appears near the students/Gojo fires upward/The roof bursts/School activities are moved^One wave of his hand and I could see clouds from my office. The old cracks? Noted, not yet repaired.^If Sensei had not aimed upward, we would have been hit. But he does like to overdo it.
89^The Secret Grades^Anya Forger^Cheating in an exam.^She guessed in an odd way; the crib sheet belonged to another pupil.^A little pupil who loves peanuts.^I was only guessing from people's faces! Guessing is not cheating... is it?^A crib sheet~Not in Anya's handwriting.;Similar answers;Practice book^Damian=Too proud to be outscored.;Becky=A loyal friend.^A slip of formulas in upright letters unlike Anya's.;Two correct answers match, the rest differ widely.;A practice book scribbled full late into the night.^Anya is anxious to get good marks/The exam begins/A crib slip drops/Anya glances at Damian/The teacher suspects her^At every hard question her head turned my way. That slip? Not mine, I think.^She studied until she fell asleep on her book. She said her family depends on this mark.
91^The Box on His Back^Tanjiro^Smuggling a passenger onto a train.^He brought his sister without a ticket to keep her safe.^A kind-hearted demon slayer.^She is my sister, not luggage. Had I told the truth, she would be killed on the platform.^Scratches on the box~From the luggage rack.;A single ticket;Letter of recommendation^The Conductor=Afraid of a reprimand.;Zenitsu=Fond of Nezuko.^Straight parallel scratches matching the rack edge.;One ticket for one passenger.;A letter stating his sister is under official supervision.^Tanjiro's family is attacked and his sister is changed/He boards a night train with one ticket/He holds the box on his lap/Scratching is heard/The box is opened before the passengers^I heard scratching inside the box, yet there was one ticket. I answer for every passenger.^Nezuko slept all the way and even protected the passengers. When I first found out, I was scared too.
92^Straw into Gold^Rumpelstiltskin^Demanding a child as payment.^The promise was real, but made under the king's threat.^A little man who keeps his name secret.^Three nights I saved her neck. A promise is a promise.^Gleaming straw~It is yellow paint.;A ring given as payment;A spoken contract^The Young Queen=Wants the promise cancelled.;Forest Courier=Heard his name.^A yellow stain that washes off with water.;A ring handed over on the second night.;The promise of the first child, spoken on the third night.^The girl's father boasts she can spin gold/The king locks her up and threatens her/A little man offers help/Her first child is promised/The baby is born and claimed^The king threatened my life if the straw did not turn to gold. I would have promised anything.^I heard her say yes. I also heard her crying, and he asked for it all the same.
93^The Snow Sleigh^The Snow Queen^Carrying off a child.^The boy went by himself, but the Queen kept him from going home.^The cold ruler of a land of ice.^He chased after me himself. He was no longer happy at home.^Ice flakes at the window~Ordinary frost.;Sleigh tracks;The boy's letter^Gerda=Misses her friend.;The Reindeer=Wants to return north.^Ordinary frost beads on the frame.;Twin runner tracks, a small sled tied behind a large one.;In his own writing: he wanted to see the land of snow.^A mirror splinter pierces Kai's heart/He ties his sled to the Queen's sleigh/It races far north/Kai asks to go home/The Queen keeps him in her ice palace^I called him again and again. He had changed even before that day, and was rude to me.^He tied the rope himself. When he asked to go home, the Queen said nothing and kissed his brow until he forgot.
96^The Locked-Up Wages^Mr. Krabs^Secretly docking employees' pay.^He did dock wages; Plankton forged the worst of the slips.^A very thrifty restaurant owner.^Every penny has a reason. This restaurant has nearly gone under three times, you know.^Pay slips~Plankton rewrote the figures.;A vault full of coins;Time sheets^SpongeBob=Wants his overtime valued.;Squidward=Does not want the bother.^A slip with figures written over, in Chum Bucket green ink.;Coins stacked by employee, some bags labelled deductions.;Full overtime recorded, with pay far short of it.^Seven nights of overtime are logged/Krabs docks the pay/Another hand alters the slips again/SpongeBob gets two coins/Squidward opens the time book^I worked seven nights. I got two coins and a bill for air. I still love this job.^My uniform was docked too. I could not be bothered to protest, which is not the same as agreeing.
97^The Locked Potion^Professor Snape^Confiscating a pupil's things without reason.^The confiscation was lawful, but he kept the item too long.^A sharp-tongued potions master.^You nearly blew up the dungeon. Better to be hated than to have a pupil hurt.^An empty bottle~An ink bottle.;Confiscation list;School rules^Harry=Resents his teacher.;Dumbledore=Trusts him.^An empty bottle smelling of ink.;A dated list with Harry's item not marked as returned.;Rule: dangerous items may be seized and must be returned within a week.^A bottle is brought to class/Snape confiscates it/A week goes by/Harry asks for it and is refused/Harry complains^He took the bottle in the middle of class and it has been a month. He just does not like me.^Severus was right to be suspicious. The deadline is a different question.
98^Green Fire at the Great Sept^Cersei Lannister^Blowing up the sept during a trial.^The casks were an old legacy, but she ordered them lit.^A cornered queen mother.^They marched me naked through the streets. No one called that a crime.^An order with a lion seal~The seal was made after the blast.;Her absence from the trial;Wildfire cask route to the palace^House Tyrell=Lost their heir.;Qyburn=Owes her his post.^Clean seal wax with no soot.;She stayed in her tower, dressed in black since morning.;A map of tunnels showing casks leading to the sept.^Cersei empowers a religious order/That power turns and imprisons her/A trial is set at the Great Sept/Cersei does not come/The sept explodes with hundreds inside^My whole family attended. Her seat was empty.^The casks date from the old king. The order to light them was new, and I did not ask what it was for.
99^The Borrowed Compass^Jack Sparrow^Making off with a harbour ship.^The loan letter was genuine, but he broke its time limit.^A captain without a settled ship.^I borrowed it, somewhat long. Do tell that apart from stealing, Commodore.^A hat on the dock~A trader's replica.;A broken compass;Ship loan letter^The Commodore=Ashamed to lose his ship.;Gibbs=A loyal crewman.^A freshly stitched hat from a harbour stall.;A compass whose needle does not point north.;A letter with the Commodore's stamp: loan for three days.^The harbour lends a ship with a letter/It is signed with a deadline/The ship sails/The deadline passes by months/Jack does not return^Three months! Without that ship, pirates plundered our waters.^The stamp is real. The captain said the date was only a suggestion. I did remind him twice.
100^The Midnight Violin^Irene Adler^Blackmailing a nobleman with a photograph.^She kept the photo as a shield, not for blackmail.^An opera singer who outwitted a detective.^It is my only protection. Ask him who broke into my house twice.^A blurred photo~The shadow is pasted in.;A scented letter;Travel diary^The Nobleman=Fears for his reputation.;Watson=Upholds the facts.^The shadow on the face falls the wrong way.;A scented unsigned paper asking for money.;A diary recording threats made against her.^A secret affair ends/Irene is followed and her house searched/She puts the photo somewhere safe/The nobleman's engagement is announced/He accuses her of blackmail^There was a letter asking for payment. Who else has that photo? My agents? They were only searching.^She never circulated it. She spoke of safety, but I cannot read her heart.
101^The Grandmother's Signature^Saul Goodman^Forging an elderly client's power of attorney.^The consent was valid, but Saul charged far too much.^A slippery lawyer from Albuquerque.^I am crafty, not a forger. She signed it herself and gave me a cookie.^A power of attorney on firm letterhead~That design was not in use yet.;Transfers to Saul's account;Recording of the client reading the letter^Howard=Wants the client back.;Kim=Knows how he works.^A letterhead with a new logo not yet official.;Fees billed at three times a fair rate.;A recording of her reading slowly and agreeing.^Saul visits an elderly client/The power of attorney is signed/Fees are drawn regularly/Her savings drain away/Howard files a complaint^She says she cannot understand why her savings are gone. Our firm's name is at stake too.^I was there. She understood the power of attorney; the fee schedule was not read out. I did not stop him.
103^The Spotted Coat^Cruella^Stealing the neighbour's puppies.^She ordered the theft even though her coat is synthetic.^An eccentric fashion designer.^My coat is synthetic, darling. You are judging my taste, not the evidence.^Fur on the coat~It is synthetic.;A car in the alley;Purchase receipts^Roger=Wants his dogs safe.;Jasper=Afraid of being sacked.^Factory fibres, not animal fur.;A car with a custom plate parked behind the house.;Receipts in her name for hiring sacks and cages.^Cruella is obsessed with spots/She offers to buy the neighbour's puppies/The offer is refused/Her men are sent at night/The puppies vanish^That car was there all night, and by morning the puppies were gone. She had said she would get them anyway.^The lady gave the address and the pay. We only hauled. She said it was just a loan.
111^The Last Honey Pot^Winnie the Pooh^Eating a neighbour's store of honey.^Pooh came a day early and ate the honey while the house was empty.^A bear devoted to honey.^My tummy was rumbling. I thought... calling early was polite.^Yellow fluff at the window~From a pillow on the washing line.;Sticky prints to Pooh's house;A tea invitation^Rabbit=His winter store is gone.;Piglet=A friend who cannot bear it.^Found on the sill, light and smelling of laundry soap.;Honey prints run from the cupboard to Pooh's door.;The card says Friday, but the honey vanished on Thursday.^Rabbit stores honey for winter/He invites Pooh for Friday/On Thursday Rabbit goes gardening/Pooh passes while the house is empty/The pots are found empty^The pot was full when I left on Thursday noon. It was my food until spring.^I did see the invitation. Pooh said he could hardly wait for tomorrow.
112^The Vanishing Cake^Patrick Star^Eating a neighbour's birthday cake.^Gary the snail ate the cake.^An innocent starfish.^If I had eaten it, I would remember the taste. Well, I usually remember.^Cream on Patrick's face~Shaving cream, not cake cream.;An empty plate on the table;A snail trail to the plate^SpongeBob=Spent all night on the cake.;Sandy=Stands by the evidence.^White blobs on his cheeks smelling of menthol, not vanilla.;A serving plate with crumbs and slime on the rim.;A shiny slime trail from the table to Gary's bed.^The cake is decorated in the morning/Patrick arrives with shaving cream/SpongeBob steps into the kitchen/The plate is found empty/Patrick is accused^I left the cake for a moment. When I came back Patrick was by the table with a white face.^Patrick was shaving a starfish with no beard. I lent him the mirror myself.
113^Cheese on the Branch^The Fox^Tricking the Crow out of her cheese.^The praise was prepared on purpose so she would open her beak.^The forest's master flatterer.^Praise is no crime. She opened her own beak.^Black feathers in the Fox's den~Shed last season.;Cheese on his muzzle;A note of praise as payment for art^The Crow=Ashamed to be fooled.;The Civet=Shares food with the Fox.^A few dull, dusty black feathers.;Crumbs matching the cheese the Crow had that morning.;A leaf noting that praise would be exchanged for cheese.^The Crow perches with her cheese/The Fox rehearses his praise/He praises her voice/The Crow sings/The cheese falls and is snatched^He said my voice was the finest in the forest. No one had ever praised me. That was my chicks' food.^He wrote that note in the evening, after the cheese was gone. To be fair, he said.
114^The Suspicious Full Marks^Nobita^Cheating in a test.^Nobita really studied; the paper was just a shopping list.^A lazy boy who is trying.^This time I really studied! Why does no one believe me when I succeed?^A slip under the desk~A shopping list for his mother.;A sudden perfect score;A practice book full of scribbles^The Teacher=Finds the rise hard to believe.;Shizuka=His study partner.^A crumpled paper whose writing no one has checked.;A test scoring one hundred, far from usual.;Practice scribbles up to the last page.^Nobita often scores zero/He studies all night/The test is handed back/He has full marks/A slip of paper is found under his desk^He usually gets zero, then suddenly one hundred with a paper under his desk. What was I to think?^His book is full of scribbles. He phoned me till late asking about the questions.
115^The Vow by the Lake^Toba^Breaking his vow and insulting his child's origins.^Toba knew his vow, yet insulted the child to his face.^A farmer married to a woman born of a fish.^I was only angry for a moment. A whole day in the field without food.^Fish scales in the kitchen~From bought fish.;The child's lunch, eaten up;A written promise to his wife^Toba's Wife=Her trust was betrayed.;Neighbour=Pities the tired farmer.^Dried scales on the board from a market fish.;An empty food wrapping that Samosir was meant to take to the field.;The vow made before marriage: her origins must never be spoken.^Toba vows never to mention his wife's origins/Samosir is born/Samosir is sent with the food/He eats it on the way/Toba shouts and names that origin^He called our child the offspring of a fish. The boy heard it and ran off crying.^He had been starving since morning, yes, but I heard the shout clearly.
116^The Ruined Palace Garden^Lutung Kasarung^Wrecking the palace garden at night.^Wild boar got in through a gate opened on purpose by Purbararang's servant.^A magical ape dear to Purbasari.^I plant, I do not uproot. Ask who holds the gate key.^Black fur on the fence~Lutung plays there every day.;Uprooted plants;Boar hoofprints^Purbararang=Wants Lutung removed from her sister's side.;Purbasari=Loyal to her friend.^A tuft of fur on the bamboo, damp for days.;Cassava torn up with the soil rooted over.;A line of cloven prints coming in through the open gate.^Purbasari is exiled to the forest and falls ill/Lutung keeps watch at her hut/Someone removes the bar of the palace gate/The garden is ruined overnight/Lutung is blamed^Who else prowls at night? That black ape is always near the garden. My sister keeps him.^He watched over the hut until dawn. I lay awake with fever and saw him, though my sight was blurred.
117^The Missing Holocron^Anakin Skywalker^Stealing a secret holocron from the Jedi archive.^Anakin forged the loan permit to cover the theft.^An impatient young Jedi.^The Council never trusted me. There is a life I want to save.^A brown robe on the archive camera~All Jedi wear the same robe.;The holocron in Anakin's toolbox;Archive loan permit^Jocasta Nu=Her archive was breached.;Padmé=Trusts him completely.^Night footage, the face hidden by a hood.;The holocron tucked among Anakin's tools.;A loan permit bearing a master's signature.^Secret holocrons are kept in the restricted archive/The Council refuses Anakin access/A hooded figure is filmed entering at night/The holocron shelf is found empty/It turns up in Anakin's toolbox^That brown robe came in late at night. The permit shown afterwards is not on my list.^He showed me his permit. I believed him and did not check the signature.
118^The Vanished Heirloom Sword^Heiji Hattori^Stealing an heirloom sword from a collector's house.^The collector hid the sword himself to claim the insurance.^A high school detective from Osaka.^A detective called a thief! I asked about the lock precisely because it was weak.^A kendo glove on the floor~Not Heiji's size.;An open sword cabinet;Train tickets and a station photo^The Collector=After the insurance money.;Kazuha=His childhood friend.^An unnamed glove near the cabinet.;A cabinet opened with no sign of forcing.;Time-stamped tickets and photo from the station.^The sword is insured for a high sum/Heiji comes to see it by day/The collector locks the house/That night the cabinet is found open/An insurance claim is filed at once^That boy held my sword a long time and asked about the lock. His glove was left behind.^We were at the station that night; there are tickets and photos. But that evening he did say he wanted to go back.
119^The Bombed Bridge^Green Goblin^Blowing up a city bridge at rush hour.^He planned the blast to bring down business rivals.^A businessman behind a goblin mask.^My other self did it. I woke with my hands already smelling of gunpowder.^Photo of a glider's shadow~From last year's exhibition.;Remains of a pumpkin bomb;Weapons test permit^Spider-Man=Saved victims at the scene.;Harry=Defending his father.^A blurred image of a green figure in the evening sky.;Bomb fragments with an Oscorp warehouse serial number.;A test permit valid only in the desert, not in the city.^Osborn is ousted by the board/Test equipment goes missing from the warehouse/The glider appears over the bridge at rush hour/An explosion follows/Dozens are hurt^He laughed, named his rival and pressed the button. There was a school bus behind me.^Father came home dazed. I want to believe he remembers nothing. But that week he locked his study.
120^The Fallen Tower^Superman^Bringing down a building in a fight.^Luthor's hired bomb felled the pillar; Superman was holding up the collapse.^A hero from Krypton.^I came to hold it up. Even so, not everyone got out, and that stays with me.^Photo of a cape in the rubble~Taken while he was propping up the building.;Cracks in the main pillar;Report of a bomb in the foundations^Lex Luthor=Wants the hero hated.;Lois Lane=Close to the accused.^A red cape seen among the fallen beams.;A split pillar with steel fibres thrown outward.;Explosive soot found in the basement.^Luthor vows to prove Superman dangerous/A boom sounds from the foundations/Superman arrives/The fight spreads to the upper floors/The tower partly collapses^He went through the wall and my whole tower came down. Who sends a god the bill?^I recorded the boom at 09.12. Superman appeared at 09.14. Whether I am his girlfriend or not, the time stays.
121^Children on Deck^Captain Hook^Kidnapping children and threatening to drown them.^The invitation was a trap to lure Peter Pan.^A pirate captain with a hook.^They were my guests. That boy cost me my hand, not them.^A hook at the bedroom window~It is a curtain hanger.;Ropes and a plank on deck;An invitation to a ship party^Wendy=Held captive on the ship.;Smee=Loyal to his captain.^A small metal hook caught on the window frame.;A plank jutting over the sea and knot marks on the mast.;A gold-ink invitation with no time to go home.^Hook holds a grudge against Peter Pan/An invitation is left in the children's room/The children board the ship/The ship sails/Peter Pan comes to the rescue^We were offered a party. Once aboard we were tied up and the anchor raised. My brother was made to stand on the plank.^I wrote the invitation. The captain said just add the word cake. I did not dare ask.
122^The Endless Winter^Elsa^Deliberately freezing the kingdom to torment her people.^Her magic broke loose from panic, not intent, and she left to protect them.^A young queen with power over ice.^I never wanted to hurt anyone. I left so you would be safe.^Ice marks in the food store~Blocks from the cold store.;Snow covering the whole land;Elsa's note choosing exile^Duke of Weselton=Wants to control Arendelle's trade.;Anna=Her sister.^Jagged ice blocks stamped by the cold store.;The whole harbour frozen since coronation night.;A short note: she has gone to the mountain so no one gets hurt.^Elsa is taught from childhood to hide her magic/The coronation takes place/Her glove comes off/Elsa flees to the mountain/The land lies under snow and people freeze^In front of the guests, ice shot from her hands towards us.^Her glove was pulled off, by me. She panicked, then ran away crying.
123^The Hundred Year Debt^Davy Jones^Trapping sailors in bondage of the soul.^The signatures were taken as the sailors were drowning, under threat.^A tentacled lord of the sea.^Without me they were fish food. I gave them life.^Moss on a fake contract~That contract is a trader's copy.;A list of crew who cannot go home;The sailors' voluntary signatures^Will Turner=His father is enslaved.;Bootstrap=Fears the captain's punishment.^A mossy sheet with a misspelled seal.;A list of names, some signed with shaking hands.;A record of enslaved crew with the dates they were wrecked.^A ship is battered by storm/Davy Jones appears as it lists/The sailors are handed a contract/They sign/Their souls are bound to his ship^My father was promised a hundred years of life, not a hundred years of chains.^The water was up to my chest when he held out the pen. I signed. You call that choosing?
124^Three Bloody Wishes^The Genie of the Lamp^Sinking the royal fleet by magic.^The Vizier held the lamp and forced the Genie with a binding command.^A genie who longs for freedom.^I am bound to whoever holds the lamp. I heard them drowning and could not stop.^Blue smoke in the harbour~From a ship's flare.;A fleet sunk in one night;The lamp that changed hands^The Vizier=Hiding his own wish.;Aladdin=His friend.^Traces of bluish smoke on the pier posts.;Dozens of ships lost with no storm on record.;A palace guard's note of the lamp being carried to the Vizier's room.^Aladdin keeps the lamp in his room/The lamp is stolen/The Vizier gives an order from a tower/The royal fleet sinks in one night/The Genie is arrested as the culprit^That blue creature raised the waves. I only watched from the tower, at midnight, by chance.^The lamp was gone from my room. The Genie cannot refuse whoever holds it. I have ordered him about at whim myself.
125^The Underworld King^Kingpin^Running extortion and bribery across the city.^The clean reports were a front; the coded ledger matches his accounts.^A crime lord in a white suit.^I love this city. I built it while others only complained.^Photo of a handshake at a party~An open charity event.;A coded ledger of payments;Clean tax returns^Daredevil=Saw the victims fall.;Wesley=His right hand man.^Fisk greets an official at a televised charity event.;A coded book with dates, shops and sums paid.;Tidy annual reports drawn up by his own accountant.^Shops are forced to pay protection/Fisk poses as a benefactor of city renewal/Witnesses are threatened/The coded ledger is seized/The codes are matched to his accounts^Three witnesses fell silent after I named them. The money always passed through the same man.^I kept his schedule, not his books. I do not know that code. My family lives on his salary.
126^The Fugitive from Azkaban^Sirius Black^Betraying his friends and killing bystanders in an explosion.^Peter Pettigrew was the traitor; he blew up the street and fled as a rat.^A prisoner jailed without a fair trial.^I never betrayed James. My one mistake was telling him to choose someone else.^A wand at the scene~Its last spell was never checked.;A wrecked street and victims;A rat missing a toe^Minister of Magic=Wants the case closed fast.;Lupin=His old friend.^A broken wand in the road, its last spell untested.;A crater in the street and victims who could not flee.;A rat short of one toe that turns up years later.^The Potters go into hiding/The secret keeper is changed in secret/James and Lily are betrayed/Sirius hunts Peter/The street explodes and Peter vanishes^The report on my desk was clear: he laughed, so he did it. A trial? It was wartime.^We thought Sirius was the secret keeper. I was his friend, and even I believed him guilty.
127^Blood in the Leaf Village^Orochimaru^Masterminding the assault on Konoha and killing its leader.^He killed Suna's leader, took his place, then used a false alliance to attack.^A rogue ninja who studies forbidden arts.^This village has long been rotten. I only pushed the door.^Snake skin at the gate~From an ordinary forest snake.;The allied leader's robe in his hideout;The official alliance treaty^Sasuke=His body is coveted.;Kabuto=His devoted follower.^Snake scales at the east gate, of a local kind.;The Kazekage's robe and hat stored in his secret room.;An alliance text under Suna's seal, signed after its leader vanished.^Orochimaru is driven from Konoha for his experiments/A discontented Suna is invited to ally/A joint exam is held/A figure in a leader's robe sits beside the Hokage/Konoha is attacked^The man under the robe revealed himself. By then the assault had begun.^The invitation was official. Who wore the robe, I was not asked... and it was safer not to know.
128^The Village of Ashes^Prince Zuko^Burning a village as a commander of the occupying army.^Zhao burned the village wearing stolen armour while Zuko was at sea.^A scarred exiled prince.^I have done much wrong. I once hunted people to win my father's approval. But not this.^The prince's crest on armour~The armour was stolen by another soldier.;The burnt ruins of the village;Banishment letter and ship's log^Commander Zhao=Covering up what he did.;Iroh=His uncle.^A plate bearing the prince's crest left in a barn.;Houses and barns burned, villagers fled.;A ship's log stamped by a southern port on the date of the fire.^Zuko is banished by his father/His ceremonial armour is left in storage/The village refuses to pay tribute/Troops in the prince's armour come at night/The village burns^We saw the prince's crest behind the flames. His face was hidden by a helmet.^My nephew was on deck having tea with me, complaining. I am his uncle, so doubt me, but check the ship's log.`
  .split('\n')
  .forEach((row) => {
    const [n, judul, terdakwa, dakwaan, twist, profil, pembelaan, ev, wit, det, time, a, b] = row.split('^');
    const k = window.KASUS[n], id = k.id;
    const bukti = ev.split(';').map((x, i) => [x.split('~')[0], id.bukti[i][1], x.split('~')[1] || '']);
    const umum = { 'kejadian itu': 'the incident', 'peran terdakwa': 'the role of the accused' };
    const saksi = wit.split(';').map((x, i) => {
      const [nama, motif] = x.split('='), s = id.saksi[i];
      const j = id.bukti.findIndex((e) => e[0].toLowerCase() == s[3]);
      const tentang = j < 0 ? umum[s[3]] || 'the events' : bukti[j][0].toLowerCase();
      return [nama, s[2] ? 'Defence witness' : 'Prosecution witness', s[2], tentang, motif];
    });
    k.en = {
      judul, terdakwa, dakwaan, twist, profil, bukti, saksi, pembelaan,
      pasal: dakwaan,
      kronologi: time.split('/').map((x) => x + '.'),
      keterangan: [a, b],
      uraianBukti: det.split(';'),
    };
  });

// Sinkronkan judul dan dakwaan Kira dengan versi Indonesia yang dipertegas
Object.assign(window.KASUS[29].en, {
  judul: 'The People of the World v. Kira',
  dakwaan: 'Executing thousands without trial in order to rule the world.',
  pasal: 'Crimes against humanity',
});

// Nama kantor untuk mode Inggris
[
  ['Beika Village Prosecutor’s Post', 'Poirot Market Branch Prosecutor’s Office', 'Albuquerque Branch Prosecutor’s Office', 'Kurain District Prosecutor’s Office', 'Gotham Special Crimes Unit', 'Pearson Hardman High Prosecutor’s Office', 'Wammy Task Force', 'St. Mary Mead Attorney General’s Office', 'Anti-Kira Special Prosecutors', 'Baker Street International Tribunal'],
  ['Beika Legal Aid', 'Café Poirot Legal Clinic', 'Wexler-McGill', 'Wright Anything Agency', 'Gotham City Hall Advocates', 'Pearson Specter Litt', 'Wammy’s House', 'Marple Law Partners', 'Yagami Law Firm', '221B Baker Street Partners'],
].forEach((daftar, sisi) => daftar.forEach((nama, i) => (KANTOR[sisi][i][1] = nama)));
