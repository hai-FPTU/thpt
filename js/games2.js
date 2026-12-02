/* =========================================================
   4 TRÒ CHƠI MỚI
   chuongngai – Vượt chướng ngại vật (đoán hình, đoán từ khoá)
   ochu       – Giải ô chữ (hàng dọc từ khoá)
   duoihinh   – Đuổi hình bắt chữ
   laptrinh   – Lập trình robot tìm đường
   ========================================================= */
(function(){
const A = window.APP, D = A.D, st = A.st, $ = A.$, $$ = A.$$, esc = A.esc, I = window.ICON;
const G = window.GAMES, X = window.G2;

function done(k, xp, why){ if (!st.prac[k]) { st.prac[k] = true; A.save(); A.addXP(xp, why); } A.SND.win(); A.confetti(); }
function norm(s){ return String(s || '').replace(/đ/g, 'd').replace(/Đ/g, 'D').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
function pickOther(n, last){ if (n < 2) return 0; let i; do { i = Math.floor(Math.random() * n); } while (i === last); return i; }
function shake(el){ if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
const LET = ['A', 'B', 'C'];

/* ---------- 1. VƯỢT CHƯỚNG NGẠI VẬT ---------- */
let obLast = -1;
G.chuongngai = function(el){
  let R, tiles, cur, guesses, score, over, k;
  const PTS = [60, 50, 40, 30, 20, 10];
  function start(){
    obLast = pickOther(X.obstacle.length, obLast); R = X.obstacle[obLast];
    R.qs = R.q.map(q => { const ord = A.shuffle(q.o.map((_, i) => i)); return { q: q.q, o: ord.map(i => q.o[i]), a: ord.indexOf(q.a), e: q.e }; });
    tiles = [0, 0, 0, 0, 0]; cur = null; guesses = 2; score = 0; over = false; k = 0; render();
  }
  const slots = (reveal) => [...R.show].map(ch => ch === ' ' ? '<i class="sp"></i>' : '<span class="ob-slot">' + (reveal ? esc(ch) : '') + '</span>').join('');
  function render(fb){
    const cornersDone = tiles.slice(0, 4).every(t => t);
    const tileBtn = i => '<button class="ob-tile t' + i + (tiles[i] === 1 || over ? ' open' : '') + (tiles[i] === 2 && !over ? ' lock' : '') + (cur === i ? ' cur' : '') + '" data-t="' + i + '"' + (tiles[i] || over || (i === 4 && !cornersDone) ? ' disabled' : '') + ' aria-label="Mảnh ghép ' + (i + 1) + '">' + (tiles[i] === 2 && !over ? I('x') : (i === 4 && !cornersDone ? I('lock') : i + 1)) + '</button>';
    const q = cur != null ? R.qs[cur] : null;
    el.innerHTML = '<div class="ob">' +
      '<div class="ob-left"><div class="ob-pic"><svg viewBox="0 0 400 300" role="img" aria-label="Bức hình bí ẩn">' + R.svg + '</svg>' + [0, 1, 2, 3, 4].map(tileBtn).join('') + '</div>' +
      '<div class="ob-key"><span class="muted small">Từ khoá: ' + norm(R.key).length + ' chữ cái</span><div class="ob-slots">' + slots(over) + '</div></div></div>' +
      '<div class="ob-right">' +
        '<div class="row between"><span class="pill">' + I('star') + ' ' + (over ? score : PTS[k]) + ' điểm' + (over ? '' : ' nếu đoán đúng lúc này') + '</span><span class="pill">' + I('heart') + ' ' + guesses + ' lượt đoán</span></div>' +
        (over ? '<div class="fb ' + (score ? 'ok' : 'no') + '" style="margin-top:14px">' + I(score ? 'award' : 'alert') + '<div><b>' + (score ? 'Chính xác! Từ khoá là “' + esc(R.show) + '”. +' + score + ' điểm.' : 'Hết lượt đoán. Từ khoá là “' + esc(R.show) + '”.') + '</b> ' + esc(R.note) + '</div></div><div class="row" style="margin-top:14px"><button class="btn orange" id="obAgain">' + I('refresh') + ' Chơi vòng khác</button></div>'
        : (q ? '<div class="ob-q"><span class="tag">Mảnh ghép ' + (cur + 1) + '</span><h3>' + esc(q.q) + '</h3><div class="ob-opts">' + q.o.map((o, i) => '<button class="ar-opt" data-o="' + i + '"><span>' + LET[i] + '</span>' + esc(o) + '</button>').join('') + '</div></div>'
          : '<div class="ob-q ob-hint">' + I('puzzle') + '<p>' + (fb ? fb : 'Chọn một mảnh ghép (1–4) để trả lời câu hỏi. Đúng thì mảnh ghép mở ra, sai thì bị khoá. Mảnh trung tâm mở sau cùng.') + '</p></div>') +
          '<form class="ob-guess" id="obForm"><label for="obIn">Em đoán được từ khoá rồi?</label><div class="row"><input id="obIn" autocomplete="off" placeholder="Gõ từ khoá"><button class="btn" type="submit">' + I('flash') + ' Đoán</button></div></form>') +
      '</div></div>';
  }
  function finish(win){ over = true; if (win) { score = PTS[k]; done('chuongngai', 40, 'Vượt chướng ngại vật'); } else A.SND.no(); render(); }
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-t]'); if (t && !over) { cur = +t.dataset.t; A.SND.tap(); render(); return; }
    const o = e.target.closest('[data-o]');
    if (o && cur != null && !over) {
      const q = R.qs[cur], ok = +o.dataset.o === q.a;
      tiles[cur] = ok ? 1 : 2; k++; ok ? A.SND.ok() : A.SND.no();
      const msg = (ok ? '<b>Đúng! Mảnh ghép ' + (cur + 1) + ' đã mở.</b> ' : '<b>Chưa đúng, mảnh ghép ' + (cur + 1) + ' bị khoá.</b> Đáp án: ' + esc(q.o[q.a]) + '. ') + esc(q.e) + (tiles.every(x => x) ? ' <b>Đã hết mảnh ghép, hãy đoán từ khoá!</b>' : '');
      cur = null; render(msg); return;
    }
    if (e.target.closest('#obAgain')) start();
  });
  el.addEventListener('submit', e => {
    e.preventDefault(); if (over) return;
    const v = norm($('#obIn', el).value); if (!v) return;
    if (v === norm(R.key)) finish(true);
    else { guesses--; A.SND.no(); if (guesses <= 0) finish(false); else { render('<b>Chưa đúng!</b> Em còn ' + guesses + ' lượt đoán. Mở thêm mảnh ghép để có thêm gợi ý.'); shake($('#obIn', el)); } }
  });
  start();
};

/* ---------- 2. GIẢI Ô CHỮ ---------- */
let cwLast = -1;
G.ochu = function(el){
  let S, K, W, solved, tries, keyTries, keyOk, sel, score, over;
  function start(){
    cwLast = pickOther(X.crossword.length, cwLast); S = X.crossword[cwLast];
    K = Math.max(...S.rows.map(r => r.p)); W = Math.max(...S.rows.map(r => K - r.p + r.a.length));
    solved = S.rows.map(() => 0); tries = S.rows.map(() => 0); keyTries = 3; keyOk = false; sel = 0; score = 0; over = false; render();
  }
  function grid(){
    return '<div class="cw-grid" style="--w:' + W + '">' + S.rows.map((r, i) => {
      const off = K - r.p; let cells = '';
      for (let c = 0; c < W; c++) {
        const j = c - off, inW = j >= 0 && j < r.a.length;
        if (!inW) { cells += '<span class="cw-c none"></span>'; continue; }
        const show = solved[i] || over;
        cells += '<span class="cw-c' + (c === K ? ' key' : '') + (solved[i] === 1 ? ' ok' : solved[i] === 2 || (over && !solved[i]) ? ' lost' : '') + '">' + (show ? r.a[j] : '') + '</span>';
      }
      return '<button class="cw-row' + (sel === i && !over ? ' sel' : '') + '" data-r="' + i + '"' + (solved[i] || over ? ' disabled' : '') + '><span class="cw-n">' + (i + 1) + '</span>' + cells + '</button>';
    }).join('') + '</div>';
  }
  function render(msg){
    const r = S.rows[sel];
    el.innerHTML = '<div class="cw">' +
      '<div class="cw-left">' + grid() + '<p class="muted small" style="margin:10px 0 0">Cột tô màu là <b>từ khoá</b> (' + S.key.length + ' chữ cái). Mỗi hàng ngang đúng +10 điểm. Đoán được từ khoá sớm được thưởng thêm 10 điểm cho mỗi hàng chưa giải.</p></div>' +
      '<div class="cw-right"><div class="row between"><span class="pill">' + I('star') + ' ' + score + ' điểm</span><span class="pill">' + I('heart') + ' ' + keyTries + ' lượt đoán từ khoá</span></div>' +
      (over ? '<div class="fb ' + (keyOk ? 'ok' : 'mid') + '" style="margin-top:14px">' + I(keyOk ? 'award' : 'alert') + '<div><b>' + (keyOk ? 'Giải được từ khoá “' + esc(S.show) + '”!' : 'Từ khoá là “' + esc(S.show) + '”.') + ' Tổng ' + score + ' điểm.</b> ' + esc(S.clue) + '</div></div><div class="cw-ans">' + S.rows.map((x, i) => '<span><b>' + (i + 1) + '.</b> ' + esc(x.show) + '</span>').join('') + '</div><div class="row" style="margin-top:14px"><button class="btn orange" id="cwAgain">' + I('refresh') + ' Ô chữ khác</button></div>'
      : (solved[sel] ? '<div class="ob-q ob-hint">' + I('puzzle') + '<p>Chọn một hàng ngang chưa giải ở bên trái.</p></div>'
        : '<form class="ob-q cw-form" id="cwForm"><span class="tag">Hàng ngang số ' + (sel + 1) + ' · ' + r.a.length + ' chữ cái</span><h3>' + esc(r.c) + '</h3><div class="row"><input id="cwIn" autocomplete="off" maxlength="20" placeholder="Gõ đáp án"><button class="btn" type="submit">' + I('check') + ' Trả lời</button></div><p class="small muted" style="margin:8px 0 0">Còn ' + (2 - tries[sel]) + ' lượt cho hàng này.</p></form>') +
        (msg ? '<div class="cw-msg">' + msg + '</div>' : '') +
        '<form class="ob-guess" id="cwKey"><label for="cwKeyIn">Từ khoá hàng dọc: ' + esc(S.clue) + '</label><div class="row"><input id="cwKeyIn" autocomplete="off" placeholder="Gõ từ khoá"><button class="btn orange" type="submit">' + I('flash') + ' Đoán từ khoá</button></div></form>') +
      '</div></div>';
    const inp = $('#cwIn', el); inp && inp.focus({ preventScroll: true });
  }
  function nextOpen(){ const i = solved.findIndex((s, j) => !s && j > sel); return i >= 0 ? i : solved.findIndex(s => !s); }
  function end(){ over = true; if (keyOk) done('ochu', 40, 'Giải ô chữ AI'); render(); }
  el.addEventListener('click', e => {
    const r = e.target.closest('[data-r]'); if (r && !over) { sel = +r.dataset.r; A.SND.tap(); render(); return; }
    if (e.target.closest('#cwAgain')) start();
  });
  el.addEventListener('submit', e => {
    e.preventDefault(); if (over) return;
    if (e.target.id === 'cwForm') {
      const v = norm($('#cwIn', el).value); if (!v) return;
      const r = S.rows[sel];
      if (v === r.a) { solved[sel] = 1; score += 10; A.SND.ok(); const n = nextOpen(); const m = '<b>' + I('check') + ' Chính xác: ' + esc(r.show) + '.</b> Chữ “' + r.a[r.p] + '” của từ khoá đã hiện.'; if (n >= 0) sel = n; render(m); }
      else { tries[sel]++; A.SND.no(); if (tries[sel] >= 2) { solved[sel] = 2; const m = 'Hết lượt. Đáp án hàng ' + (sel + 1) + ': <b>' + esc(r.show) + '</b>.'; const n = nextOpen(); if (n >= 0) sel = n; render(m); } else { render('Chưa đúng, thử lại nhé!'); shake($('#cwIn', el)); } }
      if (solved.every(s => s) && !over) render('<b>Đã mở hết hàng ngang. Hãy đoán từ khoá!</b>');
    }
    if (e.target.id === 'cwKey') {
      const v = norm($('#cwKeyIn', el).value); if (!v) return;
      if (v === S.key) { keyOk = true; score += 20 + 10 * solved.filter(s => !s).length; end(); }
      else { keyTries--; A.SND.no(); if (keyTries <= 0) end(); else { render('Từ khoá chưa đúng. Còn ' + keyTries + ' lượt.'); shake($('#cwKeyIn', el)); } }
    }
  });
  start();
};

/* ---------- 3. ĐUỔI HÌNH BẮT CHỮ ---------- */
G.duoihinh = function(el){
  const N = 8, T = 45;
  let list, i, score, shown, hint, timer, t0, solvedN, state;
  function start(){ list = A.shuffle(X.rebus).slice(0, N); i = 0; score = 0; solvedN = 0; ask(); }
  function ask(){ shown = new Set(); hint = false; state = 'play'; render(); t0 = performance.now(); clearInterval(timer); timer = setInterval(tick, 200); }
  function tick(){
    const left = T - (performance.now() - t0) / 1000, bar = $('#gBar', el);
    if (!bar || state !== 'play') { clearInterval(timer); return; }
    bar.style.transform = 'scaleX(' + Math.max(left / T, 0) + ')'; $('#gT', el).innerHTML = I('clock') + ' ' + Math.ceil(Math.max(left, 0)) + 's';
    if (left <= 0) resolve(false, 'Hết giờ!');
  }
  const pts = () => Math.max(2, 10 - (hint ? 2 : 0) - 2 * shown.size);
  function slotsHTML(reveal){
    const P = list[i]; let idx = 0;
    return P.a.split(' ').map(w => '<span class="dh-word">' + [...w].map(ch => { const k = idx++; if (ch === '-') return '<span class="dh-dash">-</span>'; return '<span class="dh-slot' + (shown.has(k) ? ' hint' : '') + '">' + (reveal || shown.has(k) ? esc(ch) : '') + '</span>'; }).join('') + '</span>').join('');
  }
  function letters(){ const P = list[i]; const out = []; let idx = 0; P.a.split(' ').forEach(w => [...w].forEach(ch => { if (ch !== '-') out.push(idx); idx++; })); return out; }
  function render(msg){
    const P = list[i];
    el.innerHTML = '<div class="dh"><div class="gtop"><span class="pill">Hình ' + (i + 1) + '/' + N + '</span><span class="pill">' + I('star') + ' ' + score + ' điểm</span><span class="pill" id="gT">' + I('clock') + ' ' + T + 's</span></div>' +
      '<div class="gtimer"><i id="gBar"' + (state !== 'play' ? ' style="transform:scaleX(0)"' : '') + '></i></div>' +
      '<div class="dh-emoji" aria-label="Các biểu tượng gợi ý">' + P.e.map((x, k) => (k ? '<b>+</b>' : '') + '<span>' + x + '</span>').join('') + '</div>' +
      '<div class="dh-slots">' + slotsHTML(state !== 'play') + '</div>' +
      (hint || state !== 'play' ? '<p class="dh-hint">' + I('sparkle') + ' ' + esc(P.h) + '</p>' : '') +
      (state === 'play' ? '<form id="dhForm" class="row dh-form"><input id="dhIn" autocomplete="off" placeholder="Gõ đáp án"><button class="btn orange" type="submit">' + I('check') + ' Trả lời</button></form>' +
        '<div class="row dh-tools"><button class="btn ghost small" id="dhHint"' + (hint ? ' disabled' : '') + '>' + I('sparkle') + ' Gợi ý nghĩa (−2)</button><button class="btn ghost small" id="dhLetter"' + (shown.size >= letters().length - 1 ? ' disabled' : '') + '>' + I('eye') + ' Mở 1 chữ (−2)</button><button class="btn ghost small" id="dhSkip">' + I('right') + ' Bỏ qua</button><span class="small muted">Đúng lúc này: +' + pts() + ' điểm</span></div>'
      : '<div class="fb ' + (state === 'win' ? 'ok' : 'no') + '" style="margin-top:14px">' + I(state === 'win' ? 'check' : 'alert') + '<div><b>' + msg + '</b></div></div><div class="row" style="justify-content:center;margin-top:12px"><button class="btn orange" id="dhNext">' + (i < N - 1 ? 'Hình tiếp theo ' + I('right') : I('award') + ' Xem kết quả') + '</button></div>') +
      '</div>';
    if (state === 'play') { const inp = $('#dhIn', el); inp && inp.focus({ preventScroll: true }); if (msg) { shake(inp); } }
    else $('#dhNext', el).focus({ preventScroll: true });
  }
  function resolve(win, why){
    clearInterval(timer); state = win ? 'win' : 'lose';
    if (win) { const p = pts(); score += p; solvedN++; A.SND.ok(); render('Chính xác: ' + list[i].a + '! +' + p + ' điểm'); }
    else { A.SND.no(); render(why + ' Đáp án: ' + list[i].a + '.'); }
  }
  function result(){
    el.innerHTML = '<div class="gcard"><div class="eyebrow">Kết quả</div><div class="gres">' + score + '</div><p style="font-weight:800">Đoán đúng ' + solvedN + '/' + N + ' hình</p><p class="muted">' + (solvedN >= 6 ? 'Em là “thám tử biểu tượng” của lớp!' : 'Chơi lại để gặp các hình khác nhé.') + '</p><div class="row" style="justify-content:center;margin-top:12px"><button class="btn orange" id="dhAgain">' + I('refresh') + ' Chơi lại</button></div></div>';
    if (solvedN >= 5) done('duoihinh', 40, 'Đuổi hình bắt chữ AI'); else A.SND.no();
  }
  el.addEventListener('submit', e => {
    e.preventDefault(); if (state !== 'play') return;
    const v = norm($('#dhIn', el).value); if (!v) return;
    if (v === norm(list[i].a)) resolve(true); else { A.SND.no(); render('Chưa đúng'); }
  });
  el.addEventListener('click', e => {
    if (e.target.closest('#dhHint') && state === 'play') { hint = true; A.SND.tap(); render(); }
    if (e.target.closest('#dhLetter') && state === 'play') { const free = letters().filter(k => !shown.has(k)); if (free.length > 1) { shown.add(free[Math.floor(Math.random() * free.length)]); A.SND.tap(); render(); } }
    if (e.target.closest('#dhSkip') && state === 'play') resolve(false, 'Đã bỏ qua.');
    if (e.target.closest('#dhNext')) { i++; if (i < N) ask(); else result(); }
    if (e.target.closest('#dhAgain') || e.target.closest('#dhGo')) start();
  });
  el.innerHTML = '<div class="gcard gstart"><span class="pill">' + I('image') + ' ' + N + ' hình · ' + T + ' giây/hình</span><h2 style="margin:16px 0 6px">Đuổi hình bắt chữ</h2><p>Nhìn các biểu tượng, đoán thuật ngữ về AI và an toàn thông tin. Dùng gợi ý sẽ bị trừ điểm.</p><div class="row" style="justify-content:center;margin-top:18px"><button class="btn orange" id="dhGo">' + I('play') + ' Bắt đầu</button></div></div>';
  return () => clearInterval(timer);
};

/* ---------- 4. LẬP TRÌNH ROBOT ---------- */
G.laptrinh = function(el){
  const L = X.robot, DIR = { U: [-1, 0, '↑', 'lên'], D: [1, 0, '↓', 'xuống'], L: [0, -1, '←', 'trái'], R: [0, 1, '→', 'phải'] };
  st.robot = st.robot || { stars: [] };
  let lv = Math.min(st.robot.stars.length, L.length - 1), prog, pos, got, running = false, anim, msg = '';
  function parse(m){ const H = m.length, W = m[0].length; let S, Gl; const data = []; m.forEach((r, i) => [...r].forEach((c, j) => { if (c === 'S') S = [i, j]; if (c === 'G') Gl = [i, j]; if (c === '*') data.push(i + ',' + j); })); return { m, H, W, S, G: Gl, data }; }
  function minSteps(P){
    const full = (1 << P.data.length) - 1, q = [[P.S[0], P.S[1], 0, 0]], seen = new Set([P.S + '|0']);
    while (q.length) {
      const [r, c, mask, d] = q.shift();
      if (r === P.G[0] && c === P.G[1] && mask === full) return d;
      for (const k in DIR) {
        const nr = r + DIR[k][0], nc = c + DIR[k][1];
        if (nr < 0 || nc < 0 || nr >= P.H || nc >= P.W || '#x'.includes(P.m[nr][nc])) continue;
        let nm = mask; const di = P.data.indexOf(nr + ',' + nc); if (di >= 0) nm |= 1 << di;
        const key = nr + ',' + nc + '|' + nm; if (!seen.has(key)) { seen.add(key); q.push([nr, nc, nm, d + 1]); }
      }
    }
    return 99;
  }
  let P, best;
  function load(){ P = parse(L[lv].m || L[lv].map); best = minSteps(P); prog = []; reset(); msg = ''; render(); }
  function reset(){ pos = P.S.slice(); got = new Set(); }
  function blocks(){ const b = []; prog.forEach(d => { const l = b[b.length - 1]; if (l && l.d === d) l.n++; else b.push({ d, n: 1 }); }); return b; }
  function render(){
    let cells = '';
    for (let r = 0; r < P.H; r++) for (let c = 0; c < P.W; c++) {
      const ch = P.m[r][c], me = pos[0] === r && pos[1] === c, k = r + ',' + c;
      let cls = 'rb-c', inner = '';
      if (ch === '#') cls += ' wall';
      if (ch === 'x') { cls += ' virus'; inner = I('alert'); }
      if (ch === '*') { cls += got.has(k) ? ' data got' : ' data'; inner = I(got.has(k) ? 'check' : 'file'); }
      if (ch === 'G') { cls += ' goal'; inner = I('flag'); }
      if (ch === 'S') cls += ' start';
      if (me) { cls += ' me'; inner = I('bot'); }
      cells += '<span class="' + cls + '">' + inner + '</span>';
    }
    const B = blocks(), stars = st.robot.stars;
    el.innerHTML = '<div class="rb">' +
      '<div class="rb-levels">' + L.map((x, i) => '<button class="rb-lv' + (i === lv ? ' on' : '') + '" data-lv="' + i + '"' + (i > stars.length ? ' disabled' : '') + '><b>Màn ' + (i + 1) + '</b><span>' + (stars[i] ? '★'.repeat(stars[i]) + '☆'.repeat(3 - stars[i]) : i > stars.length ? I('lock') : '☆☆☆') + '</span></button>').join('') + '</div>' +
      '<div class="rb-main"><div><h3 class="rb-title">Màn ' + (lv + 1) + ': ' + esc(L[lv].t) + '</h3><div class="rb-grid" style="--w:' + P.W + '">' + cells + '</div>' +
        '<div class="rb-legend"><span>' + I('bot') + ' Robot</span><span class="data">' + I('file') + ' Gói dữ liệu (' + got.size + '/' + P.data.length + ')</span><span class="virus">' + I('alert') + ' Virus</span><span class="goal">' + I('flag') + ' Máy chủ</span></div></div>' +
      '<div class="rb-panel"><p class="small muted" style="margin:0 0 8px">Ghép lệnh để robot thu <b>đủ ' + P.data.length + ' gói dữ liệu</b>, né virus và về <b>máy chủ</b>. Đường ngắn nhất: ' + best + ' bước.</p>' +
        '<div class="rb-prog" aria-label="Chương trình">' + (B.length ? B.map((b, i) => '<span class="rb-blk">' + DIR[b.d][2] + (b.n > 1 ? '<small>×' + b.n + '</small>' : '') + '</span>').join('') : '<span class="muted small">Chưa có lệnh. Bấm các mũi tên bên dưới.</span>') + '</div>' +
        '<div class="small muted" style="margin:6px 0 10px">' + prog.length + ' bước · ' + B.length + ' khối lệnh</div>' +
        '<div class="rb-pad"><button data-d="U" aria-label="Lên">↑</button><button data-d="L" aria-label="Trái">←</button><button data-d="D" aria-label="Xuống">↓</button><button data-d="R" aria-label="Phải">→</button></div>' +
        '<div class="row" style="margin-top:12px"><button class="btn orange" id="rbRun"' + (running || !prog.length ? ' disabled' : '') + '>' + I('play') + ' Chạy</button><button class="btn ghost small" id="rbUndo"' + (running ? ' disabled' : '') + '>' + I('left') + ' Xoá lệnh cuối</button><button class="btn ghost small" id="rbClear"' + (running ? ' disabled' : '') + '>' + I('refresh') + ' Xoá hết</button></div>' +
        (msg ? '<div class="rb-msg">' + msg + '</div>' : '') +
        '<p class="rb-tip">' + I('sparkle') + ' ' + esc(L[lv].tip) + '</p></div></div></div>';
  }
  function run(){
    if (running || !prog.length) return;
    running = true; reset(); msg = ''; render(); let s = 0;
    anim = setInterval(() => {
      if (s >= prog.length) { clearInterval(anim); running = false; return check(); }
      const d = DIR[prog[s]], nr = pos[0] + d[0], nc = pos[1] + d[1];
      if (nr < 0 || nc < 0 || nr >= P.H || nc >= P.W || P.m[nr][nc] === '#') { clearInterval(anim); running = false; A.SND.no(); msg = '<b class="bad">' + I('alert') + ' Bước ' + (s + 1) + ': robot đâm vào tường!</b> Sửa lệnh rồi chạy lại.'; return render(); }
      pos = [nr, nc]; const k = nr + ',' + nc;
      if (P.m[nr][nc] === 'x') { clearInterval(anim); running = false; A.SND.no(); msg = '<b class="bad">' + I('alert') + ' Bước ' + (s + 1) + ': robot dính virus!</b> Hãy đi vòng tránh ô đỏ.'; return render(); }
      if (P.m[nr][nc] === '*' && !got.has(k)) { got.add(k); A.SND.ok(); } else A.SND.tap();
      s++; render();
    }, 260);
  }
  function check(){
    const atG = pos[0] === P.G[0] && pos[1] === P.G[1], all = got.size === P.data.length;
    if (atG && all) {
      const n = prog.length <= best ? 3 : prog.length <= best + 4 ? 2 : 1;
      st.robot.stars[lv] = Math.max(st.robot.stars[lv] || 0, n); A.save();
      msg = '<b class="good">' + I('award') + ' Hoàn thành màn ' + (lv + 1) + '! ' + '★'.repeat(n) + '☆'.repeat(3 - n) + '</b> ' + (n === 3 ? 'Đường đi ngắn nhất, tuyệt vời!' : 'Em dùng ' + prog.length + ' bước, đường ngắn nhất là ' + best + ' bước. Thử tối ưu nhé!') + (lv < L.length - 1 ? ' <button class="btn small orange" id="rbNext">Màn tiếp ' + I('right') + '</button>' : '');
      if (st.robot.stars.filter(Boolean).length >= L.length) done('laptrinh', 50, 'Lập trình robot vượt 4 màn'); else { A.SND.win(); }
    } else { A.SND.no(); msg = '<b class="bad">' + I('alert') + ' ' + (!all ? 'Robot chưa thu đủ gói dữ liệu (' + got.size + '/' + P.data.length + ').' : 'Robot chưa tới máy chủ.') + '</b> Thêm hoặc sửa lệnh rồi chạy lại.'; }
    render();
  }
  function add(d){ if (running) return; if (prog.length >= 60) return A.toast('Chương trình quá dài rồi!'); if (msg && !/good/.test(msg)) { msg = ''; } reset(); prog.push(d); A.SND.tap(); render(); }
  el.addEventListener('click', e => {
    const d = e.target.closest('[data-d]'); if (d) return add(d.dataset.d);
    const l = e.target.closest('[data-lv]'); if (l && !running) { lv = +l.dataset.lv; return load(); }
    if (e.target.closest('#rbRun')) return run();
    if (e.target.closest('#rbUndo') && !running) { prog.pop(); reset(); msg = ''; render(); }
    if (e.target.closest('#rbClear') && !running) { prog = []; reset(); msg = ''; render(); }
    if (e.target.closest('#rbNext') && !running) { lv++; load(); }
  });
  const key = e => {
    if (!document.body.contains(el) || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    const m = { ArrowUp: 'U', ArrowDown: 'D', ArrowLeft: 'L', ArrowRight: 'R' }[e.key];
    if (m) { e.preventDefault(); add(m); }
    if (e.key === 'Enter') { e.preventDefault(); run(); }
    if (e.key === 'Backspace' && !running) { e.preventDefault(); prog.pop(); reset(); msg = ''; render(); }
  };
  document.addEventListener('keydown', key);
  load();
  return () => { clearInterval(anim); document.removeEventListener('keydown', key); };
};
})();
