// Mundo 3D da Sala Secreta (Three.js). Personagens feitos com formas simples, luz de cinema e bloom.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { cloneAvatar } from './avatars.js?v=13';

const TABLE_R = 1.45;
const SEAT_R = 2.05;
const DOOR = new THREE.Vector3(-3.6, 0, -6.6);
const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0.02, ...o });
const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const put = (parent, child) => { parent.add(child); return child; };
function mesh(geo, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

// ---------- Personagem ----------
export function buildWoman(w) {
  const root = new THREE.Group();
  const body = new THREE.Group(); // tudo que abaixa ao sentar
  root.add(body);
  const skin = mat(w.skin, { roughness: 0.5 });
  const hair = mat(w.hair, { roughness: 0.8 });
  const top = mat(w.outfit);
  const pants = mat(w.pants);
  const shoe = mat('#1d1a1a', { roughness: 0.4 });
  const seatedAlways = w.acc.includes('wheelchair');

  // pernas: quadril → coxa → joelho → canela
  const legs = [];
  for (const side of [-1, 1]) {
    const hip = new THREE.Group();
    hip.position.set(0.085 * side, 0.86, 0);
    const thigh = mesh(new THREE.CapsuleGeometry(0.072, 0.3, 4, 10), pants, 0, -0.2, 0);
    hip.add(thigh);
    const knee = new THREE.Group();
    knee.position.set(0, -0.42, 0);
    hip.add(knee);
    const shin = mesh(new THREE.CapsuleGeometry(0.058, 0.32, 4, 10), pants, 0, -0.2, 0);
    knee.add(shin);
    const foot = mesh(new THREE.BoxGeometry(0.09, 0.06, 0.2), shoe, 0, -0.41, 0.04);
    knee.add(foot);
    body.add(hip);
    legs.push({ hip, knee });
  }
  // quadril e tronco
  put(body, mesh(new THREE.SphereGeometry(0.17, 18, 12), pants, 0, 0.9, 0)).scale.set(1, 0.6, 0.78);
  const torso = mesh(new THREE.CapsuleGeometry(0.155, 0.34, 6, 16), top, 0, 1.15, 0);
  torso.scale.set(1, 1, 0.74);
  body.add(torso);
  body.add(mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.1, 10), skin, 0, 1.42, 0));
  // cabeça
  const head = new THREE.Group();
  head.position.set(0, 1.56, 0);
  body.add(head);
  put(head, mesh(new THREE.SphereGeometry(0.115, 24, 18), skin)).scale.set(0.95, 1.06, 1);
  const eyeM = mat('#141010', { roughness: 0.2 });
  for (const s of [-1, 1]) head.add(mesh(new THREE.SphereGeometry(0.014, 8, 6), eyeM, 0.04 * s, 0.015, 0.104));
  head.add(mesh(new THREE.SphereGeometry(0.018, 8, 6), skin, 0, -0.012, 0.115));
  const mouth = mesh(new THREE.TorusGeometry(0.022, 0.005, 6, 12, Math.PI), mat('#7a3b34'), 0, -0.05, 0.103);
  mouth.rotation.z = Math.PI;
  head.add(mouth);
  addHair(head, w.hairStyle, hair);

  // braços
  const arms = [];
  for (const side of [-1, 1]) {
    const sh = new THREE.Group();
    sh.position.set(0.2 * side, 1.36, 0);
    sh.add(mesh(new THREE.CapsuleGeometry(0.052, 0.26, 4, 10), top, 0, -0.15, 0));
    const fore = mesh(new THREE.CapsuleGeometry(0.044, 0.22, 4, 10), skin, 0, -0.42, 0);
    sh.add(fore);
    sh.add(mesh(new THREE.SphereGeometry(0.045, 10, 8), skin, 0, -0.57, 0));
    sh.rotation.z = 0.1 * side;
    body.add(sh);
    arms.push(sh);
  }
  addAccessories(w, root, body, head, torso, top);

  root.userData = { legs, arms, body, head, seatedAlways, phase: Math.random() * 6, seated: 0, cheer: 0 };
  root.scale.setScalar(0.96 + ((w.name.length * 37) % 9) / 100);
  if (seatedAlways) setPose(root, 1);
  return root;
}

function addHair(head, style, m) {
  const cap = mesh(new THREE.SphereGeometry(0.125, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.56), m, 0, 0.012, -0.008);
  cap.rotation.x = -0.25;
  head.add(cap);
  const back = (geo, x, y, z) => head.add(mesh(geo, m, x, y, z));
  if (style === 'bun') back(new THREE.SphereGeometry(0.06, 14, 10), 0, 0.09, -0.1);
  if (style === 'ponytail') {
    back(new THREE.SphereGeometry(0.04, 10, 8), 0, 0.06, -0.12);
    const t = mesh(new THREE.CapsuleGeometry(0.035, 0.16, 4, 8), m, 0, -0.04, -0.15);
    t.rotation.x = 0.35; head.add(t);
  }
  if (style === 'long') { const l = mesh(new THREE.CapsuleGeometry(0.1, 0.18, 4, 12), m, 0, -0.1, -0.06); l.scale.set(1.15, 1, 0.55); head.add(l); }
  if (style === 'bob') {
    const b = mesh(new THREE.CylinderGeometry(0.128, 0.135, 0.14, 20, 1, true, Math.PI * 0.35, Math.PI * 1.3), m, 0, -0.03, 0);
    b.material = m.clone(); b.material.side = THREE.DoubleSide; head.add(b);
  }
  if (style === 'curly') {
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2, r = 0.12;
      const y = 0.02 + Math.sin(i * 1.7) * 0.05;
      if (Math.cos(a) > 0.6 && y < 0.05) continue; // deixa o rosto livre
      back(new THREE.SphereGeometry(0.05, 10, 8), Math.sin(a) * r, y, -Math.abs(Math.cos(a)) * r * (Math.cos(a) > 0 ? -0.2 : 1));
    }
    back(new THREE.SphereGeometry(0.08, 12, 10), 0, 0.1, -0.02);
  }
  if (style === 'braid') for (let i = 0; i < 5; i++) back(new THREE.SphereGeometry(0.032 - i * 0.003, 8, 6), 0, -0.02 - i * 0.055, -0.13 - i * 0.008);
  if (style === 'short') cap.scale.set(1.04, 1.02, 1.06);
}

function addAccessories(w, root, body, head, torso, top) {
  const a = w.acc;
  const white = mat('#f4f4f2', { roughness: 0.7 });
  if (a.includes('whiteCoat')) {
    const coat = mesh(new THREE.CapsuleGeometry(0.168, 0.36, 6, 16), white, 0, 1.13, 0);
    coat.scale.set(1.02, 1.03, 0.8); body.add(coat);
    const skirt = mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.2, 18, 1, true), white, 0, 0.86, 0);
    skirt.scale.z = 0.8; skirt.material = white.clone(); skirt.material.side = THREE.DoubleSide; body.add(skirt);
    // lapela com a cor da roupa por baixo
    body.add(mesh(new THREE.BoxGeometry(0.08, 0.2, 0.02), top, 0, 1.28, 0.125));
  }
  if (a.includes('stethoscope')) {
    const st = mesh(new THREE.TorusGeometry(0.09, 0.008, 6, 24, Math.PI * 1.3), mat('#2b2f36', { metalness: 0.4, roughness: 0.3 }), 0, 1.33, 0.06);
    st.rotation.x = Math.PI / 2 + 0.5; st.rotation.z = Math.PI * 1.15; body.add(st);
    put(body, mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.012, 14), mat('#c9ced6', { metalness: 0.9, roughness: 0.2 }), 0.05, 1.18, 0.13)).rotation.x = Math.PI / 2;
  }
  if (a.includes('scrubCap')) { const c = mesh(new THREE.SphereGeometry(0.13, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), mat(w.outfit), 0, 0.02, -0.01); c.rotation.x = -0.2; head.add(c); }
  if (a.includes('apronBrown') || a.includes('apronGreen')) {
    const ap = mesh(new THREE.BoxGeometry(0.26, 0.55, 0.015), mat(a.includes('apronBrown') ? '#6b4128' : '#3f7a52'), 0, 0.98, 0.13);
    body.add(ap);
  }
  if (a.includes('camera')) {
    body.add(mesh(new THREE.BoxGeometry(0.13, 0.08, 0.06), mat('#111', { roughness: 0.3, metalness: 0.3 }), 0, 1.18, 0.15));
    const lens = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.06, 14), mat('#222', { metalness: 0.6, roughness: 0.2 }), 0, 1.18, 0.2);
    lens.rotation.x = Math.PI / 2; body.add(lens);
  }
  if (a.includes('hardHat')) {
    head.add(mesh(new THREE.SphereGeometry(0.135, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), mat('#f2c230', { roughness: 0.35 }), 0, 0.03, 0));
    head.add(mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.012, 20), mat('#f2c230', { roughness: 0.35 }), 0, 0.03, 0.01));
  }
  if (a.includes('vest')) for (const y of [1.05, 1.2]) { const s = mesh(new THREE.TorusGeometry(0.16, 0.012, 6, 24), mat('#d6ff4a', { emissive: '#4a5a00' }), 0, y, 0); s.rotation.x = Math.PI / 2; s.scale.y = 0.75; body.add(s); }
  if (a.includes('tape')) { const t = mesh(new THREE.TorusGeometry(0.1, 0.008, 6, 24, Math.PI), mat('#f1c84b'), 0, 1.36, 0.03); t.rotation.x = Math.PI / 2 + 0.6; t.rotation.z = Math.PI; body.add(t); }
  if (a.includes('glasses')) {
    const g = mat('#6b4a2a', { roughness: 0.3 });
    for (const s of [-1, 1]) head.add(mesh(new THREE.TorusGeometry(0.026, 0.005, 6, 16), g, 0.042 * s, 0.015, 0.112));
  }
  if (a.includes('chefHat')) {
    head.add(mesh(new THREE.CylinderGeometry(0.11, 0.105, 0.1, 18), white, 0, 0.12, 0));
    put(head, mesh(new THREE.SphereGeometry(0.13, 16, 10), white, 0, 0.21, 0)).scale.y = 0.6;
  }
  if (a.includes('fieldHat')) {
    const k = mat('#b59a6a');
    head.add(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.012, 22), k, 0, 0.07, 0));
    head.add(mesh(new THREE.CylinderGeometry(0.1, 0.115, 0.08, 18), k, 0, 0.11, 0));
  }
  if (a.includes('wheelchair')) {
    const { chair, wheels } = makeWheelchair();
    root.add(chair);
    root.userData_wheels = wheels;
  }
}

