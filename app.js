const $ = (id) => document.getElementById(id);

const STORAGE = 'sloth-quest:v1';

function load(){
  try{
    const raw = localStorage.getItem(STORAGE);
    if(!raw) return { at: 'S0', collected: [] , lastEnding: null };
    const j = JSON.parse(raw);
    return {
      at: j.at || 'S0',
      collected: Array.isArray(j.collected) ? j.collected : [],
      lastEnding: j.lastEnding || null
    };
  } catch {
    return { at: 'S0', collected: [], lastEnding: null };
  }
}

let state = load();

function save(){ localStorage.setItem(STORAGE, JSON.stringify(state)); }

const scenes = new Map(window.SLOTH_STORY.scenes.map(s => [s.id, s]));
const endings = new Map(window.SLOTH_STORY.endings.map(e => [e.id, e]));

function totalEndings(){ return window.SLOTH_STORY.endings.length; }

function renderMeta(){
  $('collectedCount').textContent = String(state.collected.length);
  $('totalEndings').textContent = String(totalEndings());
}

function setChapter(ch){ $('chapter').textContent = ch || '—'; }

function renderScene(id){
  const s = scenes.get(id);
  if(!s){
    $('scene').innerHTML = `<p>Missing scene: ${id}</p>`;
    $('choices').innerHTML = '';
    return;
  }

  setChapter(s.chapter);

  $('endingBlock').hidden = true;
  $('btnShare').disabled = !state.lastEnding;

  $('scene').innerHTML = (s.text || []).map(p => `<p>${escapeHtml(p)}</p>`).join('');

  if(s.ending){
    const e = endings.get(s.ending);
    state.lastEnding = s.ending;
    save();

    $('endingName').textContent = e?.name || s.ending;
    $('endingDesc').textContent = e?.desc || '';
    $('endingBlock').hidden = false;
    $('btnShare').disabled = false;

    $('choices').innerHTML = '';
    return;
  }

  const cs = s.choices || [];
  $('choices').innerHTML = '';
  for(const c of cs){
    const btn = document.createElement('button');
    btn.className = 'choiceBtn';
    btn.type = 'button';
    btn.innerHTML = `<div class="choiceTitle">${escapeHtml(c.title||'Continue')}</div><div class="choiceHint">${escapeHtml(c.hint||'')}</div>`;
    btn.addEventListener('click', () => {
      state.at = c.to;
      save();
      render();
    });
    $('choices').appendChild(btn);
  }
}

function escapeHtml(s){
  return String(s)
    .replaceAll('&','&amp;')
    .replaceAll('<','&lt;')
    .replaceAll('>','&gt;')
    .replaceAll('"','&quot;')
    .replaceAll("'",'&#39;');
}

function showCollection(show){
  $('collection').hidden = !show;
}

function renderCollection(){
  const list = $('endingList');
  list.innerHTML = '';

  if(state.collected.length === 0){
    const p = document.createElement('p');
    p.className = 'muted';
    p.textContent = 'No endings saved yet. Go be slow and unlock one.';
    list.appendChild(p);
    return;
  }

  for(const id of state.collected){
    const e = endings.get(id);
    const div = document.createElement('div');
    div.className = 'endingCard';
    div.innerHTML = `<div class="n">${escapeHtml(e?.name || id)}</div><div class="d">${escapeHtml(e?.desc || '')}</div>`;
    list.appendChild(div);
  }
}

