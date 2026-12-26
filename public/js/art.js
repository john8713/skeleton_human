// 이미지 로딩과 도트 그리기 도우미. 모든 그림은 800×450 격자의 1칸 = 1도트로 맞춰져 있습니다.
(() => {
  const A = window.GAME_ASSETS, V = window.GAME_VERSION || '1';
  const path = p => p + '?v=' + V;
  const images = {}, solid = new Map(), portraits = {};
  const FALLEN = new Set(A.fallen);

  function loadImage(key, src, tries = 3) {
    return new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => { images[key] = im; resolve(im); };
      im.onerror = () => tries > 1 ? setTimeout(() => loadImage(key, src, tries - 1).then(resolve, reject), 400) : reject(new Error('이미지를 불러오지 못했습니다: ' + src));
      im.src = path(src);
    });
  }

  async function load(onProgress) {
    const jobs = [];
    for (const k in A.units) jobs.push(['u/' + k, 'assets/units/' + k + '.png']);
    for (const k of A.fallen) jobs.push(['u/fallen/' + k, 'assets/units/fallen/' + k + '.png']);
    for (const k of A.backgrounds) jobs.push(['bg/' + k, 'assets/bg/' + k + '.png']);
    for (const k in A.scene) jobs.push(['s/' + k, 'assets/scene/' + k + '.png']);
    for (const k in A.fx) jobs.push(['fx/' + k, 'assets/fx/' + k + '.png']);
    for (const k of ['coin', 'coin-bag']) if (k !== 'coin') jobs.push(['i/' + k, 'assets/items/' + k + '.png']);
    let done = 0;
    await Promise.all(jobs.map(([k, s]) => loadImage(k, s).then(() => onProgress?.(++done / jobs.length))));
    if (document.fonts) await Promise.all(['12px Galmuri11', 'bold 12px Galmuri11', '10px Galmuri9'].map(f => document.fonts.load(f, '가A1').catch(() => {})));
  }

  const meta = key => A.units[key.replace('fallen/', '')];
  function frameRect(key, state, idx) {
    const m = meta(key), s = m.s[state] || m.s.idle;
    return [Math.min(s[1] - 1, Math.max(0, idx)) * m.w, s[0] * m.h, m.w, m.h];
  }
  const count = (key, state) => meta(key).s[state]?.[1] || 0;

  // 한 색으로 채운 실루엣: 피격 번쩍임과 포션 테두리에 사용
  function silhouette(key, color) {
    const id = key + color; let c = solid.get(id);
    if (!c) {
      const im = images['u/' + key]; c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
      const g = c.getContext('2d'); g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height);
      solid.set(id, c); if (solid.size > 40) solid.delete(solid.keys().next().value);
    }
    return c;
  }

  // x = 발 중심, y = 발바닥. squash 는 숨쉬기용으로 상체만 1도트 내립니다.
  function unit(ctx, key, state, idx, x, y, o = {}) {
    const im = images['u/' + key]; if (!im) return;
    const m = meta(key), [sx, sy, w, h] = frameRect(key, state, idx);
    ctx.save(); ctx.translate(x, y); if (o.flip) ctx.scale(-1, 1); if (o.rotate) ctx.rotate(o.rotate);
    const dx = -m.ax, dy = -h + 1;
    if (o.outline) { const s = silhouette(key, o.outline); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) ctx.drawImage(s, sx, sy, w, h, dx + a, dy + b, w, h); }
    if (o.squash) {
      const legs = Math.round(m.top * .3), up = h - legs;
      ctx.drawImage(im, sx, sy + up, w, legs, dx, dy + up, w, legs); ctx.drawImage(im, sx, sy, w, up, dx, dy + 1, w, up);
    } else ctx.drawImage(im, sx, sy, w, h, dx, dy, w, h);
    if (o.flash) { ctx.globalAlpha *= o.flash; ctx.drawImage(silhouette(key, '#fff3e0'), sx, sy, w, h, dx, dy, w, h); }
    ctx.restore();
  }

  // ax, ay: 0~1 기준점
  function fx(ctx, name, frame, x, y, o = {}) {
    const im = images['fx/' + name]; if (!im) return;
    const [w, h, n] = A.fx[name], f = Math.max(0, Math.min(n - 1, frame | 0)), ax = o.ax ?? .5, ay = o.ay ?? .5;
    ctx.save(); if (o.alpha !== undefined) ctx.globalAlpha *= Math.max(0, Math.min(1, o.alpha));
    ctx.translate(Math.round(x), Math.round(y)); if (o.rotate) ctx.rotate(o.rotate); if (o.flip) ctx.scale(-1, 1);
    const cw = o.clip === undefined ? w : Math.round(w * Math.max(0, Math.min(1, o.clip)));
    if (cw > 0) ctx.drawImage(im, f * w, 0, cw, h, -Math.round(w * ax), -Math.round(h * ay), cw, h);
    ctx.restore();
  }

  function scene(ctx, name, x, y) { const im = images['s/' + name]; if (im) ctx.drawImage(im, Math.round(x), Math.round(y)); return im; }

  // 카드와 편성 목록에 쓰는 초상화
  function portrait(key, flip, W = 60, H = 38) {
    const id = key + flip + W; if (portraits[id]) return portraits[id];
    const im = images['u/' + key]; if (!im) return '';
    const m = meta(key), [sx, sy, w, h] = frameRect(key, 'idle', 0), Z = 3, c = document.createElement('canvas'); c.width = W * Z; c.height = H * Z;
    const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    // 키가 큰 유닛은 전신이 들어오도록 줄이고, 나머지는 도트 그대로 상반신을 보여 줍니다.
    const top = h - m.top, big = m.top > 62, k = big ? (H - 2) / m.top : 1, room = m.top - (H - 2);
    g.imageSmoothingEnabled = big; g.imageSmoothingQuality = 'high'; g.setTransform(Z, 0, 0, Z, 0, 0); g.translate(Math.round(W / 2), 0); if (flip) g.scale(-1, 1);
    g.drawImage(im, sx, sy + top, w, m.top, -m.ax * k, big ? 1 : room > 0 ? 1 : H - m.top, w * k, m.top * k);
    return portraits[id] = c.toDataURL();
  }

  window.Art = { load, unit, fx, scene, portrait, meta, count, images, fallen: k => FALLEN.has(k), path };
})();