function makeWheelchair() {
  {
    const chair = new THREE.Group();
    const metal = mat('#9aa3ad', { metalness: 0.8, roughness: 0.25 });
    const dark = mat('#1d1f24', { roughness: 0.5 });
    chair.add(mesh(new THREE.BoxGeometry(0.42, 0.05, 0.42), dark, 0, 0.47, -0.02));
    chair.add(mesh(new THREE.BoxGeometry(0.42, 0.42, 0.04), dark, 0, 0.72, -0.24));
    const wheels = [];
    for (const s of [-1, 1]) {
      const wh = mesh(new THREE.TorusGeometry(0.29, 0.022, 8, 32), dark, 0.26 * s, 0.31, -0.06);
      wh.rotation.y = Math.PI / 2; chair.add(wh); wheels.push(wh);
      const rim = mesh(new THREE.TorusGeometry(0.25, 0.008, 6, 28), metal, 0.29 * s, 0.31, -0.06);
      rim.rotation.y = Math.PI / 2; chair.add(rim);
      for (let i = 0; i < 4; i++) { const sp = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.5, 4), metal, 0.26 * s, 0.31, -0.06); sp.rotation.x = (i / 4) * Math.PI; wh.add(sp); sp.position.set(0, 0, 0); sp.rotation.set(0, 0, 0); sp.rotation.x = (i / 4) * Math.PI; }
      chair.add(mesh(new THREE.SphereGeometry(0.04, 10, 8), dark, 0.18 * s, 0.04, 0.2));
      chair.add(mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.42, 6), metal, 0.18 * s, 0.25, 0.18));
    }
    return { chair, wheels };
  }
}

// ---------- Personagem realista (Rocketbox) ----------
function makeAvatarChar(w, assets, doClone) {
  const root = new THREE.Group();
  const key = w.model || w.id;
  const model = doClone ? cloneAvatar(assets.models[key]) : assets.models[key];
  root.add(model);
  const mixer = new THREE.AnimationMixer(model);
  const actions = {};
  const clipSet = w.teen && assets.teen ? assets.teen.clips : assets.clips;
  for (const [n, c] of Object.entries(clipSet)) actions[n] = mixer.clipAction(c);
  const u = { isAvatar: true, mixer, actions, current: null, model, seatedAlways: w.acc.includes('wheelchair') };
  u.play = (n, fade = 0.4) => {
    if (u.current === n || !actions[n]) return;
    const a = actions[n];
    a.reset(); a.setEffectiveTimeScale(1); a.setEffectiveWeight(1);
    if (n !== 'walk' && n !== 'run') a.time = Math.random() * a.getClip().duration; // cada uma num momento diferente
    a.fadeIn(fade).play();
    if (u.current) actions[u.current].fadeOut(fade);
    u.current = n;
  };
  root.userData = u;
  if (w.teen && assets.teen) model.scale.multiplyScalar(assets.teen.scale); // base jovem, na altura de uma adolescente
  if (u.seatedAlways) {
    const { chair, wheels } = makeWheelchair();
    root.add(chair); root.userData_wheels = wheels;
    u.play('sit', 0);
  }
  return root;
}
function boneOf(root, name) { let b = null; root.traverse(o => { if (!b && o.name === name) b = o; }); return b; }

function setPose(char, seated) {
  const u = char.userData;
  if (u.isAvatar) { u.play(u.seatedAlways || seated >= 0.5 ? 'sit' : 'walk', 0.5); return; }
  u.seated = seated;
  u.body.position.y = -0.37 * seated;
  for (const l of u.legs) { l.hip.rotation.x = -Math.PI / 2 * seated; l.knee.rotation.x = Math.PI / 2 * seated; }
}

// ---------- Texturas de canvas ----------
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function woodTex() {
  const t = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#3b2a20'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) {
      const y = i * 64;
      g.fillStyle = `hsl(24, 30%, ${16 + (i * 7) % 9}%)`; g.fillRect(0, y, w, 62);
      for (let k = 0; k < 40; k++) { g.strokeStyle = 'rgba(0,0,0,0.08)'; g.beginPath(); const yy = y + Math.random() * 62; g.moveTo(0, yy); g.bezierCurveTo(w / 3, yy + 4, (2 * w) / 3, yy - 4, w, yy); g.stroke(); }
      g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(0, y + 62, w, 2);
      g.fillRect(((i * 211) % w), y, 2, 62);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 4);
  return t;
}

function neonTex(text, color) {
  return canvasTex(1024, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.font = '700 120px "Trebuchet MS", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = color; g.shadowBlur = 40; g.fillStyle = color; g.fillText(text, w / 2, h / 2);
    g.shadowBlur = 0; g.fillStyle = '#fff3f6'; g.fillText(text, w / 2, h / 2);
  });
}

