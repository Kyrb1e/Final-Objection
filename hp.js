// HP mode cerita: chat dengan atasan dan rekan. Dimuat setelah rapor.js.
(() => {
  // Rekan per level: [nama, sapaan id, sapaan en]
  const REKAN = [
    ['Conan Edogawa', 'Kamu anak baru, ya? Kalau ada yang janggal di berkas, kabari aku.', 'You are the new one? Tell me if anything in a file looks odd.'],
    ['Ran Mouri', 'Selamat bergabung! Ayah suka lupa bilang: kopi ada di rak bawah.', 'Welcome! Dad forgets to say the coffee is on the bottom shelf.'],
    ['Francesca Liddy', 'Jadwalmu aku yang pegang. Jangan telat.', 'I keep your schedule. Do not be late.'],
    ['Maya Fey', 'Partner baru! Habis sidang traktir ramen, ya?', 'New partner! Ramen after the trial?'],
    ['Harvey Bullock', 'Di Gotham, saksi bisa berubah pikiran dalam semalam. Awas.', 'In Gotham a witness can flip overnight. Watch out.'],
    ['Donna Paulsen', 'Aku sudah tahu kamu akan datang. Aku Donna.', 'I knew you were coming. I am Donna.'],
    ['Near', 'Saya sudah membaca rekam jejak Anda. Menarik.', 'I have read your record. Interesting.'],
    ['Inspektur Craddock', 'Miss Marple bilang kamu teliti. Semoga benar.', 'Miss Marple says you are careful. I hope so.'],
    ['Touta Matsuda', 'Akhirnya ada teman yang lebih baru dariku!', 'Finally someone newer than me!'],
    ['Dr. Watson', 'Senang bertemu. Holmes jarang memuji, jangan diambil hati.', 'Good to meet you. Holmes rarely praises, do not mind it.'],
  ];
  // Topik obrolan: [tanya id, en, balasan id, en, [[lanjutan id, en, balasan id, en, akrab]]]
  const PRIBADI = [
    ['Kacamatamu itu ada fungsinya?', 'Do those glasses do anything?', 'Cuma kacamata biasa. Serius. Jangan tanya Profesor.', 'Just ordinary glasses. Really. Do not ask the Professor.', [['Mencurigakan sekali.', 'Very suspicious.', 'Instingmu bagus. Pakai itu di sidang saja.', 'Good instincts. Save them for court.', 1], ['Oke, aku percaya.', 'Fine, I believe you.', 'Terlalu gampang percaya. Saksi jangan diperlakukan begitu.', 'Too trusting. Do not treat witnesses that way.', 0]]],
    ['Masih latihan karate?', 'Still doing karate?', 'Masih. Tiang listrik depan kantor jadi saksinya.', 'Yes. The pole outside can testify.', [['Ajari aku, dong.', 'Teach me.', 'Boleh. Pelajaran pertama: kuda-kuda, sama seperti berargumen.', 'Sure. Lesson one is stance, like an argument.', 1], ['Aku jaga jarak saja.', 'I will keep my distance.', 'Haha, aman kok kalau berkasmu rapi.', 'You are safe if your files are tidy.', 0]]],
    ['Sudah lama kerja di sini?', 'Been here long?', 'Cukup lama untuk hafal mesin fotokopi mana yang jujur.', 'Long enough to know which copier is honest.', [['Yang mana?', 'Which one?', 'Lantai dua. Rahasia kita.', 'Second floor. Our secret.', 1], ['Atasan orangnya gimana?', 'What is the boss like?', 'Galak di rapat, tapi membela kita di belakang.', 'Tough in meetings, loyal behind your back.', 0]]],
    ['Ramen favoritmu apa?', 'Favourite ramen?', 'Miso, porsi dobel. Itu bukan pertanyaan sulit!', 'Miso, double serving. Easy question!', [['Habis sidang kita ke sana.', 'Let us go after the trial.', 'Janji! Jangan kalah, ya, biar rasanya enak.', 'Promise! Win, so it tastes better.', 2], ['Aku tim soto.', 'I am team soto.', 'Keberatan! Tapi boleh kucoba.', 'Objection! But I will try it.', 1]]],
    ['Kenapa mukamu kusut?', 'Why so grumpy?', 'Lembur, kopi dingin, dan donat diambil orang.', 'Overtime, cold coffee, and someone took my doughnut.', [['Kubelikan donat baru.', 'I will get you another.', 'Kamu resmi orang favoritku hari ini.', 'You are officially my favourite today.', 2], ['Bukan aku yang ambil.', 'It was not me.', 'Belum ada yang menuduhmu. Menarik.', 'Nobody accused you yet. Interesting.', 0]]],
    ['Kok bisa tahu semua hal?', 'How do you know everything?', 'Aku Donna. Itu jawaban lengkapnya.', 'I am Donna. That is the whole answer.', [['Kalau begitu, aku lagi butuh apa?', 'Then what do I need?', 'Tidur, kopi, dan baca halaman terakhir berkasmu.', 'Sleep, coffee, and the last page of your file.', 1], ['Rendah hati sekali.', 'So humble.', 'Kerendahan hati juga aku kuasai.', 'I am excellent at humility too.', 1]]],
    ['Kenapa selalu makan cokelat?', 'Why the chocolate?', 'Itu kebiasaan orang lain. Saya lebih suka menyusun dadu.', 'That is someone else. I prefer stacking dice.', [['Boleh ikut menyusun?', 'May I help stack?', 'Boleh. Satu per satu, seperti bukti.', 'Yes. One at a time, like evidence.', 1], ['Maaf, salah orang.', 'Sorry, wrong person.', 'Periksa identitas sebelum menuduh.', 'Check identity before accusing.', 0]]],
    ['Miss Marple sering cerita soal aku?', 'Does Miss Marple mention me?', 'Katanya kamu mirip keponakan tukang pos di desanya.', 'She says you remind her of the postman’s nephew.', [['Itu pujian?', 'Is that praise?', 'Keponakan itu jujur. Jadi, ya.', 'The nephew was honest. So yes.', 1], ['Aku harus menemuinya.', 'I should visit her.', 'Bawa benang rajut. Percayalah.', 'Bring knitting wool. Trust me.', 1]]],
    ['Masih jadi korban suruhan atasan?', 'Still running errands?', 'Tadi disuruh beli apel. Lagi.', 'Sent out for apples. Again.', [['Sabar, ya.', 'Hang in there.', 'Makasih. Cuma kamu yang peduli.', 'Thanks. Only you care.', 2], ['Apelnya buat siapa?', 'Who are the apples for?', 'Aku juga tidak berani tanya.', 'I do not dare ask.', 0]]],
    ['Bagaimana rasanya kerja dengan Holmes?', 'What is Holmes like to work with?', 'Tak pernah membosankan. Jarang juga bisa tidur.', 'Never dull. Rarely any sleep.', [['Dokter sendiri sudah istirahat?', 'Have you rested, Doctor?', 'Jarang ada yang bertanya. Terima kasih.', 'People rarely ask. Thank you.', 2], ['Ajari caranya sabar.', 'Teach me patience.', 'Dengarkan dulu sampai selesai. Baru membantah.', 'Listen to the end. Then object.', 1]]],
  ];
  const UMUM = {
    lelah: ['Aku agak gugup soal sidang berikutnya.', 'I am nervous about the next trial.', 'Gugup artinya kamu peduli. Bagian mana yang bikin ragu?', 'Nerves mean you care. Which part worries you?', [['Saksinya.', 'The witnesses.', 'Cocokkan tiap ucapannya dengan bukti. Yang tidak cocok, kejar.', 'Match each claim to an exhibit. Chase what does not fit.', 1], ['Keberatan lawan.', 'Objections.', 'Jawab pendek dan sebut dasarnya. Jangan terpancing.', 'Answer briefly with your ground. Do not take the bait.', 1], ['Semuanya.', 'All of it.', 'Satu halaman dulu. Aku temani baca.', 'One page first. I will read with you.', 1]]],
    kantor: ['Ada gosip apa di kantor?', 'Any office news?', 'Ada yang menghabiskan gula di dapur. Penyelidikan masih jalan.', 'Someone finished the sugar. Investigation ongoing.', [['Siapa tersangkanya?', 'Any suspects?', 'Belum cukup bukti. Kita tidak menuduh sembarangan.', 'Not enough evidence. We do not guess.', 0], ['Aku bisa bela dia.', 'I can defend them.', 'Pelakunya pasti terharu.', 'The culprit will be touched.', 1]]],
    libur: ['Akhir pekan ke mana?', 'Weekend plans?', 'Rencananya tidur. Kenyataannya mungkin baca berkas.', 'Plan: sleep. Reality: files.', [['Istirahat beneran, dong.', 'Actually rest.', 'Baiklah. Kamu juga, ya.', 'Alright. You too.', 1], ['Mau dibantu berkasnya?', 'Want help with them?', 'Serius? Aku tidak akan lupa.', 'Really? I will not forget this.', 2]]],
    kopi: ['Kopi atau teh?', 'Coffee or tea?', 'Tergantung tebalnya berkas. Hari ini jelas kopi.', 'Depends on the file. Today, coffee.', [['Sama, kopi.', 'Coffee too.', 'Nanti kuseduhkan dua.', 'I will make two.', 1], ['Aku teh saja.', 'Tea for me.', 'Pilihan orang tenang. Bagus untuk sidang.', 'A calm choice. Good for court.', 1]]],
    kalah: ['Pernah kalah sidang?', 'Ever lost a case?', 'Pernah. Malamnya kubaca ulang semua, ketemu satu halaman yang terlewat.', 'Yes. That night I found one page I had skipped.', [['Terus gimana?', 'Then what?', 'Sejak itu halaman terakhir kubaca duluan.', 'Now I read the last page first.', 1], ['Aku takut begitu.', 'That scares me.', 'Takut boleh, asal tetap membaca.', 'Fear is fine. Keep reading.', 1]]],
    saran: ['Kalau saksinya menangis, bagaimana?', 'What if a witness cries?', 'Beri jeda. Tanya pelan, jangan terlihat menyerang.', 'Pause. Ask gently.', [['Kalau tangisnya pura-pura?', 'What if it is fake?', 'Tetap sopan, lalu tunjukkan buktinya.', 'Stay polite, then show the exhibit.', 1], ['Masuk akal.', 'Makes sense.', 'Juri memperhatikan caramu, bukan cuma pertanyaanmu.', 'The court watches your manner too.', 0]]],
    cita: ['Kenapa memilih dunia hukum?', 'Why law?', 'Dulu lihat orang disalahkan tanpa didengar. Sejak itu susah diam.', 'I saw someone blamed unheard. Hard to stay quiet since.', [['Aku juga mau begitu.', 'I want that too.', 'Pegang itu. Nanti kamu butuh saat lelah.', 'Hold on to it for tired days.', 1], ['Kukira demi gaji.', 'I thought it was the pay.', 'Kamu belum lihat slip gajiku.', 'You have not seen my payslip.', 0]]],
    hujan: ['Di luar hujan deras, ya.', 'It is pouring outside.', 'Iya, dan payung kantor hilang semua.', 'Yes, and every office umbrella is gone.', [['Aku bawa dua.', 'I brought two.', 'Pahlawan! Pulang nanti bareng.', 'Hero! Let us walk out together.', 2], ['Tunggu reda saja.', 'Wait it out.', 'Pas. Sambil beresin berkas.', 'Good. Files meanwhile.', 0]]],
    latihan: ['Mau latihan tanya jawab?', 'Practise questioning?', 'Boleh. Aku jadi saksi: “Saya tidak ingat.” Lanjutanmu?', 'Sure. I am the witness: “I do not remember.” Your move?', [['Apa yang Anda ingat?', 'What do you remember?', 'Bagus. Pertanyaan terbuka bikin saksi bicara.', 'Good. Open questions get talk.', 1], ['Anda bohong!', 'You are lying!', 'Keberatan! Menyerang saksi tanpa dasar.', 'Objection! Badgering without ground.', 0]]],
  };
  const BOS = {
    lapor: ['Lapor perkembangan.', 'Reporting progress.', '', '', [['Saya siap ambil berkas.', 'I am ready for the file.', 'Bagus. Berkasnya ada di meja. Baca sampai habis.', 'Good. It is on your desk. Read it all.', 0], ['Saya mau mengulang yang lama.', 'I want to redo an old one.', 'Silakan. Buka arsip perkara di kantor.', 'Go ahead. Open the case archive.', 0]]],
    nasihat: ['Ada nasihat?', 'Any advice?', '', '', [['Kalau saksinya berkelit?', 'What if a witness dodges?', 'Tanya satu fakta kecil yang bisa diperiksa.', 'Ask one small fact you can check.', 0], ['Kalau kredibilitas saya turun?', 'What if my credibility drops?', 'Berhenti menebak. Keberatan hanya kalau yakin.', 'Stop guessing. Object only when sure.', 0]]],
    salah: ['Apa kesalahan yang sering terjadi?', 'What mistakes are common?', 'Terlalu cepat keberatan, terlalu lambat membaca.', 'Objecting too fast, reading too slowly.', [['Itu saya banget.', 'That is me.', 'Bagus kalau sadar. Perbaiki di sidang berikutnya.', 'Good that you see it. Fix it next time.', 0], ['Akan saya ingat.', 'I will remember.', 'Jangan cuma diingat. Dipraktikkan.', 'Do not just remember. Practise.', 0]]],
    tegang: ['Saya agak kewalahan, Pak/Bu.', 'I am a bit overwhelmed.', 'Wajar. Kerjakan satu berkas, satu bukti, satu pertanyaan.', 'Normal. One file, one exhibit, one question.', [['Terima kasih.', 'Thank you.', 'Istirahat yang cukup. Itu juga perintah.', 'Rest well. That is an order.', 0], ['Saya masih bisa lanjut.', 'I can keep going.', 'Bagus, tapi jangan sok kuat.', 'Good, but do not overdo it.', 0]]],
    kantorb: ['Kabar kantor bagaimana?', 'How is the office?', 'Tagihan listrik naik, reputasi juga naik. Lumayan.', 'Power bill is up, so is our reputation.', [['Saya bantu jaga keduanya.', 'I will help with both.', 'Mulai dari mematikan lampu.', 'Start with the lights.', 0], ['Syukurlah.', 'Glad to hear.', 'Jangan cepat puas.', 'Do not get comfortable.', 0]]],
  };
  // Obrolan yang dimulai rekan setelah sidang
  // Obrolan 2 arah dari rekan: [tanya id, en, [[jawaban id, en, balasan id, en, akrab]]]
  const TANYA = [
    ['Gimana rasanya sidang tadi?', 'How did that trial feel?', [
      ['Deg-degan, tapi seru.', 'Nervous, but fun.', 'Wajar. Aku juga begitu dulu.', 'Normal. I was the same.', 1],
      ['Biasa saja.', 'Nothing special.', 'Wah, dingin sekali.', 'Wow, ice cold.', 0]]],
    ['Aku mau beli kopi. Mau titip?', 'Getting coffee. Want some?', [
      ['Boleh, makasih!', 'Yes, thanks!', 'Siap. Kutaruh di mejamu.', 'Done. It will be on your desk.', 1],
      ['Biar aku yang traktir.', 'Let me pay.', 'Nah, ini baru rekan yang baik.', 'Now that is a good colleague.', 1]]],
    ['Berkas lama berantakan. Bisa bantu rapikan sebentar?', 'The old files are a mess. Can you help for a bit?', [
      ['Bisa. Aku ke sana.', 'Sure. Coming.', 'Penyelamatku. Utang budi nih.', 'Lifesaver. I owe you.', 2],
      ['Maaf, lagi sibuk.', 'Sorry, busy.', 'Ya sudah, lain kali.', 'Alright, next time.', 0]]],
    ['Saksi tadi bikin aku kepikiran. Menurutmu dia jujur?', 'That witness bugs me. Honest, you think?', [
      ['Ada yang disembunyikan.', 'Hiding something.', 'Aku juga merasa. Catat buat lain kali.', 'I felt that too. Note it.', 1],
      ['Sepertinya jujur.', 'Seemed honest.', 'Hm. Jujur pun bisa salah ingat.', 'Honest people misremember too.', 0]]],
    ['Aku salah fotokopi 200 halaman. Bantu pilah?', 'I miscopied 200 pages. Help sort?', [
      ['Ayo, bagi dua.', 'Let us split it.', 'Kamu baik sekali.', 'You are so kind.', 2],
      ['Semangat, ya!', 'Good luck!', 'Tega.', 'Cruel.', 0]]],
    ['Teman-teman mau makan malam. Ikut?', 'We are getting dinner. Coming?', [
      ['Ikut!', 'I am in!', 'Sip. Kursimu kusimpan.', 'Great. Saving you a seat.', 1],
      ['Lain kali, aku capek.', 'Next time, tired.', 'Oke, tidur yang nyenyak.', 'Sleep well.', 0]]],
    ['Tadi kamu kelihatan tegang. Baik-baik saja?', 'You looked tense. Okay?', [
      ['Sudah lega sekarang.', 'Relieved now.', 'Syukurlah.', 'Glad to hear.', 1],
      ['Masih kepikiran.', 'Still thinking about it.', 'Cerita saja kapan pun. Aku dengar.', 'Talk any time. I am listening.', 1]]],
  ];
  let buka = false,
    aktif = null;
  const data = () => {
    S.hp = S.hp || { chat: {}, baru: {}, akrab: {}, tunda: {}, lihat: {}, jam: {} };
    return S.hp;
  };
  const id = (nama) => sisi() + '|' + nama;
  const level = () => {
    const { semua, n } = posisi(sisi());
    return n < 0 ? semua.length - 1 : n;
  };
  const kirim = (k, teks, saya = 0, hitung = !saya) => {
    const d = data();
    (d.chat[k] = d.chat[k] || []).push([saya, teks]);
    d.chat[k] = d.chat[k].slice(-40);
    if (hitung) d.baru[k] = (d.baru[k] || 0) + 1;
  };

  // Pesan masuk otomatis: kenalan di level baru dan komentar setelah sidang
  function sinkron() {
    const d = data(),
      s = sisi(),
      lv = level(),
      hasil = karier(s);
    const pertama = !d.lihat['mulai' + s];
    let berubah = false;
    for (let i = pertama ? lv : 0; i <= lv; i++) {
      const bos = ATASAN[i][0],
        [rek, sid, sen] = REKAN[i];
      if (d.chat[id(rek)]) continue;
      kirim(id(bos), T('Save my number. I will message you about work here.', 'Simpan nomorku. Urusan kerja kukabari lewat sini.'));
      kirim(id(rek), T(sen, sid));
      berubah = true;
    }
    for (const [ci, bintang] of Object.entries(hasil)) {
      const kunci = s + ':' + ci;
      if (d.lihat[kunci] === bintang) continue;
      d.lihat[kunci] = bintang;
      berubah = true;
      if (pertama) continue; // riwayat lama tidak dibanjiri pesan
      const judul = KASUS[ci][S.lang].judul,
        bos = ATASAN[lv][0],
        rek = REKAN[lv][0];
      kirim(id(bos), `<b>${judul}</b>: ` + (bintang >= 4
        ? T('Excellent work. Keep that standard.', 'Kerja sangat bagus. Pertahankan.')
        : bintang
          ? T('A win, but there is room to improve.', 'Menang, tapi masih bisa lebih rapi.')
          : T('We lost that one. Read the file again and try once more.', 'Kali ini kalah. Baca lagi berkasnya, lalu coba ulang.')));
      if (d.tunda[id(rek)] === undefined) {
        const q = Object.keys(hasil).length % TANYA.length;
        d.tunda[id(rek)] = q;
        if (d.sambung) delete d.sambung[id(rek)];
        kirim(id(rek), T(TANYA[q][1], TANYA[q][0]));
      }
    }
    if (pertama) d.lihat['mulai' + s] = 1;
    if (berubah || pertama) save();
  }

  // Kontak yang sudah dikenal di jalur ini, level terbaru di atas
  function kontak() {
    const daftar = [];
    for (let i = level(); i >= 0; i--) {
      const rek = REKAN[i][0],
        bos = ATASAN[i][0];
      if (!data().chat[id(rek)]) continue;
      daftar.push({ nama: bos, bos: 1, i }, { nama: rek, bos: 0, i });
    }
    return daftar;
  }

  const topik = (c, t) => (c.bos ? BOS[t] : t == 'pribadi' ? PRIBADI[c.i] : UMUM[t]);

  // Pilihan balasan mengikuti pesan terakhir: pertanyaan rekan, lanjutan topik, atau topik baru
  function pilihan(c) {
    const d = data(),
      k = id(c.nama);
    if (d.tunda[k] !== undefined)
      return TANYA[d.tunda[k]][2].map((j, n) => [`jawab:${n}`, T(j[1], j[0])]);
    const t = d.sambung?.[k];
    if (t) return [...topik(c, t)[4].map((j, n) => [`lanjut:${n}`, T(j[1], j[0])]).filter((_, n) => !(t == 'lapor' && n == 0 && posisi(sisi()).masuk === undefined)), ['ganti', T('Talk about something else', 'Ngomong yang lain')]];
    const semua = c.bos ? Object.keys(BOS) : ['pribadi', ...Object.keys(UMUM), 'tips', 'makan'];
    // Geser daftar tiap kali topik dipakai supaya pilihannya berganti
    const geser = (d.putar?.[k] || 0) % semua.length;
    return [...semua.slice(geser), ...semua.slice(0, geser)].filter((x) => x != d.akhir?.[k]).slice(0, 3).map((x) => {
      const teks =
        x == 'tips' ? T('Tips for the next case?', 'Ada tips untuk perkara berikutnya?')
          : x == 'makan' ? T('Lunch together?', 'Makan siang bareng, yuk?')
            : T(topik(c, x)[1], topik(c, x)[0]);
      return [x, teks];
    });
  }

  function jawab(c, aksi) {
    const d = data(),
      k = id(c.nama),
      s = sisi(),
      teks = pilihan(c).find((p) => p[0] == aksi)[1],
      { semua, masuk } = posisi(s),
      n = Object.keys(karier(s)).length;
    d.sambung = d.sambung || {};
    d.putar = d.putar || {};
    d.dapat = d.dapat || {};
    if (aksi == 'ganti') {
      delete d.sambung[k];
      return save();
    }
    kirim(k, teks, 1);
    let balas;
    if (aksi.startsWith('jawab:')) {
      const j = TANYA[d.tunda[k]][2][+aksi.slice(6)];
      delete d.tunda[k];
      d.akrab[k] = (d.akrab[k] || 0) + j[4];
      balas = T(j[3], j[2]);
    } else if (aksi.startsWith('lanjut:')) {
      const t = d.sambung[k],
        j = topik(c, t)[4][+aksi.slice(7)];
      delete d.sambung[k];
      // Akrab dari satu topik hanya sekali per perkara yang selesai
      if (j[4] && d.dapat[k + t] !== n) {
        d.dapat[k + t] = n;
        d.akrab[k] = (d.akrab[k] || 0) + j[4];
      }
      balas = T(j[3], j[2]);
    } else {
      d.putar[k] = (d.putar[k] || 0) + 1;
      (d.akhir = d.akhir || {})[k] = aksi; // topik barusan tidak langsung ditawarkan lagi
      if (aksi == 'makan') {
        if (d.jam[k] === n) balas = T('We just ate. After the next case, alright?', 'Kita baru saja makan. Habis perkara berikutnya, ya?');
        else {
          d.jam[k] = n;
          d.akrab[k] = (d.akrab[k] || 0) + 1;
          balas = T('Let’s go. I know a good place.', 'Ayo. Aku tahu tempat enak.');
        }
      } else if (aksi == 'tips') {
        if (masuk === undefined) balas = T('No new case yet.', 'Belum ada perkara baru.');
        else {
          const x = KASUS[masuk][S.lang],
            lemah = x.bukti.find((b) => b[1] != s && b[2]);
          balas = (d.akrab[k] || 0) >= 3 && lemah
            ? T(`Between us: look closely at “${lemah[0]}” in <b>${x.judul}</b>.`, `Ini rahasia kita: periksa baik-baik “${lemah[0]}” di perkara <b>${x.judul}</b>.`)
            : T(`In <b>${x.judul}</b>, watch the witness ${x.saksi.map((w) => w[0]).join(' and ')}. I will tell you more once we are closer.`, `Di perkara <b>${x.judul}</b>, perhatikan saksi ${x.saksi.map((w) => w[0]).join(' dan ')}. Kalau sudah akrab, kuberi tahu lebih.`);
        }
      } else {
        d.sambung[k] = aksi;
        if (aksi == 'lapor') {
          const l = semua[level()];
          balas = masuk === undefined
            ? T('Nothing new on your desk.', 'Tidak ada berkas baru di mejamu.')
            : T(`You have ${total(l, s)} of ${syarat(l)} stars. A new file is waiting.`, `Bintangmu ${total(l, s)} dari ${syarat(l)}. Ada berkas baru menunggu.`);
        } else if (aksi == 'nasihat') balas = T(ATASAN[c.i][2], ATASAN[c.i][1]);
        else balas = T(topik(c, aksi)[3], topik(c, aksi)[2]);
      }
    }
    kirim(k, balas, 0, false);
    save();
  }

  const gaya = document.createElement('style');
  gaya.textContent = `
  #hp-tombol{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:90;width:60px;height:60px;display:grid;place-items:center;border-radius:50%;border:2px solid #e8c766;background:#1f2637;color:#e8c766;box-shadow:0 6px 18px #0006;cursor:pointer}
  #hp-tombol[hidden],.hp-latar[hidden]{display:none}
  #hp-tombol i{position:absolute;top:-4px;right:-4px}
  .hp-latar i{font-style:normal}
  #hp-tombol i,.hp-kontak i{min-width:22px;height:22px;padding:0 6px;box-sizing:border-box;border-radius:11px;background:#b3262f;color:#fff;font:bold 12px/22px system-ui,sans-serif;text-align:center}
  .hp.rpg{background:#f3eee1;border:8px solid #10141f;border-radius:38px;box-shadow:0 0 0 2px #e8c766,0 20px 50px #000a;font-family:'Source Serif 4',Georgia,serif}
  .rpg .status{display:flex;justify-content:space-between;align-items:center;padding:8px 20px 4px;background:#1f2637;color:#fff;font:600 12px system-ui,sans-serif}
  .rpg .status u{width:64px;height:16px;border-radius:9px;background:#10141f;text-decoration:none}
  .rpg header{display:flex;align-items:center;gap:10px;padding:8px 12px 12px;background:#1f2637;border-bottom:3px solid #e8c766}
  .rpg header div{margin-right:auto;line-height:1.25;min-width:0}
  .rpg header b{display:block;color:#fff}
  .rpg header small{color:#e8c766}
  .rpg header button{width:36px;height:36px;padding:0;border:0;border-radius:50%;background:#ffffff1f;font-size:22px;line-height:36px;cursor:pointer;flex:none}
  .av{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;color:#fff;font:600 15px system-ui,sans-serif}
  .rpg .hp-isi{gap:6px;padding:12px}
  .hp-kontak{display:flex;flex:none;align-items:center;gap:12px;width:100%;padding:11px;text-align:left;background:#fffdf7;color:#1f2637;border:1px solid #27375c1f;border-radius:16px;font:inherit;cursor:pointer}
  .hp-kontak>span:nth-child(2){flex:1;min-width:0}
  .hp-kontak small{display:block;color:#5a6072;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .hp-kontak em{font-style:normal;font-size:12px;color:#7a5a12;background:#f6e7bd;border-radius:6px;padding:1px 6px;margin-left:6px;white-space:nowrap}
  .rpg .gelembung{background:#fffdf7;color:#1f2637;border-radius:6px 18px 18px;box-shadow:0 1px 2px #0002;line-height:1.4}
  .rpg .gelembung.saya{background:#27375c;color:#fff;border-radius:18px 6px 18px 18px;text-align:justify}
  .hp-pilih{display:grid;gap:8px;padding:10px 12px 14px;background:#e9e2cf;border-top:1px solid #27375c22}
  .hp-pilih button{width:100%;margin:0;min-height:44px;padding:9px 16px;text-align:justify;text-align-last:center;border:1.5px solid #27375c;border-radius:12px;background:#fffdf7;color:#27375c;font:inherit;font-size:15px;cursor:pointer}
  .hp-pilih button:hover{background:#27375c;color:#fff}
  .rpg button:focus-visible,#hp-tombol:focus-visible{outline:3px solid #c9a24b;outline-offset:2px}
  #hp-tombol span{display:none}
  /* Di kantor, tombol HP menjadi satu baris di dalam halaman supaya tidak menutupi isi */
  #app .kantor #hp-tombol{position:static;order:2;width:100%;height:52px;margin:0;display:flex;align-items:center;justify-content:center;gap:10px;border:2px solid #e8c766;border-radius:14px;background:#1f2637;color:#e8c766;box-shadow:none}
  #app .kantor #hp-tombol[hidden]{display:none}
  #app .kantor #hp-tombol span{display:inline;font:600 1rem 'Source Serif 4',Georgia,serif}
  #app .kantor #hp-tombol i{position:static}
  @media (prefers-reduced-motion:no-preference){.gelembung.telat{animation:masuk .2s ease-out .6s backwards}}`;
  document.head.append(gaya);

  const tombol = document.createElement('button');
  tombol.id = 'hp-tombol';
  const layar = document.createElement('div');
  layar.className = 'hp-latar';
  layar.hidden = true;
  document.body.append(tombol, layar);
  const IKON_HP = '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>';
  const avatar = (nama) => {
    const huruf = nama.split(' ').map((x) => x[0]).slice(0, 2).join(''),
      hue = [...nama].reduce((a, x) => a + x.charCodeAt(0) * 7, 0) % 360;
    return `<span class="av" style="background:hsl(${hue} 45% 38%)" aria-hidden="true">${huruf}</span>`;
  };

  function lencana() {
    const tampil = window.siapMain && S.gm == 'cerita' && (S.screen == 'setup' || S.screen == 'end');
    tombol.hidden = !tampil;
    if (!tampil) {
      buka = false;
      layar.hidden = true;
      return;
    }
    // Pindahkan hanya bila perlu, supaya pengamat tidak berputar terus
    const kartu = document.querySelector('#app .kantor .plang'),
      wadah = kartu ? kartu.parentElement : document.body;
    if (tombol.parentElement !== wadah) kartu ? kartu.after(tombol) : wadah.append(tombol);
    sinkron();
    const n = kontak().reduce((a, c) => a + (data().baru[id(c.nama)] || 0), 0);
    tombol.innerHTML = IKON_HP + `<span>${T('Phone', 'Buka HP')}</span>` + (n ? `<i>${n}</i>` : '');
    tombol.setAttribute('aria-label', T(`Phone, ${n} unread`, `HP, ${n} pesan belum dibaca`));
  }

  function gambar(dibalas) {
    layar.hidden = !buka;
    if (!buka) return lencana();
    const d = data(),
      c = aktif && kontak().find((x) => x.nama == aktif);
    let isi;
    if (c) {
      const k = id(c.nama);
      delete d.baru[k];
      save();
      const pesan = d.chat[k];
      const ket = c.bos ? T('Boss', 'Atasan') : `${T('Colleague, closeness', 'Rekan, akrab')} ${d.akrab[k] || 0}`,
        tutup = T('Close', 'Tutup');
      isi = `<header><button data-h="kembali" aria-label="${T('Back', 'Kembali')}">‹</button>${avatar(c.nama)}<div><b>${c.nama}</b><small>${ket}</small></div><button data-h="tutup" aria-label="${tutup}">×</button></header>
        <div class="hp-isi" aria-live="polite">${pesan.map(([saya, t], n) => `<div class="gelembung${saya ? ' saya' : ''}${dibalas && n == pesan.length - 1 ? ' telat' : ''}">${t}</div>`).join('')}</div>
        <div class="hp-pilih">${pilihan(c).map(([a, t]) => `<button data-h="${a}">${t}</button>`).join('')}</div>`;
    } else
      isi = `<header><div><b>${T('Messages', 'Pesan')}</b><small>Level ${level() + 1}</small></div><button data-h="tutup" aria-label="${T('Close', 'Tutup')}">×</button></header><div class="hp-isi">${kontak()
        .map((x) => {
          const k = id(x.nama),
            akhir = (d.chat[k] || []).at(-1)?.[1].replace(/<[^>]*>/g, '') || '',
            label = x.bos ? T('boss', 'atasan') : `${T('closeness', 'akrab')} ${d.akrab[k] || 0}`;
          return `<button class="hp-kontak" data-h="buka:${x.nama}">${avatar(x.nama)}<span><b>${x.nama}</b><em>${label}</em><small>${akhir}</small></span>${d.baru[k] ? `<i>${d.baru[k]}</i>` : ''}</button>`;
        })
        .join('')}</div>`;
    layar.innerHTML = `<div class="hp rpg" role="dialog" aria-modal="true" aria-label="HP"><div class="status" aria-hidden="true"><span>${new Date().toTimeString().slice(0, 5)}</span><u></u><span>▮▮▮</span></div>${isi}</div>`;
    const kotak = layar.querySelector('.hp-isi');
    if (c) kotak.scrollTop = kotak.scrollHeight;
    layar.querySelector('button').focus();
    lencana();
  }

  tombol.onclick = () => {
    buka = true;
    aktif = null;
    gambar();
  };
  layar.onclick = (e) => {
    const h = e.target.closest('[data-h]')?.dataset.h;
    if (!h) return;
    if (h == 'tutup') buka = false;
    else if (h == 'kembali') aktif = null;
    else if (h.startsWith('buka:')) aktif = h.slice(5);
    else {
      jawab(kontak().find((x) => x.nama == aktif), h);
      return gambar(h != 'ganti');
    }
    gambar();
  };
  layar.onkeydown = (e) => {
    if (e.key != 'Escape') return;
    buka = false;
    gambar();
  };
  new MutationObserver(lencana).observe(document.getElementById('app'), { childList: true });
  // Halaman awal (#awal) ditutup tanpa mengubah #app
  new MutationObserver(lencana).observe(document.body, { childList: true });
  lencana();
})();
