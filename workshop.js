const en = () => document.documentElement.lang === 'en';
const choose = (tr, english) => en() ? english : tr;

export function mount(panel) {
  const box = document.createElement('div');
  panel.append(box);
  const refresh = panel.dataset.workshop === 'billing' ? billing(box) : stamp(box);
  refresh();
  new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
}

function billing(box) {
  box.innerHTML = '<p></p><output aria-live="polite"></output><div class="actions"><button class="btn primary"></button><button class="btn"></button><button class="btn"></button></div>';
  const [send, next, reset] = box.querySelectorAll('button');
  const out = box.querySelector('output');
  const charged = new Set();
  let id, deliveries, balance, duplicate;
  function receive(record) {
    duplicate = charged.has(record);
    if (!duplicate) {
      charged.add(record);
      balance -= 200;
    }
    deliveries++;
  }
  function restart() {
    charged.clear();
    id = 42; deliveries = 0; balance = 1000;
    receive(id);
  }
  restart();
  const update = () => {
    box.querySelector('p').textContent = choose('Tarayıcı simülasyonu · Başlangıç bakiyesi 10 ₺. Her yeni kayıt 2 ₺. Aynı olay kimliği tekrar gelirse ne olur?', 'Browser simulation · Start with ₺10. Each new record costs ₺2. What happens if the same event ID arrives again?');
    const record = 'CDR-0' + id + ' · ';
    out.textContent = record + choose(deliveries + ' teslim · ' + charged.size + ' ücret · ' + balance / 100 + ' ₺ kaldı',
      deliveries + ' deliveries · ' + charged.size + ' charged · ₺' + balance / 100 + ' left')
      + (duplicate ? choose(' — Tekrar yok sayıldı.', ' — Duplicate ignored.') : '');
    next.textContent = choose('Yeni kayıt', 'New record');
    next.disabled = balance === 0;
    send.textContent = choose('Tekrar gönder', 'Replay record');
    reset.textContent = choose('Sıfırla', 'Reset');
  };
  send.onclick = () => { receive(id); update(); };
  next.onclick = () => { receive(++id); update(); };
  reset.onclick = () => { restart(); update(); };
  return update;
}

function stamp(box) {
  const key = 'forge-mark-v1';
  let points = [];
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved) && saved.length <= 40 && saved.every(n => Number.isInteger(n) && n >= 0 && n < 9)) points = saved;
  } catch { /* Drawing still works without storage. */ }
  box.innerHTML = '<p></p><div class="anvil"><svg viewBox="0 0 120 120" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="120" rx="8" fill="#141520"/><path d="M60 4 116 60 60 116 4 60Z" fill="none" stroke="#685536"/><polyline fill="none" stroke="#ffda91" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg></div><div class="actions"><button class="btn"></button><a download="damga.svg" class="btn primary"></a></div><small role="status"></small>';
  const pad = box.querySelector('.anvil'), svg = box.querySelector('svg');
  const undo = box.querySelector('button'), save = box.querySelector('a');
  const dots = Array.from({ length: 9 }, (_, n) => {
    const dot = document.createElement('button');
    dot.onclick = () => {
      if (points.length < 40 && points[points.length - 1] !== n) { points.push(n); update(); }
    };
    pad.append(dot);
    return dot;
  });
  undo.onclick = () => { points.pop(); update(); };
  function update() {
    box.querySelector('p').textContent = choose('Noktaları birleştir. Damganı indirip projelerine ekleyebilirsin.', 'Connect the dots. Download your mark to use in your projects.');
    let note = choose('Yalnızca bu cihazda saklanır.', 'Saved only on this device.');
    try { localStorage.setItem(key, JSON.stringify(points)); }
    catch { note = choose('Kaydetmek için indir.', 'Download to keep your mark.'); }
    box.querySelector('small').textContent = points.length + '/40 · ' + note;
    dots.forEach((dot, n) => {
      dot.setAttribute('aria-label', choose('Nokta ', 'Point ') + (n + 1));
      dot.classList.toggle('marked', points.includes(n));
    });
    svg.querySelector('polyline').setAttribute('points', points.map(n => [20 + n % 3 * 40, 20 + Math.floor(n / 3) * 40].join(',')).join(' '));
    undo.textContent = choose('Geri al', 'Undo');
    undo.disabled = !points.length;
    save.textContent = choose('SVG indir', 'Download SVG');
    save.hidden = points.length < 2;
    if (save.hidden) save.removeAttribute('href');
    else save.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.outerHTML);
  }
  return update;
}
