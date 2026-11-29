// Carrega as personagens realistas (Microsoft Rocketbox, licença MIT) e as animações de captura de movimento.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);
const texLoader = new THREE.TextureLoader();
const BASE = 'assets/';
let manifest = null;
const texCache = {};

function tex(url, srgb) {
  if (texCache[url]) return texCache[url];
  const t = texLoader.load(url);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.flipY = false; // glTF usa UV sem inverter
  t.anisotropy = 4;
  return (texCache[url] = t);
}

function dressMaterials(root, id) {
  const mats = manifest[id] || {};
  root.traverse(o => {
    if (!o.isMesh) return;
    o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false;
    const list = Array.isArray(o.material) ? o.material : [o.material];
    const next = list.map(m => {
      const e = mats[m.name] || {};
      const isHair = /opacity|glasses/.test(m.name);
      const nm = new THREE.MeshStandardMaterial({
        name: m.name,
        map: e.map ? tex(`${BASE}avatars/${id}/${e.map}`, true) : null,
        normalMap: e.normalMap ? tex(`${BASE}avatars/${id}/${e.normalMap}`, false) : null,
        roughness: /head/.test(m.name) ? 0.55 : 0.78, metalness: /stetoskop|helmet/.test(m.name) ? 0.2 : 0,
        transparent: isHair, alphaTest: isHair ? 0.35 : 0, side: isHair ? THREE.DoubleSide : THREE.FrontSide, depthWrite: !isHair || true,
      });
      if (nm.normalMap) nm.normalScale.set(0.8, -0.8);
      return nm;
    });
    o.material = Array.isArray(o.material) ? next : next[0];
  });
}

// modelos que compartilham a mesma malha (as 12 teens usam a base jovem com texturas próprias)
const baseCache = {};
function loadModel(id) {
  const base = manifest[id] && manifest[id]._base;
  if (!base) return loader.loadAsync(`${BASE}avatars/${id}/model.glb`).then(g => g.scene);
  baseCache[base] ||= loader.loadAsync(`${BASE}avatars/${base}/model.glb`).then(g => { g.scene.traverse(o => { o.name = o.name.replace(/^Bip02/, 'Bip01'); }); return g.scene; });
  return baseCache[base].then(sc => SkeletonUtils.clone(sc));
}
export async function loadAll(ids, clipNames, onProgress = () => {}) {
  manifest = await (await fetch(`${BASE}avatars/manifest.json`)).json();
  const total = ids.length + clipNames.length; let done = 0;
  const tick = () => onProgress(++done / total);
  const models = {}, clips = {};
  await Promise.all([
    ...ids.map(id => loadModel(id).then(scene => { dressMaterials(scene, id); models[id] = scene; tick(); })),
    ...clipNames.map(n => loader.loadAsync(`${BASE}anims/${n}.glb`).then(g => {
      const c = g.animations[0]; c.name = n;
      // só ossos do corpo: tira trilhas de malha e de posição de dedos/rosto que não existem em todas
      c.tracks = c.tracks.filter(t => /^Bip01/.test(t.name) && !/Footsteps/.test(t.name) && !/\.scale$/.test(t.name));
      clips[n] = c; tick();
    })),
  ]);
  // clipes para a base jovem: só rotações + deslocamento da raiz na escala do corpo dela
  let teen = null;
  const teenId = ids.find(id => manifest[id] && manifest[id]._base), adultId = ids.find(id => !(manifest[id] && manifest[id]._base));
  if (teenId && adultId) {
    const hip = sc => { let b = null; sc.traverse(o => { if (!b && o.name === 'Bip01') b = o; }); return b ? b.position.length() : 1; };
    const ratio = hip(models[teenId]) / hip(models[adultId]);
    const clipsTeen = {};
    for (const [n, c] of Object.entries(clips)) {
      const tracks = c.tracks.filter(t => !/\.position$/.test(t.name) || t.name === 'Bip01.position').map(t => {
        if (t.name !== 'Bip01.position') return t;
        const t2 = t.clone(); for (let i = 0; i < t2.values.length; i++) t2.values[i] *= ratio; return t2;
      });
      clipsTeen[n] = new THREE.AnimationClip(n, c.duration, tracks);
    }
    teen = { clips: clipsTeen, scale: 0.92 / ratio };
  }
  return { models, clips, teen };
}

export const cloneAvatar = src => SkeletonUtils.clone(src);
