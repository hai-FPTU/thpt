/* =========================================================
   3 TRÒ CHƠI CÓ ẢNH
   khacbiet   – Tìm điểm khác biệt (ảnh gốc – ảnh bị AI chỉnh sửa)
   phongto    – Đoán hình phóng to
   soimanhinh – Soi ảnh chụp màn hình lừa đảo
   ========================================================= */
(function(){
const A = window.APP, D = A.D, st = A.st, $ = A.$, $$ = A.$$, esc = A.esc, I = window.ICON;
const G = window.GAMES, X = window.G3, NS = 'http://www.w3.org/2000/svg';

function done(k, xp, why){ if (!st.prac[k]) { st.prac[k] = true; A.save(); A.addXP(xp, why); } A.SND.win(); A.confetti(); }
function pt(e, svg, W, H){ const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; }
function hit(list, found, x, y){ let best = -1, bd = 1e9; list.forEach((s, i) => { if (found.has(i)) return; const d = Math.hypot(s.x - x, s.y - y); if (d <= s.r && d < bd) { bd = d; best = i; } }); return best; }
function mark(svg, x, y, r, cls, label){
  const g = document.createElementNS(NS, 'g'); g.setAttribute('class', cls);
  g.innerHTML = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>' + (label ? '<text x="' + (x + r * .72) + '" y="' + (y - r * .72) + '">' + label + '</text>' : '');
  svg.appendChild(g); return g;
}
function miss(svg, x, y){ const g = mark(svg, x, y, 9, 'mk-miss'); g.innerHTML = '<path d="M' + (x - 8) + ' ' + (y - 8) + 'l16 16M' + (x + 8) + ' ' + (y - 8) + 'l-16 16"/>'; setTimeout(() => g.remove(), 700); }

/* ---------- 1. TÌM ĐIỂM KHÁC BIỆT ---------- */
let kbLast = -1;
G.khacbiet = function(el){
  const T = 120;
  let S, found, timer, t0, pen, hints, over;
  function start(){
    kbLast = (kbLast + 1) % X.diff.length; S = X.diff[kbLast];
    found = new Set(); pen = 0; hints = 3; over = false; render();
    t0 = performance.now(); clearInterval(timer); timer = setInterval(tick, 250);
  }
  const left = () => Math.max(0, T - (performance.now() - t0) / 1000 - pen);
  function tick(){
    const l = left(), bar = $('#gBar', el); if (!bar) return clearInterval(timer);
    bar.style.transform = 'scaleX(' + l / T + ')'; $('#gT', el).innerHTML = I('clock') + ' ' + Math.ceil(l) + 's';
    if (l <= 0) end(false);
  }
  function render(){
    el.innerHTML = '<div class="kbx"><div class="gtop"><span class="pill">' + esc(S.t) + '</span><span class="pill" id="kbN">' + I('search') + ' ' + found.size + '/' + S.d.length + '</span><span class="pill" id="gT">' + I('clock') + ' ' + T + 's</span><button class="btn ghost small" id="kbHint">' + I('eye') + ' Gợi ý (' + hints + ')</button></div>' +
      '<div class="gtimer"><i id="gBar"></i></div><p class="muted" style="margin:8px 0 12px">' + esc(S.lead) + ' Chạm sai bị trừ 5 giây.</p>' +
      '<div class="kb-pair"><figure><figcaption>Ảnh gốc</figcaption><svg class="kb-svg" viewBox="0 0 400 300" data-side="a">' + S.base + S.d.map(d => d.a).join('') + '</svg></figure>' +
      '<figure><figcaption>' + I('sparkle') + ' Ảnh đã bị AI chỉnh sửa</figcaption><svg class="kb-svg" viewBox="0 0 400 300" data-side="b">' + S.base + S.d.map(d => d.b).join('') + '</svg></figure></div>' +
      '<ol class="kb-list" id="kbList"></ol><div id="kbEnd"></div></div>';
  }
  function found1(i, auto){
    found.add(i); const d = S.d[i];
    $$('.kb-svg', el).forEach(s => mark(s, d.x, d.y, d.r, auto ? 'mk-miss2' : 'mk-ok', found.size && !auto ? String(found.size) : ''));
    $('#kbList', el).insertAdjacentHTML('beforeend', '<li class="' + (auto ? 'auto' : '') + '">' + esc(d.h) + '</li>');
    $('#kbN', el).innerHTML = I('search') + ' ' + [...found].length + '/' + S.d.length;
  }
  function end(win){
    if (over) return; over = true; clearInterval(timer);
    if (!win) S.d.forEach((d, i) => { if (!found.has(i)) found1(i, true); });
    const sc = win ? Math.round(left()) + 10 * S.d.length : 0;
    $('#kbEnd', el).innerHTML = '<div class="fb ' + (win ? 'ok' : 'no') + '" style="margin-top:14px">' + I(win ? 'award' : 'alert') + '<div><b>' + (win ? 'Tìm đủ ' + S.d.length + ' điểm khác biệt! ' + sc + ' điểm.' : 'Hết giờ! Các điểm còn lại đã được khoanh vàng.') + '</b> Bài học: ảnh trên mạng có thể bị AI sửa rất khéo. Hãy tìm ảnh gốc, nguồn đăng đầu tiên trước khi tin và chia sẻ.</div></div><div class="row" style="margin-top:12px"><button class="btn orange" id="kbAgain">' + I('refresh') + ' Ảnh khác</button></div>';
    if (win) done('khacbiet', 40, 'Tìm điểm khác biệt ảnh AI'); else A.SND.no();
  }
  el.addEventListener('click', e => {
    const svg = e.target.closest('.kb-svg');
    if (svg && !over) {
      const [x, y] = pt(e, svg, 400, 300), i = hit(S.d, found, x, y);
      if (i >= 0) { A.SND.ok(); found1(i); if (found.size === S.d.length) end(true); }
      else { A.SND.no(); pen += 5; miss(svg, x, y); }
      return;
    }
    if (e.target.closest('#kbHint') && !over && hints > 0) {
      const rest = S.d.map((_, i) => i).filter(i => !found.has(i)); if (!rest.length) return;
      const d = S.d[rest[Math.floor(Math.random() * rest.length)]]; hints--;
      $('#kbHint', el).innerHTML = I('eye') + ' Gợi ý (' + hints + ')'; if (!hints) $('#kbHint', el).disabled = true;
      $$('.kb-svg', el).forEach(s => { const g = mark(s, d.x, d.y, d.r + 18, 'mk-hint'); setTimeout(() => g.remove(), 1600); });
      return;
    }
    if (e.target.closest('#kbAgain')) start();
  });
  start();
  return () => clearInterval(timer);
};

/* ---------- 2. ĐOÁN HÌNH PHÓNG TO ---------- */
G.phongto = function(el){
  const N = 6, LV = [6, 4, 2.6, 1.6, 1], PTS = [50, 40, 30, 20, 10], STEP = 5;
  let list, i, lv, score, auto, anim, state, opts, right;
  function start(){ list = A.shuffle(X.zoom).slice(0, N); i = 0; score = right = 0; ask(); }
  function vb(o, s){ const w = 200 / s; let x = o.fx - w / 2, y = o.fy - w / 2; x = Math.max(0, Math.min(200 - w, x)); y = Math.max(0, Math.min(200 - w, y)); return x + ' ' + y + ' ' + w + ' ' + w; }
  function animTo(s0, s1){
    cancelAnimationFrame(anim); const svg = $('#pzSvg', el), o = list[i], t0 = performance.now();
    const f = t => { const k = Math.min(1, (t - t0) / 700), e2 = 1 - Math.pow(1 - k, 3), s = s0 * Math.pow(s1 / s0, e2); if (svg) svg.setAttribute('viewBox', vb(o, s)); if (k < 1) anim = requestAnimationFrame(f); };
    anim = requestAnimationFrame(f);
  }
  function ask(){
    lv = 0; state = 'play'; const o = list[i];
    opts = A.shuffle([o.n, ...A.shuffle(X.zoom.filter(z => z.n !== o.n)).slice(0, 3).map(z => z.n)]);
    render(); clearInterval(auto); auto = setInterval(() => { if (state === 'play' && lv < LV.length - 1) zoomOut(); }, STEP * 1000);
  }
  function zoomOut(){ if (lv >= LV.length - 1) return; const s0 = LV[lv]; lv++; animTo(s0, LV[lv]); A.SND.flip && A.SND.flip(); upd(); }
  function upd(){ const p = $('#pzPts', el); if (p) p.innerHTML = I('star') + ' Đúng lúc này: +' + PTS[lv]; $$('.pz-lv i', el).forEach((d, k) => d.classList.toggle('on', k <= lv)); const b = $('#pzOut', el); if (b) b.disabled = lv >= LV.length - 1; }
  function render(msg){
    const o = list[i];
    el.innerHTML = '<div class="pz"><div class="gtop"><span class="pill">Hình ' + (i + 1) + '/' + N + '</span><span class="pill">' + I('award') + ' ' + score + ' điểm</span><span class="pill" id="pzPts"></span></div>' +
      '<div class="pz-wrap"><div class="pz-frame"><svg id="pzSvg" viewBox="' + vb(o, state === 'play' ? LV[lv] : 1) + '" preserveAspectRatio="xMidYMid slice">' + o.svg + '</svg><div class="pz-lv">' + LV.map(() => '<i></i>').join('') + '</div></div>' +
      '<div class="pz-side"><h3>Đây là hình gì?</h3><p class="muted small">Hình đang phóng rất to và tự thu nhỏ dần sau mỗi ' + STEP + ' giây. Đoán càng sớm càng nhiều điểm!</p>' +
        '<div class="pz-opts">' + opts.map((n, k) => '<button class="ar-opt' + (state !== 'play' ? (n === o.n ? ' ok' : msg && msg.pick === k ? ' no' : '') : '') + '" data-k="' + k + '"' + (state !== 'play' ? ' disabled' : '') + '><span>' + 'ABCD'[k] + '</span>' + esc(n) + '</button>').join('') + '</div>' +
        (state === 'play' ? '<button class="btn ghost small" id="pzOut" style="margin-top:10px">' + I('search') + ' Thu nhỏ thêm</button>'
          : '<div class="fb ' + (state === 'win' ? 'ok' : 'no') + '" style="margin-top:12px">' + I(state === 'win' ? 'check' : 'alert') + '<div><b>' + (state === 'win' ? 'Chính xác: ' + esc(o.n) + '! +' + msg.p : 'Đó là: ' + esc(o.n) + '.') + '</b> ' + esc(o.e) + '</div></div><div class="row" style="margin-top:12px"><button class="btn orange" id="pzNext">' + (i < N - 1 ? 'Hình tiếp theo ' + I('right') : I('award') + ' Xem kết quả') + '</button></div>') +
      '</div></div></div>';
    if (state === 'play') upd(); else $$('.pz-lv i', el).forEach(d => d.classList.add('on'));
  }
  function result(){
    el.innerHTML = '<div class="gcard"><div class="eyebrow">Kết quả</div><div class="gres">' + score + '</div><p style="font-weight:800">Đoán đúng ' + right + '/' + N + ' hình</p><p class="muted">' + (right >= 5 ? 'Đôi mắt tinh tường! Chi tiết nhỏ không qua được mắt em.' : 'Nhìn kỹ từng chi tiết nhỏ, như khi soi ảnh giả vậy.') + '</p><div class="row" style="justify-content:center;margin-top:12px"><button class="btn orange" id="pzAgain">' + I('refresh') + ' Chơi lại</button></div></div>';
    if (right >= 4) done('phongto', 40, 'Đoán hình phóng to'); else A.SND.no();
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-k]');
    if (b && state === 'play') {
      clearInterval(auto); cancelAnimationFrame(anim);
      const k = +b.dataset.k, ok = opts[k] === list[i].n, p = ok ? PTS[lv] : 0;
      if (ok) { score += p; right++; A.SND.ok(); } else A.SND.no();
      state = ok ? 'win' : 'lose'; render({ pick: k, p }); return;
    }
    if (e.target.closest('#pzOut') && state === 'play') { zoomOut(); return; }
    if (e.target.closest('#pzNext')) { i++; if (i < N) ask(); else result(); return; }
    if (e.target.closest('#pzAgain') || e.target.closest('#pzGo')) start();
  });
  el.innerHTML = '<div class="gcard gstart"><span class="pill">' + I('search') + ' ' + N + ' hình · tự thu nhỏ sau mỗi ' + STEP + ' giây</span><h2 style="margin:16px 0 6px">Đoán hình phóng to</h2><p>Hình các thiết bị số bị phóng to hết cỡ. Em nhận ra nó là gì trước khi hình thu nhỏ hoàn toàn không?</p><div class="row" style="justify-content:center;margin-top:18px"><button class="btn orange" id="pzGo">' + I('play') + ' Bắt đầu</button></div></div>';
  return () => { clearInterval(auto); cancelAnimationFrame(anim); };
};

