// Sons sintetizados (sem arquivos): bip do celular, "plim plim" do botão, acerto, ambiente.
let ctx = null, master = null, enabled = true, drone = null;

export function unlockAudio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.6; master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
}
export function setSound(on) { enabled = on; if (master) master.gain.value = on ? 0.6 : 0; }
export const soundOn = () => enabled;

function tone(freq, start, dur, type = 'sine', vol = 0.3, attack = 0.005) {
  if (!ctx || !enabled) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  const t = ctx.currentTime + start;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master);
  o.start(t); o.stop(t + dur + 0.05);
}

export function bip() { // bip de notificação de celular
  for (let i = 0; i < 3; i++) tone(1320, i * 0.16, 0.09, 'square', 0.08);
  if (navigator.vibrate) navigator.vibrate([90, 70, 90, 70, 160]);
}
export function plimPlim() { // dois "plins" de sino
  [[1318.5, 0], [1975.5, 0.12], [1318.5, 0.42], [1975.5, 0.54]].forEach(([f, s]) => { tone(f, s, 1.2, 'sine', 0.22); tone(f * 2.01, s, 0.5, 'sine', 0.05); });
  if (navigator.vibrate) navigator.vibrate(40);
}
export function good() { [523.3, 659.3, 784, 1046.5].forEach((f, i) => tone(f, i * 0.08, 0.35, 'triangle', 0.14)); }
export function soft() { tone(392, 0, 0.3, 'sine', 0.12); tone(330, 0.15, 0.4, 'sine', 0.1); }
export function tick() { tone(2400, 0, 0.03, 'square', 0.03); }
export function pop() { tone(660, 0, 0.08, 'sine', 0.12); tone(990, 0.04, 0.08, 'sine', 0.08); }
export function whoosh() {
  if (!ctx || !enabled) return;
  const len = ctx.sampleRate * 0.6, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
  const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  f.type = 'bandpass'; f.frequency.setValueAtTime(400, ctx.currentTime); f.frequency.exponentialRampToValueAtTime(2400, ctx.currentTime + 0.6);
  g.gain.value = 0.12; src.buffer = buf; src.connect(f); f.connect(g); g.connect(master); src.start();
}
export function startDrone() { // clima da sala secreta
  if (!ctx || drone) return;
  const g = ctx.createGain(); g.gain.value = 0; g.connect(master);
  const os = [55, 82.4, 110.2].map((f, i) => { const o = ctx.createOscillator(); o.type = i ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = i * 4; o.connect(g); o.start(); return o; });
  g.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 3);
  drone = { g, os };
}
