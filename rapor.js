// Rapor level + testimoni klien. Dimuat setelah skrip utama.
(() => {
  // Suara khas tiap klien (jalur pengacara)
  const SUARA = Object.fromEntries(
    `Si Kancil=Akalku banyak, tapi kali ini akalmu lebih jitu.
Genta=Aku akhirnya berani bicara tanpa gemetar.
Tom=Bahkan tikus itu tak bisa membantahmu.
Squidward=Lumayan. Hampir seindah permainan klarinetku.
Goldilocks=Pembelaanmu pas: tidak terlalu keras, tidak terlalu lembek.
Monkey D. Luffy=Kamu hebat! Gabung kruku, nanti kita makan daging!
Mbah Penunggu Tikungan=Besok lewat tikunganku, kamu tak akan kuganggu.
Doraemon=Tanpa alat dari kantong pun kamu bisa. Aku kagum.
Mr. Bean=Hmm! (mengacungkan jempol, lalu memeluk boneka beruangnya)
Profesor Snape=Cukup memadai. Jangan minta pujian lebih.
Patrick Star=Aku tidak paham sidangnya, tapi aku suka kamu!
Si Kabayan=Saya mah tadinya mau tidur saja, untung kamu rajin.
Pinocchio=Hidungku tidak bertambah panjang saat bilang: terima kasih.
Knave of Hearts=Kepalaku masih di leher. Itu sudah luar biasa.
Mr. Krabs=Hasilnya bagus. Sekarang, soal diskon ongkos pengacara...
Anya Forger=Anya tahu kamu tadi deg-degan. Tapi kamu keren!
Rose=Kamu mau mendengar ceritaku sampai selesai.
Shinchan=Om pengacara boleh deh, hampir sekeren Pahlawan Bertopeng.
Santa Claus=Namamu resmi masuk daftar anak baik.
Woody=Kamu tidak meninggalkan teman. Itu yang penting, partner.
Bawang Merah=Aku belajar: didengar adil bukan berarti selalu benar.
Nobita=Huaaa, kukira tamat riwayatku. Makasih!
Sangkuriang=Membuat perahu semalam lebih mudah daripada dudukku di sidang.
Yuyu Kangkang=Jasamu kubayar. Menyeberang gratis seumur hidup.
Jack=Kacang ajaibku tak sehebat argumenmu.
Aladdin=Tiga permintaan pun belum tentu dapat pembela sepertimu.
Lady Tremaine=Sikapmu pantas. Putri-putriku harus belajar darimu.
Jaka Tarub=Kali ini aku memilih jujur, tidak menyembunyikan apa pun.
Dewi Galuh=Akhirnya ada yang melihat sisiku.
Malin Kundang=Kamu membelaku. Sekarang aku harus pulang menemui Ibu.
Louis Litt=Kamu sudah di-Litt up! Itu pujian tertinggiku.
Saul Goodman=Gayamu oke. Kalau butuh kartu nama, telepon aku.
Lutung Kasarung=Kamu menilai perbuatanku, bukan rupaku.
Arsène Lupin=Satu hal tak bisa kucuri: ketelitianmu.
Kaito Kid=Pertunjukan yang rapi. Bahkan aku ikut bertepuk tangan.
Catwoman=Kukira aku harus mencakar sendiri. Ternyata tidak.
Robin Hood=Kamu membela tanpa menghitung isi kantongku.
Morgiana=Aku tak pandai bicara. Terima kasih sudah bicara untukku.
Tanjiro=Aku mencium ketulusanmu sejak sidang dibuka.
Zoro=Lumayan. Kamu tidak tersesat di tengah argumen.
Harvey Specter=Aku biasanya membela diri sendiri. Kali ini tidak rugi.
Willy Wonka=Argumenmu manis, renyah, dan tidak meleleh.
Donal Bebek=Kwek! Akhirnya hari sialku libur.
Heiji Hattori=Analisismu tajam. Boleh juga diadu denganku.
Batman=Kamu memeriksa bukti dengan benar. Gotham butuh itu.
Spider-Man=Kamu juga paham soal tanggung jawab besar.
Hulk=Hulk tidak marah. Hulk senang.
Riddler=Teka-teki: siapa pembelaku? Jawabnya, orang yang teliti.
Cruella=Sayang, seleramu biasa, tapi argumenmu mewah.
Irene Adler=Jarang ada yang membuatku terkesan. Catat hari ini.
Gojo Satoru=Santai saja, aku tahu kamu bakal bisa. Hampir tahu.
Vegeta=Jangan besar kepala. Kamu hanya... cukup kuat.
Penyihir Oz=Tanpa tirai dan asap, kamu tetap meyakinkan.
Peter Pan=Seru! Hampir seperti melawan bajak laut.
Superman=Kamu percaya pada kebenaran sampai akhir.
Buto Ijo=Aku yang besar, tapi nyalimu lebih besar.
Roro Jonggrang=Seribu candi pun kalah rapi dari berkasmu.
Purbararang=Harus kuakui, kerjamu tak bercela di mataku.
Ratu Jahat=Cermin bilang kamu pembela terbaik. Untuk hari ini.
Maleficent=Kamu tidak takut pada tandukku. Menarik.
Mulan=Kamu berjuang dengan jujur dan berani.
Beast=Kamu melihat lebih dalam dari taringku.
Mother Gothel=Manis sekali kamu. Ibu tahu kamu berbakat.
Ursula=Kontrak kita lunas, dan suaramu tetap milikmu.
Dokter P. Sherman=Setenang cabut gigi dengan bius yang pas.
Elsa=Aku sempat beku karena cemas. Kamu mencairkannya.
Loki=Aku menyusun tiga rencana cadangan. Tak satu pun terpakai.
Shrek=Kamu tidak lari melihat ogre. Itu awal yang bagus.
Sinbad=Tujuh pelayaran, baru kali ini sidang setegang itu.
Sun Wukong=Tongkatku kalah gesit dari lidahmu.
Kepala Pelayan Istana=Pelayanan hukum Anda rapi sampai ke lipatan serbet.
Rumpelstiltskin=Kesepakatan yang bagus. Jerami pun jadi emas.
Ratu Salju=Bahkan hatiku yang dingin mengakui usahamu.
Black Widow=Kamu membaca ruangan sebaik mata-mata.
Jack Sparrow=Ingatlah hari ini sebagai hari Kapten berterima kasih.
Mike Ross=Kuhafal tiap kalimatmu. Yang bagus banyak.
Jin Lampu=Tanpa digosok pun kamu mengabulkan harapanku.
Presiden Wiratama=Kinerja Anda layak diumumkan dalam pidato kenegaraan.
Kepala Badan Gizi Darmo=Pembelaan Anda bergizi seimbang.
John Hammond=Tak ada biaya yang disayangkan untuk pembela sepertimu.
Henry Waternoose=Profesional sekali. Pabrikku butuh orang setenang kamu.
Peniup Seruling=Kali ini bayaranmu kulunasi tepat waktu.
Calon Arang=Amarahku reda. Kamu mau mendengar.
Perkumpulan Bertopeng=Kami sepakat, di balik topeng: kamu andal.
Joker=Ha! Kamu serius sekali. Anehnya, berhasil.
Hanuman=Kesetiaanmu pada fakta patut dihormati.
Count Dracula=Kamu boleh pulang sebelum fajar. Dengan selamat.
Sirius Black=Akhirnya ada yang memeriksa sebelum menghakimi.
Big Brother=Kinerja Anda telah diamati. Dan disetujui.
Lord Voldemort=Kau berani menyebut namaku dan tetap bekerja.
Lex Luthor=Saya jarang membayar lebih. Pertimbangkan ini pujian.
Hans=Anda tulus. Saya hampir lupa rasanya.
Scar=Kamu dikelilingi orang biasa, tapi kamu tidak.
Tony Stark=Bagus. Aku sudah hitung, kamu di atas rata-rata.
Cersei Lannister=Seorang Lannister mengingat jasa.
Makhluk Frankenstein=Kamu memanggilku dengan hormat. Itu baru bagiku.
Thanos=Seimbang. Sebagaimana mestinya.
Darth Vader=Keyakinanku pada kemampuanmu tidak terganggu.
Pangeran Zuko=Kehormatanku... terima kasih sudah menjaganya.
Eren Yeager=Kamu terus maju walau temboknya tinggi.
Itachi Uchiha=Kamu melihat kebenaran di balik ilusi.
Marsekal Varro Kesh (fiktif)=Laporan diterima. Disiplin Anda tercatat.
Klan Yamazaki=Klan kami membungkuk atas kerja keras Anda.
Megatron=Untuk makhluk organik, kamu efisien.
Albert Wesker=Sesuai perhitunganku. Nyaris.
Rahwana=Sepuluh kepalaku sepakat: kamu cerdik.
Lelouch=Langkahmu seperti pemain catur yang sabar.
Magneto=Kamu tidak memihak prasangka. Itu langka.
Pain=Kamu mendengar luka tanpa membenarkan segalanya.
Silver Surfer=Di antara bintang, jarang kutemui keteguhan begini.`
      .split('\n')
      .map((x) => x.split('=')),
  );

  // Gaya bicara klien: tiap gaya punya pembuka (kurang, cukup, hebat) dan penutup, [id, en]
  const GAYA = [
    {
      // formal
      k: [
        'Dengan hormat, hasil ini belum memenuhi harapan saya.|With respect, this result fell short of my hopes.',
        'Saya kecewa, namun menghargai upaya Anda.|I am disappointed, yet I value your effort.',
      ],
      c: [
        'Hasilnya dapat saya terima.|I find the result acceptable.',
        'Anda telah menjalankan tugas dengan layak.|You performed your duty adequately.',
      ],
      h: [
        'Atas nama pribadi, saya sampaikan penghargaan setinggi-tingginya.|Please accept my highest appreciation.',
        'Kinerja Anda patut menjadi teladan.|Your work sets an example.',
      ],
      t: [
        'Hormat saya.|Yours faithfully.',
        'Sukses selalu untuk karier Anda.|I wish your career continued success.',
      ],
    },
    {
      // santai
      k: ['Waduh, apes banget hari ini.|Oof, rough day.', 'Yah, belum rezeki kita.|Well, not our day.'],
      c: ['Lumayan lah, aman!|Not bad, we are good!', 'Deg-degan, tapi beres juga.|Sweaty palms, but done.'],
      h: ['Gila, keren banget!|Wow, that was awesome!', 'Mantap jiwa, juara!|Absolute champion!'],
      t: [
        'Kapan-kapan ngopi, ya.|Coffee sometime, yeah?',
        'Santuy, nanti saya rekomendasikan.|No worries, I will spread the word.',
      ],
    },
    {
      // dramatis
      k: [
        'Langit serasa runtuh di ruang sidang itu.|The sky fell inside that courtroom.',
        'Air mata ini belum bisa berhenti.|These tears will not stop.',
      ],
      c: [
        'Nyaris saja nasib saya berkata lain!|Fate almost went the other way!',
        'Jantung saya berhenti, lalu berdetak lagi.|My heart stopped, then started again.',
      ],
      h: [
        'Inilah kemenangan yang akan diceritakan turun-temurun!|They will tell of this victory for generations!',
        'Sungguh, saat palu diketuk, saya terlahir kembali.|When the gavel fell, I was reborn.',
      ],
      t: [
        'Takkan saya lupakan, seumur hidup.|I shall never forget, as long as I live.',
        'Tirai sidang boleh turun, rasa syukur saya tidak.|The curtain falls, my gratitude does not.',
      ],
    },
    {
      // puitis
      k: [
        'Hujan turun sebelum kita sempat berteduh.|The rain came before we found shelter.',
        'Perahu kita belum sampai tepian.|Our boat has not reached shore.',
      ],
      c: [
        'Kapal bocor pun bisa berlabuh.|Even a leaking ship can dock.',
        'Fajar tipis, tetapi tetap fajar.|A faint dawn is still a dawn.',
      ],
      h: [
        'Keadilan mekar seperti bunga pagi.|Justice bloomed like a morning flower.',
        'Kata-kata Anda setajam dan sejernih embun.|Your words were as clear as dew.',
      ],
      t: [
        'Sampai jumpa di musim yang lebih baik.|Until a kinder season.',
        'Semoga langkahmu selalu terang.|May your path stay bright.',
      ],
    },
  ];
  const TAMBAH = [
    [
      [
        'Perkenankan saya jujur: saya berharap lebih.|Allow me to be candid: I hoped for more.',
        'Perkara ini layak ditinjau kembali.|This matter deserves a second look.',
      ],
      [
        'Hasil yang wajar, dan saya menerimanya.|A reasonable outcome, and I accept it.',
        'Terima kasih, urusan ini selesai dengan patut.|Thank you, the matter is properly closed.',
      ],
      [
        'Saya sungguh terkesan dengan ketelitian Anda.|I am truly impressed by your rigour.',
        'Belum pernah saya diwakili secermat ini.|Never have I been represented so carefully.',
      ],
      [
        'Semoga kita berjumpa dalam suasana yang lebih ringan.|May we meet under lighter circumstances.',
        'Surat rekomendasi saya akan menyusul.|My letter of recommendation will follow.',
      ],
    ],
    [
      [
        'Aduh, kok bisa begini sih?|Ugh, how did this happen?',
        'Ya sudah, tarik napas dulu.|Okay, deep breath first.',
      ],
      [
        'Oke juga, saya bisa tidur nyenyak.|Pretty good, I can sleep tonight.',
        'Nggak mulus, tapi sampai juga.|Not smooth, but we got there.',
      ],
      [
        'Sumpah, tadi itu seru parah!|Seriously, that was wild!',
        'Kelas! Saya sampai mau tepuk tangan.|Classy! I nearly applauded.',
      ],
      [
        'Traktiran menyusul, janji.|Lunch is on me, promise.',
        'Nomor Anda saya simpan, ya.|I am saving your number.',
      ],
    ],
    [
      [
        'Nama saya kini tinggal bisik-bisik di pasar!|My name is now a whisper in the market!',
        'Oh, betapa getirnya ketukan palu itu!|Oh, how bitter that gavel sounded!',
      ],
      [
        'Saya sudah menulis surat perpisahan, lalu batal!|I had drafted my farewell, then tore it up!',
        'Di tepi jurang, kita masih berdiri!|On the very edge, we still stand!',
      ],
      [
        'Bangunkan patung! Pahat nama Anda!|Raise a statue! Carve your name!',
        'Seluruh ruangan bergetar, dan saya pun menangis!|The whole room shook, and I wept!',
      ],
      [
        'Kisah ini akan saya ceritakan sambil berdiri di kursi.|I will retell this standing on a chair.',
        'Sekarang izinkan saya pingsan dengan bahagia.|Now allow me to faint happily.',
      ],
    ],
    [
      [
        'Daun gugur, tetapi pohonnya belum mati.|Leaves fell, but the tree still lives.',
        'Lentera kita redup sebelum sampai rumah.|Our lantern dimmed before we got home.',
      ],
      [
        'Jalan berbatu tetap membawa pulang.|A stony road still leads home.',
        'Ombaknya tinggi, layarnya masih utuh.|The waves rose, the sail held.',
      ],
      [
        'Kebenaran terbit, dan Anda yang membuka jendelanya.|Truth rose, and you opened the window.',
        'Seperti sungai jernih, argumen Anda menemukan muara.|Like a clear river, your argument found the sea.',
      ],
      [
        'Biar angin membawa kabar baik tentangmu.|Let the wind carry good word of you.',
        'Kusimpan hari ini seperti daun di dalam buku.|I will keep today like a pressed leaf.',
      ],
    ],
  ];
  GAYA.forEach((g, i) => ['k', 'c', 'h', 't'].forEach((x, j) => g[x].push(...TAMBAH[i][j])));
  const UCAP_KERJA = {
    dua: [
      'Dua keberatan atau lebih diterima, lawan sampai kehabisan napas.|With multiple objections sustained, the other side ran out of breath.',
      'Keberatan Anda jitu berkali-kali.|Your objections hit again and again.',
      'Setiap cacat lawan Anda tangkap.|You caught their flaws.',
    ],
    satu: [
      'Satu keberatan Anda diterima dan itu mengubah suasana.|One sustained objection changed the mood.',
      'Momen keberatan itu paling saya ingat.|That objection is what I remember most.',
      'Satu celah Anda bongkar; cari satu lagi lain kali.|You exposed one gap; find another next time.',
    ],
    nol: [
      'Lain kali, jangan ragu berseru keberatan.|Next time, do not hesitate to object.',
      'Saya menunggu Anda menyela, tetapi belum terjadi.|I kept waiting for you to cut in.',
      'Cermati cacat di ucapan lawan.|Watch for flaws in what they say.',
    ],
  };
  Object.entries({
    dua: [
      'Lawan belum selesai bicara, Anda sudah menemukan lubangnya.|You found the holes before they finished talking.',
      'Keberatan demi keberatan, tembok mereka runtuh.|Objection by objection, their wall fell.',
      'Telinga Anda tajam sekali hari ini.|Your ears were very sharp today.',
    ],
    satu: [
      'Sekali menyela, tetapi tepat sasaran.|You cut in once, right on target.',
      'Keberatan itu membuat lawan terdiam.|That objection silenced them.',
      'Satu pukulan telak, saya mencatatnya.|One clean hit, and I noted it.',
    ],
    nol: [
      'Lawan bicara terlalu leluasa tadi.|They spoke far too freely.',
      'Diam itu emas, kecuali saat ada celah.|Silence is golden, except when there is a gap.',
      'Coba cocokkan ucapan mereka dengan berkas.|Try checking their words against the file.',
    ],
  }).forEach(([k, v]) => UCAP_KERJA[k].push(...v));
  const pilih = (a, n) => a[n % a.length];
  const bhs = (x) => String(x).split('|')[S.lang == 'en' ? 1 : 0];
  const NILAI = (c) =>
    c.ok === undefined ? c.b * 20 : Math.round(c.b * 12 + c.cred * 0.25 + Math.min(c.ok, 2) * 7.5);
  const HURUF = (n) => (n >= 85 ? 'A' : n >= 70 ? 'B' : n >= 55 ? 'C' : 'D');
  const BINTANG = (b) => '★'.repeat(b) + '☆'.repeat(5 - b);
  const stat = (s, ci) => ({ b: karier(s)[ci] || 0, ...(((S.rapor || {})[s] || {})[ci] || {}) });

  function testimoni(s, ci, c) {
    const k = KASUS[ci][S.lang],
      w = k.saksi.find((x) => x[2] == 0) || k.saksi[0];
    const nama = s ? k.terdakwa : w[0],
      n = ci + (c.n || 0),
      G = GAYA[s && S.lang == 'id' && SUARA[nama] && ci % 4 == 0 ? 1 : ci % 4];
    const t = [bhs(pilih(c.b < 2 ? G.k : c.b < 4 ? G.c : G.h, n))];
    if (!s)
      t.push(
        pilih(
          [
            T(
              `I testified about ${w[3]}, and you pursued ${k.terdakwa} on it.`,
              `Saya bersaksi soal ${w[3]}, dan Anda mengejar ${k.terdakwa} soal itu.`,
            ),
            T(`My account of ${w[3]} was in your hands.`, `Cerita saya soal ${w[3]} ada di tangan Anda.`),
            T(
              `Facing ${k.terdakwa} was not easy for me.`,
              `Berhadapan dengan ${k.terdakwa} tidak mudah bagi saya.`,
            ),
            T(
              `Thank you for asking me about ${w[3]} carefully.`,
              `Terima kasih sudah cermat bertanya soal ${w[3]}.`,
            ),
            T(
              `I still think about the day I had to face ${k.terdakwa}.`,
              `Saya masih teringat hari saat harus menghadapi ${k.terdakwa}.`,
            ),
            T(
              `People finally listened when I spoke of ${w[3]}.`,
              `Akhirnya orang mendengar saat saya bicara soal ${w[3]}.`,
            ),
          ],
          n,
        ),
      );
    if (c.ok !== undefined) {
      t.push(bhs(pilih(UCAP_KERJA[c.ok > 1 ? 'dua' : c.ok ? 'satu' : 'nol'], n)));
      if (c.cred < 80)
        t.push(
          pilih(
            [
              T('Please guard your credibility.', 'Tolong jaga kredibilitas Anda.'),
              T('A few risky steps made me nervous.', 'Beberapa langkah nekat membuat saya waswas.'),
              T('The judges frowned more than once.', 'Hakim sempat mengernyit lebih dari sekali.'),
              T('Fewer gambles next time, please.', 'Lain kali kurangi untung-untungan, ya.'),
            ],
            n,
          ),
        );
    }
    if (s && S.lang == 'id' && SUARA[nama] && c.b) t.push(SUARA[nama]);
    t.push(bhs(pilih(G.t, n >> 1)));
    return { nama, peran: s ? T('defendant', 'terdakwa') : w[1], teks: t.join(' ') };
  }

  // Penggambar umum: kop, huruf nilai, ringkasan, lalu kartu-kartu
  function lukis(judul, sub, nilai, ringkas, cards) {
    const W = 1080,
      P = 60,
      cv = document.createElement('canvas'),
      g = cv.getContext('2d');
    const tulis = (t, x, y, px, col, b) => {
      g.font = `${b ? 'bold ' : ''}${px}px Georgia, serif`;
      g.fillStyle = col;
      g.fillText(t, x, y, W - x - P);
    };
    const bungkus = (t) => {
      g.font = '25px Georgia, serif';
      const out = [];
      let br = '';
      for (const kata of t.split(' ')) {
        if (br && g.measureText(br + ' ' + kata).width > W - 2 * P - 60) {
          out.push(br);
          br = kata;
        } else br = br ? br + ' ' + kata : kata;
      }
      return out.concat(br);
    };
    const isi = cards.map((c) => ({ ...c, baris: c.teks.flatMap(bungkus) }));
    const atas = 270 + Math.max(160, ringkas.length * 42);
    cv.width = W;
    cv.height = atas + isi.reduce((a, c) => a + 118 + c.baris.length * 36, 40);
    g.fillStyle = '#f6efdd';
    g.fillRect(0, 0, W, cv.height);
    g.fillStyle = '#1f2736';
    g.fillRect(0, 0, W, 210);
    tulis('FINAL OBJECTION', P, 62, 26, '#e8c866', 1);
    tulis(judul, P, 128, 52, '#fff', 1);
    tulis(sub, P, 180, 27, '#d8d2c4');
    tulis(HURUF(nilai), P, 372, 150, '#b3262f', 1);
    ringkas.forEach((t, i) => tulis(t, 250, 264 + i * 42, 29, '#1f2736'));
    let y = atas;
    for (const c of isi) {
      const h = 100 + c.baris.length * 36;
      g.fillStyle = '#fff';
      g.fillRect(P, y, W - 2 * P, h);
      tulis(c.kepala, P + 30, y + 44, 28, '#1f2736', 1);
      tulis(c.anak, P + 30, y + 78, 22, '#8a6200');
      c.baris.forEach((b, i) => tulis(b, P + 30, y + 118 + i * 36, 25, '#333'));
      y += h + 18;
    }
    return cv.toDataURL('image/png');
  }
  const siapa = (s) =>
    `${s ? T('Defence lawyer', 'Pengacara') : T('Prosecutor', 'Jaksa')} · ${S.me || T('You', 'Anda')}`;
  const kartuKlien = (s, ci, c) => {
    const t = testimoni(s, ci, c);
    return {
      kepala: `${t.nama} (${t.peran})`,
      anak: `${KASUS[ci][S.lang].judul} · ${BINTANG(c.b)} · ${HURUF(NILAI(c))}`,
      teks: [`“${t.teks}”`],
    };
  };

  function gambarKasus(r) {
    const c = r,
      v = (ok) => (ok ? '★' : '☆');
    return lukis(
      T('Case report', 'Rapor Perkara'),
      `${KASUS[r.ci][S.lang].judul} · ${siapa(r.s)}`,
      NILAI(c),
      [
        `${T('Score', 'Nilai')}: ${NILAI(c)}/100`,
        `${T('Stars', 'Bintang')}: ${BINTANG(c.b)}`,
        `${T('Sustained objections', 'Keberatan diterima')}: ${c.ok}`,
        `${T('Credibility', 'Kredibilitas')}: ${c.cred}`,
      ],
      [
        {
          kepala: T('Performance', 'Performa'),
          anak: T('One star each; all require a win', 'Satu bintang per syarat; semua butuh menang'),
          teks: [
            [c.menang, T('Win the case', 'Menangkan perkara')],
            [c.ok > 0, T('First sustained objection', 'Keberatan diterima pertama')],
            [c.ok > 1, T('Second sustained objection', 'Keberatan diterima kedua')],
            [c.cred >= 80, T('Credibility 80+', 'Kredibilitas 80+')],
            [c.cred >= 100, T('Flawless credibility (100)', 'Kredibilitas sempurna (100)')],
          ].map(([ok, t]) => `${v(c.menang && ok)} ${t}`),
        },
        kartuKlien(r.s, r.ci, c),
      ],
    );
  }

  function gambar(s, lv) {
    const L = levels(s)[lv];
    const data = L.kasus.filter((ci) => karier(s)[ci] !== undefined).map((ci) => [ci, stat(s, ci)]);
    const rata = Math.round(data.reduce((a, [, c]) => a + NILAI(c), 0) / (data.length || 1));
    const catatan = bhs(
      pilih(
        rata >= 85
          ? [
              'Sangat baik. Anda siap naik kelas.|Excellent. You are ready to move up.',
              'Luar biasa. Pertahankan.|Outstanding. Keep it up.',
            ]
          : rata >= 70
            ? [
                'Baik. Asah lagi keberatan Anda.|Good. Sharpen your objections.',
                'Solid, masih ada ruang tumbuh.|Solid, with room to grow.',
              ]
            : [
                'Lulus. Baca berkas lebih teliti.|You passed. Read the files closely.',
                'Cukup. Jangan buru-buru bertindak.|Fair. Do not rush your moves.',
              ],
        lv,
      ),
    );
    return lukis(
      `${T('Report card', 'Rapor')} Level ${lv + 1}`,
      `${T(L.nama[1], L.nama[0])} · ${siapa(s)}`,
      rata,
      [
        `${T('Score', 'Nilai')}: ${rata}/100`,
        `${T('Stars', 'Bintang')}: ${data.reduce((a, [, c]) => a + c.b, 0)}/${data.length * 5}`,
        `${T('Note from', 'Catatan')} ${ATASAN[lv][0]}:`,
        catatan,
      ],
      data.map(([ci, c]) => kartuKlien(s, ci, c)),
    );
  }
  window.gambarRapor = gambar;
  window.gambarRaporKasus = gambarKasus;

  function tampil(url, file, lanjut) {
    document.getElementById('rapor')?.remove();
    const d = document.createElement('div');
    d.id = 'rapor';
    d.style.cssText =
      'position:fixed;inset:0;z-index:999;overflow:auto;background:#000d;padding:16px;text-align:center';
    d.innerHTML = `<p><a download="${file}.png" href="${url}" style="color:#fff;font-weight:bold">${T('Download PNG', 'Unduh PNG')}</a> &nbsp; <button>${T('Close', 'Tutup')}</button></p><img alt="Rapor" src="${url}" style="max-width:min(100%,600px)">`;
    d.querySelector('button').onclick = () => {
      d.remove();
      lanjut?.();
    };
    document.body.appendChild(d);
  }
  const buka = (s, lv) => tampil(gambar(s, lv), `rapor-level-${lv + 1}`);
  const bukaKasus = (lanjut) => S.rk && tampil(gambarKasus(S.rk), `rapor-perkara-${S.rk.ci}`, lanjut);

  const asli = hiasMode;
  hiasMode = (h) => {
    const selesai = S.screen == 'end' && S.mode == 1,
      cerita = S.gm == 'cerita';
    const s = selesai ? S.role : sisi();
    const baru = selesai && cerita && !S.dicatat,
      sebelum = baru && lulus(levels(s)[S.lv], s);
    let out = asli(h);
    if (S.screen != 'end') {
      delete S.rk;
      delete S.rkBaru;
      delete S.raporBaru;
    } else if (selesai && !S.rk) {
      const ok = S.ok[s],
        cred = S.cred[s],
        menang = (hasilPemain() || [0])[0] == 1;
      const b = menang ? 1 + (ok > 0) + (ok > 1) + (cred >= 80) + (cred >= 100) : 0;
      S.rn = (S.rn || 0) + 1;
      S.rk = { s, ci: S.ci, ok, cred, menang, b, n: S.rn };
      S.rkBaru = 1;
      if (cerita) {
        S.rapor = S.rapor || { 0: {}, 1: {} };
        const lama = S.rapor[s][S.ci];
        if (!lama || b >= lama.b) S.rapor[s][S.ci] = { b, ok, cred, n: S.rn };
        if (baru && !sebelum && lulus(levels(s)[S.lv], s)) S.raporBaru = { s, lv: S.lv };
      }
    }
    const tombol =
      cerita && (S.screen == 'setup' || selesai)
        ? levels(s)
            .filter((l) => lulus(l, s))
            .map(
              (l) => `<button data-rapor="${s},${l.no}">${T('Report', 'Rapor')} Level ${l.no + 1}</button>`,
            )
            .join('')
        : '';
    if (selesai)
      out = out.replace(
        '<div class="hasil">',
        (m) =>
          `${m}<div class="row"><button data-rapor="kasus">${T('Case report', 'Rapor perkara')}</button>${tombol}</div>`,
      );
    else if (tombol)
      out = out.replace('<section class="lencana">', (m) => `<div class="row">${tombol}</div>${m}`);
    return out;
  };
  const app = document.getElementById('app');
  app.addEventListener('click', (e) => {
    const b = e.target.closest('[data-rapor]');
    if (!b) return;
    if (b.dataset.rapor == 'kasus') bukaKasus();
    else buka(...b.dataset.rapor.split(',').map(Number));
  });
  // Setelah putusan: rapor perkara dulu, lalu rapor level bila baru lulus
  new MutationObserver(() => {
    if (!S.rkBaru || !app.querySelector('.putus.selesai')) return;
    delete S.rkBaru;
    const r = S.raporBaru;
    delete S.raporBaru;
    save();
    setTimeout(() => bukaKasus(r && (() => buka(r.s, r.lv))), 1500);
  }).observe(app, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });

  // Konversi sekali: simpanan lama 0-3 bintang menjadi skala 5 (1→2, 2→3, 3→4)
  if (!S.v5) {
    for (const s of [0, 1]) {
      const K = karier(s);
      for (const ci in K) if (K[ci]) K[ci] += 1;
      for (const c of Object.values((S.rapor || {})[s] || {})) if (c.b) c.b += 1;
    }
    S.v5 = 1;
    save();
  }
  render();
})();