/* ---------- 3. SOI ẢNH CHỤP MÀN HÌNH LỪA ĐẢO ---------- */
G.soimanhinh = function(el){
  let si, found, wrong, total;
  function start(){ si = 0; total = 0; load(); }
  function load(){ found = new Set(); wrong = 0; render(); }
  function render(){
    const S = X.shots[si];
    el.innerHTML = '<div class="sm"><div class="sm-phone"><svg class="sm-svg" viewBox="0 0 300 560">' + S.svg + '</svg></div>' +
      '<div class="sm-side"><div class="gtop"><span class="pill">Ảnh ' + (si + 1) + '/' + X.shots.length + '</span><span class="pill" id="smN">' + I('search') + ' 0/' + S.spots.length + '</span><span class="pill" id="smW">' + I('x') + ' 0 lần chạm sai</span></div>' +
      '<h3 style="margin:14px 0 4px">' + esc(S.t) + '</h3><p class="muted">' + esc(S.lead) + '</p><ol class="kb-list" id="smList"></ol><div id="smEnd"></div>' +
      '<p class="small muted" style="margin-top:12px">Tên ngân hàng, cửa hàng, trang mạng trong ảnh đều là hư cấu để luyện tập.</p></div></div>';
  }
  el.addEventListener('click', e => {
    const svg = e.target.closest('.sm-svg'); const S = X.shots[si];
    if (svg && found.size < S.spots.length) {
      const [x, y] = pt(e, svg, 300, 560), i = hit(S.spots, found, x, y);
      if (i >= 0) {
        found.add(i); A.SND.ok(); const s = S.spots[i];
        mark(svg, s.x, s.y, Math.min(s.r * .8, 30), 'mk-ok', String(found.size));
        $('#smList', el).insertAdjacentHTML('beforeend', '<li>' + esc(s.h) + '</li>');
        $('#smN', el).innerHTML = I('search') + ' ' + found.size + '/' + S.spots.length;
        if (found.size === S.spots.length) {
          const pts = Math.max(10, 40 - wrong * 5); total += pts;
          const last = si === X.shots.length - 1;
          $('#smEnd', el).innerHTML = '<div class="fb ok" style="margin-top:12px">' + I('check') + '<div><b>Phát hiện đủ ' + S.spots.length + ' dấu hiệu! +' + pts + ' điểm' + (last ? ' · Tổng ' + total + ' điểm' : '') + '.</b> Gặp ảnh như thế này: không bấm, không làm theo, chặn và báo cáo.</div></div><div class="row" style="margin-top:12px">' + (last ? '<button class="btn orange" id="smAgain">' + I('refresh') + ' Chơi lại</button>' : '<button class="btn orange" id="smNext">Ảnh tiếp theo ' + I('right') + '</button>') + '</div>';
          if (last) done('soimanhinh', 40, 'Soi ảnh chụp màn hình lừa đảo'); else A.SND.win();
        }
      } else { wrong++; A.SND.no(); miss(svg, x, y); $('#smW', el).innerHTML = I('x') + ' ' + wrong + ' lần chạm sai'; }
      return;
    }
    if (e.target.closest('#smNext')) { si++; load(); window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' }); }
    if (e.target.closest('#smAgain')) start();
  });
  start();
};
})();