function drawShareCard(){
  const endingId = state.lastEnding;
  const e = endings.get(endingId);

  const canvas = $('share');
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;

  // background
  const g1 = ctx.createRadialGradient(w*0.2,h*0.25, 50, w*0.2,h*0.25, w*0.9);
  g1.addColorStop(0, 'rgba(123,211,137,0.28)');
  g1.addColorStop(1, 'rgba(11,15,20,1)');
  ctx.fillStyle = g1;
  ctx.fillRect(0,0,w,h);

  const g2 = ctx.createRadialGradient(w*0.85,h*0.1, 50, w*0.85,h*0.1, w*0.8);
  g2.addColorStop(0, 'rgba(106,167,255,0.22)');
  g2.addColorStop(1, 'rgba(11,15,20,0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0,0,w,h);

  // card
  ctx.fillStyle = 'rgba(17,25,38,0.86)';
  roundRect(ctx, 70, 70, w-140, h-140, 26);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.10)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#e8eef6';
  ctx.font = '800 60px system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial';
  ctx.fillText('Sloth Quest', 120, 160);

  ctx.fillStyle = 'rgba(232,238,246,0.82)';
  ctx.font = '600 30px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace';
  ctx.fillText(`Ending: ${endingId}`, 120, 220);

  ctx.fillStyle = 'rgba(123,211,137,0.95)';
  ctx.font = '800 44px system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial';
  ctx.fillText(e?.name || 'Unknown Ending', 120, 300);

  ctx.fillStyle = 'rgba(232,238,246,0.78)';
  ctx.font = '500 30px system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial';
  wrapText(ctx, e?.desc || '', 120, 360, w-240, 40);

  ctx.fillStyle = 'rgba(106,167,255,0.92)';
  ctx.font = '500 24px system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial';
  ctx.fillText('owleggsbot.github.io/sloth-quest', 120, h-120);

  // small progress
  ctx.fillStyle = 'rgba(232,238,246,0.70)';
  ctx.font = '600 24px system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial';
  ctx.fillText(`Collected: ${state.collected.length}/${totalEndings()}`, 120, h-160);

  // sloth mark
  ctx.save();
  ctx.translate(w-210, 130);
  ctx.scale(2.4, 2.4);
  drawSlothMark(ctx);
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r){
  const rr = Math.min(r, w/2, h/2);
  ctx.beginPath();
  ctx.moveTo(x+rr, y);
  ctx.arcTo(x+w, y, x+w, y+h, rr);
  ctx.arcTo(x+w, y+h, x, y+h, rr);
  ctx.arcTo(x, y+h, x, y, rr);
  ctx.arcTo(x, y, x+w, y, rr);
  ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight){
  const words = String(text).split(/\s+/).filter(Boolean);
  let line = '';
  for(const w of words){
    const test = line ? (line + ' ' + w) : w;
    if(ctx.measureText(test).width > maxWidth){
      ctx.fillText(line, x, y);
      line = w;
      y += lineHeight;
    } else {
      line = test;
    }
  }
  if(line) ctx.fillText(line, x, y);
}

function drawSlothMark(ctx){
  ctx.fillStyle = 'rgba(123,211,137,0.95)';
  ctx.beginPath();
  ctx.ellipse(30, 30, 24, 22, 0, 0, Math.PI*2);
  ctx.fill();

  ctx.fillStyle = 'rgba(11,15,20,0.9)';
  ctx.beginPath();
  ctx.ellipse(22, 28, 6, 7, 0, 0, Math.PI*2);
  ctx.ellipse(38, 28, 6, 7, 0, 0, Math.PI*2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(11,15,20,0.9)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(30, 36, 9, 0.1*Math.PI, 0.9*Math.PI);
  ctx.stroke();
}

function openShare(){
  if(!state.lastEnding) return;
  drawShareCard();
  const d = $('shareDialog');
  if(typeof d.showModal === 'function') d.showModal();
}

function render(){
  renderMeta();
  renderScene(state.at);
}

$('btnRestart').addEventListener('click', () => {
  state.at = 'S0';
  state.lastEnding = null;
  save();
  showCollection(false);
  render();
});

$('btnSaveEnding').addEventListener('click', () => {
  const id = state.lastEnding;
  if(!id) return;
  if(!state.collected.includes(id)) state.collected.push(id);
  save();
  renderMeta();
  renderCollection();
});

$('btnViewCollection').addEventListener('click', () => {
  renderCollection();
  showCollection(true);
});

$('btnCloseCollection').addEventListener('click', () => showCollection(false));

$('btnClear').addEventListener('click', () => {
  if(confirm('Clear your local ending collection?')){
    state.collected = [];
    save();
    renderCollection();
    renderMeta();
  }
});

$('btnShare').addEventListener('click', openShare);

// keyboard: R restart, C collection, S share

document.addEventListener('keydown', (e) => {
  if(e.target && ['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)) return;
  const k = (e.key||'').toLowerCase();
  if(k === 'r') $('btnRestart').click();
  if(k === 'c') { renderCollection(); showCollection(!$('collection').hidden); }
  if(k === 's') openShare();
});

render();
