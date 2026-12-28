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
          hy = -22.8,
          jt = o.pan ? Math.sin(T * 30) : 0;
        ellip(sx, o.sit ? sy : sy0, 6, 2.8, 'rgba(0,0,0,.34)');
        ellip(sx, o.sit ? sy : sy0, 3.4, 1.5, 'rgba(0,0,0,.25)');
        g.save();
        g.translate(sx + jt * 0.5, sy + (-Math.abs(Math.sin(ph)) * 0.9 * amp + jt * 0.4));
        g.scale(0.92, 0.92);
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
        g.fillStyle = 'rgba(0,0,0,.28)';
        g.fillRect(1.4, -20, 6, 12);
        g.fillStyle = 'rgba(255,255,255,.15)';
        g.fillRect(-6, -20, 2.2, 12);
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
          const sc = shortSl ? head : body;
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
        ellip(0, hy, 3.55, 3.55, shd(head, -0.32));
        ellip(-0.4, hy - 0.3, 3.15, 3.15, head);
        ellip(-1.2, hy - 1.2, 1.1, 1.1, shd(head, 0.25));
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
            ellip(-1.25 + ex, hy + 0.4, 0.45, 0.5, '#15110e');
            ellip(1.25 + ex, hy + 0.4, 0.45, 0.5, '#15110e');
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
          xy = S.s ? [8, 7.9] : [3.2, 7.9];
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
          g.setTransform(z, 0, 0, z, 0, 0);
          g.clearRect(0, 0, 360, 245);
        }
        const us = S.sys == 'us',
          wood = us ? '#6b3322' : '#5a3a1c',
          floor = us ? '#8a5a3c' : '#3f6a50',
          wall = us ? '#7a4230' : '#3d654f',
          meja = us ? wood : '#1f7a43',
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

        // ---- lantai dan dinding ----
        g.fillStyle = shd(wall, -0.62);
        g.fillRect(-900, -600, 2200, 1500);
        for (let x = 0; x < 30; x++)
          for (let y = 0; y < 30; y++)
            if (x + y < 32) {
              const base = us ? floor : (x + y) % 2 ? '#d9d4c3' : '#c9c3b0';
              poly(
                [at(x, y), at(x + 1, y), at(x + 1, y + 1), at(x, y + 1)],
                shd(base, us ? ((x * 3 + y * 7) % 5) * 0.028 - 0.07 : -0.14),
              );
            }
        if (us) for (let y = 0.5; y < 16; y += 0.5) garis(at(0, y), at(14, y), '#00000018', 0.4);
        const karpet = '#8c1f24';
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
        const tirai = us ? '#3c2150' : '#1d5c38';
        const jendela = (kiri, i) => {
          const q = (a, z) => (kiri ? at(0, a, z) : at(a, 0, z));
          poly([q(i - 0.55, 20), q(i + 0.55, 20), q(i + 0.55, 50), q(i - 0.55, 50)], shd(wood, -0.3));
          poly(
            [q(i - 0.42, 22), q(i + 0.42, 22), q(i + 0.42, 48), q(i - 0.42, 48)],
            kiri ? '#8fbdd4' : '#bfe4f4',
          );
          poly([q(i - 0.42, 22), q(i + 0.42, 22), q(i + 0.42, 29), q(i - 0.42, 27)], '#5f8f5a');
          garis(q(i, 22), q(i, 48), shd(wood, -0.3), 0.9);
          garis(q(i - 0.42, 36), q(i + 0.42, 36), shd(wood, -0.3), 0.9);
          for (const s of [-1, 1])
            poly([q(i + s * 0.62, 51), q(i + s * 0.28, 51), q(i + s * 0.46, 34), q(i + s * 0.66, 19)], tirai);
          garis(q(i - 0.7, 51.5), q(i + 0.7, 51.5), '#c9a25a', 1.6);
        };
        for (const i of [2.3, 10.2, 12.4]) jendela(0, i);
        for (const i of [2.5, 5, 11.5]) jendela(1, i);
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
        if (!us)
          for (const x of [3.7, 8.6]) {
            // potret pemimpin negara (siluet polos)
            poly(
              [at(x - 0.32, 0, 24), at(x + 0.32, 0, 24), at(x + 0.32, 0, 40), at(x - 0.32, 0, 40)],
              '#c9a25a',
            );
            poly(
              [at(x - 0.24, 0, 26), at(x + 0.24, 0, 26), at(x + 0.24, 0, 38), at(x - 0.24, 0, 38)],
              '#b3161f',
            );
            const q = at(x, 0, 33);
            ellip(q[0], q[1], 1.8, 2, '#6b4a38');
            ellip(q[0], q[1] + 4, 3, 2.4, '#14161a');
            ellip(q[0], q[1] - 2, 1.9, 1, '#111');
          }
        dinding(us ? 'IN GOD WE TRUST' : 'PENGADILAN NEGERI', 6, 0, 55, 0, '#f0d77a', 5.5);
        dinding(T('SILENCE PLEASE', 'HARAP TENANG'), 0, 8.5, 48, 1, '#1b120c', 5, '#fbf6e8');
        dinding(T('EXIT', 'KELUAR'), 0, 13, 42, 1, '#fff', 5, '#1d7a3a');
        poly([at(0, 12.3), at(0, 13.7), at(0, 13.7, 36), at(0, 12.3, 36)], shd(wood, -0.35));
        poly([at(5, 0, 24), at(7, 0, 24), at(7, 0, 50), at(5, 0, 50)], '#d2a84a');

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
          man(
            x,
            1.15,
            '#141416',
            [0.12, 0.5, 0.71][i],
            { toga: us ? '#141416' : '#b3161f', glass: i == 1 || us },
            8 + pusing,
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
              3.4,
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
        man(6, 3.65, '#2f3b30', 0.6, { suit: 1, back: 1, glass: 1 });
        add(8.95, () => box(5.3, 2.85, 1.5, 0.55, 11, wood));
        add(9.7, () => {
          poly([at(5.75, 3.2, 11), at(6.3, 3.2, 11), at(6.3, 3.2, 17), at(5.75, 3.2, 17)], '#2b3038');
          poly([at(5.82, 3.21, 12), at(6.23, 3.21, 12), at(6.23, 3.21, 16), at(5.82, 3.21, 16)], '#9ad0ee');
        });
        // kotak saksi
        man(10.2, 2.9, '#6a7380', 0.85, {}, 3);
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
        man(3.2, 7.9, us ? '#232c4a' : '#141416', 0.37, { suit: 1, back: 1, toga: toga ? '#b3161f' : 0 });
        man(2.4, 7.7, '#33415c', 0.62, { suit: 1, back: 1, sit: 1 });
        man(8, 7.9, us ? '#3d3529' : '#141416', 0.83, { suit: 1, back: 1, toga });
        man(9.5, 7.8, us ? '#e07b28' : '#eef0ea', 0.55, { back: 1, sit: 1 });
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
                  berdiri = (eid == 'spanduk' && (i == 1 || i == 6) && k < 0.75) || (riuh && i % 5 == 1);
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
            } else if (kind != 'id') ellip(q[0] + 14, q[1] + 12, 4, 4, '#d9b64a');
          });
        flag(2.6, 0.6, us ? 'us' : 'id');
        flag(9.4, 0.6, us ? '#24407a' : '#1d5c38');
        const E = at(6, 0, 38);
        add(0.1, () => {
          const [x, y] = E;
          if (us) {
            ellip(x, y, 10, 10, '#d9b64a');
            ellip(x, y, 7.5, 7.5, '#24407a');
            ellip(x, y, 3, 3, '#d9b64a');
            return;
          }
          for (const q of [-1, 1])
            poly(
              [
                [x, y - 5],
                [x + q * 14, y - 11],
                [x + q * 12, y - 3],
                [x + q * 9, y + 3],
                [x + q * 3, y + 5],
              ],
              '#d9a520',
            );
          poly(
            [
              [x - 3, y + 4],
              [x + 3, y + 4],
              [x + 5, y + 11],
              [x - 5, y + 11],
            ],
            '#d9a520',
          );
          ellip(x, y - 8, 2.6, 2.6, '#d9a520');
          poly(
            [
              [x - 4, y - 4],
              [x + 4, y - 4],
              [x + 3.5, y + 2],
              [x, y + 5],
              [x - 3.5, y + 2],
            ],
            '#c4161c',
          );
          g.fillStyle = '#fff';
          g.fillRect(x - 3.5, y, 7, 2);
          g.fillRect(x - 11, y + 11, 22, 2.5);
        });
        for (const y of [7.2]) obj(0.05, y, 0.4, 1.2, 26, '#4a2a18');
        for (const [x, y] of [
          [0.4, 15.4],
          [12.6, 0.6],
          [12.8, 14],
        ])
          add(x + y, () => {
            box(x, y, 0.5, 0.5, 7, '#8a4a2a');
            const [a, b] = at(x + 0.25, y + 0.25, 13);
            for (const [dx, dy, r] of [
              [0, -5, 5],
              [-4, 0, 4.5],
              [4, 0, 4.5],
              [0, 1, 5],
            ])
              ellip(a + dx, b + dy, r, r, dy < 0 ? '#3f8a4a' : '#2f6b3a');
          });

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

        if (out) tag('Toilet', 0.2, 8.5, 40, out);
        const spot = who != null ? [10.2, 2.9] : S.phase == 'done' ? [6, 1.1] : S.s ? [8, 7.9] : [3.2, 7.9];
        const p = at(spot[0], spot[1]);
        ellip(p[0], p[1], 13 + Math.sin(now * 4) * 1.2, 6.5 + Math.sin(now * 4) * 0.6, null, '#ffe066');
        // di HP cukup sebutan pendek untuk peran utama
        const hp = sempit();
        tag(T('The Court', 'Majelis Hakim'), 6, 1.1, 54, S.phase == 'done');
        tag(who != null ? c[4][who][0] : T('Witness', 'Saksi'), 10.2, 2.9, 44, who != null);
        tag(hp ? title(0) : side(0), 3.2, 7.9, 37, who == null && !S.s && S.phase != 'done');
        tag(hp ? title(1) : side(1), 8, 7.9, 37, who == null && S.s == 1 && S.phase != 'done');
        gambarLabel();
        bubble(cv);
        spandukNarasi(now);
      }
