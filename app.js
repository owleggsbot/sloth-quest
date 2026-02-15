const $ = (id) => document.getElementById(id);

const STORAGE = 'sloth-quest:v2';

function load(){
  try{
    const raw = localStorage.getItem(STORAGE);
    if(!raw) return { at: 'S0', collected: [] , lastEnding: null, soundOn: false };
    const j = JSON.parse(raw);
    return {
      at: j.at || 'S0',
      collected: Array.isArray(j.collected) ? j.collected : [],
      lastEnding: j.lastEnding || null,
      soundOn: !!j.soundOn,
    };
  } catch {
    return { at: 'S0', collected: [], lastEnding: null, soundOn: false };
  }
}

let state = load();

function save(){ localStorage.setItem(STORAGE, JSON.stringify(state)); }

const scenes = new Map(window.SLOTH_STORY.scenes.map(s => [s.id, s]));
const endings = new Map(window.SLOTH_STORY.endings.map(e => [e.id, e]));

function totalEndings(){ return window.SLOTH_STORY.endings.length; }

function pct(n, d){ return d ? Math.round((n/d)*100) : 0; }

function renderMeta(){
  $('collectedCount').textContent = String(state.collected.length);
  $('totalEndings').textContent = String(totalEndings());

  const p = pct(state.collected.length, totalEndings());
  $('barFill').style.width = `${p}%`;
  $('barText').textContent = `${p}% collected`;
}

function setChapter(ch){ $('chapter').textContent = ch || '—'; }

function renderScene(id){
  const s = scenes.get(id);
  if(!s){
    $('scene').innerHTML = `<p>Missing scene: ${escapeHtml(id)}</p>`;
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

  for(const e of window.SLOTH_STORY.endings){
    const unlocked = state.collected.includes(e.id);
    const div = document.createElement('div');
    div.className = `endingCard ${unlocked ? '' : 'locked'}`;

    const name = unlocked ? e.name : '???';
    const desc = unlocked ? e.desc : 'Locked. Keep moving slowly.';

    div.innerHTML = `
      <div class="n">${escapeHtml(name)}${unlocked ? '' : '<span class="lock">locked</span>'}</div>
      <div class="d">${escapeHtml(desc)}</div>
    `;

    // if unlocked, allow click to render/share that ending
    if(unlocked){
      div.style.cursor = 'pointer';
      div.addEventListener('click', () => {
        state.lastEnding = e.id;
        save();
        $('btnShare').disabled = false;
        openShare();
      });
    }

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
  const g1 = ctx.createRadialGradient(w*0.18,h*0.25, 50, w*0.18,h*0.25, w*0.95);
  g1.addColorStop(0, 'rgba(123,211,137,0.30)');
  g1.addColorStop(1, 'rgba(11,15,20,1)');
  ctx.fillStyle = g1;
  ctx.fillRect(0,0,w,h);

  const g2 = ctx.createRadialGradient(w*0.86,h*0.1, 50, w*0.86,h*0.1, w*0.85);
  g2.addColorStop(0, 'rgba(106,167,255,0.24)');
  g2.addColorStop(1, 'rgba(11,15,20,0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0,0,w,h);

  // subtle stars
  ctx.globalAlpha = 0.18;
  for(let i=0;i<120;i++){
    const x = Math.random()*w;
    const y = Math.random()*h;
    const r = Math.random()*1.8;
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // card
  ctx.fillStyle = 'rgba(17,25,38,0.88)';
  roundRect(ctx, 70, 70, w-140, h-140, 26);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // header
  ctx.fillStyle = '#f2f7ff';
  ctx.font = '900 62px system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial';
  ctx.fillText('Sloth Quest', 120, 160);

  ctx.fillStyle = 'rgba(242,247,255,0.78)';
  ctx.font = '650 28px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace';
  ctx.fillText(`ENDING ${endingId}`, 120, 218);

  // title
  ctx.fillStyle = 'rgba(123,211,137,0.98)';
  ctx.font = '900 48px system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial';
  ctx.fillText(e?.name || 'Unknown Ending', 120, 300);

  // description
  ctx.fillStyle = 'rgba(242,247,255,0.80)';
  ctx.font = '500 30px system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial';
  wrapText(ctx, e?.desc || '', 120, 360, w-240, 40);

  // progress
  const p = pct(state.collected.length, totalEndings());
  ctx.fillStyle = 'rgba(242,247,255,0.72)';
  ctx.font = '700 24px system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial';
  ctx.fillText(`Collected: ${state.collected.length}/${totalEndings()} (${p}%)`, 120, h-160);

  // link
  ctx.fillStyle = 'rgba(106,167,255,0.94)';
  ctx.font = '600 24px system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial';
  ctx.fillText('owleggsbot.github.io/sloth-quest', 120, h-120);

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

// Ambient sound (generative; no files)
let audio = { ctx: null, playing: false, nodes: [] };

function stopSound(){
  if(!audio.ctx) return;
  try{
    for(const n of audio.nodes){ try{ n.stop?.(); } catch{} }
    audio.nodes = [];
    audio.ctx.close?.().catch(()=>{});
  } catch{}
  audio.ctx = null;
  audio.playing = false;
}

function startSound(){
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if(!Ctx) return;
  const ctx = new Ctx();

  const master = ctx.createGain();
  master.gain.value = 0.07;
  master.connect(ctx.destination);

  // two slow oscillators + pink-ish noise via filtered random
  const o1 = ctx.createOscillator();
  o1.type = 'sine';
  o1.frequency.value = 110;
  const g1 = ctx.createGain();
  g1.gain.value = 0.55;

  const o2 = ctx.createOscillator();
  o2.type = 'triangle';
  o2.frequency.value = 165;
  const g2 = ctx.createGain();
  g2.gain.value = 0.25;

  const lfo = ctx.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.value = 0.07;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 22;
  lfo.connect(lfoGain);
  lfoGain.connect(o2.frequency);

  o1.connect(g1); g1.connect(master);
  o2.connect(g2); g2.connect(master);

  // noise
  const bufferSize = 2 * ctx.sampleRate;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) output[i] = (Math.random() * 2 - 1);
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  noise.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const ng = ctx.createGain();
  ng.gain.value = 0.10;
  noise.connect(filter); filter.connect(ng); ng.connect(master);

  // start
  o1.start(); o2.start(); lfo.start(); noise.start();

  audio = { ctx, playing: true, nodes: [o1,o2,lfo,noise] };
}

function syncSoundUI(){
  const on = !!state.soundOn;
  $('btnSound').setAttribute('aria-pressed', String(on));
  $('btnSound').textContent = `Sound: ${on ? 'On' : 'Off'}`;
}

$('btnSound').addEventListener('click', async () => {
  state.soundOn = !state.soundOn;
  save();
  syncSoundUI();
  if(state.soundOn){
    stopSound();
    startSound();
  } else {
    stopSound();
  }
});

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

syncSoundUI();
if(state.soundOn) startSound();
render();
