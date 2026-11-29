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

export async function loadAll(ids, clipNames, onProgress = () => {}) {
  manifest = await (await fetch(`${BASE}avatars/manifest.json`)).json();
  const total = ids.length + clipNames.length; let done = 0;
  const tick = () => onProgress(++done / total);
  const models = {}, clips = {};
  await Promise.all([
    ...ids.map(id => loader.loadAsync(`${BASE}avatars/${id}/model.glb`).then(g => { dressMaterials(g.scene, id); models[id] = g.scene; tick(); })),
    ...clipNames.map(n => loader.loadAsync(`${BASE}anims/${n}.glb`).then(g => {
      const c = g.animations[0]; c.name = n;
      // só ossos do corpo: tira trilhas de malha e de posição de dedos/rosto que não existem em todas
      c.tracks = c.tracks.filter(t => /^Bip01/.test(t.name) && !/Footsteps/.test(t.name) && !/\.scale$/.test(t.name));
      clips[n] = c; tick();
    })),
  ]);
  return { models, clips };
}

export const cloneAvatar = src => SkeletonUtils.clone(src);