// ---------- Mundo ----------
export function createWorld(canvas, women, assets = null, opts = {}) {
  const makeChar = (w, clone) => (assets ? makeAvatarChar(w, assets, clone) : buildWoman(w));
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (e) { return null; }
  const lowEnd = (navigator.hardwareConcurrency || 4) <= 4;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, lowEnd ? 1.25 : 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#070b14');
  scene.fog = new THREE.FogExp2('#0a0f1c', 0.05);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.05, 60);

  // luzes
  scene.add(new THREE.HemisphereLight('#6a7bb0', '#3a2028', 1.1));
  scene.add(new THREE.AmbientLight('#404a70', 0.6));
  const spot = new THREE.SpotLight('#ffd6a0', 130, 14, 0.85, 0.6, 1.5);
  spot.position.set(0, 4.2, 0.3); spot.target.position.set(0, 0.7, 0);
  spot.castShadow = true; spot.shadow.mapSize.set(lowEnd ? 1024 : 2048, lowEnd ? 1024 : 2048); spot.shadow.bias = -0.0004;
  scene.add(spot, spot.target);
  const rose = new THREE.PointLight(opts.teen ? '#ff4fd8' : '#e37e9c', opts.teen ? 22 : 14, 12, 1.6); rose.position.set(4.5, 2.6, -4.5); scene.add(rose);
  const green = new THREE.PointLight(opts.teen ? '#4ff2ff' : '#4fc39a', opts.teen ? 18 : 10, 12, 1.6); green.position.set(-5, 2.2, 3); scene.add(green);
  const doorLight = new THREE.PointLight('#ffcf8a', 0, 7, 1.8); doorLight.position.set(DOOR.x, 1.8, DOOR.z + 0.6); scene.add(doorLight);
  const buttonLight = new THREE.PointLight('#ff2a2a', 0, 3.5, 2); buttonLight.position.set(0, 1.2, 0); scene.add(buttonLight);

  // sala
  const floor = mesh(new THREE.PlaneGeometry(16, 16), mat('#ffffff', { map: woodTex(), roughness: 0.55 }));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const TEENQG = !!opts.teen; // versão Teens: o QG secreto, com LED, pôsteres e pufes
  const wallM = mat(TEENQG ? '#2a1846' : '#1a2540', { roughness: 0.9 });
  const panelM = mat(TEENQG ? '#3a2260' : '#223055', { roughness: 0.8 });
  const walls = [
    [0, 2.25, -7, 0], [-7, 2.25, 0, Math.PI / 2], [7, 2.25, 0, -Math.PI / 2], [0, 2.25, 7, Math.PI],
  ];
  for (const [x, y, z, r] of walls) {
    const wl = mesh(new THREE.PlaneGeometry(14, 4.5), wallM, x, y, z); wl.rotation.y = r; scene.add(wl);
    for (let i = -6; i <= 6; i += 1.5) {
      if (z === -7 && (Math.abs(i - DOOR.x) < 1.4 || Math.abs(i - 1.6) < 2.3)) continue;
      const p = mesh(new THREE.BoxGeometry(1.3, 2.6, 0.04), panelM);
      p.position.set(x, 1.5, z); p.rotation.y = r; p.translateX(i); p.translateZ(0.03); scene.add(p);
    }
  }
  const ceil = mesh(new THREE.PlaneGeometry(14, 14), mat('#0b0f1a')); ceil.rotation.x = Math.PI / 2; ceil.position.y = 4.5; scene.add(ceil);

  // porta (com luz do corredor)
  const doorGlow = mesh(new THREE.PlaneGeometry(1.2, 2.3), new THREE.MeshBasicMaterial({ color: '#ffcf8a' }), DOOR.x, 1.15, -6.88);
  doorGlow.material.color.setScalar(0.05); scene.add(doorGlow);
  const frameM = mat('#3a2a22');
  scene.add(mesh(new THREE.BoxGeometry(1.4, 0.1, 0.12), frameM, DOOR.x, 2.35, -6.92));
  for (const s of [-1, 1]) scene.add(mesh(new THREE.BoxGeometry(0.1, 2.4, 0.12), frameM, DOOR.x + 0.65 * s, 1.2, -6.92));
  const doorLeaf = new THREE.Group(); doorLeaf.position.set(DOOR.x - 0.6, 0, -6.84);
  doorLeaf.add(mesh(new THREE.BoxGeometry(1.2, 2.3, 0.06), mat('#5a1f2c', { roughness: 0.5 }), 0.6, 1.15, 0));
  doorLeaf.add(mesh(new THREE.SphereGeometry(0.04, 10, 8), mat('#d4b06a', { metalness: 1, roughness: 0.2 }), 1.05, 1.1, 0.05));
  scene.add(doorLeaf);

  // letreiro neon e tela
  const neon = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.85), new THREE.MeshBasicMaterial({ map: neonTex(TEENQG ? 'QG SECRETO' : 'SALA SECRETA', TEENQG ? '#5ff2ff' : '#ff6f9a'), transparent: true }));
  neon.position.set(1.6, 3.55, -6.86); scene.add(neon);
  const screenCanvas = document.createElement('canvas'); screenCanvas.width = 1024; screenCanvas.height = 576;
  const screenTex = new THREE.CanvasTexture(screenCanvas); screenTex.colorSpace = THREE.SRGBColorSpace; screenTex.anisotropy = 8;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.8), new THREE.MeshBasicMaterial({ map: screenTex }));
  screen.position.set(1.6, 2.1, -6.84); scene.add(screen);
  scene.add(mesh(new THREE.BoxGeometry(3.35, 1.95, 0.06), mat('#05070c'), 1.6, 2.1, -6.89));
  function setScreen(a, b = '') {
    const g = screenCanvas.getContext('2d');
    const grd = g.createLinearGradient(0, 0, 1024, 576); grd.addColorStop(0, TEENQG ? '#3a0f5a' : '#0f2a3a'); grd.addColorStop(1, TEENQG ? '#0f3a5a' : '#2a1030');
    g.fillStyle = grd; g.fillRect(0, 0, 1024, 576);
    g.textAlign = 'center'; g.fillStyle = '#ffd7e3'; g.font = '700 86px "Trebuchet MS", sans-serif'; g.fillText(a, 512, 260);
    g.fillStyle = '#9fe3c8'; g.font = '500 48px "Trebuchet MS", sans-serif'; g.fillText(b, 512, 360);
    screenTex.needsUpdate = true;
  }
  setScreen('21:30', TEENQG ? 'bora pro QG' : 'hora da sala secreta');
  if (TEENQG) { // QG teen: fita de LED, varal de luzinhas, pôsteres, tapete e pufes
    for (const [x, z, r] of [[0, -6.97, 0], [-6.97, 0, Math.PI / 2], [6.97, 0, -Math.PI / 2], [0, 6.97, Math.PI]]) {
      for (const [y, c] of [[4.2, '#ff4fd8'], [0.08, '#4ff2ff']]) { const led = mesh(new THREE.BoxGeometry(13.8, 0.05, 0.03), new THREE.MeshBasicMaterial({ color: c }), x, y, z); led.rotation.y = r; scene.add(led); }
    }
    for (let i = 0; i < 26; i++) { const t = i / 25, x = -6.2 + t * 12.4, y = 3.9 - Math.sin(t * Math.PI * 3) ** 2 * 0.35; scene.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshBasicMaterial({ color: ['#ffd27a', '#ff8ad8', '#8af7ff'][i % 3] }), x, y, -6.9)); }
    const posterC = ['#ff6fb5', '#6fd3ff', '#ffd25f', '#9b7bff', '#5fe0a0', '#ff8a5f'];
    [[-6.93, 2.3, -4.5], [-6.93, 2.0, -0.8], [-6.93, 2.4, 3.2], [6.93, 2.2, -4.0], [6.93, 2.5, 0.5], [6.93, 2.0, 4.2]].forEach(([x, y, z], i) => {
      const pst = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.25), new THREE.MeshStandardMaterial({ map: canvasTex(128, 176, (g, W, H) => { g.fillStyle = posterC[i]; g.fillRect(0, 0, W, H); g.fillStyle = '#ffffff55'; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(Math.random() * W, Math.random() * H, 8 + Math.random() * 30, 0, 7); g.fill(); } g.fillStyle = '#1b1030'; g.font = '700 22px sans-serif'; g.textAlign = 'center'; g.fillText(['SONHA', 'BORA', 'FOCO', 'VAI!', 'GLINA', 'LIVE'][i], W / 2, H - 20); }), emissive: posterC[i], emissiveIntensity: 0.18, roughness: 0.8 }));
      pst.position.set(x, y, z); pst.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; scene.add(pst);
    });
    const rug = mesh(new THREE.CircleGeometry(3.4, 64), new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (g, W) => { for (let r = 8; r > 0; r--) { g.fillStyle = ['#8a3a78', '#2f6f7a', '#7a5a2a', '#4a3a8a'][r % 4]; g.beginPath(); g.arc(W / 2, W / 2, (r / 8) * W / 2, 0, 7); g.fill(); } }), roughness: 1 }), 0, 0.006, 0);
    rug.rotation.x = -Math.PI / 2; scene.add(rug);
    for (const [x, z, c] of [[-5.6, -5.4, '#ff6fb5'], [5.6, -5.4, '#6fd3ff'], [5.4, 5.2, '#ffd25f'], [-5.4, 5.2, '#9b7bff'], [-6.0, 1.2, '#5fe0a0']]) { const b = mesh(new THREE.SphereGeometry(0.55, 20, 14), mat(c, { roughness: 0.9 }), x, 0.32, z); b.scale.y = 0.6; scene.add(b); }
  }

  // quadros e plantas
  const frameColors = ['#4fc39a', '#e37e9c', '#f2b35a'];
  (TEENQG ? [] : [[-6.95, 2.2, -2.5], [-6.95, 2.2, 1.5], [6.95, 2.2, -1]]).forEach(([x, y, z], i) => {
    const f = mesh(new THREE.BoxGeometry(0.05, 1.1, 0.8), mat('#111')); f.position.set(x, y, z); scene.add(f);
    const art = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.0), new THREE.MeshStandardMaterial({ color: frameColors[i], emissive: frameColors[i], emissiveIntensity: 0.25, roughness: 0.9 }));
    art.position.set(x + (x < 0 ? 0.06 : -0.06), y, z); art.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; scene.add(art);
  });
  for (const [x, z] of TEENQG ? [] : [[-6.2, -6.2], [6.2, -6.2], [6.2, 5.5], [-6.2, 5.5]]) {
    scene.add(mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.5, 16), mat('#c9b79a'), x, 0.25, z));
    for (let i = 0; i < 6; i++) scene.add(mesh(new THREE.SphereGeometry(0.3, 12, 10), mat('#2f6b47'), x + Math.sin(i) * 0.2, 0.75 + (i % 3) * 0.22, z + Math.cos(i) * 0.2));
  }

  // mesa redonda, luminária e cadeiras
  const tableTop = mesh(new THREE.CylinderGeometry(TABLE_R, TABLE_R, 0.07, 64), mat(TEENQG ? '#5a3c8c' : '#20140f', { roughness: 0.5, metalness: 0.05 }), 0, 0.76, 0);
  scene.add(tableTop);
  put(scene, mesh(new THREE.TorusGeometry(TABLE_R, 0.02, 8, 64), mat(TEENQG ? '#ff4fd8' : '#c9a35a', TEENQG ? { emissive: '#ff4fd8', emissiveIntensity: 0.8 } : { metalness: 1, roughness: 0.25 }), 0, 0.79, 0)).rotation.x = Math.PI / 2;
  scene.add(mesh(new THREE.CylinderGeometry(0.12, 0.18, 0.72, 16), mat('#141414', { metalness: 0.5 }), 0, 0.38, 0));
  scene.add(mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.04, 32), mat('#141414', { metalness: 0.5 }), 0, 0.02, 0));
  const lamp = mesh(new THREE.ConeGeometry(0.55, 0.4, 32, 1, true), mat('#c9a35a', { metalness: 0.9, roughness: 0.3, side: THREE.DoubleSide }), 0, 3.3, 0);
  scene.add(lamp);
  scene.add(mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.2, 4), mat('#111'), 0, 4.0, 0));
  { const disc = put(scene, new THREE.Mesh(new THREE.CircleGeometry(0.5, 32), new THREE.MeshBasicMaterial({ color: '#fff1d6' }))); disc.position.set(0, 3.12, 0); disc.rotation.x = Math.PI / 2; }
  

  // feixe de luz (cone translúcido) e poeira
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.9, 2.6, 48, 1, true), new THREE.MeshBasicMaterial({ color: '#ffe2b0', transparent: true, opacity: 0.018, depthWrite: false, side: THREE.DoubleSide }));
  beam.position.set(0, 1.85, 0); scene.add(beam);
  const dustGeo = new THREE.BufferGeometry();
  const N = 260, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const r = Math.random() * 1.7, a = Math.random() * 6.28; pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = 0.8 + Math.random() * 2.4; pos[i * 3 + 2] = Math.sin(a) * r; }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: '#ffe9c4', size: 0.012, map: canvasTex(32, 32, (g) => { const r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); }), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(dust);

  // botão vermelho
  const button = new THREE.Group();
  button.add(mesh(new THREE.CylinderGeometry(0.24, 0.27, 0.09, 40), mat('#1a1a1e', { metalness: 0.7, roughness: 0.3 }), 0, 0.045, 0));
  put(button, mesh(new THREE.TorusGeometry(0.2, 0.018, 10, 40), mat('#d8d8d8', { metalness: 1, roughness: 0.15 }), 0, 0.095, 0)).rotation.x = Math.PI / 2;
  const domeMat = new THREE.MeshPhysicalMaterial({ color: '#d0101a', emissive: '#ff1020', emissiveIntensity: 0.6, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 });
  const dome = mesh(new THREE.SphereGeometry(0.17, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), domeMat, 0, 0.09, 0);
  dome.scale.y = 0.7; button.add(dome);
  button.position.set(0, 0.6, 0); button.visible = false; scene.add(button);
  // área de toque maior que o botão
  const hit = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.5, 16), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.y = 0.15; button.add(hit);

  // cadeiras e personagens
  const chairM = mat('#2b1d2a', { roughness: 0.6 });
  const teenChair = ['#ff6fb5', '#6fd3ff', '#ffd25f', '#9b7bff', '#5fe0a0', '#ff8a5f'].map(c => mat(c, { roughness: 0.5 }));
  const legM = mat('#c9a35a', { metalness: 0.9, roughness: 0.3 });
  const seats = women.map((w, i) => {
    const a = (i / women.length) * Math.PI * 2 + Math.PI / 12;
    const p = new THREE.Vector3(Math.sin(a) * SEAT_R, 0, Math.cos(a) * SEAT_R);
    const rotY = Math.atan2(-p.x, -p.z);
    if (!w.acc.includes('wheelchair')) {
      const ch = new THREE.Group();
      const cm = opts.teen ? teenChair[i % teenChair.length] : chairM;
      ch.add(mesh(new THREE.BoxGeometry(0.44, 0.06, 0.42), cm, 0, 0.47, 0));
      ch.add(mesh(new THREE.BoxGeometry(0.44, 0.5, 0.05), cm, 0, 0.75, -0.21));
      for (const [x, z] of [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]]) ch.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.46, 6), legM, x, 0.23, z));
      ch.position.copy(p); ch.rotation.y = rotY; scene.add(ch);
    }
    return { pos: p, rotY, angle: a };
  });
  const chars = women.map((w, i) => {
    const c = makeChar(w, true);
    c.position.copy(seats[i].pos); c.rotation.y = seats[i].rotY;
    c.visible = false;
    if (!c.userData.seatedAlways) setPose(c, 1);
    scene.add(c);
    return c;
  });
  const byId = Object.fromEntries(women.map((w, i) => [w.id, i]));

  // luz de destaque: acende sobre quem está falando ou sendo citada
  const hiLight = new THREE.SpotLight('#fff3d6', 0, 7, 0.32, 0.45, 1.2);
  hiLight.position.set(0, 4.6, 0); scene.add(hiLight, hiLight.target);
  const hiRing = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.52, 48), new THREE.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: 0, depthWrite: false }));
  hiRing.rotation.x = -Math.PI / 2; hiRing.position.y = 0.015; scene.add(hiRing);
  const hi = { id: null, k: 0, pulse: 0 };
  function highlight(id) {
    hi.id = id && byId[id] !== undefined ? id : null; hi.pulse = 0;
    if (!hi.id) return;
    const s = seats[byId[hi.id]];
    const out = s.pos.clone().multiplyScalar(1.18);
    hiLight.position.set(out.x, 4.4, out.z); hiLight.target.position.set(s.pos.x, 0.9, s.pos.z); hiLight.target.updateMatrixWorld();
    hiRing.position.set(s.pos.x, 0.015, s.pos.z);
  }
  function updateHighlight(dt, time) {
    hi.k += ((hi.id ? 1 : 0) - hi.k) * Math.min(1, dt * 5); hi.pulse += dt;
    hiLight.intensity = 26 * hi.k * (1 + Math.max(0, 1 - hi.pulse) * 0.5);
    hiRing.material.opacity = 0.55 * hi.k * (0.75 + Math.sin(time * 3) * 0.25);
  }

  // pós-processamento (bloom)
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.32, 0.5, 0.92);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  function resize() {
    const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false); composer.setSize(w, h);
    bloom.resolution.set(w / 2, h / 2);
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 55 : 42; // celular em pé: lente mais aberta
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  // ---------- Direção de câmera ----------
  const cam = { from: null, to: null, t: 1, dur: 1, pos: new THREE.Vector3(-3.6, 1.6, -10.5), look: new THREE.Vector3(-3.6, 1.4, 0), onDone: null };
  camera.position.copy(cam.pos); camera.lookAt(cam.look);
  function shot(pos, look, dur = 2.2, onDone = null) {
    cam.from = { pos: cam.pos.clone(), look: cam.look.clone() };
    cam.to = { pos: pos.clone(), look: look.clone() };
    cam.t = 0; cam.dur = reduceMotion ? Math.min(dur, 0.4) : dur; cam.onDone = onDone;
  }
  const isPortrait = () => camera.aspect < 0.8;
  const SHOTS = {
    main: () => isPortrait() ? [new THREE.Vector3(0, 3.0, 5.4), new THREE.Vector3(0, -0.2, 0.9)] : [new THREE.Vector3(0, 2.6, 5.0), new THREE.Vector3(0, 0.75, 0)],
    button: () => isPortrait() ? [new THREE.Vector3(0, 2.7, 3.0), new THREE.Vector3(0, 0.15, 0.55)] : [new THREE.Vector3(0, 2.0, 1.7), new THREE.Vector3(0, 0.75, 0)],
    wide: () => [new THREE.Vector3(5.2, 3.0, 5.2), new THREE.Vector3(0, 0.9, 0)],
  };
  function setShot(name, dur, onDone) { const [p, l] = SHOTS[name](); shot(p, l, dur, onDone); }
  function focusOn(id, dur = 1.8) {
    highlight(id);
    const s = seats[byId[id]];
    const dir = s.pos.clone().normalize();
    // câmera do outro lado da mesa, olhando para ela por cima do tampo
    const p = dir.clone().multiplyScalar(-0.9).add(new THREE.Vector3(0, 1.75, 0));
    p.add(new THREE.Vector3(-dir.z, 0, dir.x).multiplyScalar(0.25));
    const l = s.pos.clone().add(new THREE.Vector3(0, isPortrait() ? 0.55 : 1.0, 0));
    shot(p, l, dur);
  }

  // ---------- Entrada cinematográfica ----------
  let entrance = null;
  function playEntrance(onDone) {
    // Sem colisões: quem vai mais longe entra primeiro; cada uma contorna a mesa pelo lado mais curto,
    // em fila (mesma velocidade, intervalo fixo), e só sai do anel na altura da própria cadeira.
    const entry = DOOR.clone().add(new THREE.Vector3(0.6, 0, 1.6));
    const a0 = Math.atan2(entry.x, entry.z);
    const RING = SEAT_R + 0.95;
    const info = women.map((_, i) => { let da = seats[i].angle - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; return { i, da }; });
    const cw = info.filter(o => o.da < 0).sort((a, b) => a.da - b.da);   // mais longe primeiro
    const ccw = info.filter(o => o.da >= 0).sort((a, b) => b.da - a.da);
    const order = []; while (cw.length || ccw.length) { if (ccw.length) order.push(ccw.shift()); if (cw.length) order.push(cw.shift()); }
    const SPEED = 2.9, GAP = 0.34;
    entrance = { t: 0, onDone, done: false, walkers: order.map(({ i, da }, k) => {
      const c = chars[i], s = seats[i];
      const path = [DOOR.clone().add(new THREE.Vector3(0, 0, -1.4)), DOOR.clone().add(new THREE.Vector3(0.1, 0, 0.3)), entry];
      const steps = Math.max(1, Math.ceil(Math.abs(da) / 0.22));
      for (let q = 0; q <= steps; q++) { const ang = a0 + (da * q) / steps; path.push(new THREE.Vector3(Math.sin(ang) * RING, 0, Math.cos(ang) * RING)); }
      // chega por trás da cadeira, encostada nela (não atravessa o encosto)
      path.push(new THREE.Vector3(Math.sin(s.angle) * (SEAT_R + 0.5), 0, Math.cos(s.angle) * (SEAT_R + 0.5)));
      path.push(s.pos.clone());
      let len = 0; const segs = [];
      for (let j = 0; j < path.length - 1; j++) { const d = path[j].distanceTo(path[j + 1]); segs.push(d); len += d; }
      c.visible = false; if (!c.userData.seatedAlways) setPose(c, 0);
      return { c, s, path, segs, len, start: 0.35 + k * GAP, speed: SPEED, arrived: false, sitT: 0 };
    }) };
    doorAnim = 0;
    shot(new THREE.Vector3(-1.2, 1.6, -2.4), new THREE.Vector3(-3.6, 1.2, -6.9), 0.01);
    setTimeout(() => shot(new THREE.Vector3(-0.2, 2.1, -0.8), new THREE.Vector3(-2.2, 0.9, -4.2), 1.6), 30);
    setTimeout(() => entrance && !entrance.done && shot(new THREE.Vector3(4.6, 3.0, 3.8), new THREE.Vector3(0, 0.8, 0), 2.6), 1700);
    setTimeout(() => entrance && !entrance.done && setShot('main', 2.4), 4600);
  }
  let doorAnim = -1;
  function finishEntrance() {
    if (!entrance) return;
    for (const wk of entrance.walkers) { wk.c.visible = true; wk.c.position.copy(wk.s.pos); wk.c.rotation.y = wk.s.rotY; setPose(wk.c, 1); wk.arrived = true; wk.sitT = 1; }
    const cb = entrance.onDone; entrance.done = true; entrance = null;
    doorAnim = 1; doorLeaf.rotation.y = -1.6; doorLight.intensity = 0; doorGlow.material.color.setScalar(0.05);
    setShot('main', 1.2);
    cb && cb();
  }
  function showAll() { chars.forEach((c, i) => { c.visible = true; c.position.copy(seats[i].pos); c.rotation.y = seats[i].rotY; setPose(c, 1); }); }

  function updateEntrance(dt) {
    if (!entrance) return;
    entrance.t += dt;
    let allSeated = true;
    for (const wk of entrance.walkers) {
      const lt = entrance.t - wk.start;
      if (lt < 0) { allSeated = false; continue; }
      const c = wk.c, u = c.userData;
      c.visible = true;
      if (!wk.arrived) {
        allSeated = false;
        let d = Math.min(lt * wk.speed, wk.len), j = 0;
        while (j < wk.segs.length - 1 && d > wk.segs[j]) { d -= wk.segs[j]; j++; }
        const a = wk.path[j], b = wk.path[j + 1];
        const k = Math.min(d / wk.segs[j], 1);
        c.position.lerpVectors(a, b, k);
        const target = Math.atan2(b.x - a.x, b.z - a.z);
        c.rotation.y += angleDiff(c.rotation.y, target) * Math.min(1, dt * 8);
        u.phase = (u.phase || 0) + dt * wk.speed * 5.2;
        if (u.isAvatar) { if (u.seatedAlways) (c.userData_wheels || []).forEach(w => (w.rotation.x -= dt * wk.speed / 0.29)); else u.play(j >= wk.segs.length - 2 ? 'walk' : 'run', 0.25); }
        else if (u.seatedAlways) { (c.userData_wheels || []).forEach(w => (w.rotation.x -= dt * wk.speed / 0.29)); }
        else {
          const s = Math.sin(u.phase);
          u.legs[0].hip.rotation.x = s * 0.55; u.legs[1].hip.rotation.x = -s * 0.55;
          u.legs[0].knee.rotation.x = Math.max(0, -s) * 0.8; u.legs[1].knee.rotation.x = Math.max(0, s) * 0.8;
          u.arms[0].rotation.x = -s * 0.45; u.arms[1].rotation.x = s * 0.45;
          u.body.position.y = Math.abs(Math.cos(u.phase)) * 0.03;
        }
        if (lt * wk.speed >= wk.len) { wk.arrived = true; c.position.copy(wk.s.pos); }
      } else if (wk.sitT < 1) {
        allSeated = false;
        wk.sitT = Math.min(1, wk.sitT + dt * 2.6);
        c.rotation.y += angleDiff(c.rotation.y, wk.s.rotY) * Math.min(1, dt * 10);
        if (!u.isAvatar) u.arms.forEach(a => (a.rotation.x *= 0.85));
        if (!u.seatedAlways) setPose(c, easeInOut(wk.sitT));
      }
    }
    // porta
    if (doorAnim >= 0 && doorAnim < 1) {
      doorAnim = Math.min(1, doorAnim + dt * 0.7);
      doorLeaf.rotation.y = -1.6 * easeInOut(doorAnim);
      doorLight.intensity = 6 * doorAnim; doorGlow.material.color.setScalar(0.05 + 0.55 * doorAnim);
    }
    if (allSeated && entrance.t > 3) {
      doorLight.intensity *= 0.95;
      const cb = entrance.onDone; entrance.done = true; entrance = null; cb && cb();
    }
  }
  const angleDiff = (a, b) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };

  // ---------- Botão ----------
  const btn = { state: 'hidden', t: 0, onPress: null, pressT: 0 };
  function raiseButton(onPress) { button.visible = true; btn.state = 'rising'; btn.t = 0; btn.onPress = onPress; }
  function lowerButton() { if (btn.state !== 'hidden') { btn.state = 'lowering'; btn.t = 0; } }
  function pressButton() {
    if (btn.state !== 'ready') return false;
    btn.state = 'pressed'; btn.pressT = 0;
    const cb = btn.onPress; btn.onPress = null;
    setTimeout(() => cb && cb(), 650);
    return true;
  }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  canvas.addEventListener('pointerdown', e => {
    if (btn.state !== 'ready') return;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    if (ray.intersectObject(button, true).length) pressButton();
  });
  function updateButton(dt, time) {
    if (btn.state === 'hidden') { buttonLight.intensity = 0; return; }
    btn.t += dt;
    if (btn.state === 'rising') { const k = easeInOut(Math.min(1, btn.t / 1.1)); button.position.y = 0.55 + 0.245 * k; if (k >= 1) btn.state = 'ready'; }
    if (btn.state === 'lowering') { const k = easeInOut(Math.min(1, btn.t / 0.8)); button.position.y = 0.795 - 0.245 * k; if (k >= 1) { btn.state = 'hidden'; button.visible = false; } }
    if (btn.state === 'pressed') { btn.pressT += dt; const k = Math.sin(Math.min(1, btn.pressT / 0.3) * Math.PI); dome.position.y = 0.09 - 0.06 * k; domeMat.emissiveIntensity = 3 * (1 - Math.min(1, btn.pressT / 1.2)) + 0.6; buttonLight.intensity = 6 * (1 - Math.min(1, btn.pressT / 1.2)) + 1; }
    if (btn.state === 'ready' || btn.state === 'rising') { const p = 0.6 + 0.5 * (0.5 + 0.5 * Math.sin(time * 4)); domeMat.emissiveIntensity = p; buttonLight.intensity = 1.5 * p; }
  }

  // ---------- Comemoração ----------
  let cheerT = -1, cheerWho = null;
  function celebrate(id = null) { cheerT = 0; cheerWho = id == null ? null : byId[id]; }
  function updateCheer(dt, time) {
    if (cheerT < 0) return;
    cheerT += dt;
    const k = cheerT < 0.3 ? cheerT / 0.3 : cheerT > 1.8 ? Math.max(0, 1 - (cheerT - 1.8) / 0.4) : 1;
    chars.forEach((c, i) => {
      if (cheerWho != null && i !== cheerWho && i % 3 !== 0) return;
      const u = c.userData;
      if (u.isAvatar) return;
      const wave = Math.sin(time * 10 + i) * 0.25;
      u.arms[0].rotation.x = 0; u.arms[1].rotation.x = 0;
      u.arms[0].rotation.z = -(0.1 + 2.6 * k) + wave * k; u.arms[1].rotation.z = 0.1 + 2.6 * k - wave * k;
    });
    if (cheerT > 2.2) { cheerT = -1; chars.forEach(c => { if (c.userData.isAvatar) return; c.userData.arms[0].rotation.z = -0.1; c.userData.arms[1].rotation.z = 0.1; }); }
  }

  // ---------- Montagem: 12 quadros vivos ao mesmo tempo ----------
  const mScene = new THREE.Scene();
  mScene.add(new THREE.HemisphereLight('#c9d4ff', '#3a2a30', 0.9));
  const mList = opts.montage || women;
  const mSets = mList.map((wm, i) => {
    const ox = i * 30;
    const g = new THREE.Group(); g.position.x = ox; mScene.add(g);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(9, 5), new THREE.MeshStandardMaterial({ map: canvasTex(256, 160, (c, W, H) => {
      const grd = c.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, wm.bg[1]); grd.addColorStop(1, wm.bg[0]); c.fillStyle = grd; c.fillRect(0, 0, W, H);
      for (let k = 0; k < 7; k++) { c.fillStyle = `rgba(255,255,255,${0.04 + Math.random() * 0.08})`; c.fillRect(Math.random() * W, Math.random() * H * 0.7, 10 + Math.random() * 50, 10 + Math.random() * 40); }
    }), roughness: 1 }));
    back.position.set(0, 2.2, -1.6); g.add(back);
    const fl = mesh(new THREE.PlaneGeometry(9, 5), mat(new THREE.Color(wm.bg[0]).multiplyScalar(1.4), { roughness: 0.8 })); fl.rotation.x = -Math.PI / 2; g.add(fl);
    addProps(g, wm, i);
    const key = new THREE.SpotLight('#fff0dc', 18, 9, 0.8, 0.7, 1.4); key.position.set(1.2, 3.5, 2.5); key.target.position.set(0, 0.9, 0); g.add(key, key.target);
    const rimL = new THREE.PointLight(wm.bg[1], 5, 6, 1.5); rimL.position.set(-1.5, 2, -1); g.add(rimL);
    const ch = makeChar(wm, true); ch.rotation.y = 0.35; g.add(ch);
    // celular: corpo escuro + tela acesa só na frente
    const phone = mesh(new THREE.BoxGeometry(0.072, 0.148, 0.01), new THREE.MeshStandardMaterial({ color: '#141418', roughness: 0.35, metalness: 0.4 }), 0, -0.6, 0.06);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.064, 0.136), new THREE.MeshStandardMaterial({ color: '#0b1a14', emissive: '#5fe0a0', emissiveIntensity: 0.9 }));
    scr.position.z = 0.0052; phone.add(scr); phone.userData.scr = scr;
    if (ch.userData.isAvatar) { const hand = boneOf(ch, 'Bip01_R_Hand'); if (hand) { hand.add(phone); phone.position.set(0.065, 0.034, 0.01); phone.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0))); } } // deitado na palma (+Y do osso), comprido ao longo da mão
    else ch.userData.arms[1].add(phone);
    const camM = new THREE.PerspectiveCamera(34, 0.75, 0.1, 30);
    return { g, ch, phone, camM, ox, state: 'work', t: 0, delay: (i % 4) * 0.12 + Math.floor(i / 4) * 0.08 };
  });
  function addProps(g, wm, i) {
    const p = (geo, color, x, y, z, o) => { const m = mesh(geo, mat(color, o), x, y, z); g.add(m); return m; };
    const id = wm.id;
    if (wm.teen) return teenProps(g, wm, p);
    if (id === 'patty') { p(new THREE.BoxGeometry(1.8, 0.5, 0.8), '#e8eef0', 1.6, 0.25, -0.8); p(new THREE.BoxGeometry(0.4, 1.4, 0.3), '#9fb6bd', -1.4, 0.7, -1); p(new THREE.BoxGeometry(0.5, 0.35, 0.05), '#163', -1.4, 1.55, -0.84, { emissive: '#2f8', emissiveIntensity: 0.6 }); }
    if (id === 'ju') { p(new THREE.BoxGeometry(2.2, 1.0, 0.6), '#5b3a26', 0.9, 0.5, -0.9); p(new THREE.CylinderGeometry(0.12, 0.12, 0.35, 16), '#c0c4c8', 0.6, 1.17, -0.9, { metalness: 0.9, roughness: 0.2 }); p(new THREE.CylinderGeometry(0.05, 0.04, 0.09, 12), '#fff', 1.2, 1.05, -0.8); }
    if (id === 'gabi') { p(new THREE.CylinderGeometry(0.02, 0.02, 1.6, 6), '#222', 1.3, 0.8, -0.4); p(new THREE.BoxGeometry(0.7, 0.7, 0.05), '#fff', 1.3, 1.8, -0.4, { emissive: '#fff', emissiveIntensity: 0.9 }); p(new THREE.PlaneGeometry(2.4, 3), '#ece8e2', -0.6, 1.5, -1.5); }
    if (id === 'joana') { for (let k = 0; k < 3; k++) { const x = -1.6 + k * 1.4; p(new THREE.TorusGeometry(0.28, 0.07, 8, 20), '#111', x, 0.33, -1.0); p(new THREE.TorusGeometry(0.28, 0.07, 8, 20), '#111', x + 0.85, 0.33, -1.0); p(new THREE.BoxGeometry(0.9, 0.25, 0.25), '#c0272d', x + 0.42, 0.65, -1.0); } }
    if (id === 'fran') { p(new THREE.BoxGeometry(1.6, 0.8, 0.8), '#6b4b3a', 1.0, 0.4, -0.7); p(new THREE.BoxGeometry(0.45, 0.3, 0.3), '#eee', 1.0, 0.95, -0.7); for (let k = 0; k < 4; k++) p(new THREE.BoxGeometry(0.35, 0.9, 0.05), ['#c97a92', '#7ab0c9', '#e2c56b', '#8fbf6a'][k], -1.8 + k * 0.4, 1.4, -1.3); }
    if (id === 'ana') { p(new THREE.BoxGeometry(1.6, 0.75, 0.8), '#5a4636', 1.0, 0.375, -0.7); p(new THREE.BoxGeometry(0.6, 0.4, 0.04), '#111', 1.0, 1.0, -0.9, { emissive: '#6af', emissiveIntensity: 0.4 }); p(new THREE.BoxGeometry(1.2, 1.8, 0.4), '#3b2f27', -1.8, 0.9, -1.2); }
    if (id === 'fe') { p(new THREE.BoxGeometry(2, 1.05, 0.6), '#d9c7a3', 0.9, 0.525, -0.9); p(new THREE.SphereGeometry(0.06, 10, 8), '#d4b06a', 0.4, 1.12, -0.8, { metalness: 1, roughness: 0.2 }); p(new THREE.PlaneGeometry(2, 1.2), '#7fd3e0', -1.4, 2.1, -1.55, { emissive: '#4ab', emissiveIntensity: 0.5 }); }
    if (id === 'dri') { p(new THREE.BoxGeometry(1.4, 0.72, 0.7), '#ddd', 1.1, 0.36, -0.7); p(new THREE.BoxGeometry(0.8, 0.5, 0.04), '#111', 1.1, 1.0, -0.95, { emissive: '#b48be0', emissiveIntensity: 0.6 }); }
    if (id === 'marta') { p(new THREE.BoxGeometry(2.4, 0.9, 0.7), '#b9bec4', 0.8, 0.45, -0.9, { metalness: 0.7, roughness: 0.3 }); p(new THREE.CylinderGeometry(0.22, 0.2, 0.25, 18), '#888', 0.5, 1.03, -0.9, { metalness: 0.9, roughness: 0.2 }); p(new THREE.SphereGeometry(0.15, 10, 8), '#ff8a3a', 1.3, 0.95, -0.9, { emissive: '#f60', emissiveIntensity: 1.5 }); }
    if (id === 'iara') { p(new THREE.BoxGeometry(1.4, 0.75, 0.7), '#6b5a40', 1.1, 0.375, -0.7); for (let k = 0; k < 5; k++) p(new THREE.ConeGeometry(0.15, 0.5, 8), '#5f9a3a', -2 + k * 0.35, 0.5, -1.2); }
    if (id === 'bia') { for (let k = 0; k < 6; k++) { p(new THREE.CylinderGeometry(0.16, 0.12, 0.25, 12), '#c26b3f', -1.9 + (k % 3) * 0.45 + (k > 2 ? 2.6 : 0), 0.125, -0.9); p(new THREE.SphereGeometry(0.25, 10, 8), '#3f8a52', -1.9 + (k % 3) * 0.45 + (k > 2 ? 2.6 : 0), 0.45, -0.9); } }
    if (id === 'helena') { p(new THREE.BoxGeometry(1.5, 0.75, 0.75), '#e8e6e1', 1.1, 0.375, -0.7); p(new THREE.BoxGeometry(0.6, 0.45, 0.04), '#111', 1.1, 1.0, -0.95, { emissive: '#8fd', emissiveIntensity: 0.4 }); p(new THREE.BoxGeometry(0.5, 0.5, 0.04), '#fff', -1.3, 2.3, -1.55, { emissive: '#fff', emissiveIntensity: 0.2 }); p(new THREE.BoxGeometry(0.1, 0.3, 0.05), '#d33', -1.3, 2.3, -1.52); p(new THREE.BoxGeometry(0.3, 0.1, 0.05), '#d33', -1.3, 2.3, -1.52); }
  }
  // cenários da adolescência
  function teenProps(g, wm, p) {
    const id = wm.id;
    const lousa = (x = -1.3) => { p(new THREE.BoxGeometry(2.2, 1.1, 0.05), '#1f3b2c', x, 2.0, -1.5); p(new THREE.BoxGeometry(2.3, 0.06, 0.12), '#a07a50', x, 1.42, -1.47); for (let k = 0; k < 4; k++) p(new THREE.BoxGeometry(0.3 + Math.random() * 0.8, 0.03, 0.01), '#e8e8e0', x - 0.6 + Math.random() * 0.8, 1.7 + k * 0.18, -1.47, { emissive: '#fff', emissiveIntensity: 0.15 }); };
    const carteira = (x, z) => { p(new THREE.BoxGeometry(0.6, 0.04, 0.45), '#c9a26a', x, 0.72, z); p(new THREE.BoxGeometry(0.05, 0.7, 0.05), '#555', x, 0.36, z); p(new THREE.BoxGeometry(0.4, 0.04, 0.4), '#3b5b8a', x, 0.45, z + 0.5); };
    const cama = (x) => { p(new THREE.BoxGeometry(1.0, 0.4, 1.9), '#6b4b3a', x, 0.2, -0.6); p(new THREE.BoxGeometry(0.95, 0.12, 1.85), '#d98aa0', x, 0.46, -0.6); p(new THREE.BoxGeometry(0.5, 0.12, 0.3), '#fff', x, 0.56, -1.35); };
    const poster = (x, y, c) => p(new THREE.PlaneGeometry(0.6, 0.85), c, x, y, -1.55, { emissive: c, emissiveIntensity: 0.25 });
    const mochila = (x) => { p(new THREE.BoxGeometry(0.32, 0.42, 0.18), '#e0773a', x, 0.21, 0.3); };
    const cofrinho = (x, y, z) => p(new THREE.SphereGeometry(0.11, 14, 10), '#f2a0b5', x, y, z, { roughness: 0.4 });
    if (id === 'patty') { cama(1.5); poster(-1.2, 2.0, '#7ab0c9'); poster(-0.4, 2.1, '#e2c56b'); p(new THREE.BoxGeometry(0.9, 0.7, 0.5), '#8a6a4a', -1.5, 0.35, -1.0); cofrinho(-1.5, 0.82, -1.0); mochila(0.9); }
    if (id === 'ju') { p(new THREE.BoxGeometry(2.2, 1.0, 0.6), '#c0392b', 0.9, 0.5, -0.9); p(new THREE.BoxGeometry(1.2, 0.5, 0.05), '#111', 0.9, 2.2, -1.5, { emissive: '#ffcc66', emissiveIntensity: 0.6 }); p(new THREE.CylinderGeometry(0.05, 0.04, 0.14, 12), '#fff', 0.5, 1.07, -0.8); }
    if (id === 'gabi') { for (let k = 0; k < 7; k++) p(new THREE.SphereGeometry(0.16, 12, 10), ['#f6c', '#fd6', '#6cf', '#fff'][k % 4], -2 + k * 0.55, 2.4 + Math.sin(k) * 0.2, -1.4, { emissive: '#fff', emissiveIntensity: 0.1 }); p(new THREE.BoxGeometry(1.4, 0.75, 0.7), '#fff', 1.2, 0.375, -0.8); p(new THREE.CylinderGeometry(0.25, 0.3, 0.35, 20), '#f7d7e3', 1.2, 0.93, -0.8); }
    if (id === 'joana') { lousa(-1.4); for (let k = 0; k < 2; k++) { p(new THREE.TorusGeometry(0.28, 0.07, 8, 20), '#111', 0.6 + k * 0.85, 0.33, -1.0); } p(new THREE.BoxGeometry(0.9, 0.25, 0.25), '#2d6fb0', 1.0, 0.65, -1.0); }
    if (id === 'fran') { carteira(-1.2, -0.9); p(new THREE.BoxGeometry(1.4, 0.8, 0.6), '#6b4b3a', 1.1, 0.4, -0.8); for (let k = 0; k < 12; k++) p(new THREE.SphereGeometry(0.045, 8, 6), '#3a1f14', 0.65 + (k % 6) * 0.17, 0.85, -0.95 + Math.floor(k / 6) * 0.17); lousa(-0.6); }
    if (id === 'ana') { lousa(0.2); carteira(-1.4, -0.6); carteira(1.6, -0.6); p(new THREE.BoxGeometry(1.0, 1.8, 0.35), '#5a4636', -2.2, 0.9, -1.2); }
    if (id === 'fe') { p(new THREE.BoxGeometry(2, 1.05, 0.6), '#e9d8b4', 0.9, 0.525, -0.9); p(new THREE.PlaneGeometry(2, 1.2), '#ffd27a', -1.4, 2.1, -1.55, { emissive: '#fa6', emissiveIntensity: 0.5 }); p(new THREE.ConeGeometry(0.5, 0.9, 6), '#e0773a', -1.6, 0.45, -1.0); }
    if (id === 'dri') { cama(-1.6); p(new THREE.BoxGeometry(1.3, 0.72, 0.65), '#fff', 1.1, 0.36, -0.75); p(new THREE.BoxGeometry(0.55, 0.38, 0.04), '#111', 1.1, 0.95, -0.95, { emissive: '#b48be0', emissiveIntensity: 0.7 }); poster(0.1, 2.1, '#b48be0'); }
    if (id === 'marta') { p(new THREE.BoxGeometry(2.2, 0.9, 0.7), '#e8d9c0', 0.8, 0.45, -0.9); p(new THREE.CylinderGeometry(0.2, 0.18, 0.22, 18), '#c0c4c8', 0.4, 1.01, -0.9, { metalness: 0.8, roughness: 0.3 }); for (let k = 0; k < 5; k++) p(new THREE.BoxGeometry(0.12, 0.25, 0.12), ['#f6c445', '#c0392b', '#2f8f83'][k % 3], -1.8 + k * 0.25, 1.6, -1.45); p(new THREE.BoxGeometry(1.4, 0.04, 0.3), '#8a6a4a', -1.3, 1.46, -1.45); }
    if (id === 'iara') { for (let k = 0; k < 7; k++) p(new THREE.ConeGeometry(0.15, 0.55, 8), '#7fb04a', -2.2 + k * 0.35, 0.28, -1.0); p(new THREE.CylinderGeometry(0.02, 0.02, 1.4, 6), '#6b4b3a', 1.5, 0.7, -0.8); p(new THREE.BoxGeometry(0.5, 0.3, 0.02), '#fff', 1.5, 1.35, -0.8); mochila(1.0); }
    if (id === 'bia') { for (let k = 0; k < 4; k++) { p(new THREE.CylinderGeometry(0.14, 0.1, 0.22, 12), '#c26b3f', 0.8 + (k % 2) * 0.45, 0.85, -0.9 + Math.floor(k / 2) * 0.3); p(new THREE.SphereGeometry(0.2, 10, 8), '#3f8a52', 0.8 + (k % 2) * 0.45, 1.1, -0.9 + Math.floor(k / 2) * 0.3); } p(new THREE.BoxGeometry(1.4, 0.75, 0.9), '#8a6a4a', 1.0, 0.375, -0.75); lousa(-1.5); }
    if (id === 'helena') { p(new THREE.BoxGeometry(1.6, 0.8, 0.7), '#ddd', 1.0, 0.4, -0.8); p(new THREE.PlaneGeometry(1.2, 0.9), '#fff', 1.0, 1.4, -1.15, { emissive: '#fff', emissiveIntensity: 0.15 }); p(new THREE.SphereGeometry(0.18, 14, 10), '#4fc39a', 0.7, 0.98, -0.8, { emissive: '#4fc39a', emissiveIntensity: 0.4 }); p(new THREE.CylinderGeometry(0.06, 0.06, 0.25, 12), '#9fe3c8', 1.3, 0.93, -0.8, { transparent: true, opacity: 0.7 }); poster(-1.3, 2.0, '#d98aa0'); }
  }
  let mode = 'room', montageCells = [], montageT = 0;
  function startMontage(cells, offset = 0) { mode = 'montage'; montageCells = []; cells.forEach((c, k) => { if (c) montageCells[offset + k] = c; }); montageT = 0; mSets.forEach(s => { s.state = 'work'; s.t = 0; s.ch.position.set(0, 0, 0); s.ch.rotation.y = 0.35; s.ch.visible = true; const u = s.ch.userData; if (u.isAvatar) u.play(u.seatedAlways ? 'sit' : 'idle', 0); }); }
  function montageBip() { mSets.forEach(s => { s.state = 'bip'; s.t = -s.delay; }); }
  function montageLeave() { mSets.forEach(s => { s.state = 'leave'; s.t = -s.delay * 1.5; }); }
  function endMontage() { mode = 'room'; renderer.setScissorTest(false); renderer.setViewport(0, 0, canvas.clientWidth, canvas.clientHeight); resize(); }
  function updateMontage(dt, time) {
    montageT += dt;
    mSets.forEach((s, i) => {
      if (!montageCells[i]) return;
      const u = s.ch.userData; s.t += dt;
      if (u.isAvatar) {
        u.mixer.update(dt);
        if (s.state === 'bip' && s.t > 0 && !u.seatedAlways) u.play('phone', 0.35);
        if (s.state === 'bip' && s.t > 0) s.phone.userData.scr.material.emissiveIntensity = 1.2 + Math.sin(s.t * 18) * 0.8;
        if (s.state === 'leave' && s.t > 0) {
          if (!u.seatedAlways) u.play('run', 0.25);
          const tgt = i % 2 ? Math.PI / 2 : -Math.PI / 2;
          s.ch.rotation.y += angleDiff(s.ch.rotation.y, tgt) * Math.min(1, dt * 6);
          const sp = Math.min(3.2, s.t * 4);
          s.ch.position.x += Math.sin(s.ch.rotation.y) * sp * dt;
          s.ch.position.z += Math.cos(s.ch.rotation.y) * sp * dt;
          if (u.seatedAlways) (s.ch.userData_wheels || []).forEach(w => (w.rotation.x -= dt * sp / 0.29));
          s.phone.userData.scr.material.emissiveIntensity = Math.max(0.9, s.phone.userData.scr.material.emissiveIntensity * 0.95);
        }
        return;
      }
      if (s.state === 'work') { // trabalhando: braços em movimento leve
        u.arms[0].rotation.x = -0.6 + Math.sin(time * 3 + i) * 0.12; u.arms[1].rotation.x = -0.5 + Math.cos(time * 2.6 + i) * 0.12;
        u.head.rotation.x = 0.15 + Math.sin(time + i) * 0.03; u.head.rotation.y = Math.sin(time * 0.5 + i) * 0.1;
      }
      if (s.state === 'bip' && s.t > 0) { // pega o celular, olha a tela
        const k = Math.min(1, s.t / 0.5);
        u.arms[1].rotation.x = -1.5 * k; u.arms[1].rotation.z = 0.35 * k; u.arms[0].rotation.x *= 0.9;
        u.head.rotation.x = 0.35 * k; u.head.rotation.y = -0.2 * k;
        s.phone.userData.scr.material.emissiveIntensity = 1.2 + Math.sin(s.t * 18) * 0.8;
        s.ch.position.y = s.t < 0.25 ? Math.sin(s.t / 0.25 * Math.PI) * 0.06 : 0; // susto
      }
      if (s.state === 'leave' && s.t > 0) { // vira e sai correndo do quadro
        const tgt = i % 2 ? Math.PI / 2 : -Math.PI / 2;
        s.ch.rotation.y += angleDiff(s.ch.rotation.y, tgt) * Math.min(1, dt * 7);
        const sp = Math.min(2.6, s.t * 3.2);
        s.ch.position.x += Math.sin(s.ch.rotation.y) * sp * dt;
        s.ch.position.z += Math.cos(s.ch.rotation.y) * sp * dt;
        u.phase += dt * 9;
        if (u.seatedAlways) (s.ch.userData_wheels || []).forEach(w => (w.rotation.x -= dt * sp / 0.29));
        else {
          const sn = Math.sin(u.phase);
          u.legs[0].hip.rotation.x = sn * 0.8; u.legs[1].hip.rotation.x = -sn * 0.8;
          u.legs[0].knee.rotation.x = Math.max(0, -sn) * 1.1; u.legs[1].knee.rotation.x = Math.max(0, sn) * 1.1;
          u.arms[0].rotation.x = -sn * 0.8; u.arms[1].rotation.x = sn * 0.8; u.arms[1].rotation.z = 0.1;
          u.body.position.y = Math.abs(Math.cos(u.phase)) * 0.05;
        }
        s.phone.userData.scr.material.emissiveIntensity = Math.max(0.9, s.phone.userData.scr.material.emissiveIntensity * 0.95);
      }
    });
    const cr = canvas.getBoundingClientRect();
    renderer.setScissorTest(true);
    renderer.setClearColor('#05070c'); renderer.setScissor(0, 0, cr.width, cr.height); renderer.setViewport(0, 0, cr.width, cr.height); renderer.clear();
    mSets.forEach((s, i) => {
      const el = montageCells[i]; if (!el) return;
      const r = el.getBoundingClientRect();
      const x = r.left - cr.left, y = cr.height - (r.bottom - cr.top);
      if (r.width < 2) return;
      renderer.setViewport(x, y, r.width, r.height); renderer.setScissor(x, y, r.width, r.height);
      s.camM.aspect = r.width / r.height;
      const pull = 3.9 + Math.sin(montageT * 0.15 + i) * 0.08 - Math.min(montageT, 12) * 0.03; // dolly lento
      s.camM.position.set(s.ox + 0.3, 1.15, pull); s.camM.lookAt(s.ox, s.ch.userData.seatedAlways ? 0.65 : 0.92, 0);
      s.camM.updateProjectionMatrix();
      renderer.render(mScene, s.camM);
    });
  }

  // ---------- Loop ----------
  const clock = new THREE.Clock();
  let running = true;
  function frame() {
    if (!running) return;
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05), time = clock.elapsedTime;
    if (mode === 'montage') { updateMontage(dt, time); return; }
    if (cam.t < 1) {
      cam.t = Math.min(1, cam.t + dt / cam.dur);
      const k = easeInOut(cam.t);
      cam.pos.lerpVectors(cam.from.pos, cam.to.pos, k); cam.look.lerpVectors(cam.from.look, cam.to.look, k);
      if (cam.t >= 1 && cam.onDone) { const f = cam.onDone; cam.onDone = null; f(); }
    }
    // leve câmera na mão
    const hand = reduceMotion ? 0 : 0.012;
    camera.position.set(cam.pos.x + Math.sin(time * 0.7) * hand * 2, cam.pos.y + Math.sin(time * 1.1) * hand, cam.pos.z + Math.cos(time * 0.5) * hand * 2);
    camera.lookAt(cam.look);
    chars.forEach(c => c.userData.mixer && c.visible && c.userData.mixer.update(dt));
    updateEntrance(dt);
    updateButton(dt, time);
    updateCheer(dt, time);
    updateHighlight(dt, time);
    // respiração das personagens sentadas
    if (!entrance) chars.forEach((c, i) => { const u = c.userData; if (c.visible && !u.isAvatar) { u.head.rotation.y = Math.sin(time * 0.4 + i) * 0.12; u.head.rotation.x = Math.sin(time * 0.6 + i * 2) * 0.04; } });
    dust.rotation.y += dt * 0.03;
    spot.intensity = 130 + Math.sin(time * 13) * 1.2;
    composer.render(dt);
  }
  frame();

  return {
    playEntrance, finishEntrance, showAll, startMontage, montageBip, montageLeave, endMontage, setShot, focusOn, highlight, raiseButton, lowerButton, pressButton, celebrate, setScreen,
    warmup() { try { renderer.compile(scene, camera); mSets.forEach(m => renderer.compile(mScene, m.camM)); } catch (e) {} },
    pause() { running = false; }, resume() { if (!running) { running = true; clock.getDelta(); frame(); } },
    buttonReady: () => btn.state === 'ready',
  };
}

