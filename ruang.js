// Gambar ruang sidang isometrik. Dimuat sebelum skrip utama di index.html.
      // Figur dari gaya Malevolent Mawar
      let g;
      const G = { rt: 0 },
        P = (x, y) => [180 + (x - y) * 14, 66 + (x + y) * 7];
      function ellip(x, y, rx, ry, fill, st) {
        g.beginPath();
        g.ellipse(x, y, rx, ry, 0, 0, 6.2832);
        if (fill) {
          g.fillStyle = fill;
          g.fill();
        }
        if (st) {
          g.strokeStyle = st;
          g.stroke();
        }
      }
      const SCC = {};
      function shd(c, f) {
        const k = c + f;
        let r = SCC[k];
        if (r) return r;
        let h = c.charAt(0) == '#' ? c.slice(1) : '888888';
        if (h.length == 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        const n = parseInt(h, 16),
          ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) =>
            Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f),
          );
        return (SCC[k] = 'rgb(' + ch.join(',') + ')');
      }
      const HRP = ['#0d0b0a', '#1a1210', '#2a1c14', '#3b2a1c', '#8a8a8a', '#120d0b'],
        PNP = ['#1f2736', '#2a2b30', '#3d3529', '#4a5568', '#1b1b1e', '#59503f', '#6b7aa0'];
      function ln2(x1, y1, x2, y2, w, c) {
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(x1, y1);
        g.lineTo(x2, y2);
        g.strokeStyle = shd(c, -0.4);
        g.lineWidth = w;
        g.stroke();
        g.beginPath();
        g.moveTo(x1 - w * 0.14, y1);
        g.lineTo(x2 - w * 0.14, y2);
        g.strokeStyle = c;
        g.lineWidth = w * 0.64;
        g.stroke();
        g.beginPath();
        g.moveTo(x1 - w * 0.26, y1);
        g.lineTo(x2 - w * 0.26, y2);
        g.strokeStyle = shd(c, 0.22);
        g.lineWidth = w * 0.2;
        g.stroke();
      }
      // ---- simulasi waktu: 1 jam sidang = 2 menit; ketuk jam untuk maju 2 jam ----
      const WAKTU = { t0: performance.now() / 1000, geser: 0, paksa: null, kotak: null };
      function matahari() {
        const diam = matchMedia('(prefers-reduced-motion:reduce)').matches,
          jam =
            WAKTU.paksa ??
            (8 + WAKTU.geser + (diam ? 0 : (performance.now() / 1000 - WAKTU.t0) / 120)) % 24,
          f = (jam - 6) / 12,
          siang = f > 0 && f < 1,
          tinggi = siang ? Math.sin(f * Math.PI) : 0;
        return {
          jam,
          siang,
          dx: siang ? Math.cos(f * Math.PI) * (20 - tinggi * 8) : 3,
          dy: siang ? 3 + (1 - tinggi) * 4 : 2,
          a: siang ? 0.2 + tinggi * 0.14 : 0.2,
        };
      }
      // bayangan jatuh dari telapak kaki, menjauhi matahari
      function bayangan(x, y, m) {
        const p = Math.hypot(m.dx, m.dy),
          r = Math.atan2(m.dy, m.dx);
        g.save();
        g.beginPath();
        [P(0, 0), P(30, 0), P(30, 30), P(0, 30)].forEach((q) => g.lineTo(q[0], q[1]));
        g.clip();
        g.translate(x + m.dx * 0.3, y + m.dy * 0.3);
        g.rotate(r);
        cahaya(0, 0, p * 0.35 + 5, 3.4, `rgba(20,12,8,${m.a * 1.3})`);
        g.restore();
      }
      function bola(x, y, r, c) {
        const q = g.createRadialGradient(x - r * 0.4, y - r * 0.45, r * 0.1, x, y, r * 1.08);
        q.addColorStop(0, shd(c, 0.32));
        q.addColorStop(0.5, c);
        q.addColorStop(1, shd(c, -0.45));
        ellip(x, y, r, r * 1.06, q);
      }
      const fase = () => {
        const m = matahari();
        return !m.siang ? 'malam' : m.jam < 8.5 ? 'pagi' : m.jam > 16 ? 'senja' : 'siang';
      };
      // sorot matahari yang masuk lewat jendela ke lantai
      function sinarJendela() {
        const m = matahari();
        if (!m.siang) return;
        const f = (m.jam - 6) / 12,
          c = Math.cos(f * Math.PI),
          tinggi = Math.sin(f * Math.PI),
          L = 1.1 + (1 - tinggi) * 2.6,
          warna = m.jam < 8.5 || m.jam > 16 ? '255,190,110' : '255,244,200';
        for (const [kiri, daftar, kuat] of [
          [1, [2.5, 5, 11.5], 0.5 + c * 0.5],
          [0, [2.3, 10.2, 12.4], 0.5 - c * 0.5],
        ])
          for (const i of daftar) {
            const q = (a, d) => (kiri ? at(d, a + (d - 0.3) * c * 0.5) : at(a + (d - 0.3) * c * 0.5, d)),
              p0 = q(i, 0.3),
              p1 = q(i, 0.3 + L),
              gr = g.createLinearGradient(p0[0], p0[1], p1[0], p1[1]);
            gr.addColorStop(0, `rgba(${warna},${0.05 + kuat * 0.18})`);
            gr.addColorStop(1, `rgba(${warna},0)`);
            for (const [a0, a1] of [[-0.42, -0.03], [0.03, 0.42]])
              isi([q(i + a0, 0.3), q(i + a1, 0.3), q(i + a1, 0.3 + L), q(i + a0, 0.3 + L)], gr);
          }
      }
      const LAMPU = [[72, 92], [150, 122], [310, 80]];
      const GELAP = document.createElement('canvas');
      function cahaya(x, y, rx, ry, c, c2 = g) {
        c2.save();
        c2.translate(x, y);
        c2.scale(1, ry / rx);
        const q = c2.createRadialGradient(0, 0, 0, 0, 0, rx);
        q.addColorStop(0, c);
        q.addColorStop(1, c.replace(/[\d.]+\)$/, '0)'));
        c2.fillStyle = q;
        c2.fillRect(-rx, -rx, rx * 2, rx * 2);
        c2.restore();
      }
      function malam(cv) {
        GELAP.width = cv.width >> 1;
        GELAP.height = cv.height >> 1;
        const d = GELAP.getContext('2d');
        d.fillStyle = 'rgba(8,12,38,.6)';
        d.fillRect(0, 0, GELAP.width, GELAP.height);
        const t = g.getTransform();
        d.setTransform(t.a / 2, 0, 0, t.d / 2, t.e / 2, t.f / 2);
        d.globalCompositeOperation = 'destination-out';
        for (const [x, y] of LAMPU) {
          cahaya(x, y + 52, 74, 52, 'rgba(0,0,0,.92)', d);
          cahaya(x, y + 8, 30, 30, 'rgba(0,0,0,.7)', d);
        }
        cahaya(248, 108, 68, 48, 'rgba(0,0,0,.6)', d); // lampu meja majelis
        cahaya(115, 185, 80, 46, 'rgba(0,0,0,.35)', d); // bangku hadirin depan
        g.save();
        g.globalCompositeOperation = 'source-atop';
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.drawImage(GELAP, 0, 0, cv.width, cv.height);
        g.restore();
        g.save();
        g.globalCompositeOperation = 'lighter';
        for (const [x, y] of LAMPU) {
          cahaya(x, y + 52, 62, 40, 'rgba(255,180,90,.14)');
          cahaya(x, y + 3, 16, 14, 'rgba(255,215,140,.55)');
        }
        g.restore();
      }
      function lampuGantung(nyala) {
        for (const [x, y] of LAMPU) {
          g.fillStyle = '#2a2018';
          g.fillRect(x - 0.35, y - 34, 0.7, 30);
          poly([[x - 3, y - 4], [x + 3, y - 4], [x + 8, y + 3], [x - 8, y + 3]], '#7a5a24');
          ellip(x, y + 3, 8, 2.2, nyala ? '#fff0bd' : '#cfc6a8', '#c9a25a');
        }
      }
      function isi(pts, c) {
        g.beginPath();
        pts.forEach((p) => g.lineTo(p[0], p[1]));
        g.closePath();
        g.fillStyle = c;
        g.fill();
      }
      // ===== Jalannya persidangan (disederhanakan untuk game, mengikuti urutan KUHAP 2025) =====
      // tiap tahap: [judul, keterangan, [[pembicara, ucapan], ...], palu]
      // Babak pada ronde r: siapa yang boleh dipanggil dan siapa bicara lebih dulu.
      // Dua ronde terakhir untuk argumen penutup, sisanya pembuktian.
      function babak(r = S.r || 1) {
        const t = (en, id) => (S.lang == 'en' ? en : id),
          n = RONDE(),
          bukti = Math.max(1, n - 2),
          semua = C()[4].map((w, i) => i),
          pihak = (p) => {
            const a = semua.filter((i) => C()[4][i][2] == p);
            return a.length ? a : semua;
          },
          b = (k, nama, saksi, o = {}) => ({ k, nama, saksi, terdakwa: false, dulu: 0, penutup: false, ...o });
        if (S.sys == 'us') {
          if (r > bukti)
            return r < n
              ? b('penutup', t('Closing arguments', 'Argumen penutup'), [], { penutup: true })
              : b('bantah', t('Rebuttal', 'Bantahan penutup'), [], { penutup: true });
          return r <= Math.ceil(bukti / 2)
            ? b('penuntut', t('Prosecution case', 'Pembuktian penuntut'), pihak(0))
            : b('bela', t('Defense case', 'Pembuktian pembela'), pihak(1), { terdakwa: true, dulu: 1 });
        }
        if (r > bukti)
          return r < n
            ? b('tuntut', t('Demand & plea', 'Tuntutan & pledoi'), [], { penutup: true })
            : b('balas', t('Reply & rejoinder', 'Replik & duplik'), [], { penutup: true });
        const urut = [['saksi0'], ['saksi0', 'akhir'], ['saksi0', 'saksi1', 'akhir'], ['saksi0', 'saksi1', 'surat', 'terdakwa']],
          k = bukti <= 4 ? urut[bukti - 1][r - 1] : ['saksi0', 'saksi1', 'surat', 'terdakwa'][Math.floor(((r - 1) * 4) / bukti)];
        if (k == 'saksi0') return b(k, t('Prosecution witnesses', 'Saksi penuntut'), pihak(0));
        if (k == 'saksi1') return b(k, t('Defense witnesses', 'Saksi meringankan'), pihak(1), { dulu: 1 });
        if (k == 'surat') return b(k, t('Documents & exhibits', 'Surat & barang bukti'), []);
        if (k == 'akhir') return b(k, t('Witnesses & defendant', 'Saksi & terdakwa'), semua, { terdakwa: true });
        return b('terdakwa', t('Defendant examination', 'Pemeriksaan terdakwa'), [], { terdakwa: true });
      }
      function daftarSidang(bagian) {
        const t = (en, id) => (S.lang == 'en' ? en : id),
          c = C(),
          d = D(),
          us = S.sys == 'us',
          nama = c[1],
          dakwa = c[2].replace(/\.\s*$/, ''),
          hakim = t(us ? 'Judge' : 'Presiding judge', 'Hakim Ketua'),
          jaksa = t('Prosecutor', us ? 'Jaksa' : 'Penuntut Umum'),
          bela = t('Defense counsel', 'Advokat'),
          tdw = `${nama} (${t('defendant', 'terdakwa')})`,
          panitera = t(us ? 'Bailiff' : 'Court clerk', us ? 'Petugas' : 'Panitera'),
          saksi = (p) => c[4].filter((w) => w[2] == p).map((w) => `${w[0]} (${w[1]})`).join(', ') || t('none', 'tidak ada'),
          gugur = S.dead || [],
          bukti = (p, hidup = 1) =>
            c[3].filter((e, i) => e[1] == p && !gugur.includes(i) == !!hidup).map((e) => `“${e[0]}”`).join(', ');

        if (bagian == 'buka') {
          const awal = us
            ? [
                [t('Court is in session', 'Sidang dimulai'), t('The judge takes the bench.', 'Hakim naik ke mimbar.'), [[panitera, t('All rise.', 'Hadirin dimohon berdiri.')], [hakim, t('Be seated. We are on the record.', 'Silakan duduk. Sidang dicatat.')]], 1],
                [t('The jury', 'Juri'), t('Twelve jurors are chosen and sworn.', 'Dua belas juri dipilih dan disumpah.'), [[hakim, t('Can each of you be fair and impartial?', 'Apakah Anda sanggup bersikap adil?')], [t('Jurors', 'Para juri'), t('We can.', 'Sanggup.')], [hakim, t('The defendant is presumed innocent. Guilt must be proven beyond a reasonable doubt.', 'Terdakwa dianggap tidak bersalah. Kesalahan harus dibuktikan tanpa keraguan yang beralasan.')]]],
                [t('The charge', 'Dakwaan'), t('The charge is read to the defendant.', 'Dakwaan dibacakan kepada terdakwa.'), [[hakim, `${nama}, ${t('you are charged as follows', 'Anda didakwa sebagai berikut')}: ${dakwa}. ${t('How do you plead?', 'Bagaimana jawaban Anda?')}`], [tdw, t('Not guilty.', 'Tidak bersalah.')]]],
              ]
            : [
                [t('The hearing opens', 'Sidang dibuka'), t('Everyone stands as the judges enter.', 'Hadirin berdiri saat hakim masuk.'), [[panitera, t('The judges are entering. All rise.', 'Majelis hakim memasuki ruang sidang, hadirin dimohon berdiri.')], [hakim, t('This criminal hearing is open and open to the public.', 'Sidang perkara pidana ini saya nyatakan dibuka dan terbuka untuk umum.')]], 3],
                [t('Defendant identity', 'Identitas terdakwa'), t('The defendant is brought in and identified.', 'Terdakwa dihadapkan dan identitasnya diperiksa.'), [[hakim, t('Bring in the defendant. State your name.', 'Penuntut Umum, hadapkan terdakwa. Siapa nama Saudara?')], [tdw, `${nama}, ${t('Your Honor', 'Yang Mulia')}.`], [hakim, t('Are you well and ready to follow the hearing?', 'Saudara sehat dan siap mengikuti sidang?')], [tdw, t('I am ready.', 'Sehat dan siap, Yang Mulia.')], [hakim, t('Listen carefully to everything said here.', 'Perhatikan baik-baik segala yang Saudara dengar di sidang.')]]],
                [t('The indictment', 'Surat dakwaan'), t('The prosecutor reads the indictment.', 'Penuntut Umum membacakan surat dakwaan.'), [[jaksa, `${t('The defendant', 'Terdakwa')} ${nama} ${t('is charged with', 'didakwa')}: ${dakwa}.`], [jaksa, d[2].slice(0, 3).join(' ')], [hakim, t('Do you understand the charge?', 'Apakah Saudara mengerti isi dakwaan?')], [tdw, t('I understand.', 'Mengerti, Yang Mulia.')], [hakim, t('Does the defense object to the indictment?', 'Apakah akan mengajukan perlawanan?')], [bela, t('No. We proceed to evidence.', 'Tidak, Yang Mulia. Kami lanjut ke pembuktian.')]]],
              ];
          return [
            ...awal,
            [t('Opening statements', 'Pernyataan pembuka'), t('Each side outlines its evidence. This is not yet proof.', 'Kedua pihak menggambarkan buktinya. Ini belum menjadi pembuktian.'), [[jaksa, `${t('We will present', 'Kami akan mengajukan')} ${bukti(0) || t('our witnesses', 'saksi-saksi kami')}. ${t('Witnesses', 'Saksi')}: ${saksi(0)}.`], [bela, `${t('We will show another side', 'Kami akan menunjukkan sisi lain')}. ${t('Witnesses', 'Saksi')}: ${saksi(1)}.`]]],
            [t('Evidence begins', 'Pembuktian dimulai'), t('Witnesses are sworn before they testify. The side that brings a witness asks first.', 'Saksi disumpah sebelum memberi keterangan. Pihak yang menghadirkan bertanya lebih dulu.'), [[hakim, `${jaksa}, ${t('call your first witness.', 'silakan hadirkan saksi pertama.')}`], [t('Witness', 'Saksi'), t('I swear to tell the truth, and nothing but the truth.', 'Saya bersumpah akan menerangkan yang sebenarnya, tidak lain dari yang sebenarnya.')]], 1],
          ];
        }
        const argJaksa = bukti(0)
          ? `${t('These exhibits still stand', 'Alat bukti ini tetap tidak terbantahkan')}: ${bukti(0)}.`
          : t('The testimony we heard is consistent.', 'Keterangan yang kita dengar saling bersesuaian.');
        const kartu = (judul, ket, baris, palu) => [[judul, ket, baris, palu]];
        const peralihan = {
          bela: () => kartu(t('The prosecution rests', 'Penuntut selesai'), t('The defense case begins. The defense asks first.', 'Giliran pembela bertanya lebih dulu.'), [[jaksa, t('Your Honor, the government rests.', 'Yang Mulia, penuntut selesai.')], [bela, t('We move for acquittal.', 'Kami memohon pembebasan.')], [hakim, t('Denied. Call your first witness.', 'Ditolak. Panggil saksi pertama Anda.')]], 1),
          saksi1: () => kartu(t('Defense witnesses', 'Saksi yang meringankan'), t('The defense asks its own witnesses first.', 'Advokat bertanya lebih dulu kepada saksinya.'), [[hakim, t('The prosecution witnesses are done. Defense, call yours.', 'Saksi Penuntut Umum sudah cukup. Advokat, silakan hadirkan saksi.')], [bela, `${t('We call', 'Kami hadirkan')} ${saksi(1)}.`]], 1),
          surat: () => kartu(t('Documents and exhibits', 'Surat dan barang bukti'), t('The court shows the exhibits to the defendant.', 'Majelis memperlihatkan barang bukti kepada terdakwa.'), [[hakim, `${t('Do you recognise these', 'Saudara mengenali')}: ${c[3].map((e) => `“${e[0]}”`).join(', ')}?`], [tdw, t('I will explain them in my statement.', 'Akan saya jelaskan dalam keterangan saya, Yang Mulia.')]]),
          terdakwa: () => kartu(t('Defendant examination', 'Pemeriksaan terdakwa'), t('The defendant is examined last and is not sworn.', 'Terdakwa diperiksa terakhir dan tidak disumpah.'), [[hakim, t('We will now hear the defendant. Answer freely.', 'Sekarang kita dengar keterangan terdakwa. Jawablah dengan bebas.')], [tdw, t('Yes, Your Honor.', 'Baik, Yang Mulia.')]], 1),
          akhir: () => peralihan.terdakwa(),
          tuntut: () => kartu(t('Examination closed', 'Pemeriksaan selesai'), t('The prosecutor states the demand, then the defense answers.', 'Penuntut Umum menuntut, lalu advokat membela.'), [[hakim, t('The examination is declared complete. Prosecutor, your demand.', 'Pemeriksaan perkara dinyatakan selesai. Penuntut Umum, silakan ajukan tuntutan.')], [jaksa, argJaksa]], 1),
          balas: () => kartu(t('Reply and rejoinder', 'Replik dan duplik'), t('The defense has the last word.', 'Pembela mendapat giliran terakhir.'), [[hakim, t('Prosecutor, do you wish to reply?', 'Penuntut Umum, apakah akan mengajukan replik?')], [jaksa, t('We do, Your Honor.', 'Ya, Yang Mulia.')], [hakim, t('The defense may answer after that.', 'Advokat dapat menyampaikan duplik setelahnya.')]]),
          penutup: () => kartu(t('Evidence is closed', 'Pembuktian ditutup'), t('No new evidence. The prosecution argues first.', 'Tidak ada bukti baru. Penuntut bicara lebih dulu.'), [[hakim, t('The evidence is closed. We will hear closing arguments.', 'Pembuktian selesai. Kita dengar argumen penutup.')]], 1),
          bantah: () => kartu(t('Rebuttal', 'Bantahan penutup'), t('The prosecution speaks last because it carries the burden of proof.', 'Penuntut bicara terakhir karena memikul beban pembuktian.'), [[hakim, t('Any rebuttal from the prosecution?', 'Ada bantahan dari penuntut?')], [jaksa, t('Yes, Your Honor.', 'Ada, Yang Mulia.')]]),
        };
        if (peralihan[bagian]) return peralihan[bagian]();
        if (bagian != 'tutup') return;
        if (us)
          return [
            [t('Jury instructions', 'Instruksi juri'), t('The judge explains the law.', 'Hakim menjelaskan hukumnya.'), [[hakim, t('Your verdict must be unanimous. You may retire.', 'Putusan harus bulat. Silakan berunding.')]], 1],
            [t('Deliberation', 'Musyawarah juri'), t('The jury deliberates in private.', 'Juri berunding tertutup.'), [[t('Foreperson', 'Ketua juri'), t('We have reached our decision.', 'Kami sudah selesai berunding.')]]],
          ];
        return [
          [t('Last statement', 'Kata terakhir'), t('The pleadings are complete.', 'Jawab-menjawab selesai.'), [[hakim, t('Anything more from the defendant?', 'Ada lagi yang ingin disampaikan terdakwa?')], [tdw, t('I ask for a just decision.', 'Saya mohon putusan yang seadil-adilnya, Yang Mulia.')]]],
          [t('Deliberation', 'Musyawarah'), t('The court deliberates in private.', 'Hakim bermusyawarah secara tertutup.'), [[hakim, t('The hearing is adjourned for deliberation.', 'Sidang diskors untuk musyawarah.')]], 1],
          [t('Judgment', 'Pembacaan putusan'), t('Read in a hearing open to the public.', 'Dibacakan dalam sidang terbuka untuk umum.'), [[hakim, t('The hearing resumes. Weighing the exhibits, the testimony and the defense, the court rules as follows.', 'Sidang dibuka kembali. Menimbang alat bukti, keterangan saksi, dan pembelaan, majelis memutuskan sebagai berikut.')]], 1],
        ];
      }
      function urutanSidang(bagian) {
        const daftar = daftarSidang(bagian);
        if (!daftar) return;
        const t = (en, id) => (S.lang == 'en' ? en : id);
        document.getElementById('urutan')?.remove();
        const el = document.createElement('div');
        el.id = 'urutan';
        let i = 0;
        const isiKartu = () => {
          const [judul, ket, baris, palu] = daftar[i];
          el.innerHTML = `<div class="risalah" role="dialog" aria-modal="true" aria-label="${judul}">
            <div class="jalur">${daftar.map((_, n) => `<i class="${n <= i ? 'on' : ''}"></i>`).join('')}</div>
            <h3>${judul}</h3><p class="ket">${ket}</p>
            <div class="dialog">${baris.map(([siapa, ucap], n) => `<p style="animation-delay:${n * 0.7}s"><b>${siapa}</b>${ucap}</p>`).join('')}${palu ? `<p class="palu" style="animation-delay:${baris.length * 0.7}s">${t('Gavel', 'Palu diketuk')} ${palu}×</p>` : ''}</div>
            <div class="aksi"><button data-x="lewati">${t('Skip', 'Lewati')}</button><button data-x="ya">${i < daftar.length - 1 ? t('Next', 'Lanjut') : t('Continue', 'Teruskan')}</button></div></div>`;
          el.querySelector('[data-x="ya"]').focus();
        };
        el.onclick = (e) => {
          e.stopPropagation();
          const x = e.target.closest('[data-x]')?.dataset.x;
          if (!x) return;
          if (x == 'lewati' || ++i >= daftar.length) el.remove();
          else isiKartu();
        };
        document.body.appendChild(el);
        isiKartu();
      }
      function labelTahap() {
        const teksT = babak(Math.min(S.r || 1, RONDE())).nama;
        g.save();
        g.font = 'bold 7px sans-serif';
        g.textAlign = 'left';
        g.textBaseline = 'middle';
        g.fillStyle = 'rgba(12,14,24,.8)';
        g.fillRect(4, 22, g.measureText(teksT).width + 10, 13);
        g.fillStyle = '#f0d77a';
        g.fillText(teksT, 9, 29);
        g.restore();
      }
      function suasanaWaktu(cv) {
        const m = matahari(),
          h = m.jam;
        if (!m.siang) {
          lampuGantung(true);
          malam(cv);
        }
        else if (h < 8.5 || h > 16) {
          g.save();
          g.globalCompositeOperation = 'source-atop';
          g.fillStyle = h < 9 ? 'rgba(255,170,90,.12)' : 'rgba(255,105,40,.18)';
          g.fillRect(-400, -400, 1200, 1100);
          g.restore();
        }
        // penunjuk jam
        const jj = String(h | 0).padStart(2, '0') + ':' + String(((h % 1) * 60) | 0).padStart(2, '0');
        g.save();
        g.fillStyle = 'rgba(12,14,24,.8)';
        g.fillRect(292, 4, 56, 15);
        ellip(301, 11.5, 3.6, 3.6, m.siang ? '#ffd45a' : '#cfd8ff');
        if (!m.siang) ellip(302.8, 10.3, 3, 3, '#0c0e18');
        g.fillStyle = '#fff';
        g.font = 'bold 9px sans-serif';
        g.textAlign = 'left';
        g.textBaseline = 'middle';
        g.fillText(jj, 309, 12);
        const T = g.getTransform(),
          a = T.transformPoint(new DOMPoint(292, 4)),
          b = T.transformPoint(new DOMPoint(348, 19));
        WAKTU.kotak = [a.x, a.y, b.x, b.y];
        g.restore();
        cv.onclick = (e) => {
          const r = cv.getBoundingClientRect(),
            x = ((e.clientX - r.left) * cv.width) / r.width,
            y = ((e.clientY - r.top) * cv.height) / r.height,
            k = WAKTU.kotak;
          // area ketuk diperlebar agar mudah disentuh di HP
          if (k && x > k[0] - 20 && x < k[2] + 20 && y > k[1] - 20 && y < k[3] + 20) {
            WAKTU.geser += 2;
            drawRoom();
          }
        };
      }
      function person(x, y, body, head, o = {}) {
        const [sx, sy0] = P(x, y),
          sy = sy0 - (o.z || 0),
          id = o.id,
          T = G.rt || 0;
        let st = { sp: 0, fx: 1, bk: 0, ph: 0, h: 0.5 };
        if (id) {
          st = id._m;
          if (!st)
            st = id._m = {
              px: sx,
              py: sy0,
              ph: Math.random() * 6.28,
              sp: 0,
              fx: 1,
              bk: 0,
              t: T,
              h: Math.random(),
            };
          const dt = T - st.t;
          if (dt > 1e-4) {
            const dx = sx - st.px,
              dy = sy0 - st.py;
            st.sp += (Math.min(Math.hypot(dx, dy) / dt, 90) - st.sp) * Math.min(1, dt * 8);
            if (Math.abs(dx) > 0.03) st.fx = dx > 0 ? 1 : -1;
            if (Math.abs(dy) > 0.03 || Math.abs(dx) > 0.03)
              st.bk += ((dy < -0.03 ? 1 : 0) - st.bk) * Math.min(1, dt * 6);
            st.ph += dt * (3 + st.sp * 0.2);
            st.px = sx;
            st.py = sy0;
            st.t = T;
          } else if (dt < 0) st.t = T;
        }
        if (o.hh != null) st.h = o.hh;
        let f = st.fx,
          bk = st.bk > 0.5;
        if (o.sh) {
          const fc = o.face | 0;
          bk = fc == 1 || fc == 2;
          f = fc < 2 ? -1 : 1;
        }
        if (o.depan) {
          bk = false;
          f = 1;
        }
        const sa = bk ? 1 : -1,
          amp = o.pan ? 1.1 : Math.min(1, st.sp / 12),
          ph = st.ph,
          hi = (st.h * 997) | 0,
          cop = !!o.sh,
          hairC = HRP[hi % 6],
          pant = o.pant || (cop ? '#1a2236' : PNP[hi % 7]),
          dudukY = o.sit ? 3.4 : 0,
          shoe = cop ? '#0e0f12' : '#1a1a1e',
          hand = cop ? '#101216' : head,
          longH = !cop && !o.umb && st.h > 0.8,
          shortSl = !cop && !o.umb && !o.cam && st.h < 0.35,
          wd = cop ? 5 : 4.4,
          hy = -22.8 + Math.sin(T * 2.2 + st.h * 40) * 0.35,
          kedip = (T + st.h * 11) % 4.3 < 0.14 ? 0.1 : 0.5,
          jt = o.pan ? Math.sin(T * 30) : 0;
        if (!o.sit) bayangan(sx, sy0, G.m || (G.m = matahari()));
        ellip(sx, o.sit ? sy : sy0, 6, 2.8, 'rgba(0,0,0,.28)');
        ellip(sx, o.sit ? sy : sy0, 3.4, 1.5, 'rgba(0,0,0,.25)');
        g.save();
        g.translate(sx + jt * 0.5, sy + (-Math.abs(Math.sin(ph)) * 0.9 * amp + jt * 0.4));
        g.scale(1.06, 1.06); // 15% lebih besar agar jelas di HP
        for (let i = 0; i < 2; i++) {
          const q = i ? 1 : -1,
            p = Math.sin(ph + i * Math.PI) * amp,
            lift = Math.max(0, p),
            hx = q * 1.7,
            fx2 = hx + q * (0.3 + (o.pan ? 0.8 : 0)),
            fy = -lift * 2.6,
            ky = -5.2 - lift * 1.8,
            kx = hx + (fx2 - hx) * 0.5 + q * 0.25;
          if (o.sit) {
            ln2(hx, -6.6, hx + q * 1.4, -5.4, 3.1, pant);
            ln2(hx + q * 1.4, -5.4, fx2, fy - 0.7, 2.7, pant);
          } else {
            ln2(hx, -10, kx, ky, 3.1, pant);
            ln2(kx, ky, fx2, fy - 0.7, 2.7, pant);
          }
          ellip(fx2 + f * 0.5, fy - 0.6, 2.2, 1.25, shoe);
          ellip(fx2 + f * 0.5 - 0.5, fy - 0.9, 1.1, 0.5, shd(shoe, 0.3));
        }
        g.translate(0, dudukY);
        g.fillStyle = cop ? '#14171c' : shd(head, -0.25);
        g.fillRect(-1, -21, 2, 2.6);
        g.beginPath();
        g.moveTo(-wd + 0.6, -17.8);
        g.quadraticCurveTo(-wd, -18.8, -wd + 1.5, -19);
        g.lineTo(wd - 1.5, -19);
        g.quadraticCurveTo(wd, -18.8, wd - 0.6, -17.8);
        g.lineTo(wd - 1.3, -10);
        g.quadraticCurveTo(0, -9, -wd + 1.3, -10);
        g.closePath();
        g.fillStyle = body;
        g.fill();
        g.save();
        g.clip();
        const sil = g.createLinearGradient(-wd, 0, wd, 0);
        sil.addColorStop(0, 'rgba(0,0,0,.18)');
        sil.addColorStop(0.28, 'rgba(255,255,255,.26)');
        sil.addColorStop(0.55, 'rgba(0,0,0,0)');
        sil.addColorStop(1, 'rgba(0,0,0,.48)');
        g.fillStyle = sil;
        g.fillRect(-6, -20, 12, 12);
        ellip(0, -19, 3, 1.5, 'rgba(0,0,0,.25)');
        g.fillStyle = 'rgba(0,0,0,.18)';
        g.fillRect(-6, -11.8, 12, 2);
        g.fillStyle = 'rgba(255,255,255,.1)';
        g.fillRect(-6, -19.4, 12, 1.2);
        if (cop) {
          g.fillStyle = 'rgba(0,0,0,.3)';
          g.fillRect(-1, -18.6, 2, 8);
        }
        g.restore();
        if (o.suit && !bk) {
          g.fillStyle = '#f4f1ea';
          g.beginPath();
          g.moveTo(-1.9, -19);
          g.lineTo(1.9, -19);
          g.lineTo(0, -14.2);
          g.closePath();
          g.fill();
          g.fillStyle = o.tie || '#14161a';
          g.fillRect(-0.5, -18.6, 1, 4.4);
        }
        g.fillStyle = cop ? '#0b0d12' : shd(pant, -0.1);
        g.fillRect(-wd + 1.2, -11.2, 2 * wd - 2.4, 1.2);
        if (o.umb) {
          g.strokeStyle = '#8a9099';
          g.lineWidth = 0.9;
          g.beginPath();
          g.moveTo(1, -27.4);
          g.lineTo(5.2, -16.8);
          g.stroke();
        }
        for (let i = 0; i < 2; i++) {
          const q = i ? 1 : -1,
            a = Math.sin(ph + (1 - i) * Math.PI) * amp;
          let ex = q * (wd + 0.7),
            ey = -14.2 - a * 0.6,
            hx = q * (wd + 0.5),
            hy2 = -10.6 - a * 1.5;
          if (o.pan) {
            ex = q * (wd + 1.6);
            ey = -20.5;
            hx = q * (wd + 2.4);
            hy2 = -25 + Math.sin(T * 25 + i * 2) * 1.3;
          } else if (o.umb && q == 1) {
            ex = wd + 0.9;
            ey = -14;
            hx = 5.2;
            hy2 = -16.6;
          } else if (o.cam && q == 1) {
            ex = wd - 0.4;
            ey = -14.5;
            hx = 2.6;
            hy2 = -17.4;
          } else if (cop && q == sa) {
            ex = q * (wd + 0.1);
            ey = -13.8;
            hx = q * 5.6;
            hy2 = -9;
          }
          if (o.ketik) {
            ex = q * wd;
            ey = -14;
            hx = q * 2;
            hy2 = -13 + Math.sin(T * 22 + i * 3) * 0.9;
          } else if (o.gaya && q == 1) {
            ex = wd + 1.6;
            ey = -15.5 + Math.sin(T * 4) * 0.8;
            hx = wd + 3.2 + Math.sin(T * 2.5);
            hy2 = -18 + Math.sin(T * 5) * 2.4;
          }
          const sc = shortSl ? head : body;
          bola(q * (wd - 0.6), -17.4, 1.7, body);
          ln2(q * (wd - 0.5), -17.8, ex, ey, 2.7, body);
          ln2(ex, ey, hx, hy2, 2.4, sc);
          ellip(hx, hy2 + 0.3, 1.35, 1.45, hand);
          ellip(hx - 0.4, hy2 - 0.1, 0.5, 0.5, shd(hand, 0.25));
        }
        if (o.cam) {
          g.fillStyle = '#14161a';
          g.fillRect(0.5, -19.6, 4.4, 3.2);
          g.fillStyle = '#2b3038';
          g.fillRect(0.5, -19.6, 4.4, 0.8);
          ellip(2.7, -17.9, 1.05, 1.05, '#9ad0ee');
          ellip(2.4, -18.2, 0.35, 0.35, '#fff');
          g.fillStyle = '#fff';
          g.fillRect(3.7, -20.3, 1.1, 0.7);
          g.strokeStyle = '#222';
          g.lineWidth = 0.7;
          g.beginPath();
          g.moveTo(-1.3, -19);
          g.lineTo(-1, -12.5);
          g.stroke();
        }
        if (o.toga) {
          poly(
            [
              [-4.6, -19],
              [4.6, -19],
              [6.2, -2],
              [-6.2, -2],
            ],
            '#121214',
          );
          for (const q of [-1, 1])
            poly(
              [
                [q * 3.8, -18.6],
                [q * 6, -17],
                [q * 8.6, -9],
                [q * 4.6, -9.5],
              ],
              '#1b1b1f',
            );
          if (!bk) {
            for (const q of [-1, 1])
              poly(
                [
                  [q * 3.4, -19],
                  [q * 0.8, -19],
                  [q * 0.8, -7],
                  [q * 2.6, -7],
                ],
                o.toga,
              );
            poly(
              [
                [-1.5, -19.4],
                [1.5, -19.4],
                [1.9, -14.5],
                [0.2, -15.5],
                [0, -14.5],
                [-0.2, -15.5],
                [-1.9, -14.5],
              ],
              '#fff',
            );
          }
        }
        if (longH && !bk) ellip(0, hy + 1.4, 3.9, 4, hairC);
        if (!cop) for (const q of [-1, 1]) bola(q * 3.45, hy + 0.5, 0.85, head);
        bola(0, hy, 3.55, head);
        if (cop) {
          if (!bk) {
            g.fillStyle = 'rgba(150,215,255,.55)';
            g.fillRect(-2.8, hy - 0.2, 5.6, 1.9);
            g.fillStyle = 'rgba(255,255,255,.35)';
            g.fillRect(-2.8, hy - 0.2, 5.6, 0.5);
          }
          g.strokeStyle = shd(head, 0.3);
          g.lineWidth = 0.6;
          g.beginPath();
          g.arc(0, hy - 0.2, 3.3, Math.PI * 1.05, Math.PI * 1.95);
          g.stroke();
        } else {
          if (bk) ellip(-0.2, hy - 0.1, 3.4, 3.4, hairC);
          else {
            g.fillStyle = hairC;
            g.beginPath();
            g.arc(0, hy - 0.2, 3.5, Math.PI * 1.04, Math.PI * 1.96);
            g.closePath();
            g.fill();
            const ex = f * 0.55;
            ellip(-1.25 + ex, hy + 0.4, 0.45, kedip, '#15110e');
            ellip(1.25 + ex, hy + 0.4, 0.45, kedip, '#15110e');
            for (const q of [-1.25, 1.25]) {
              ln2(q + ex - 0.7, hy - 0.55, q + ex + 0.7, hy - 0.65, 0.45, hairC);
            }
            ellip(ex * 1.4 + 0.25, hy + 1.45, 0.4, 0.7, shd(head, -0.28));
            ellip(ex * 1.4 - 0.05, hy + 1.25, 0.3, 0.5, shd(head, 0.3));
            ellip(ex, hy + 2.45, 0.9, 0.3, shd(head, -0.45));
            ellip(-1.3, hy - 2.4, 1.5, 0.55, 'rgba(255,255,255,.22)');
          }
        }
        if (o.hijab) {
          g.fillStyle = o.hijab;
          g.beginPath();
          g.arc(0, hy - 0.2, 3.9, Math.PI * 0.95, Math.PI * 2.05);
          g.lineTo(4.4, -17.5);
          g.lineTo(-4.4, -17.5);
          g.closePath();
          g.fill();
          if (!bk) ellip(f * 0.4, hy + 0.5, 2.5, 2.7, head);
          if (!bk) for (const q of [-1, 1]) ellip(q * 1.05 + f * 0.5, hy + 0.2, 0.4, 0.45, '#15110e');
        }
        if (o.peci)
          poly(
            [
              [-3, hy - 2],
              [-2.4, hy - 4.6],
              [2.4, hy - 4.6],
              [3, hy - 2],
            ],
            '#15151a',
          );
        if (o.pet) {
          poly(
            [
              [-3.5, hy - 2],
              [-2.8, hy - 4.8],
              [2.8, hy - 4.8],
              [3.5, hy - 2],
            ],
            '#1f3a6a',
          );
          g.fillStyle = '#f0d77a';
          g.fillRect(-0.8, hy - 4, 1.6, 1.4);
          if (!bk) ellip(-2.2, -16, 0.9, 1.1, '#f0d77a');
        }
        if (o.helm) {
          g.fillStyle = '#146b3c';
          g.beginPath();
          g.arc(0, hy - 0.6, 4.2, Math.PI, 0);
          g.closePath();
          g.fill();
        }
        if (o.glass && !bk) {
          g.strokeStyle = '#111';
          g.lineWidth = 0.45;
          for (const q of [-1, 1]) g.strokeRect(q * 1.25 + f * 0.55 - 0.95, hy - 0.35, 1.9, 1.5);
        }
        if (o.red) {
          g.fillStyle = '#d83a2a';
          g.fillRect(-3.5, hy - 1.9, 7, 1.6);
          g.fillStyle = '#a02418';
          g.fillRect(-3.5, hy - 0.5, 7, 0.4);
          ellip(-f * 3.6, hy - 1.2, 1.1, 0.8, '#d83a2a');
        }
        if (o.star) {
          g.fillStyle = '#ffe066';
          g.beginPath();
          g.moveTo(0, -32);
          g.lineTo(2, -29.8);
          g.lineTo(0, -27.6);
          g.lineTo(-2, -29.8);
          g.closePath();
          g.fill();
        }
        if (o.umb) {
          g.fillStyle = '#0d0e11';
          g.beginPath();
          g.moveTo(-10.5, -28);
          g.quadraticCurveTo(0, -42, 10.5, -28);
          g.quadraticCurveTo(5.2, -26.3, 0, -27.4);
          g.quadraticCurveTo(-5.2, -26.3, -10.5, -28);
          g.fill();
          g.strokeStyle = '#3a4048';
          g.lineWidth = 0.6;
          g.beginPath();
          g.moveTo(0, -35.4);
          g.lineTo(-6, -27.1);
          g.moveTo(0, -35.4);
          g.lineTo(0, -27.4);
          g.moveTo(0, -35.4);
          g.lineTo(6, -27.1);
          g.stroke();
          g.strokeStyle = 'rgba(255,255,255,.28)';
          g.lineWidth = 0.8;
          g.beginPath();
          g.moveTo(-8.6, -29.6);
          g.quadraticCurveTo(-4.5, -36.2, -0.5, -35.4);
          g.stroke();
          g.fillStyle = 'rgba(0,0,0,.35)';
          g.beginPath();
          g.moveTo(10.5, -28);
          g.quadraticCurveTo(8, -34, 1, -35.4);
          g.quadraticCurveTo(7, -31, 5.2, -26.3);
          g.fill();
        }
        if (cop) {
          g.save();
          g.scale(-sa, 1);
          const tp = o.low ? -8.4 : -15,
            bt = -1.8,
            xl = -10.2,
            xr = -4.4;
          g.fillStyle = 'rgba(20,40,70,.8)';
          g.beginPath();
          g.moveTo(xr, tp);
          g.lineTo(xr + 1.2, tp + 0.6);
          g.lineTo(xr + 1.2, bt - 0.8);
          g.lineTo(xr, bt - 1.4);
          g.closePath();
          g.fill();
          g.beginPath();
          g.moveTo(xl, tp + 1.4);
          g.lineTo(xr, tp);
          g.lineTo(xr, bt - 1.4);
          g.lineTo(xl, bt);
          g.closePath();
          g.fillStyle = o.hit ? 'rgba(255,255,255,.93)' : 'rgba(150,215,255,.8)';
          g.fill();
          g.fillStyle = 'rgba(255,255,255,.4)';
          g.beginPath();
          g.moveTo(xl + 0.8, tp + 1.5);
          g.lineTo(xl + 2.6, tp + 1.2);
          g.lineTo(xl + 1.2, bt - 0.4);
          g.lineTo(xl + 0.3, bt - 0.2);
          g.closePath();
          g.fill();
          g.strokeStyle = 'rgba(18,38,66,.9)';
          g.lineWidth = 0.8;
          g.beginPath();
          g.moveTo(xl, tp + 1.4);
          g.lineTo(xr, tp);
          g.lineTo(xr, bt - 1.4);
          g.lineTo(xl, bt);
          g.closePath();
          g.stroke();
          ellip(-5.7, -8.8, 1.35, 1.45, '#101216');
          g.restore();
        }
        g.restore();
      }
      function poly(pts, fill) {
        g.beginPath();
        pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
        g.closePath();
        g.fillStyle = fill;
        g.fill();
        g.strokeStyle = '#0006';
        g.lineWidth = 0.6;
        g.stroke();
      }
      const at = (x, y, z = 0) => {
        const p = P(x, y);
        return [p[0], p[1] - z];
      };
      function box(x, y, w, d, z, col) {
        poly([at(x, y + d), at(x + w, y + d), at(x + w, y + d, z), at(x, y + d, z)], shd(col, -0.2));
        poly([at(x + w, y), at(x + w, y + d), at(x + w, y + d, z), at(x + w, y, z)], shd(col, -0.45));
        poly([at(x, y, z), at(x + w, y, z), at(x + w, y + d, z), at(x, y + d, z)], shd(col, 0.12));
      }
      function balok(x, y, w, d, z0, h, col) {
        const z = z0 + h;
        poly([at(x, y + d, z0), at(x + w, y + d, z0), at(x + w, y + d, z), at(x, y + d, z)], shd(col, -0.2));
        poly([at(x + w, y, z0), at(x + w, y + d, z0), at(x + w, y + d, z), at(x + w, y, z)], shd(col, -0.45));
        poly([at(x, y, z), at(x + w, y, z), at(x + w, y + d, z), at(x, y + d, z)], shd(col, 0.12));
      }
      const LABEL = [];
      const sempit = () => (document.getElementById('rm')?.clientWidth || 999) < 520;
      function tag(t, x, y, z, on) {
        LABEL.push({ t, p: at(x, y, z), on, m: g.getTransform() });
      }
      // pembicara digambar lebih dulu diprioritaskan; label yang menimpa dilewati
      function gambarLabel() {
        const pakai = [];
        LABEL.sort((a, b) => !!b.on - !!a.on);
        const jadi = LABEL.filter((l) => {
          g.font = 'bold ' + (sempit() ? 10 : 8) + 'px Georgia,serif';
          const w = g.measureText(l.t).width + 8,
            tengah = Math.max(22 + w / 2, Math.min(342 - w / 2, l.p[0])),
            r = [tengah - w / 2, l.p[1] - 10, tengah + w / 2, l.p[1] + 4];
          l.p = [tengah, l.p[1]];
          if (pakai.some((q) => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1])) return false;
          pakai.push(r);
          return true;
        });
        jadi.reverse().forEach(lukisLabel);
        LABEL.length = 0;
      }
      function lukisLabel({ t, p, on, m }) {
        g.save();
        g.setTransform(m);
        g.font = 'bold ' + (sempit() ? 10 : 8) + 'px Georgia,serif';
        g.textAlign = 'center';
        const w = g.measureText(t).width + 8;
        g.fillStyle = on ? '#e8c866' : '#000b';
        g.fillRect(p[0] - w / 2, p[1] - 10, w, 13);
        g.fillStyle = on ? '#1b120c' : '#fff';
        g.fillText(t, p[0], p[1]);
        g.fillStyle = on ? '#e8c866' : '#000b';
        g.beginPath();
        g.moveTo(p[0] - 3, p[1] + 3);
        g.lineTo(p[0] + 3, p[1] + 3);
        g.lineTo(p[0], p[1] + 6);
        g.fill();
        g.restore();
      }
      const WC = {},
        T0 = performance.now() / 1000;
      function bubble(cv) {
        let d = document.getElementById('bub');
        const m = S.pend,
          w = m && m.w != null ? C()[4][m.w] : null;
        let t = '',
          xy;
        if (S.phase == 'obj' && m) {
          t = `<b>${side(S.s)}, ${m.title}</b><p>${m.text}</p>${w ? `<small>${w[0]}, ${w[1]}</small>` : ''}`;
          xy = POS[S.s ? 1 : 0];
        } else if (S.phase == 'done' && S.msg) {
          t = `<b>${T('The Court', 'Majelis Hakim')}</b><p>${S.msg}</p>`;
          xy = [6, 1.1];
        }
        if (!t) {
          if (d) d.remove();
          return;
        }
        if (!d) {
          d = document.createElement('div');
          d.id = 'bub';
          d.setAttribute('aria-live', 'polite');
          cv.parentElement.appendChild(d);
        }
        if (d._t != t) {
          d._t = t;
          d.innerHTML = '<div>' + t + '</div>';
        }
        const q = at(xy[0], xy[1], 40),
          n = g.getTransform().transformPoint(new DOMPoint(q[0], q[1])),
          k = cv.clientWidth / cv.width,
          x = cv.offsetLeft + n.x * k,
          sd = S.focus && document.querySelector('.side'),
          hd = document.querySelector('header'),
          y = Math.min(
            cv.offsetTop + n.y * k,
            cv.offsetTop + cv.clientHeight - (sd ? sd.offsetHeight + 16 : 0),
          ),
          W = d.offsetWidth,
          left = Math.max(8, Math.min(x - W / 2, cv.clientWidth - W - 8)),
          top = S.focus ? hd.offsetHeight + 20 : 12,
          room = Math.max(60, y - top - 18);
        d.firstChild.style.maxHeight = room + 'px';
        d.style.left = left + 'px';
        d.style.top = Math.max(top, y - 18 - d.firstChild.offsetHeight) + 'px';
        d.style.setProperty('--tip', Math.max(16, Math.min(x - left, W - 16)) + 'px');
      }
      // ===== Ruang sidang: detail, penonton, dan kejadian acak (murni hiasan, tidak mengubah skor) =====
      const SKIN = ['#e0b48a', '#c98f62', '#f0c9a0', '#a8714a', '#d9a577'];
      const BAJU = [
        '#566b3a',
        '#c9a227',
        '#2f7a4a',
        '#4a5568',
        '#8a3b3b',
        '#6b7aa0',
        '#7a4f8a',
        '#2f6f7a',
        '#b5653a',
        '#d8d2c4',
        '#33415c',
        '#9a3f5c',
      ];
      const KURSI = [];
      const BARIS = [9.9, 11.15, 12.4, 13.65];
      BARIS.forEach((y, r) => {
        for (const x of [1.2, 2.3, 3.4, 4.5, 7.5, 8.6, 9.7, 10.8]) KURSI.push([x, y, r * 4]);
      });
      function orang(i, id) {
        const h = (i * 0.6180339) % 1;
        return {
          col: BAJU[(i * 5 + 3) % BAJU.length],
          skin: SKIN[(i * 3 + 1) % SKIN.length],
          o: {
            hh: h,
            glass: i % 7 == 2,
            peci: id && i % 6 == 1,
            hijab: id && i % 5 == 3 ? ['#2f6f7a', '#8a3b3b', '#d8d2c4', '#33415c'][i % 4] : 0,
          },
        };
      }
      const hadap = (x, y, hh) => {
        const [px, py] = P(x, y);
        return { _m: { px, py, ph: 0, sp: 0, fx: 1, bk: 1, t: 0, h: hh } };
      };
      function teks(t, x, y, z, col = '#fff', size = 8) {
        const p = at(x, y, z);
        g.font = 'bold ' + size + 'px Georgia,serif';
        g.textAlign = 'center';
        g.lineWidth = 2.4;
        g.lineJoin = 'round';
        g.strokeStyle = '#000c';
        g.strokeText(t, p[0], p[1]);
        g.fillStyle = col;
        g.fillText(t, p[0], p[1]);
      }
      function dinding(t, x, y, z, kiri, col, size, bg) {
        const p = at(x, y, z);
        g.save();
        g.translate(p[0], p[1]);
        g.transform(1, kiri ? -0.5 : 0.5, 0, 1, 0, 0);
        g.font = 'bold ' + size + 'px Georgia,serif';
        g.textAlign = 'center';
        const w = g.measureText(t).width + 6;
        if (bg) {
          g.fillStyle = bg;
          g.fillRect(-w / 2, -size, w, size + 4);
        }
        g.fillStyle = col;
        g.fillText(t, 0, 0);
        g.restore();
      }
      function garis(a, b, col, w) {
        g.strokeStyle = col;
        g.lineWidth = w;
        g.beginPath();
        g.moveTo(a[0], a[1]);
        g.lineTo(b[0], b[1]);
        g.stroke();
      }
      function jalur(path, u) {
        const len = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1]));
        let d = Math.max(0, Math.min(1, u)) * len.reduce((a, b) => a + b, 0);
        for (let i = 0; i < len.length; i++) {
          if (d <= len[i] || i == len.length - 1) {
            const f = len[i] ? Math.min(1, d / len[i]) : 0;
            return [
              path[i][0] + (path[i + 1][0] - path[i][0]) * f,
              path[i][1] + (path[i + 1][1] - path[i][1]) * f,
            ];
          }
          d -= len[i];
        }
      }
      // datang (0..a), diam (a..b), pergi (b..1)
      const bolak = (k, a, b) => (k < a ? k / a : k > b ? Math.max(0, (1 - k) / (1 - b)) : 1);
      function hewan(x, y, z, jenis, t) {
        const [sx, sy] = at(x, y, z);
        ellip(sx, sy + (jenis == 'burung' ? z : 0), 4, 1.6, '#0004');
        if (jenis == 'kucing') {
          const w = Math.sin(t * 9) * 1.2;
          for (const q of [-3, -1, 2, 4])
            garis([sx + q, sy - 3], [sx + q + (q % 2 ? w : -w), sy], '#b9651f', 1.3);
          ellip(sx, sy - 4.5, 5.5, 3, '#e08a35');
          ellip(sx + 5, sy - 7.5, 3, 2.8, '#e89a45');
          poly(
            [
              [sx + 3, sy - 9],
              [sx + 3.6, sy - 12.5],
              [sx + 5, sy - 10],
            ],
            '#e89a45',
          );
          poly(
            [
              [sx + 5.6, sy - 10],
              [sx + 7.2, sy - 12.3],
              [sx + 7.6, sy - 9],
            ],
            '#e89a45',
          );
          garis([sx - 5, sy - 5], [sx - 9, sy - 10 + w * 2], '#e08a35', 1.6);
          ellip(sx + 4.2, sy - 8, 0.5, 0.6, '#111');
          ellip(sx + 6.4, sy - 8, 0.5, 0.6, '#111');
        } else {
          const ayam = jenis == 'ayam',
            f = Math.sin(t * 24) * 4,
            c = ayam ? '#f4efe2' : '#aab3c0';
          ellip(sx, sy - 4, 4.5, 3, c);
          ellip(sx + 4, sy - 7, 2.2, 2.2, c);
          poly(
            [
              [sx - 1, sy - 5],
              [sx - 7, sy - 7 - f],
              [sx - 2, sy - 2],
            ],
            c,
          );
          poly(
            [
              [sx + 6, sy - 7.4],
              [sx + 8.6, sy - 6.6],
              [sx + 6, sy - 6],
            ],
            '#e8a020',
          );
          if (ayam) ellip(sx + 4, sy - 9.6, 1.6, 1.2, '#d83a2a');
          ellip(sx + 4.6, sy - 7.4, 0.45, 0.45, '#111');
        }
      }
      // ---- Daftar kejadian: [judul/narasi Indonesia, Inggris], durasi detik ----
      const KEJADIAN = [
        {
          id: 'palu',
          dur: 16,
          t: [
            [
              'Lampu berkedip... palu hakim hilang!',
              'Di meja hakim ada catatan: "Pinjam dulu ya! muach, H.Q." Harley beraksi lagi.',
              'Petugas menyisir kolong meja. Hakim terpaksa mengetuk pakai sendok.',
              'Palu ketemu di bawah meja, ditempeli stiker hati.',
            ],
            [
              'The lights flicker... the gavel is gone!',
              'A note on the bench: "Just borrowing! mwah, H.Q." Harley strikes again.',
              'The bailiff searches under the tables. The judge makes do with a spoon.',
              'The gavel turns up under a table with a heart sticker on it.',
            ],
          ],
        },
        {
          id: 'kucing',
          dur: 15,
          t: [
            [
              'Seekor kucing oren menyelinap masuk ruang sidang.',
              'Kucing naik ke meja pembela dan menolak dipindahkan.',
              'Kucing pergi dengan santai. Sidang dilanjutkan.',
            ],
            [
              'An orange cat slips into the courtroom.',
              'The cat climbs onto the defense table and refuses to move.',
              'The cat strolls out. Court resumes.',
            ],
          ],
        },
        {
          id: 'ponsel',
          dur: 11,
          t: [
            [
              'Kring! Ponsel seorang pengunjung berbunyi nyaring.',
              'Hakim: "Matikan ponselnya, atau keluar!"',
              'Petugas menegur. Pemiliknya pura-pura bukan dia.',
            ],
            [
              "A visitor's phone goes off at full volume.",
              'Judge: "Silence that phone or leave!"',
              'The bailiff has a word. The owner pretends it was someone else.',
            ],
          ],
        },
        {
          id: 'padam',
          dur: 9,
          t: [
            [
              'Listrik padam!',
              'Pengunjung menyalakan senter ponsel. Ada yang minta tolong jangan dorong-dorongan.',
              'Genset menyala. Semua pura-pura tidak kaget.',
            ],
            [
              'Power cut!',
              'Visitors switch on their phone lights. Someone asks people to stop pushing.',
              'The generator kicks in. Everyone acts unbothered.',
            ],
          ],
        },
        {
          id: 'wartawan',
          dur: 12,
          t: [
            [
              'Seorang wartawan menerobos pagar demi foto eksklusif.',
              'Jepret! Jepret! Hakim: "Dilarang memakai lampu kilat!"',
              'Petugas menggiringnya kembali ke belakang.',
            ],
            [
              'A reporter pushes past the rail for an exclusive shot.',
              'Flash! Flash! Judge: "No flash photography!"',
              'The bailiff walks the reporter back.',
            ],
          ],
        },
        {
          id: 'tidur',
          dur: 11,
          t: [
            [
              'Seorang pengunjung tertidur pulas.',
              'Dengkurannya terdengar sampai meja hakim.',
              'Ia terbangun dan spontan berteriak, "Setuju!"',
            ],
            [
              'A visitor nods off.',
              'The snoring carries all the way to the bench.',
              'They jolt awake and shout, "Agreed!"',
            ],
          ],
        },
        {
          id: 'kopi',
          dur: 13,
          t: [
            [
              'Kopi tumpah di meja penuntut. Berkas basah!',
              'Petugas kebersihan datang membawa pel.',
              'Meja kering lagi. Berkasnya masih bau kopi.',
            ],
            [
              'Coffee spills across the prosecution table. Wet files!',
              'A cleaner arrives with a mop.',
              'The table is dry. The files still smell of coffee.',
            ],
          ],
        },
        {
          id: 'kurir',
          dur: 13,
          t: [
            [
              'Seorang kurir masuk: "Paket kue atas nama L?"',
              'Kurir ngotot minta tanda tangan di tengah sidang.',
              'Petugas menandatangani. Kuenya disita sementara.',
            ],
            [
              'A courier walks in: "Cake delivery for L?"',
              'The courier insists on a signature mid-trial.',
              'The bailiff signs. The cake is held as a precaution.',
            ],
          ],
        },
        {
          id: 'unggas',
          dur: 13,
          t: [
            [
              'Ada unggas masuk lewat jendela!',
              'Petugas mengejarnya keliling ruangan. Pengunjung bersorak.',
              'Sang tamu bersayap akhirnya keluar. Bulunya masih beterbangan.',
            ],
            [
              'A bird gets in through the window!',
              'The bailiff chases it around the room. The gallery cheers.',
              'The winged guest finally leaves. Feathers linger.',
            ],
          ],
        },
        {
          id: 'spanduk',
          dur: 11,
          t: [
            [
              'Dua pengunjung berdiri membentangkan poster.',
              'Hakim: "Ini ruang sidang, bukan alun-alun!"',
              'Poster digulung. Mereka duduk sambil cemberut.',
            ],
            [
              'Two visitors stand up with placards.',
              'Judge: "This is a courtroom, not a rally!"',
              'The placards are rolled up. They sit, sulking.',
            ],
          ],
        },
        {
          id: 'bersin',
          dur: 8,
          t: [
            [
              'HATCHI! Hakim bersin, berkas beterbangan.',
              'Panitera memunguti halaman sambil mengurutkannya lagi.',
              'Sidang dilanjutkan. Halaman 7 masih belum ketemu.',
            ],
            [
              'ACHOO! The judge sneezes and papers fly.',
              'The clerk gathers the pages and sorts them again.',
              'Court resumes. Page 7 is still missing.',
            ],
          ],
        },
        {
          id: 'joker',
          dur: 10,
          t: [
            [
              '"HA HA HA!" Tawa keras entah dari mana.',
              'Semua menoleh. Hanya ada selembar kartu joker di lorong.',
              'Petugas menyita kartunya. Pelakunya tidak ditemukan.',
            ],
            [
              '"HA HA HA!" A loud laugh from nowhere.',
              'Heads turn. Only a joker playing card lies in the aisle.',
              'The bailiff bags the card. No culprit is found.',
            ],
          ],
        },
      ];
      const EV = { cur: null, next: 0, bag: [], react: null, logN: null };
      function jadwal(t) {
        if (S.noev) return (EV.cur = null);
        if (EV.cur && t - EV.cur.t0 > EV.cur.e.dur) {
          EV.cur = null;
          EV.next = t + 9 + Math.random() * 12;
        }
        if (!EV.next) EV.next = t + 6;
        if (!EV.cur && t >= EV.next) {
          if (!EV.bag.length)
            EV.bag = KEJADIAN.map((e) => [Math.random(), e])
              .sort((a, b) => a[0] - b[0])
              .map((a) => a[1]);
          mulaiKejadian(EV.bag.pop(), t);
        }
      }
      function mulaiKejadian(e, t) {
        EV.cur = { e, t0: t, m: {}, m2: {}, seat: (Math.random() * KURSI.length) | 0, step: -1 };
      }
      function spandukNarasi(t) {
        let d = document.getElementById('ev');
        const ev = EV.cur,
          cv = document.getElementById('rm');
        if (!ev || !cv) {
          if (d) d.remove();
          return;
        }
        if (!d) {
          d = document.createElement('div');
          d.id = 'ev';
          d.setAttribute('role', 'status');
          cv.after(d);
        }
        const arr = ev.e.t[S.lang == 'en' ? 1 : 0],
          i = Math.min(arr.length - 1, Math.floor(((t - ev.t0) / ev.e.dur) * arr.length));
        if (d._t != arr[i]) {
          d._t = arr[i];
          d.textContent = arr[i];
          if (ev.step != i) {
            ev.step = i;
            beep(i ? 620 : 420, 0.1, 'triangle');
          }
        }
        if (S.focus) {
          d.style.top = '12px';
          d.style.left = 'auto';
          d.style.right = '12px';
        } else {
          d.style.right = 'auto';
          d.style.left = cv.offsetLeft + 10 + 'px';
          d.style.top = Math.max(0, cv.offsetTop + cv.clientHeight - d.offsetHeight - 10) + 'px';
        }
      }
      // ===== Intrik di galeri: penjaga, pers, dan orang mencurigakan (hiasan, tidak mengubah skor) =====
      const PEMERAN = {};
      const LAMA = 12; // detik per intrik
      const antara = (a, b, u) => {
        const k = Math.max(0, Math.min(1, u));
        return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      };
      // pergi dari a ke b, diam sebentar, lalu kembali
      const pulang = (a, b, u) => antara(a, b, u < 0.35 ? u / 0.35 : (1 - u) / 0.25);
      // a = penjaga kiri, b = penjaga lorong, t = orang misterius, p = wartawan
      // tiap intrik: [siapa bergerak ke mana, [[siapa bicara, Inggris, Indonesia], ...]]
      // {d} terdakwa, {w} dan {x} saksi, {e} bukti, {k} tokoh di galeri
      const INTRIK = [
        // ---- suap dan ancaman ----
        [{ t: [11.4, 13.65], b: [10.4, 14.2] }, [['t', 'Read it later.', 'Baca nanti saja.'], ['b', 'What is that envelope?', 'Amplop apa itu?']]],
        [{ t: [12.8, 12.1] }, [['t', '{w} was paid...', '{w} dibayar...'], ['p', 'Any proof?', 'Ada buktinya?']]],
        [{ t: [10.8, 9.9], b: [9.8, 9.9] }, [['t', '{d}, keep quiet...', '{d}, diam saja...'], ['b', 'No talking to the defendant.', 'Dilarang bicara ke terdakwa.']]],
        [{ t: [6, 10] }, [['t', '{w}, remember our deal.', '{w}, ingat janji kita.'], ['b', 'Back to your seat!', 'Kembali ke kursi!']]],
        [{ a: [5.9, 13.6], t: [6.4, 14.2] }, [['t', 'Coffee money, officer?', 'Uang kopi, Pak?'], ['a', 'Put that away.', 'Simpan uangmu.']]],
        [{ t: [12.2, 10.8] }, [
          ['t', 'An envelope for you, reporter.', 'Ada amplop buat Mas wartawan.'],
          ['p', 'What must I write?', 'Saya harus tulis apa?'],
          ['t', 'That {d} did it.', 'Bahwa {d} pelakunya.'],
        ]],
        [{ t: [7, 13.8], b: [6.8, 14] }, [
          ['t', '{x}, watch your words.', '{x}, hati-hati bicara.'],
          ['b', 'Is that a threat?', 'Itu ancaman?'],
          ['t', 'Just advice.', 'Cuma nasihat.'],
        ]],
        [{ a: [1.4, 11.2] }, [
          ['k', 'A note under my chair!', 'Ada surat di bawah kursi!'],
          ['a', '"Stay silent, {w}."', '"Diam saja, {w}."'],
          ['a', 'I will report this.', 'Ini saya laporkan.'],
        ]],
        [{ t: [9, 13.4] }, [
          ['t', 'The plan moves to tomorrow.', 'Rencananya maju besok.'],
          [[7.5, 11.15], 'Whose plan?', 'Rencana siapa?'],
        ]],
        // ---- bukti dan saksi ----
        [{ t: [12.4, 9], a: [1.2, 9.4] }, [['t', '{x} changed the story.', '{x} ubah cerita.'], ['a', 'Who let him in?', 'Siapa yang izinkan dia?']]],
        [{ t: [11.8, 9.2], b: [10.8, 9.6] }, [
          ['t', 'Is {e} kept here?', '{e} disimpan di sini?'],
          ['b', 'Step away from that table.', 'Jauhi meja itu.'],
        ]],
        [{ a: [2, 9.6] }, [
          ['a', 'Who broke this seal?', 'Siapa yang buka segel?'],
          ['k', 'Not me!', 'Bukan saya!'],
          ['a', 'Note down the time.', 'Catat jamnya.'],
        ]],
        [{}, [
          ['k', 'I saw {w} last night.', 'Semalam saya lihat {w}.'],
          [[4.5, 11.15], 'With whom?', 'Sama siapa?'],
          ['k', 'A man in glasses.', 'Orang berkacamata.'],
        ]],
        [{ t: [10.2, 13.2] }, [
          ['t', 'Copies of {e}, cheap!', 'Salinan {e}, murah!'],
          [[9.7, 12.4], 'That looks forged.', 'Kok kelihatan palsu.'],
        ]],
        [{ b: [8, 13.6] }, [
          [[7.5, 11.15], '{x} left by the back door!', '{x} keluar lewat belakang!'],
          ['b', 'Calm down, only the toilet.', 'Tenang, cuma ke toilet.'],
        ]],
        [{ t: [11, 11] }, [
          ['t', 'I have a second witness.', 'Saya punya saksi kedua.'],
          ['p', 'Who? Give a name!', 'Siapa? Sebut namanya!'],
          ['t', 'Not yet.', 'Belum saatnya.'],
        ]],
        // ---- pers ----
        [{ p: [10.6, 8.9], b: [9.6, 9] }, [['p', 'One comment, {d}!', 'Komentarnya, {d}!'], ['b', 'Behind the line!', 'Mundur ke garis!']]],
        [{ p: [6, 12.4], b: [6, 13.2] }, [['p', 'Is {e} fake?', '{e} itu palsu?'], ['b', 'Ask outside.', 'Tanya di luar.']]],
        [{ p: [11, 14] }, [['p', 'Deadline in ten minutes!', 'Tenggat sepuluh menit!'], ['p', 'Headline: {d} guilty?', 'Judul: {d} bersalah?']]],
        [{ p: [10.2, 10.6] }, [
          ['p', '{d} will confess, I hear.', 'Katanya {d} mau mengaku.'],
          ['k', 'Says who?', 'Kata siapa?'],
          ['p', 'A source.', 'Ada sumber.'],
        ]],
        [{ p: [11.4, 12.2] }, [
          ['p', 'My photo vanished!', 'Foto saya hilang!'],
          ['p', 'The one of {e}.', 'Yang ada {e} itu.'],
        ]],
        [{ p: [9, 13], b: [8.4, 13.4] }, [
          ['p', 'Exclusive: {w} lied!', 'Eksklusif: {w} bohong!'],
          ['b', 'Not in here.', 'Jangan siaran di sini.'],
        ]],
        [{}, [
          ['p', 'My paper says guilty.', 'Koran saya: bersalah.'],
          ['p', 'Mine says framed.', 'Koran saya: dijebak.'],
          ['p', 'Who paid yours?', 'Koranmu dibayar siapa?'],
        ]],
        [{ p: [10.8, 9.4] }, [
          ['p', 'Smile for the camera, {x}!', 'Senyum dulu, {x}!'],
          ['k', 'Leave the witness alone.', 'Jangan ganggu saksinya.'],
        ]],
        // ---- keamanan ----
        [{ a: [0.5, 9.4] }, [['a', 'Suspicious bag, gate 2.', 'Tas mencurigakan, pintu 2.'], ['a', 'Just a lunch box.', 'Cuma kotak bekal.']]],
        [{ b: [8.6, 12.4] }, [['b', 'No recording here.', 'Dilarang merekam.'], [[8.6, 12.4], 'Only a selfie!', 'Cuma swafoto!']]],
        [{ a: [11.6, 13] }, [
          ['a', 'Your ID, sir.', 'Identitasnya, Pak.'],
          ['t', 'I left it at home.', 'Ketinggalan di rumah.'],
          ['a', 'I am watching you.', 'Anda saya awasi.'],
        ]],
        [{ a: [3, 13.8], b: [5, 13.8] }, [
          ['a', 'Did you let him in?', 'Kamu yang loloskan dia?'],
          ['b', 'I thought you did.', 'Saya kira kamu.'],
        ]],
        [{ b: [11.6, 13.2] }, [
          ['b', 'What is in your pocket?', 'Di saku itu apa?'],
          ['t', 'Just candy.', 'Cuma permen.'],
          ['b', 'Candy with an antenna?', 'Permen kok berantena?'],
        ]],
        [{ a: [0.8, 13.8] }, [
          ['a', 'Lock gate 2, now.', 'Kunci pintu 2 sekarang.'],
          ['k', 'Are we trapped?', 'Kita dikurung?'],
        ]],
        // ---- galeri ----
        [{ a: [5.9, 12.4] }, [[[4.5, 11.15], 'He is lying!', 'Dia bohong!'], [[7.5, 11.15], 'Watch your mouth!', 'Jaga mulutmu!'], ['a', 'Both of you, sit.', 'Duduk, dua-duanya.']]],
        [{}, [['k', '{d} looks nervous.', '{d} kelihatan gugup.'], ['k', 'I heard about {e}...', 'Soal {e} itu...']]],
        [{ b: [10.4, 12.6] }, [[[9.7, 12.4], 'Free {d}!', 'Bebaskan {d}!'], ['b', 'Banner down, please.', 'Spanduknya turunkan.']]],
        [{}, [
          [[4.5, 11.15], '{d} is innocent.', '{d} tidak bersalah.'],
          [[7.5, 11.15], 'Then who did it?', 'Terus siapa pelakunya?'],
          ['k', 'Someone in this room.', 'Orang di ruangan ini.'],
        ]],
        [{}, [
          [[9.7, 12.4], 'Bet on guilty?', 'Taruhan bersalah?'],
          [[7.5, 11.15], 'Hush, the bailiff!', 'Sst, ada petugas!'],
        ]],
        [{ b: [7.4, 13.2] }, [
          [[4.5, 11.15], 'That man took my seat.', 'Orang itu ambil kursiku.'],
          ['b', 'Sit anywhere, quietly.', 'Duduk di mana saja, diam.'],
        ]],
        [{ t: [5.2, 13.6] }, [
          ['t', 'Shout when I cough.', 'Kalau saya batuk, teriak.'],
          [[4.5, 11.15], 'For how much?', 'Dibayar berapa?'],
        ]],
        [{}, [
          ['k', '{w} and {x} argued outside.', '{w} dan {x} tadi cekcok.'],
          [[9.7, 12.4], 'About what?', 'Soal apa?'],
          ['k', 'About {e}.', 'Soal {e}.'],
        ]],
        [{ a: [4, 13.8] }, [
          [[4.5, 11.15], 'Someone took my phone!', 'HP saya diambil!'],
          ['a', 'Nobody leaves yet.', 'Jangan ada yang keluar.'],
          [[4.5, 11.15], 'Oh. It is in my bag.', 'Eh, ada di tas.'],
        ]],
        [{ t: [12.9, 9.4] }, [
          ['t', 'Yes, it is going well.', 'Iya, Bos, lancar.'],
          ['k', 'Who is he calling?', 'Dia telepon siapa?'],
        ]],
        // ---- kode dan pesan rahasia ----
        [{ t: [7, 13.8] }, [
          ['t', 'Two coughs means yes.', 'Batuk dua kali artinya iya.'],
          [[4.5, 11.15], 'I have a cold!', 'Saya lagi pilek!'],
        ]],
        [{ a: [2, 9.6] }, [
          ['a', 'Chalk marks under the table.', 'Ada kode kapur di bawah meja.'],
          ['a', 'Three crosses. Why?', 'Tiga silang. Maksudnya apa?'],
        ]],
        [{}, [
          ['k', '{w} keeps tapping the chair.', '{w} mengetuk kursi terus.'],
          [[9.7, 12.4], 'Is it a signal?', 'Itu kode, ya?'],
        ]],
        [{ b: [9, 12.8] }, [
          ['b', 'Who dropped this napkin?', 'Tisu ini punya siapa?'],
          ['b', 'It says "midnight".', 'Tulisannya "tengah malam".'],
        ]],
        [{ t: [10.8, 9.9] }, [
          ['t', 'Look at my hat, {d}.', '{d}, lihat peci saya.'],
          ['b', 'Eyes forward!', 'Lihat ke depan!'],
        ]],
        [{}, [
          [[9.7, 12.4], 'A paper plane!', 'Ada pesawat kertas!'],
          ['k', 'It says "ask about {e}".', 'Isinya "tanyakan soal {e}".'],
        ]],
        // ---- keluarga dan pendukung ----
        [{}, [
          ['k', 'I am {d}\'s aunt.', 'Saya bibinya {d}.'],
          [[7.5, 11.15], '{d} has no aunt.', '{d} tidak punya bibi.'],
        ]],
        [{ b: [9, 12.8] }, [
          [[4.5, 11.15], 'Let me hug {d}!', 'Biar saya peluk {d}!'],
          ['b', 'After the verdict.', 'Nanti, sesudah putusan.'],
        ]],
        [{}, [
          [[4.5, 11.15], 'We will pay any price.', 'Berapa pun kami bayar.'],
          [[7.5, 11.15], 'Lower your voice.', 'Pelankan suaramu.'],
        ]],
        [{ p: [9.4, 13.2] }, [
          ['p', 'Are you family?', 'Keluarganya, ya?'],
          ['k', 'No comment.', 'Tidak ada komentar.'],
          ['p', 'So that is a yes.', 'Berarti iya.'],
        ]],
        [{}, [
          [[9.7, 12.4], '{x} owes me money.', '{x} punya utang ke saya.'],
          ['k', 'So that is why!', 'Pantas saja!'],
        ]],
        // ---- orang dalam ----
        [{ a: [5.9, 13.4] }, [
          ['a', 'The clerk got a call.', 'Panitera tadi ditelepon.'],
          ['k', 'From whom?', 'Dari siapa?'],
          ['a', 'A private number.', 'Nomor tak dikenal.'],
        ]],
        [{}, [
          ['k', 'One page is missing.', 'Ada satu halaman hilang.'],
          [[7.5, 11.15], 'The page about {e}?', 'Yang soal {e}?'],
        ]],
        [{ b: [10.4, 9.8] }, [
          ['b', 'Why is this door open?', 'Pintu ini kok terbuka?'],
          ['b', 'Someone has a spare key.', 'Ada yang punya kunci cadangan.'],
        ]],
        [{ a: [2, 9.6] }, [
          ['a', 'The wall clock is fast.', 'Jam dinding dimajukan.'],
          ['a', 'Who wants us to hurry?', 'Siapa yang mau buru-buru?'],
        ]],
        [{ t: [11.4, 12.4] }, [
          ['t', 'Which guard works tonight?', 'Siapa yang jaga nanti malam?'],
          ['k', 'Why do you ask?', 'Buat apa tanya?'],
        ]],
        [{ b: [9, 12.8] }, [
          ['b', 'This cleaner has no badge.', 'Petugas pel ini tanpa tanda.'],
          ['b', 'Hey, stop there!', 'Hei, berhenti!'],
        ]],
        // ---- orang misterius ----
        [{ t: [10.8, 9.9] }, [
          ['t', 'I was never here.', 'Anggap saya tidak ada.'],
          ['p', 'I got your photo.', 'Sudah saya foto, Pak.'],
        ]],
        [{ a: [5.9, 13.4] }, [
          ['a', 'Take off the glasses.', 'Lepas kacamatanya.'],
          ['t', 'My eyes are sensitive.', 'Mata saya silau.'],
          ['a', 'Indoors?', 'Di dalam ruangan?'],
        ]],
        [{}, [
          [[9.7, 12.4], 'That man writes every name.', 'Orang itu mencatat semua nama.'],
          [[7.5, 11.15], 'Is mine there too?', 'Nama saya juga?'],
        ]],
        [{ p: [10.4, 9.4] }, [
          ['p', 'Who do you work for?', 'Anda kerja untuk siapa?'],
          ['t', 'For the truth.', 'Untuk kebenaran.'],
          ['p', 'Which truth?', 'Kebenaran versi siapa?'],
        ]],
        [{ t: [7, 13.8] }, [
          ['t', '{x} will not finish talking.', '{x} tak akan selesai bicara.'],
          ['b', 'What did you say?', 'Bilang apa barusan?'],
        ]],
        // ---- gosip galeri ----
        [{}, [
          [[4.5, 11.15], 'The judge looks sleepy.', 'Hakimnya kelihatan ngantuk.'],
          [[7.5, 11.15], 'Sleepy, or bought?', 'Ngantuk, atau sudah dibeli?'],
        ]],
        [{}, [
          [[9.7, 12.4], 'I heard {e} was swapped.', 'Katanya {e} ditukar.'],
          [[4.5, 11.15], 'When?', 'Kapan?'],
          [[9.7, 12.4], 'At lunch break.', 'Waktu istirahat.'],
        ]],
        [{}, [
          ['k', '{w} practised that answer.', 'Jawaban {w} sudah dihafal.'],
          ['k', 'I heard it at the stall.', 'Saya dengar di warung.'],
        ]],
        [{ p: [10.4, 9.4] }, [
          ['p', 'A leaked recording!', 'Ada rekaman bocor!'],
          ['k', 'Whose voice is it?', 'Suara siapa?'],
          ['p', 'It sounds like {x}.', 'Mirip suara {x}.'],
        ]],
        [{ b: [10.4, 9.8] }, [
          [[7.5, 11.15], 'Someone is under the table!', 'Ada orang di bawah meja!'],
          ['b', 'Only a cat.', 'Cuma kucing.'],
        ]],
        [{}, [
          ['k', 'Three strangers came early.', 'Tiga orang asing datang pagi.'],
          [[9.7, 12.4], 'Sitting apart, on purpose.', 'Duduknya sengaja berpencar.'],
        ]],
        [{}, [
          [[4.5, 11.15], '{d} just winked.', '{d} barusan mengedip.'],
          [[7.5, 11.15], 'At whom?', 'Ke siapa?'],
          [[4.5, 11.15], 'At the back row.', 'Ke baris belakang.'],
        ]],
        // ---- uang dan hadiah ----
        [{ t: [10.8, 9.9] }, [
          ['t', 'A small gift for your family.', 'Ada bingkisan buat keluarga.'],
          ['b', 'Take it back.', 'Bawa pulang lagi.'],
        ]],
        [{}, [
          [[9.7, 12.4], 'A bag full of cash!', 'Ada tas penuh uang!'],
          ['k', 'Whose is it?', 'Punya siapa?'],
          [[9.7, 12.4], 'Its owner ran off.', 'Orangnya sudah kabur.'],
        ]],
        [{ p: [10.4, 9.4] }, [
          ['p', 'My editor got a transfer.', 'Redaktur saya dapat transferan.'],
          ['p', 'Now the story changes.', 'Beritanya jadi lain.'],
        ]],
        [{}, [
          [[4.5, 11.15], '{x} has new shoes.', 'Sepatu {x} baru.'],
          [[7.5, 11.15], 'Expensive ones, too.', 'Mahal pula.'],
        ]],
        [{ a: [5.9, 13.4] }, [
          ['a', 'Who sent this fruit basket?', 'Parsel buah ini dari siapa?'],
          ['k', 'No name on it.', 'Tidak ada namanya.'],
        ]],
        [{ t: [7, 13.8] }, [
          ['t', 'Debt cleared, if you forget.', 'Utang lunas, asal lupa.'],
          ['k', 'Forget what?', 'Lupa soal apa?'],
          ['t', 'Good answer.', 'Nah, begitu.'],
        ]],
        // ---- ancaman halus ----
        [{}, [
          ['k', 'Someone followed me here.', 'Tadi saya dibuntuti.'],
          [[4.5, 11.15], 'By whom?', 'Sama siapa?'],
          ['k', 'A black motorbike.', 'Motor hitam.'],
        ]],
        [{ t: [11.4, 12.4] }, [
          ['t', 'Nice house you have, {w}.', 'Rumah {w} bagus, ya.'],
          ['b', 'Leave. Now.', 'Keluar. Sekarang.'],
        ]],
        [{ a: [2, 9.6] }, [
          ['a', 'A tyre was slashed outside.', 'Ada ban disayat di luar.'],
          ['k', 'That is the witness car!', 'Itu mobil saksi!'],
        ]],
        [{}, [
          [[9.7, 12.4], 'My phone keeps ringing.', 'HP saya berdering terus.'],
          [[9.7, 12.4], 'Nobody speaks.', 'Tidak ada suaranya.'],
        ]],
        [{ b: [10.4, 9.8] }, [
          ['b', 'Why are you photographing {w}?', 'Kenapa {w} difoto?'],
          ['t', 'A souvenir.', 'Buat kenang-kenangan.'],
        ]],
        // ---- jejak bukti ----
        [{ a: [2, 9.6] }, [
          ['a', 'Mud near the evidence table.', 'Ada lumpur dekat meja bukti.'],
          ['a', 'It was clean this morning.', 'Tadi pagi masih bersih.'],
        ]],
        [{}, [
          ['k', 'I have seen {e} before.', '{e} pernah saya lihat.'],
          [[7.5, 11.15], 'Where?', 'Di mana?'],
          ['k', 'At the night market.', 'Di pasar malam.'],
        ]],
        [{ b: [9, 12.8] }, [
          ['b', 'Gloves in the bin.', 'Ada sarung tangan di tempat sampah.'],
          ['b', 'Still damp.', 'Masih basah.'],
        ]],
        [{ p: [9.4, 13.2] }, [
          ['p', 'This photo has a date.', 'Foto ini ada tanggalnya.'],
          ['p', 'One day before.', 'Sehari sebelum kejadian.'],
        ]],
        [{}, [
          [[4.5, 11.15], 'There are two of {e}?', '{e} ada dua?'],
          [[7.5, 11.15], 'Then one is fake.', 'Berarti satu palsu.'],
        ]],
        [{ a: [5.9, 13.4] }, [
          ['a', 'The evidence bag is lighter.', 'Kantong buktinya jadi ringan.'],
          ['a', 'Weigh it again.', 'Timbang ulang.'],
        ]],
        // ---- pers berebut ----
        [{ p: [10.4, 9.4] }, [
          ['p', 'I bought that headline first.', 'Judul itu punya saya.'],
          ['p', 'Then write faster.', 'Makanya ngetik cepat.'],
        ]],
        [{ p: [9.4, 13.2] }, [
          ['p', 'My recorder was on.', 'Rekaman saya masih jalan.'],
          ['t', 'Delete it.', 'Hapus.'],
          ['p', 'Too late.', 'Sudah terkirim.'],
        ]],
        [{}, [
          ['p', '{d} fans are outside.', 'Pendukung {d} di luar.'],
          ['k', 'How many?', 'Berapa orang?'],
          ['p', 'Enough to be loud.', 'Cukup buat ribut.'],
        ]],
        [{ p: [10.4, 9.4] }, [
          ['p', 'An anonymous tip arrived.', 'Ada info tanpa nama.'],
          ['p', '"Watch the witness."', '"Awasi saksinya."'],
          ['k', 'Which one?', 'Saksi yang mana?'],
        ]],
        // ---- penyamaran ----
        [{ a: [5.9, 13.4] }, [
          ['a', 'Your moustache is slipping.', 'Kumisnya copot, Pak.'],
          ['t', 'It is the heat.', 'Gara-gara panas.'],
        ]],
        [{}, [
          [[9.7, 12.4], 'That reporter has no camera.', 'Wartawan itu tanpa kamera.'],
          [[4.5, 11.15], 'Then who is he?', 'Terus dia siapa?'],
        ]],
        [{ b: [10.4, 9.8] }, [
          ['b', 'You were here as a vendor.', 'Kemarin Bapak jualan, kan?'],
          ['t', 'You mistake me.', 'Salah orang.'],
        ]],
        [{}, [
          ['k', 'Twins in the gallery?', 'Ada orang kembar?'],
          [[7.5, 11.15], 'Or one man, two jackets.', 'Atau satu orang ganti jaket.'],
        ]],
        // ---- kasak-kusuk ----
        [{}, [
          [[4.5, 11.15], '{w} and {d} are related.', '{w} itu kerabat {d}.'],
          [[7.5, 11.15], 'Since when?', 'Sejak kapan?'],
        ]],
        [{}, [
          [[9.7, 12.4], 'The verdict is written already.', 'Putusannya sudah diketik.'],
          ['k', 'Who told you?', 'Kata siapa?'],
          [[9.7, 12.4], 'The photocopy man.', 'Tukang fotokopi.'],
        ]],
        [{ t: [10.8, 9.9] }, [
          ['t', 'Smile, {d}. Help is coming.', 'Senyum, {d}. Bantuan datang.'],
          ['b', 'What help?', 'Bantuan apa?'],
        ]],
        [{}, [
          ['k', 'The lights flickered twice.', 'Lampunya kedip dua kali.'],
          [[4.5, 11.15], 'Right when {x} came in.', 'Pas {x} masuk.'],
        ]],
        [{ a: [2, 9.6] }, [
          ['a', 'A locked box, no owner.', 'Kotak terkunci, tak bertuan.'],
          ['a', 'Something is ticking.', 'Ada bunyi tik-tik.'],
          ['k', 'Just an alarm clock.', 'Cuma jam weker.'],
        ]],
        [{}, [
          [[7.5, 11.15], 'He left a seat reserved.', 'Kursi itu dipesan seseorang.'],
          [[4.5, 11.15], 'For whom?', 'Buat siapa?'],
          [[7.5, 11.15], '"The real one."', 'Katanya, "yang asli".'],
          ['k', 'The real what?', 'Yang asli apa?'],
        ]],
      ];
      // 2-6 intrik per persidangan, disebar merata dari ronde 1 sampai akhir
      const JEDA = 4; // detik tenang sebelum tiap intrik
      let sisaIntrik = []; // cerita yang belum muncul, agar tidak cepat berulang
      function susunIntrik() {
        const jml = 2 + Math.floor(Math.random() * 5),
          akhir = Math.max(3, RONDE());
        if (sisaIntrik.length < jml)
          sisaIntrik = [...INTRIK.keys()].map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
        return sisaIntrik.splice(0, jml).map((no, i) => ({
          r: 1 + Math.floor((i * akhir) / jml),
          no,
          lewat: -JEDA,
        }));
      }
      let detikLalu = 0;
      function intrik(add, now, tenang) {
        const dt = Math.min(0.2, now - detikLalu);
        detikLalu = now;
        S.intrik = S.intrik || susunIntrik();
        // waktu intrik berhenti selama ada kejadian besar atau keberatan
        const x = tenang || EV.cur || S.pend ? null : S.intrik.find((i) => i.lewat < LAMA && S.r >= i.r);
        if (x) x.lewat += dt;
        const u = x ? Math.max(0, Math.min(1, x.lewat / LAMA)) : 0;
        const orangIni = (nama, [px, py], baju, o = {}) =>
          add(px + py, () =>
            person(px, py, baju, o.kulit || '#c98f62', {
              hh: 0.4,
              pant: '#1f2736',
              ...o,
              id: (PEMERAN[nama] = PEMERAN[nama] || {}),
            }),
          );
        const asal = { a: [0.5, 12.6], b: [6, 14.2], t: [12.9, 13.6], p: [12.3, 10.4] },
          pos = { ...asal, k: [12.8, 4.6] },
          wartawan = [asal.p, [12.6, 11.6], [12.4, 12.8]];
        if (x) {
          const [gerak, baris] = INTRIK[x.no],
            c = C(),
            pendek = (v) => String(v || '').split(/[ ,(]/).slice(0, 2).join(' '),
            isi = {
              d: pendek(c[1]),
              w: pendek(c[4][0] && c[4][0][0]),
              x: pendek(c[4][c[4].length - 1][0]),
              e: pendek(c[3][0] && c[3][0][0]),
            };
          for (const n in gerak) pos[n] = pulang(asal[n], gerak[n], u);
          const i = Math.floor((u - 0.15) / (0.75 / baris.length));
          if (u > 0.15 && baris[i]) {
            const [siapa, en, id] = baris[i],
              [px, py] = typeof siapa == 'string' ? pos[siapa] : siapa;
            add(99.5, () => tag(T(en, id).replace(/\{(\w)\}/g, (m, n) => isi[n]), px, py, 40, 1));
          }
        }
        const jaga1 = pos.a,
          jaga2 = pos.b,
          tamu = pos.t,
          pers = pos.p;
        orangIni('jaga1', jaga1, '#14171c', { pet: 1 });
        orangIni('jaga2', jaga2, '#14171c', { pet: 1, kulit: '#a8714a' });
        orangIni('tamu', tamu, '#3b3226', { hh: 0.1, glass: true, peci: 1 });
        wartawan.forEach((w, i) => {
          const p = i ? w : pers;
          orangIni('pers' + i, p, ['#33415c', '#7a4f8a', '#566b3a'][i], { cam: 1, hh: 0.2 + i * 0.3 });
          // kilat kamera, lebih ramai saat ada berita
          if (!tenang && (now * (x ? 3 : 0.7) + i * 0.37) % 1 < 0.08)
            add(99.4, () => teks('✦', p[0] - 0.3, p[1], 30, '#fff', 14));
        });
        // tali pembatas area pers
        add(21.6, () => {
          for (const y of [9.8, 11.4, 13]) garis(at(11.6, y, 0), at(11.6, y, 13), '#c9a25a', 1.6);
          garis(at(11.6, 9.8, 12), at(11.6, 13, 12), '#b3262f', 1.4);
        });
        add(99.2, () => teks(T('PRESS', 'PERS'), 12.5, 13.9, 4, '#ffe9a8', 8));
      }
      // ===== 10 peta ruang sidang, satu per level =====
      // [nama, dinding, kayu, lantai A, lantai B, karpet, tirai, meja, pola lantai, langit, hiasan dinding, benda sudut]
      const PETA = [
        ['BALAI DESA BEIKA', '#a9b58a', '#7a5228', '#b98a55', '#a97c4a', '#7a3b2a', '#c2703a', '#7a5228', 'papan', 'siang', 'kalender', 'pisang'],
        ['AULA PASAR POIROT', '#9a4f38', '#4a2a1a', '#e6dcc4', '#8f3a34', '#2f5a45', '#d9b26a', '#5a3320', 'ubin', 'siang', 'menu', 'karung'],
        ['CABANG ALBUQUERQUE', '#c98d5c', '#6e3f24', '#b9673f', '#a85a36', '#2c6470', '#e0a03a', '#6e3f24', 'ubin', 'senja', 'peta', 'kaktus'],
        ['PENGADILAN KURAIN', '#d8cbaa', '#3d2a20', '#a9a35e', '#999350', '#5a2a55', '#6a2f62', '#3d2a20', 'tatami', 'senja', 'gulungan', 'bonsai'],
        ['PIDANA KHUSUS GOTHAM', '#3d4450', '#24201f', '#50555e', '#454a52', '#5a1620', '#22262e', '#2c2a2c', 'ubin', 'hujan', 'poster', 'drum'],
        ['KEJATI PEARSON', '#2f4156', '#4a372c', '#c9c6c0', '#b9b5ae', '#1f2a3a', '#8a95a5', '#3a2a22', 'marmer', 'kota', 'lukisan', 'globe'],
        ['PERPUSTAKAAN WAMMY', '#40503f', '#4f2e1c', '#6e4a30', '#62412a', '#24503a', '#7a2a2a', '#4f2e1c', 'papan', 'salju', 'rak', 'lilin'],
        ['ST. MARY MEAD', '#c7a6a4', '#6a4432', '#c3a27c', '#b5936e', '#4f6b4a', '#7d8f6a', '#6a4432', 'papan', 'hujan', 'jamtua', 'mawar'],
        ['MARKAS ANTI-KIRA', '#1c2430', '#20262f', '#2a313c', '#242a34', '#12485c', '#0f3a4c', '#2c3a4a', 'neon', 'malam', 'monitor', 'server'],
        ['MAHKAMAH BAKER STREET', '#e4ded0', '#5a2e22', '#efebe2', '#d5cfc2', '#1d2f6a', '#1d2f6a', '#5a2e22', 'marmer', 'malam', 'bendera', 'mawar'],
      ];
      let petaMemo = ['', 0];
      function petaAktif() {
        const key = S.ci + '|' + sisi();
        if (petaMemo[0] != key) {
          const i = levels(sisi()).findIndex((l) => l.kasus.includes(S.ci));
          petaMemo = [key, i < 0 ? S.ci % 10 : i];
        }
        return petaMemo[1];
      }
      // latar diam digambar sekali, lalu cukup ditempel tiap bingkai
      const LATAR = { key: '', c: null };
      function latar(cv, id, gambar) {
        const m = g.getTransform(),
          key = [id, cv.width, cv.height, m.a, m.e, m.f].join();
        if (LATAR.key != key) {
          const c = LATAR.c || (LATAR.c = document.createElement('canvas')),
            asli = g;
          c.width = cv.width;
          c.height = cv.height;
          g = c.getContext('2d');
          g.setTransform(m);
          gambar();
          g = asli;
          LATAR.key = key;
        }
        g.save();
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.drawImage(LATAR.c, 0, 0);
        g.restore();
      }
      // bidang di dinding kiri
      const tempel = (y0, y1, z0, z1, c) => poly([at(0, y0, z0), at(0, y1, z0), at(0, y1, z1), at(0, y0, z1)], c);
      function hiasan(j) {
        if (j == 'rak') {
          for (const y0 of [6.1, 9.3]) {
            tempel(y0, y0 + 1.6, 16, 46, '#3a2012');
            for (let z = 18; z < 44; z += 9)
              for (let i = 0; i < 9; i++)
                tempel(y0 + 0.08 + i * 0.165, y0 + 0.21 + i * 0.165, z, z + 5 + ((i * 7 + z) % 3), ['#8a2f2a', '#2f5a7a', '#c9a25a', '#3f6a3a'][(i + z) % 4]);
          }
          return;
        }
        if (j == 'bendera') {
          ['#b22234', '#2f7a4a', '#24407a', '#d9a520'].forEach((c, i) => {
            const y = 5.9 + i * 0.55 + (i > 1 ? 2.3 : 0);
            tempel(y, y + 0.4, 20, 46, c);
            tempel(y, y + 0.4, 30, 35, '#f4f1ea');
          });
          return;
        }
        if (j == 'monitor') {
          for (const y of [6, 7.1, 9.4])
            for (const z of [20, 33]) {
              tempel(y, y + 0.95, z, z + 11, '#05080c');
              tempel(y + 0.08, y + 0.87, z + 1.5, z + 9.5, '#0d3f55');
            }
          return;
        }
        const bg = { kalender: '#fbf6e8', menu: '#1f2a24', peta: '#e8d5a0', gulungan: '#f1e8d0', poster: '#cfc6b0', lukisan: '#f0e6d8', jamtua: '#4a2a18' }[j];
        const tegak = j == 'gulungan' || j == 'jamtua';
        const y1 = tegak ? 6.9 : 7.7;
        tempel(6.2, y1, 18, 45, '#5a3a1c');
        tempel(6.3, y1 - 0.1, 20, 43, bg);
        if (j == 'kalender') {
          tempel(6.3, 7.6, 36, 43, '#c4161c');
          for (let i = 0; i < 12; i++) tempel(6.45 + (i % 4) * 0.28, 6.6 + (i % 4) * 0.28, 23 + ((i / 4) | 0) * 4, 25 + ((i / 4) | 0) * 4, '#444');
        } else if (j == 'menu') {
          dinding('KOPI 5K', 0, 6.95, 35, 1, '#f6f1e2', 4);
          dinding('TEH 3K', 0, 6.95, 27, 1, '#f6f1e2', 4);
        } else if (j == 'peta') {
          tempel(6.5, 6.9, 26, 38, '#8aa860');
          tempel(7, 7.4, 23, 32, '#c98a4a');
          garis(at(0, 6.4, 24), at(0, 7.5, 39), '#b3262f', 0.8);
        } else if (j == 'gulungan') {
          dinding('法', 0, 6.55, 28, 1, '#14161a', 11);
          tempel(9.5, 10.2, 18, 45, bg);
          dinding('正', 0, 9.85, 28, 1, '#14161a', 11);
        } else if (j == 'poster') {
          dinding('DICARI', 0, 6.95, 37, 1, '#8a1a1a', 4.5);
          tempel(6.65, 7.25, 23, 34, '#555');
          tempel(9.4, 10.3, 22, 40, '#b8ae96');
        } else if (j == 'lukisan') {
          tempel(6.4, 7, 22, 34, '#d8643a');
          tempel(6.8, 7.5, 28, 41, '#24407a');
        } else {
          const [a, b] = at(0, 6.55, 36);
          ellip(a, b, 4, 4.5, '#fbf6e8', '#c9a25a');
          garis([a, b], [a + 2, b - 2], '#111', 0.7);
          tempel(6.45, 6.65, 22, 29, '#c9a25a');
        }
      }
      function benda2(j, x, y, t) {
        const [a, b] = at(x, y);
        ellip(a, b + 1, 7, 3, '#0004');
        const kotak = (dx, dy, w, h, c) => ((g.fillStyle = c), g.fillRect(a + dx, b + dy, w, h));
        const daun = (list, c) => list.forEach(([dx, dy, rx, ry]) => ellip(a + dx, b + dy, rx, ry, c));
        const pot = () => {
          poly([[a - 6, b - 9], [a + 6, b - 9], [a + 4, b], [a, b + 2], [a - 4, b]], '#9a5432');
          ellip(a, b - 9, 6.5, 3.2, '#b96c43', '#5a2c18');
          ellip(a, b - 9, 5, 2.3, '#3a2416');
        };
        const lembar = (x1, y1, c) => {
          const ex = a + x1, ey = b + y1, mx = (a + ex) / 2, my = (b - 9 + ey) / 2;
          g.beginPath();
          g.moveTo(a, b - 9);
          g.quadraticCurveTo(mx - 4, my, ex, ey);
          g.quadraticCurveTo(mx + 4, my, a, b - 9);
          g.fillStyle = c;
          g.fill();
          garis([a, b - 9], [ex, ey], '#1f4a25', 0.4);
        };
        if (j == 'kaktus') {
          pot();
          kotak(-2, -24, 4, 18, '#3f7a45');
          kotak(-7, -18, 6, 3, '#3f7a45');
          kotak(-7, -22, 3, 5, '#3f7a45');
          kotak(1, -15, 6, 3, '#3f7a45');
          kotak(4, -20, 3, 6, '#3f7a45');
        } else if (j == 'drum') {
          kotak(-5, -15, 10, 15, '#4a5560');
          kotak(-5, -11, 10, 1.5, '#222');
          kotak(-5, -5, 10, 1.5, '#222');
          ellip(a, b - 15, 5, 2.2, '#6a7580');
        } else if (j == 'globe') {
          kotak(-1, -11, 2, 11, '#c9a25a');
          ellip(a, b - 17, 7, 7, '#2f6a9a', '#c9a25a');
          daun([[-2, -19, 3, 2], [2, -15, 2.5, 2]], '#5f9a5a');
        } else if (j == 'lilin') {
          kotak(-1, -18, 2, 18, '#8a6a2a');
          for (const dx of [-5, 0, 5]) {
            kotak(dx - 1, -23, 2, 6, '#f4efe2');
            ellip(a + dx, b - 25 + Math.sin(t * 9 + dx) * 0.5, 1.2, 2.2, '#ffc84a');
          }
        } else if (j == 'server') {
          kotak(-6, -26, 12, 26, '#12161c');
          for (let i = 0; i < 6; i++) kotak(-4, -23 + i * 4, 2, 1.5, Math.sin(t * 4 + i * 2) > 0 ? '#5dff9a' : '#1d5a3a');
        } else if (j == 'pilar') {
          kotak(-4, -48, 8, 48, '#ded8c8');
          kotak(1, -48, 3, 48, '#bdb6a4');
          kotak(-6, -51, 12, 4, '#d9b64a');
          kotak(-6, -3, 12, 3, '#d9b64a');
        } else if (j == 'karung') {
          daun([[-3, -5, 5, 6], [4, -4, 4.5, 5], [1, -12, 4, 5]], '#b89a68');
        } else {
          pot();
          const tinggi = j == 'pisang' ? 1.25 : 1;
          [[-11, -18], [11, -19], [-7, -27], [7, -28], [0, -31], [-3, -20], [4, -17]].forEach(([x1, y1], n) =>
            lembar(x1, -9 + (y1 + 9) * tinggi, ['#2f6b3a', '#3f8a4a', '#4f9a3f'][n % 3]),
          );
          if (j == 'mawar') daun([[-7, -26, 2, 2], [6, -27, 2, 2], [0, -30, 2, 2]], '#d8435a');
        }

      }
      // gerak kecil di atas latar: cuaca jendela, layar, lampu gantung, kipas
      function suasana(p, i, t) {
        const langit = p[9];
        if (langit == 'hujan' || langit == 'salju')
          for (const [kiri, w] of [[0, 2.3], [0, 10.2], [1, 2.5], [1, 5], [1, 11.5]])
            for (let n = 0; n < 6; n++) {
              const u = w - 0.36 + ((n * 0.37) % 0.72),
                z = 47 - ((t * (langit == 'hujan' ? 40 : 7) + n * 9) % 24),
                a = kiri ? at(0, u, z) : at(u, 0, z);
              if (langit == 'hujan') garis(a, [a[0] - 0.6, a[1] + 3], '#dcefff', 0.5);
              else ellip(a[0], a[1], 0.8, 0.8, '#fff');
            }
        if (langit == 'siang' || langit == 'senja')
          for (const w of [2.3, 10.2, 12.4]) {
            const u = (t * 0.12 + w * 0.31) % 2.5;
            if (u > 1) continue;
            const [a, b] = at(w - 0.36 + u * 0.72, 0, 41 + Math.sin(u * 7) * 2),
              k = Math.sin(t * 14) * 1.3;
            garis([a - 2, b - k], [a, b], '#222', 0.6);
            garis([a, b], [a + 2, b - k], '#222', 0.6);
          }
        if (p[10] == 'monitor')
          for (const y of [6, 7.1, 9.4])
            for (const z of [20, 33]) {
              const h = z + 3 + ((t * 6 + y * 5 + z) % 5);
              garis(at(0, y + 0.15, h), at(0, y + 0.8, h), '#6fe8ff', 0.7);
            }

      }
      // bayangan sudut, pilar timbul, lis bergerigi, dan bayangan kontak perabot
      function kedalaman(wall, wood) {
        const lantai = (x0, y0, x1, y1, c) => {
          g.beginPath();
          [at(x0, y0), at(x1, y0), at(x1, y1), at(x0, y1)].forEach((p) => g.lineTo(p[0], p[1]));
          g.fillStyle = c;
          g.fill();
        };
        for (const d of [0.9, 0.45]) {
          lantai(0, 0, 16, d, '#0000001c');
          lantai(0, 0, d, 16, '#0000001c');
        }
        for (const x of [1, 11.3, 13.4]) {
          balok(x - 0.14, 0, 0.28, 0.22, 16, 42, wall);
          balok(x - 0.22, 0, 0.44, 0.3, 16, 4, wood);
          balok(x - 0.22, 0, 0.44, 0.3, 54, 4, wood);
        }
        balok(0, 3.62, 0.22, 0.28, 16, 42, wall);
        balok(0, 3.54, 0.3, 0.44, 16, 4, wood);
        balok(0, 3.54, 0.3, 0.44, 54, 4, wood);
        for (const [x, y, w, d] of [
          [3, 0.4, 6, 2.2],
          [5.3, 2.85, 1.5, 0.55],
          [9.5, 3.3, 1.4, 0.5],
          [8.6, 4.5, 1.5, 0.6],
          [2, 6.4, 2.6, 0.8],
          [7.4, 6.4, 2.6, 0.8],
          [0.3, 9, 11.7, 0.1],
        ])
          for (const e of [0.45, 0.2]) lantai(x, y + d * 0.5, x + w + e, y + d + e, '#00000026');
      }
      // ===== Alur masuk, keluar, dan berjalan (hiasan, tidak mengubah skor) =====
      const ADEGAN = { kunci: '' },
        POS = [
          [3.2, 7.9],
          [8, 7.9],
        ];
      const PINTU = [0.25, 8.6];
      function adeganRuang(now, diam) {
        const kunci = [S.ci, S.sys, S.gm].join();
        if (ADEGAN.kunci != kunci) {
          const baru = !diam && S.phase == 'act' && !(S.log || []).length;
          Object.assign(ADEGAN, { kunci, t0: baru ? now : -99, lalu: now, u: {}, id: {}, saksi: null, minta: null, pintu: 0, selesai: 0 });
        }
        ADEGAN.dt = Math.min(0.2, now - ADEGAN.lalu);
        ADEGAN.lalu = now;
        ADEGAN.diam = diam;
        ADEGAN.t = now - ADEGAN.t0;
        ADEGAN.lewat = false;
        // saksi tetap di mimbar sampai langkah lain dimajukan atau sidang selesai
        if (S.phase == 'done') ADEGAN.minta = null;
        else if (S.pend) ADEGAN.minta = S.pend.w;
        ADEGAN.selesai = S.phase == 'done' ? ADEGAN.selesai || now : 0;
      }
      // kemajuan 0..1 sepanjang rute, bergerak halus menuju tujuan (0 atau 1)
      function maju(k, tuju, detik, awal = tuju) {
        let u = k in ADEGAN.u ? ADEGAN.u[k] : awal;
        const d = ADEGAN.diam ? 1 : ADEGAN.dt / detik;
        u = tuju > u ? Math.min(tuju, u + d) : Math.max(tuju, u - d);
        return (ADEGAN.u[k] = u);
      }
      // gambar satu tokoh di titik u pada rutenya; di ujung rute ia memakai pose diam
      function jalan(add, k, rute, u, col, o = {}, opsi = {}) {
        const [x, y] = jalur(rute, u),
          tiba = u >= 1,
          asal = u <= 0,
          pose = tiba ? opsi.tiba : asal ? opsi.asal : null,
          id = pose && pose.back ? hadap(x, y, o.hh) : (ADEGAN.id[k] = ADEGAN.id[k] || {});
        if (!tiba && !asal && Math.hypot(x - PINTU[0], y - PINTU[1]) < 1.6) ADEGAN.lewat = true;
        add(opsi.d ? opsi.d(x, y) : x + y, () =>
          person(x, y, col, opsi.kulit || '#e0b48a', {
            pant: '#1f2736',
            ...o,
            ...pose,
            z: opsi.z ? opsi.z(u) : 0,
            id,
          }),
        );
        return [x, y];
      }
      function pintu(add) {
        ADEGAN.pintu += ((ADEGAN.lewat ? 1 : 0) - ADEGAN.pintu) * Math.min(1, ADEGAN.dt * 7);
        add(0.3, () => {
          const b = ADEGAN.pintu,
            daun = (z0, z1, y0, y1, c) =>
              poly([at(y0 * b, 8.1 + y0, z0), at(y1 * b, 8.1 + y1, z0), at(y1 * b, 8.1 + y1, z1), at(y0 * b, 8.1 + y0, z1)], c);
          tempel(8, 9.2, 0, 39, '#2a160c');
          tempel(8.1, 9.1, 0, 37, '#e9dcae');
          daun(0, 37, 0, 1, '#6b4326');
          daun(4, 16, 0.12, 0.88, '#7d5130');
          daun(20, 33, 0.12, 0.88, '#7d5130');
          daun(17, 19, 0.76, 0.86, '#e8c866');
        });
      }
      function drawRoom() {
        const cv = document.getElementById('rm');
        if (!cv) return;
        g = cv.getContext('2d');
        if (S.focus) {
          const r = window.devicePixelRatio || 1,
            w = Math.round(cv.clientWidth * r),
            h = Math.round(cv.clientHeight * r);
          if (!w || !h) return;
          if (cv.width != w || cv.height != h) {
            cv.width = w;
            cv.height = h;
          }
          const sd = document.querySelector('.side'),
            ph = sd ? (sd.offsetHeight + 16) * r : 0,
            k = Math.min(w / 325, (h - ph) / 228);
          g.setTransform(1, 0, 0, 1, 0, 0);
          g.clearRect(0, 0, w, h);
          g.setTransform(k, 0, 0, k, w / 2 - 182 * k, (h - ph) / 2 - 128 * k);
        } else {
          // resolusi kanvas mengikuti ukuran layar (maks. 4x) agar ringan di HP
          const z = Math.min(4, Math.max(2, Math.ceil((cv.clientWidth * (window.devicePixelRatio || 1)) / 360))) || 4;
          if (cv.width != 360 * z || cv.height != 245 * z) {
            cv.width = 360 * z;
            cv.height = 245 * z;
          }
          g.setTransform(z * 0.93, 0, 0, z * 0.93, z * 12.6, z * 3);
          g.clearRect(0, 0, 360, 245);
        }
        const us = S.sys == 'us',
          no = petaAktif(),
          peta = PETA[no],
          [namaPeta, wall, wood, floor, floor2, karpet, tirai, meja, pola, langit] = peta,
          c = C(),
          who = S.pend && S.pend.w != null ? S.pend.w : null,
          now = performance.now() / 1000,
          diam = matchMedia('(prefers-reduced-motion:reduce)').matches;
        if (!diam) jadwal(now);
        const ev = EV.cur,
          eid = ev ? ev.e.id : '',
          k = ev ? (now - ev.t0) / ev.e.dur : 0,
          t = ev ? now - ev.t0 : 0;
        // reaksi penonton setiap ada putusan atas satu langkah
        const logN = (S.log || []).length;
        if (EV.logN !== null && logN > EV.logN)
          EV.react = { t: now, ok: /DITERIMA|SUSTAINED/.test(S.msg || '') };
        EV.logN = logN;
        const rx = EV.react && now - EV.react.t < 3.5 ? now - EV.react.t : null;
        const tanpaPalu = eid == 'palu' && k > 0.04 && k < 0.82;

        G.m = matahari();
        adeganRuang(now, diam);
        // ---- lantai dan dinding ----
        latar(cv, [no, S.sys, S.lang, fase()].join(), () => {
        g.fillStyle = shd(wall, -0.62);
        g.fillRect(-900, -600, 2200, 1500);
        for (let x = 0; x < 30; x++)
          for (let y = 0; y < 30; y++)
            if (x + y < 32) {
              const selang = pola == 'ubin' || pola == 'marmer' ? (x + y) % 2 : pola == 'tatami' ? ((x >> 1) + y) % 2 : 0;
              poly(
                [at(x, y), at(x + 1, y), at(x + 1, y + 1), at(x, y + 1)],
                shd(selang ? floor2 : floor, pola == 'papan' ? ((x * 3 + y * 7) % 5) * 0.028 - 0.07 : -0.08),
              );
              if (pola == 'marmer' && (x * 5 + y * 3) % 4 == 0) garis(at(x + 0.1, y + 0.3), at(x + 0.8, y + 0.7), '#8a857a55', 0.5);
            }
        if (pola == 'neon') for (let i = 1; i < 16; i += 2) garis(at(0, i), at(14, i), '#35d8ff55', 0.7);
        if (pola == 'papan') for (let y = 0.5; y < 16; y += 0.5) garis(at(0, y), at(14, y), '#00000018', 0.4);
        poly([at(5, 3), at(7, 3), at(7, 16), at(5, 16)], karpet + 'b0');
        garis(at(5.2, 3), at(5.2, 16), '#d9b64a', 0.8);
        garis(at(6.8, 3), at(6.8, 16), '#d9b64a', 0.8);
        poly([at(0, 0), at(30, 0), at(30, 0, 66), at(0, 0, 66)], wall);
        poly([at(0, 0), at(0, 30), at(0, 30, 66), at(0, 0, 66)], shd(wall, -0.2));
        // panel kayu bawah dan lis atas
        for (let i = 0; i < 16; i++) {
          poly([at(i, 0), at(i + 1, 0), at(i + 1, 0, 16), at(i, 0, 16)], shd(wood, -0.05));
          poly(
            [at(i + 0.15, 0, 3), at(i + 0.85, 0, 3), at(i + 0.85, 0, 13), at(i + 0.15, 0, 13)],
            shd(wood, 0.08),
          );
          poly([at(0, i), at(0, i + 1), at(0, i + 1, 16), at(0, i, 16)], shd(wood, -0.25));
          poly(
            [at(0, i + 0.15, 3), at(0, i + 0.85, 3), at(0, i + 0.85, 13), at(0, i + 0.15, 13)],
            shd(wood, -0.12),
          );
        }
        for (const z of [16.5, 58]) {
          garis(at(0, 0, z), at(20, 0, z), '#c9a25a', 1.4);
          garis(at(0, 0, z), at(0, 20, z), '#9a7a40', 1.4);
        }
        // jendela bertirai
        const jendela = (kiri, i) => {
          const q = (a, z) => (kiri ? at(0, a, z) : at(a, 0, z));
          poly([q(i - 0.55, 20), q(i + 0.55, 20), q(i + 0.55, 50), q(i - 0.55, 50)], shd(wood, -0.3));
          const fs = fase(),
            luar = fs == 'malam' ? 'malam' : fs == 'senja' ? 'senja' : langit == 'malam' ? 'siang' : langit;
          poly(
            [q(i - 0.42, 22), q(i + 0.42, 22), q(i + 0.42, 48), q(i - 0.42, 48)],
            { siang: '#bfe4f4', senja: '#f2a860', hujan: '#6d8296', salju: '#aebdd0', malam: '#17213f', kota: '#2a3560' }[luar],
          );
          if (luar == 'kota' || luar == 'malam') {
            for (let n = 0; n < 4; n++) {
              const u = i - 0.42 + n * 0.21,
                h = 27 + ((n * 7 + i * 5) % 11);
              poly([q(u, 22), q(u + 0.2, 22), q(u + 0.2, h), q(u, h)], '#0c1022');
              poly([q(u + 0.06, h - 4), q(u + 0.12, h - 4), q(u + 0.12, h - 2), q(u + 0.06, h - 2)], '#ffd66a');
            }
          } else
            poly(
              [q(i - 0.42, 22), q(i + 0.42, 22), q(i + 0.42, 29), q(i - 0.42, 27)],
              { salju: '#eef3f8', senja: '#a0522d' }[luar] || '#5f8f5a',
            );
          garis(q(i, 22), q(i, 48), shd(wood, -0.3), 0.9);
          garis(q(i - 0.42, 36), q(i + 0.42, 36), shd(wood, -0.3), 0.9);
          for (const s of [-1, 1])
            poly([q(i + s * 0.62, 51), q(i + s * 0.28, 51), q(i + s * 0.46, 34), q(i + s * 0.66, 19)], tirai);
          garis(q(i - 0.7, 51.5), q(i + 0.7, 51.5), '#c9a25a', 1.6);
        };
        for (const i of [2.3, 10.2, 12.4]) jendela(0, i);
        for (const i of [2.5, 5, 11.5]) jendela(1, i);
        if (!us)
          for (const x of [3.7, 8.6]) {
            // potret pemimpin negara (siluet polos)
            const bingkai = (w, z0, z1, c) => poly([at(x - w, 0, z0), at(x + w, 0, z0), at(x + w, 0, z1), at(x - w, 0, z1)], c);
            bingkai(0.42, 27, 50, '#7a5a24');
            bingkai(0.36, 28.5, 48.5, '#e3c36a');
            bingkai(0.28, 30, 47, '#b3161f');
            const [a, b] = at(x, 0, 36);
            poly([[a - 3.4, b + 4], [a - 2.6, b - 1], [a, b], [a + 2.6, b + 1.6], [a + 3.4, b + 7]], '#1b2233');
            ellip(a, b - 3.2, 2, 2.5, '#d9a577');
            poly([[a - 2.1, b - 4], [a - 1.6, b - 6.8], [a + 1.7, b - 5.6], [a + 2.1, b - 2.6]], '#111');
          }
        
        dinding(T('SILENCE PLEASE', 'HARAP TENANG'), 0, 8.5, 48, 1, '#1b120c', 5, '#fbf6e8');
        dinding(T('EXIT', 'KELUAR'), 0, 13, 42, 1, '#fff', 5, '#1d7a3a');
        poly([at(0, 12.3), at(0, 13.7), at(0, 13.7, 36), at(0, 12.3, 36)], shd(wood, -0.35));
        if (us)         poly([at(5, 0, 24), at(7, 0, 24), at(7, 0, 50), at(5, 0, 50)], '#d2a84a');
        hiasan(peta[10]);
        kedalaman(wall, wood);
        });
        // jam dinding: sidang mulai 09.00, tiap giliran 20 menit
        {
          const [x, y] = at(8.3, 0, 46),
            menit = 540 + ((S.r || 1) - 1) * 40 + (S.s || 0) * 20;
          ellip(x, y, 6.5, 6.5, '#c9a25a');
          ellip(x, y, 5.2, 5.2, '#fbf6e8');
          const h = (menit / 720) * 6.2832 - 1.5708,
            m = (((menit % 60) + (now % 60) / 60) / 60) * 6.2832 - 1.5708;
          garis([x, y], [x + Math.cos(h) * 2.8, y + Math.sin(h) * 2.8], '#1b120c', 1);
          garis([x, y], [x + Math.cos(m) * 4.3, y + Math.sin(m) * 4.3], '#1b120c', 0.6);
        }
        sinarJendela();
        suasana(peta, no, diam ? 0 : now);

        const L = [],
          add = (d, f) => L.push([d, f]);
        const man = (x, y, col, hh, o = {}, z = 0, skin = '#e0b48a') =>
          add(x + y, () =>
            person(x, y, col, skin, {
              ...o,
              hh,
              z,
              pant: o.pant || '#1f2736',
              id: o.back ? hadap(x, y, hh) : undefined,
            }),
          );
        const obj = (x, y, w, d, z, col) => add(x + w / 2 + y + d / 2, () => box(x, y, w, d, z, col));
        const benda = (x, y, z, f) => add(x + y, () => f(...at(x, y, z)));
        const kertas = (x, y, z, d = x + y) =>
          add(d, () => {
            poly([at(x, y, z), at(x + 0.34, y, z), at(x + 0.34, y + 0.42, z), at(x, y + 0.42, z)], '#f6f1e2');
            garis(at(x + 0.06, y + 0.12, z), at(x + 0.28, y + 0.12, z), '#8a8475', 0.5);
            garis(at(x + 0.06, y + 0.26, z), at(x + 0.28, y + 0.26, z), '#8a8475', 0.5);
          });
        const gelas = (x, y, z, d) =>
          add(d, () => {
            const [a, b] = at(x, y, z);
            g.fillStyle = '#cfeaf5cc';
            g.fillRect(a - 1, b - 3.6, 2, 3.6);
            g.fillStyle = '#7fc4e0';
            g.fillRect(a - 1, b - 2, 2, 2);
          });
        const mik = (x, y, z, d) =>
          add(d, () => {
            const [a, b] = at(x, y, z);
            garis([a, b], [a + 1.6, b - 6], '#111', 0.8);
            ellip(a + 1.6, b - 6.6, 1.2, 1.3, '#222');
          });

        // ---- mimbar hakim ----
        add(2, () => box(3, 0.4, 6, 2.2, 5, wood));
        const hakim = us ? [6] : [4.6, 6, 7.4];
        hakim.forEach((x, i) => {
          add(x + 0.9, () => box(x - 0.45, 0.55, 0.9, 0.25, 35, '#3a1c12'));
          const pusing = eid == 'bersin' && i == (us ? 0 : 1) && k < 0.3 ? Math.sin(now * 30) * 1.5 : 0;
          const u = maju('h' + i, ADEGAN.t > 0.6 + i * 0.7 ? 1 : 0, 2.6, ADEGAN.t > 9 ? 1 : 0);
          if (ADEGAN.t > 0.6 + i * 0.7)
            jalan(
              add,
              'h' + i,
              [
                [12, 1],
                [x, 1.15],
              ],
              u,
              '#141416',
              { hh: [0.12, 0.5, 0.71][i], toga: us ? '#141416' : '#b3161f', glass: i == 1 || us },
              { z: (v) => 8 * Math.min(1, v * 3) + pusing, d: (px, py) => Math.min(px + py, 8.9), tiba: { depan: 1 } },
            );
        });
        add(9, () => {
          box(3.4, 1.6, 5.2, 0.9, 21, meja);
          for (let x = 3.55; x < 8.4; x += 1.3)
            poly([at(x, 2.5, 4), at(x + 1, 2.5, 4), at(x + 1, 2.5, 17), at(x, 2.5, 17)], shd(meja, -0.08));
          garis(at(3.4, 2.5, 19), at(8.6, 2.5, 19), '#c9a25a', 1);
          hakim.forEach((x, i) =>
            dinding(
              us ? 'HON. JUDGE' : i == 1 ? 'HAKIM KETUA' : 'ANGGOTA',
              x,
              2.5,
              9,
              0,
              '#1b120c',
              2.5,
              '#e8c866',
            ),
          );
          balok(3.6, 1.8, 0.45, 0.4, 21, 2, '#7a1d22');
          balok(3.62, 1.82, 0.42, 0.36, 23, 2, '#24407a');
          const [a, b] = at(6.6, 2.1, 22);
          ellip(a + 7, b + 4, 3.2, 1.6, '#3a2414');
          if (!tanpaPalu) {
            const ketuk = rx !== null && rx < 0.9 ? Math.abs(Math.sin(rx * 14)) : 0;
            g.save();
            g.translate(a, b - ketuk * 9);
            g.rotate(-0.5 - ketuk * 0.6);
            g.fillStyle = '#d9a35a';
            g.fillRect(-1, -1, 9, 2);
            g.fillStyle = '#b07a3a';
            g.fillRect(-5, -3, 5, 6);
            g.restore();
          } else {
            poly(
              [
                [a - 4, b - 3],
                [a + 4, b - 1],
                [a + 2, b + 4],
                [a - 6, b + 2],
              ],
              '#ffe66b',
            );
            g.fillStyle = '#c4161c';
            g.font = 'bold 4px Georgia';
            g.textAlign = 'center';
            g.fillText('H.Q. ♥', a - 1, b + 1.6);
          }
        });
        (us ? [5.6] : [4.3, 5.7, 7.1]).forEach((x) => mik(x, 2.3, 21, 9.1));
        gelas(7.9, 2.1, 21, 9.2);
        kertas(5, 1.75, 21, 9.3);
        // panitera dengan laptop
        const antar = maju('cl', rx !== null && rx < 1.9 ? 1 : 0, 1.5, 0),
          posP = jalan(
            add,
            'cl',
            [[6, 3.65], [7.6, 3.9], [8.2, 5.4]],
            antar,
            '#2f3b30',
            { hh: 0.6, suit: 1, glass: 1 },
            { asal: { back: 1, ketik: 1, sit: 1 } },
          );
        if (antar > 0)
          add(posP[0] + posP[1] + 0.1, () => {
            const [a, b] = at(posP[0], posP[1], 14);
            g.fillStyle = '#f6f1e2';
            g.fillRect(a + 2, b - 4, 5, 6);
          });
        add(8.95, () => box(5.3, 2.85, 1.5, 0.55, 11, wood));
        add(9.7, () => {
          poly([at(5.75, 3.2, 11), at(6.3, 3.2, 11), at(6.3, 3.2, 17), at(5.75, 3.2, 17)], '#2b3038');
          poly([at(5.82, 3.21, 12), at(6.23, 3.21, 12), at(6.23, 3.21, 16), at(5.82, 3.21, 16)], '#9ad0ee');
        });
        // kotak saksi
        // saksi dipanggil: masuk lewat pintu, ke mimbar, lalu keluar lagi
        if (ADEGAN.saksi == null) ADEGAN.saksi = ADEGAN.minta;
        const cocok = ADEGAN.saksi != null && ADEGAN.saksi === ADEGAN.minta,
          uS = ADEGAN.saksi == null ? 0 : maju('saksi', cocok ? 1 : 0, 4.2, 0);
        let posS = null;
        const namaS = ADEGAN.saksi != null && c[4][ADEGAN.saksi] ? c[4][ADEGAN.saksi][0] : '';
        if (namaS) {
          posS = jalan(
            add,
            'saksi',
            [PINTU, [5.8, 8.6], [6.4, 5.8], [9, 3.6], [10.2, 2.9]],
            uS,
            ['#6a7380', '#7a4f8a', '#2f7a4a', '#8a3b3b'][ADEGAN.saksi % 4],
            { hh: 0.2 + (ADEGAN.saksi % 4) * 0.22 },
            { z: (v) => (v > 0.93 ? 3 : 0), d: (px, py) => (uS >= 1 ? 12.9 : px + py), tiba: { gaya: who != null, depan: 1 } },
          );
          if (!cocok && uS <= 0) {
            ADEGAN.saksi = null;
            delete ADEGAN.u.saksi;
          }
        }
        add(13, () => {
          box(9.5, 3.3, 1.4, 0.5, 13, wood);
          garis(at(9.5, 3.8, 15), at(10.9, 3.8, 15), '#c9a25a', 1.3);
          dinding(T('WITNESS', 'SAKSI'), 10.2, 3.8, 5, 0, '#f0d77a', 3.6);
        });
        mik(10.5, 3.6, 13, 13.5);
        // meja alat bukti
        obj(8.6, 4.5, 1.5, 0.6, 9, wood);
        add(14.4, () => {
          balok(8.75, 4.6, 0.45, 0.35, 9, 5, '#c9a06a');
          const [a, b] = at(9.65, 4.8, 9);
          g.fillStyle = '#e8f4ffaa';
          g.fillRect(a - 3, b - 5, 6, 5);
          g.fillStyle = '#c4161c';
          g.fillRect(a - 2, b - 4, 3, 1.4);
          dinding(T('EXHIBITS', 'BARANG BUKTI'), 9.35, 5.1, 3, 0, '#fff', 3.2, '#0008');
        });

        // ---- meja para pihak ----
        const toga = us ? 0 : '#000';
        man(2.4, 7.7, '#33415c', 0.62, { suit: 1, back: 1, sit: 1 });
        // pengacara berdiri dan mendekati saksi saat giliran memeriksa
        [
          [[3.2, 7.9], [5.4, 7.7], [6.4, 5.8], [8.2, 3.9]],
          [[8, 7.9], [6.6, 7.8], [7, 5.8], [8.6, 3.7]],
        ].forEach((rute, i) => {
          const dekat = S.s == i && S.pend && S.pend.w != null && uS > 0.6 && S.phase != 'done',
            u = maju('p' + i, dekat ? 1 : 0, 2.4);
          POS[i] = jalan(
            add,
            'p' + i,
            rute,
            u,
            us ? (i ? '#3d3529' : '#232c4a') : '#141416',
            { hh: i ? 0.83 : 0.37, suit: 1, toga: us ? 0 : i ? '#000' : '#b3161f' },
            { asal: { back: 1, gaya: who == null && S.s == i && S.phase != 'done' }, tiba: { gaya: true } },
          );
        });
        // terdakwa dikawal masuk, dan digiring keluar setelah putusan
        const pergi = ADEGAN.selesai && now - ADEGAN.selesai > 3,
          uT = maju('t', pergi ? 0 : ADEGAN.t > 2 ? 1 : 0, 5, ADEGAN.t > 9 && !pergi ? 1 : 0),
          ruteT = [PINTU, [5.8, 8.6], [6, 8], us ? [9.5, 7.8] : [6, 7.4]];
        if (!us)
          add(13.3, () => box(5.7, 7.1, 0.6, 0.6, 4, '#5a3418')); // kursi terdakwa
        if (uT > 0 || (!pergi && ADEGAN.t > 2))
          jalan(add, 't', ruteT, uT, us ? '#e07b28' : '#eef0ea', { hh: 0.55 }, { tiba: { back: 1, sit: 1 } });
        if (uT > 0 && uT < 1)
          jalan(add, 'kawal', ruteT, Math.max(0, uT - 0.07), '#14171c', { pet: 1, hh: 0.4 });
        for (const [x0, label] of [
          [2, us ? 'PEOPLE' : 'PENUNTUT UMUM'],
          [7.4, us ? 'DEFENSE' : 'PENASIHAT HUKUM'],
        ]) {
          const d = x0 + 7.9;
          add(d, () => {
            box(x0, 6.4, 2.6, 0.8, 11, meja);
            garis(at(x0, 7.2, 9.6), at(x0 + 2.6, 7.2, 9.6), '#c9a25a', 0.7);
            dinding(label, x0 + 1.3, 7.2, 3.4, 0, '#f0d77a', 3.4);
          });
          kertas(x0 + 0.25, 6.55, 11, d + 0.1);
          kertas(x0 + 0.8, 6.6, 11.2, d + 0.2);
          gelas(x0 + 2.3, 6.75, 11, d + 0.3);
          mik(x0 + 1.5, 7, 11, d + 0.4);
          add(d + 0.5, () => {
            balok(x0 + 1.75, 6.5, 0.45, 0.35, 11, 3, x0 < 5 ? '#24407a' : '#7a1d22');
            const [a, b] = at(x0 + 0.5, 7.7);
            g.fillStyle = '#4a2a14';
            g.fillRect(a - 3, b - 5, 6, 5);
            g.strokeStyle = '#2a170a';
            g.lineWidth = 0.8;
            g.strokeRect(a - 1.4, b - 6.6, 2.8, 1.8);
          });
        }
        // ---- pagar pembatas dengan pintu kecil ----
        for (let x = 0.3; x < 12; x += 0.45) if (x < 4.8 || x > 7.1) obj(x, 9, 0.1, 0.1, 9, shd(wood, 0.12));
        for (const [a, b] of [
          [0.3, 4.9],
          [7.2, 11.9],
        ])
          add(a + 9.6, () => {
            garis(at(a, 9.05, 10), at(b, 9.05, 10), shd(wood, -0.3), 2.6);
            garis(at(a, 9.05, 11), at(b, 9.05, 11), shd(wood, 0.3), 1);
          });

        // ---- juri (Amerika) ----
        const cyc = (now - T0) % 34,
          out = !diam && S.phase != 'done' && cyc > 8 && cyc < 22,
          who2 = Math.floor((now - T0) / 34) % 12;
        if (us)
          for (let i = 0; i < 12; i++) {
            const r = i % 2,
              x = 0.6 + r * 1.55,
              y = 1.2 + (i >> 1) * 0.98,
              z = r ? 0 : 7,
              p = orang(i + 40, false);
            if (!r) obj(x - 0.45, y - 0.45, 0.9, 0.9, z, '#4a2a18');
            obj(x - 0.55, y - 0.3, 0.15, 0.6, z + 13, '#3b2014');
            if (!(out && i == who2)) man(x, y, p.col, p.o.hh, { ...p.o, sit: 1 }, z, p.skin);
            obj(x + 0.45, y - 0.45, 0.14, 0.9, z + 9, wood);
          }

        // ---- galeri penonton ----
        const riuh = rx !== null && rx < 2.4;
        const ungsi = us ? -1 : 3; // kursi pengunjung yang sedang ke toilet
        BARIS.forEach((y, r) => {
          [0.6, 6.9].forEach((x0, sisi) => {
            const z = r * 4;
            add(x0 + y + 2.4, () => {
              if (z) balok(x0, y - 0.45, 4.5, 1.25, 0, z, wood);
              for (let n = 0; n < 4; n++) {
                const i = r * 8 + sisi * 4 + n,
                  [x] = KURSI[i];
                if (out && i == ungsi) continue;
                const p = orang(i, !us),
                  berdiri = (ADEGAN.t > 0 && ADEGAN.t < 4.5) || (eid == 'spanduk' && (i == 1 || i == 6) && k < 0.75) || (riuh && i % 5 == 1);
                let zz = z + (riuh ? Math.abs(Math.sin(now * 9 + i)) * 0.8 : 0);
                if (ev && i == ev.seat && eid == 'tidur' && k < 0.7) zz -= 2;
                person(x, y, p.col, p.skin, {
                  ...p.o,
                  z: zz,
                  sit: !berdiri,
                  pant: '#1f2736',
                  id: hadap(x, y, p.o.hh),
                });
              }
              balok(x0, y + 0.3, 4.5, 0.14, z, 7, wood);
              garis(at(x0, y + 0.44, z + 7), at(x0 + 4.5, y + 0.44, z + 7), '#c9a25a', 0.7);
            });
          });
        });
        // wartawan dan pengunjung berdiri di sisi kanan
        if (eid != 'wartawan') add(18.4, () => person(12.4, 6, '#4a5568', '#e0b48a', { hh: 0.4, cam: 1 }));
        cameo(add, rx);
        intrik(add, now, diam);
        // petugas
        const sibuk = ['palu', 'ponsel', 'wartawan', 'kurir', 'unggas', 'joker'].includes(eid);
        if (!sibuk) man(11.6, 1.4, '#14171c', 0.3, { pet: 1 });
        man(0.7, 8.1, '#14171c', 0.7, { pet: 1 });

        if (out) {
          const s = cyc - 8,
            seat = us ? [0.6 + (who2 % 2) * 1.55, 1.2 + (who2 >> 1) * 0.98] : KURSI[ungsi].slice(0, 2),
            path = us ? [seat, [1, 8.3], [0.2, 8.5]] : [seat, [5.6, seat[1]], [5.8, 8.4], [0.2, 8.5]];
          if (s < 5 || s > 9) {
            const [x, y] = jalur(path, s < 5 ? s / 5 : (14 - s) / 5);
            add(x + y, () => {
              person(x, y, '#2f7a4a', '#e0b48a', { hh: 0.4, id: WC });
              tag(T('Restroom break', 'Izin ke toilet'), x, y, 36, 1);
            });
          }
        }

        const flag = (x, y, kind) =>
          add(x + y, () => {
            box(x - 0.15, y - 0.15, 0.4, 0.4, 3, '#3a2a18');
            const q = at(x, y, 62);
            g.fillStyle = '#d9b64a';
            g.fillRect(q[0] - 0.8, q[1], 1.6, 62);
            ellip(q[0], q[1] - 1, 2.2, 2.2, '#f0d77a');
            const W = 27,
              H = 18,
              n = 18,
              wv = (i) => Math.sin((i / n) * 7 - now * 2.4) * 1.3 * Math.min(1, i / 5) + (i / n) * 3,
              strip = (i, y0, y1, c) => {
                g.fillStyle = c;
                g.fillRect(q[0] + 1 + (i * W) / n, q[1] + 1 + wv(i) + y0, W / n + 0.4, y1 - y0);
              };
            for (let i = 0; i < n; i++) {
              if (kind == 'us') {
                for (let k = 0; k < 13; k++)
                  strip(i, (k * H) / 13, ((k + 1) * H) / 13 + 0.2, k % 2 ? '#fff' : '#b22234');
                if (i < 8) strip(i, 0, (H * 7) / 13, '#3c3b6e');
              } else if (kind == 'id') {
                strip(i, 0, H / 2 + 0.2, '#e70011');
                strip(i, H / 2, H, '#fff');
              } else strip(i, 0, H, kind);
              strip(i, 0, H, `rgba(0,0,0,${Math.max(0, Math.cos((i / n) * 7 - now * 2.4)) * 0.18})`);
            }
            if (kind == 'us') {
              for (let r = 0; r < 5; r++)
                for (let k = 0; k < 6; k++)
                  ellip(q[0] + 2.5 + k * 1.9, q[1] + 2.5 + wv(k) + r * 1.8, 0.45, 0.45, '#fff');
            } else if (kind != 'id') {
              const x0 = q[0] + 14, y0 = q[1] + 6, w = '#e8c45a';
              garis([x0, y0], [x0, y0 + 11], w, 1);
              garis([x0 - 6, y0 + 2], [x0 + 6, y0 + 2], w, 1);
              for (const d of [-6, 6]) {
                garis([x0 + d, y0 + 2], [x0 + d - 2.4, y0 + 7], w, 0.5);
                garis([x0 + d, y0 + 2], [x0 + d + 2.4, y0 + 7], w, 0.5);
                garis([x0 + d - 2.8, y0 + 7], [x0 + d + 2.8, y0 + 7], w, 1.2);
              }
              garis([x0 - 3, y0 + 11], [x0 + 3, y0 + 11], w, 1.2);
            }
          });
        flag(2.6, 0.6, us ? 'us' : 'id');
        flag(9.4, 0.6, us ? '#24407a' : '#6e1b22');
        const E = at(6, 0, 38);
        if (us) add(0.1, () => {
          const [x, y] = E;
          {
            ellip(x, y, 10, 10, '#d9b64a');
            ellip(x, y, 7.5, 7.5, '#24407a');
            ellip(x, y, 3, 3, '#d9b64a');
            return;
          }
        });
        for (const [x, y] of [
          [0.7, 0.7],
        ])
          add(x + y, () => benda2(peta[11], x, y, diam ? 0 : now));

        // ---- aktor kejadian ----
        const aktor = (path, u, col, o, label, m = ev.m, skin = '#e0b48a') => {
          const [x, y] = jalur(path, u);
          add(x + y, () => {
            person(x, y, col, skin, { ...o, id: m });
            if (label) tag(label, x, y, 36, 1);
          });
          return [x, y];
        };
        const petugas = T('Bailiff', 'Petugas');
        const kursi = ev ? KURSI[ev.seat] : null;
        const keKursi = ev
          ? [
              [11.6, 1.4],
              [11.6, 8.4],
              [6, 8.6],
              [6, kursi[1]],
              [kursi[0], kursi[1]],
            ]
          : null;
        if (eid == 'palu') {
          aktor(
            [
              [11.6, 1.4],
              [11.4, 5.4],
              [6, 5.2],
              [3.2, 5.8],
              [8.6, 5.8],
              [11.4, 5.4],
              [11.6, 1.4],
            ],
            k,
            '#14171c',
            { pet: 1 },
            petugas,
          );
          if (k < 0.3)
            add(99, () => {
              for (let i = 0; i < 26; i++) {
                const [a, b] = at(3.5 + ((i * 1.7) % 5), 2 + ((i * 0.9) % 2), 46 - ((k * 130 + i * 7) % 40));
                g.fillStyle = ['#e0245e', '#2f7ae0', '#f2c230', '#fff'][i % 4];
                g.fillRect(a, b, 2, 2);
              }
            });
        } else if (eid == 'kucing') {
          const path = [
              [0.3, 8.5],
              [6, 8.4],
              [7, 7.6],
              [8.4, 6.8],
            ],
            u = bolak(k, 0.35, 0.7),
            [x, y] = jalur(path, u),
            naik = u >= 1 ? 11 : 0;
          add(u >= 1 ? 99 : x + y, () => hewan(x, y, naik, 'kucing', u >= 1 ? 0 : now));
          if (u >= 1) add(99.1, () => teks('meong~', x, y, 30, '#ffe9a8'));
        } else if (eid == 'ponsel') {
          aktor(keKursi, bolak(k, 0.45, 0.75), '#14171c', { pet: 1 }, petugas);
          if (k < 0.6)
            add(99, () => {
              teks('♪ KRING ♪', kursi[0], kursi[1], kursi[2] + 38 + Math.sin(now * 12) * 2, '#ffe066');
              const [a, b] = at(kursi[0], kursi[1], kursi[2] + 27);
              for (const r of [5, 8]) ellip(a, b, r + Math.sin(now * 20), r * 0.7, null, '#ffe066aa');
            });
        } else if (eid == 'wartawan') {
          const [x, y] = aktor(
            [
              [12.4, 6],
              [11, 8.4],
              [6, 8.6],
              [5.9, 5.4],
            ],
            bolak(k, 0.3, 0.7),
            '#4a5568',
            { cam: 1 },
            T('Reporter', 'Wartawan'),
          );
          if (k > 0.55)
            aktor(
              [
                [11.6, 1.4],
                [6.8, 5.4],
              ],
              (k - 0.55) / 0.15,
              '#14171c',
              { pet: 1 },
              petugas,
              ev.m2,
            );
          else man(11.6, 1.4, '#14171c', 0.3, { pet: 1 });
          if (k > 0.3 && k < 0.7 && now % 0.9 < 0.14)
            add(99, () => {
              const [a, b] = at(x, y, 20);
              ellip(a, b, 26, 19, '#ffffffaa');
              ellip(a, b, 9, 7, '#fff');
            });
        } else if (eid == 'tidur') {
          add(99, () => {
            if (k < 0.7)
              for (let i = 0; i < 3; i++)
                teks(
                  'z',
                  kursi[0] + i * 0.25,
                  kursi[1] - i * 0.25,
                  kursi[2] + 28 + ((now * 8 + i * 7) % 20),
                  '#cfe6ff',
                  6 + i * 2,
                );
            else if (k < 0.92)
              teks(T('AGREED!', 'SETUJU!'), kursi[0], kursi[1], kursi[2] + 42, '#ffe066', 10);
          });
        } else if (eid == 'kopi') {
          add(10.9, () => {
            const bersih = Math.max(0, Math.min(1, (k - 0.55) / 0.3));
            const [a, b] = at(3.2, 6.85, 11.3);
            ellip(a, b, 11 * (1 - bersih), 4 * (1 - bersih), '#4a2408e0');
            if (k < 0.55) ellip(a + 8, b + 7 + ((now * 14) % 9), 0.9, 1.4, '#4a2408');
          });
          const [x, y] = aktor(
            [
              [0.3, 8.5],
              [1.6, 8],
              [3.8, 7.5],
            ],
            bolak(k, 0.45, 0.82),
            '#2f6f7a',
            {},
            T('Cleaner', 'Kebersihan'),
          );
          add(x + y + 0.1, () => {
            const a = at(x, y, 13),
              b = at(x - 0.5 + Math.sin(now * 8) * 0.25, y - 0.5, 1);
            garis(a, b, '#8a6a43', 1.2);
            ellip(b[0], b[1], 4, 2, '#d8d2c4');
          });
        } else if (eid == 'kurir') {
          const [x, y] = aktor(
            [
              [0.3, 8.5],
              [6, 8.6],
              [6.6, 7.4],
            ],
            bolak(k, 0.35, 0.72),
            '#1f9a55',
            { helm: 1 },
            T('Courier', 'Kurir'),
          );
          add(x + y + 0.1, () => {
            const [a, b] = at(x, y, 13);
            g.fillStyle = '#c99a62';
            g.fillRect(a - 4, b - 3, 8, 6);
            g.fillStyle = '#d83a2a';
            g.fillRect(a - 0.7, b - 3, 1.4, 6);
          });
          aktor(
            [
              [11.6, 1.4],
              [11, 5.4],
              [7.6, 7.6],
            ],
            bolak(k, 0.55, 0.8),
            '#14171c',
            { pet: 1 },
            petugas,
            ev.m2,
          );
        } else if (eid == 'unggas') {
          const jenis = us ? 'burung' : 'ayam',
            rute = [
              [10.2, 0.4],
              [3, 4],
              [9, 8],
              [3, 11],
              [10, 12],
              [7, 5],
              [2.3, 0.4],
            ],
            [x, y] = jalur(rute, k),
            z = us
              ? 26 + Math.sin(now * 5) * 8
              : Math.abs(Math.sin(now * 7)) * 9 + (k < 0.08 || k > 0.92 ? 24 : 0);
          add(99, () => {
            hewan(x, y, z, jenis, now);
            if (!us && now % 1.6 < 0.7) teks('petok!', x, y, z + 16);
            for (let i = 1; i < 6; i++) {
              const [bx, by] = jalur(rute, k - i * 0.025),
                [a, b] = at(bx, by, (z * (6 - i)) / 6 + Math.sin(now * 3 + i) * 3);
              ellip(a, b, 1.6, 0.8, '#ffffffbb');
            }
          });
          const [px, py] = jalur(rute, k - 0.09);
          add(px + py, () => person(px, py, '#14171c', '#e0b48a', { pet: 1, id: ev.m }));
        } else if (eid == 'spanduk' && k < 0.75) {
          [1, 6].forEach((i, n) => {
            const [x, y, z] = KURSI[i];
            add(99, () => {
              const s = n ? (us ? 'GUILTY!' : 'HUKUM!') : us ? 'FREE!' : 'BEBASKAN!';
              const [a, b] = at(x, y, z + 37 + Math.sin(now * 6 + n * 3) * 1.5);
              garis([a - 7, b + 12], [a - 7, b], '#8a6a43', 1);
              garis([a + 7, b + 12], [a + 7, b], '#8a6a43', 1);
              g.fillStyle = '#fbf6e8';
              g.fillRect(a - 17, b - 9, 34, 12);
              g.fillStyle = '#c4161c';
              g.font = 'bold 7px Georgia';
              g.textAlign = 'center';
              g.fillText(s, a, b);
            });
          });
        } else if (eid == 'bersin') {
          add(99, () => {
            if (k < 0.3) teks('HATCHI!', 6, 1.1, 58, '#ffe066', 11);
            for (let i = 0; i < 12; i++) {
              const u = Math.min(1, k * 2.4),
                [a, b] = at(
                  5.5 + ((i * 0.71) % 2) + u * ((i % 5) - 2) * 0.7,
                  2 + u * (1.5 + (i % 4) * 0.5),
                  Math.max(0, 24 + Math.sin(u * 3.14) * (16 + (i % 3) * 7) - u * 24),
                );
              if (k < 0.8)
                poly(
                  [
                    [a, b],
                    [a + 5, b + Math.sin(now * 6 + i) * 2 * (1 - u)],
                    [a + 4, b + 4],
                    [a - 1, b + 3],
                  ],
                  '#f6f1e2',
                );
            }
          });
        } else if (eid == 'joker') {
          if (k < 0.3)
            add(99, () => {
              teks('HA HA HA!', 2 + Math.sin(now * 20) * 0.1, 13.5, 40, '#8dff8a', 11);
              teks('HA!', 10, 13.5, 30 + Math.sin(now * 9) * 3, '#8dff8a', 8);
            });
          const u = bolak(k, 0.55, 0.75);
          if (k > 0.25)
            aktor(
              [
                [11.6, 1.4],
                [11.6, 8.4],
                [6, 8.6],
                [6, 11.6],
              ],
              u,
              '#14171c',
              { pet: 1 },
              petugas,
            );
          else man(11.6, 1.4, '#14171c', 0.3, { pet: 1 });
          if (k < 0.75)
            add(17.5, () => {
              const [a, b] = at(5.9, 11.8);
              poly(
                [
                  [a - 3, b - 3],
                  [a + 3, b - 1],
                  [a + 1, b + 6],
                  [a - 5, b + 4],
                ],
                '#fff',
              );
              g.fillStyle = '#6a1b9a';
              g.font = 'bold 6px Georgia';
              g.textAlign = 'center';
              g.fillText('J', a - 1, b + 3);
            });
        }

        pintu(add);
        L.sort((a, b) => a[0] - b[0]).forEach((i) => i[1]());

        if (eid == 'padam' && k < 0.8) {
          g.fillStyle = `rgba(4,6,16,${k < 0.08 && now % 0.2 < 0.1 ? 0.3 : 0.83})`;
          g.fillRect(-900, -600, 2200, 1500);
          KURSI.forEach(([x, y, z], i) => {
            if (i % 3) return;
            const [a, b] = at(x + Math.sin(now * 2 + i) * 0.15, y, z + 20);
            ellip(a, b, 6, 6, '#fff6c822');
            ellip(a, b, 1.3, 1.3, '#fffbe0');
          });
        } else if (eid == 'palu' && k < 0.08 && now % 0.3 < 0.15) {
          g.fillStyle = '#000b';
          g.fillRect(-900, -600, 2200, 1500);
        }
        if (rx !== null) {
          const ok = EV.react.ok;
          [3, 12, 21, 30].forEach((i, n) => {
            if (rx < 0.3 * n) return;
            const [x, y, z] = KURSI[i];
            teks(
              ok
                ? [T('Whoa!', 'Wah!'), '!!', T('Nice!', 'Mantap!'), 'Ooh'][n]
                : [T('Hmm...', 'Hmm...'), T('Psst', 'Ssst'), '??', T('Huh?', 'Lho?')][n],
              x,
              y,
              z + 34 + rx * 3,
              ok ? '#ffe066' : '#fff',
            );
          });
          if (rx < 1.2)
            teks(
              tanpaPalu ? T('*spoon tap*', '*ting ting*') : T('BANG!', 'TOK! TOK!'),
              7.3,
              2.1,
              40,
              '#ffe066',
              10,
            );
        }

        const spot = who != null && posS ? posS : S.phase == 'done' ? [6, 1.1] : POS[S.s ? 1 : 0];
        const p = at(spot[0], spot[1]);

        // di HP cukup sebutan pendek untuk peran utama
        const hp = sempit();
        tag(T('The Court', 'Majelis Hakim'), 6, 1.1, 54, S.phase == 'done');
        if (posS) tag(uS < 1 && cocok ? T('Called: ', 'Dipanggil: ') + namaS : namaS, posS[0], posS[1], 44, who != null);
        if (ADEGAN.t > 0 && ADEGAN.t < 4.5) tag(T('All rise', 'Hadirin berdiri'), 0.9, 8.6, 46, true);
        tag(hp ? title(0) : side(0), POS[0][0], POS[0][1], 37, who == null && !S.s && S.phase != 'done');
        tag(hp ? title(1) : side(1), POS[1][0], POS[1][1], 52, who == null && S.s == 1 && S.phase != 'done');
        suasanaWaktu(cv);
        gambarLabel();
        labelTahap();
        // papan nama map di pojok kiri atas
        g.save();
        if (!S.focus) g.setTransform(g.canvas.width / 360, 0, 0, g.canvas.width / 360, 0, 0);
        g.font = 'bold 8px Georgia,serif';
        g.textAlign = 'left';
        const lebar = g.measureText(namaPeta).width + 14,
          kiri = S.focus ? 30 : 6,
          atas = S.focus ? 24 : 6;
        g.fillStyle = '#1b120ce6';
        g.fillRect(kiri, atas, lebar, 15);
        g.fillStyle = '#e8c866';
        g.fillRect(kiri, atas, 2.5, 15);
        g.fillText(namaPeta, kiri + 8, atas + 10.5);
        g.restore();
        bubble(cv);
        spandukNarasi(now);
      }