// ---------- Retratos para o mosaico ----------
export function renderPortraits(women, w = 300, h = 400) {
  const c = document.createElement('canvas');
  let r;
  try { r = new THREE.WebGLRenderer({ canvas: c, antialias: true, preserveDrawingBuffer: true, alpha: false }); } catch (e) { return null; }
  r.setPixelRatio(1); r.setSize(w * 1.5, h * 1.5, false);
  r.toneMapping = THREE.ACESFilmicToneMapping; r.outputColorSpace = THREE.SRGBColorSpace;
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  const out = {};
  for (const wm of women) {
    const scene = new THREE.Scene();
    scene.background = canvasTex(256, 340, (g, W, H) => {
      const grd = g.createRadialGradient(W * 0.6, H * 0.3, 10, W * 0.5, H * 0.5, H * 0.8);
      grd.addColorStop(0, wm.bg[1]); grd.addColorStop(1, wm.bg[0]); g.fillStyle = grd; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(255,255,255,${0.03 + Math.random() * 0.06})`; g.beginPath(); g.arc(Math.random() * W, Math.random() * H * 0.6, 8 + Math.random() * 26, 0, 7); g.fill(); }
    });
    scene.add(new THREE.HemisphereLight('#cfd8ff', '#3a2a30', 1.1));
    const key = new THREE.DirectionalLight('#fff0dc', 2.6); key.position.set(1.5, 3, 2.5); key.castShadow = true; scene.add(key);
    const rim = new THREE.DirectionalLight(wm.bg[1], 2.2); rim.position.set(-2, 2, -2); scene.add(rim);
    const ground = new THREE.Mesh(new THREE.CircleGeometry(1.2, 32), new THREE.ShadowMaterial({ opacity: 0.35 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
    const ch = buildWoman(wm); ch.rotation.y = -0.35; scene.add(ch);
    ch.userData.arms[1].rotation.z = 0.35; ch.userData.arms[0].rotation.x = -0.15;
    ch.userData.head.rotation.y = 0.25;
    const camera = new THREE.PerspectiveCamera(30, w / h, 0.1, 20);
    const seated = ch.userData.seatedAlways;
    camera.position.set(0.25, seated ? 1.0 : 1.15, seated ? 3.2 : 3.6); camera.lookAt(0, seated ? 0.62 : 0.86, 0);
    r.render(scene, camera);
    out[wm.id] = c.toDataURL('image/jpeg', 0.86);
  }
  r.dispose(); r.forceContextLoss && r.forceContextLoss();
  return out;
}
