import fs from "node:fs";
import path from "node:path";
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";

// Minimal FileReader polyfill for GLTFExporter in Node.js when needed
if (typeof globalThis.FileReader === "undefined") {
  globalThis.FileReader = class {
    readAsArrayBuffer(blob) {
      blob.arrayBuffer().then((buf) => {
        this.result = buf;
        if (this.onloadend) this.onloadend({ target: this });
        if (this.onload) this.onload({ target: this });
      });
    }
    readAsDataURL(blob) {
      blob.arrayBuffer().then((buf) => {
        const b64 = Buffer.from(buf).toString("base64");
        this.result = `data:${blob.type || "application/octet-stream"};base64,${b64}`;
        if (this.onloadend) this.onloadend({ target: this });
        if (this.onload) this.onload({ target: this });
      });
    }
  };
}

const outDir = path.resolve("public/models");
fs.mkdirSync(outDir, { recursive: true });

function makeMaterials() {
  return {
    cabinet: new THREE.MeshStandardMaterial({
      name: "cabinet_walnut",
      color: 0xc8b59b,
      roughness: 0.42,
      metalness: 0.12,
    }),
    baffle: new THREE.MeshStandardMaterial({
      name: "baffle_ivory",
      color: 0xf4f0e8,
      roughness: 0.32,
      metalness: 0.08,
    }),
    gold: new THREE.MeshStandardMaterial({
      name: "champagne_gold",
      color: 0xc69b50,
      roughness: 0.25,
      metalness: 0.85,
    }),
    cone: new THREE.MeshStandardMaterial({
      name: "driver_cone",
      color: 0x35322e,
      roughness: 0.48,
      metalness: 0.35,
    }),
    dome: new THREE.MeshStandardMaterial({
      name: "tweeter_dome",
      color: 0xd9c29c,
      roughness: 0.2,
      metalness: 0.75,
    }),
    port: new THREE.MeshStandardMaterial({
      name: "bass_port_inner",
      color: 0x1e1d1b,
      roughness: 0.7,
      metalness: 0.2,
    }),
    grille: new THREE.MeshStandardMaterial({
      name: "acoustic_grille",
      color: 0xe3ddd2,
      roughness: 0.85,
      metalness: 0.05,
      transparent: true,
      opacity: 0.62,
    }),
    terminalPlate: new THREE.MeshStandardMaterial({
      name: "terminal_plate",
      color: 0x2a2926,
      roughness: 0.4,
      metalness: 0.7,
    }),
  };
}

function addNamedMesh(group, name, geometry, material, pos, rot) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  if (pos) mesh.position.set(...pos);
  if (rot) mesh.rotation.set(...rot);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

function buildSpeakerModel(type) {
  const root = new THREE.Group();
  root.name = `audiosphere_${type}`;
  const m = makeMaterials();

  const dims =
    type === "tower"
      ? { w: 0.62, h: 2.1, d: 0.68 }
      : type === "subwoofer"
        ? { w: 1.05, h: 1.05, d: 1.05 }
        : type === "inwall"
          ? { w: 0.92, h: 1.4, d: 0.26 }
          : { w: 0.58, h: 0.96, d: 0.62 };

  const frontZ = dims.d / 2;
  const backZ = -dims.d / 2;

  // 1. Speaker Cabinet
  addNamedMesh(
    root,
    "cabinet",
    new THREE.BoxGeometry(dims.w, dims.h, dims.d),
    m.cabinet,
    [0, 0, 0]
  );

  // Front Baffle (part of cabinet visual)
  addNamedMesh(
    root,
    "cabinet_baffle",
    new THREE.BoxGeometry(dims.w * 0.9, dims.h * 0.94, 0.025),
    m.baffle,
    [0, 0, frontZ + 0.01]
  );

  // 2. Drivers based on speaker type
  if (type === "subwoofer") {
    // Large Woofer
    addNamedMesh(
      root,
      "woofer_surround",
      new THREE.TorusGeometry(0.34, 0.025, 16, 48),
      m.gold,
      [0, 0.04, frontZ + 0.03]
    );
    addNamedMesh(
      root,
      "woofer",
      new THREE.CylinderGeometry(0.32, 0.19, 0.07, 40),
      m.cone,
      [0, 0.04, frontZ + 0.02],
      [Math.PI / 2, 0, 0]
    );
  } else {
    // Tweeter (top)
    const tweetY = dims.h * 0.28;
    addNamedMesh(
      root,
      "tweeter_ring",
      new THREE.TorusGeometry(0.095, 0.012, 14, 36),
      m.gold,
      [0, tweetY, frontZ + 0.028]
    );
    addNamedMesh(
      root,
      "tweeter",
      new THREE.SphereGeometry(0.065, 24, 16),
      m.dome,
      [0, tweetY, frontZ + 0.022]
    );

    // Midrange Driver (middle)
    const midY = type === "tower" ? dims.h * 0.04 : -dims.h * 0.14;
    const midR = type === "tower" ? 0.15 : 0.16;
    addNamedMesh(
      root,
      "midrange_ring",
      new THREE.TorusGeometry(midR, 0.015, 14, 40),
      m.gold,
      [0, midY, frontZ + 0.028]
    );
    addNamedMesh(
      root,
      "midrange",
      new THREE.CylinderGeometry(midR - 0.01, midR * 0.55, 0.05, 36),
      m.cone,
      [0, midY, frontZ + 0.02],
      [Math.PI / 2, 0, 0]
    );

    // Woofer (bottom for tower & inwall)
    if (type === "tower" || type === "inwall") {
      const woofY = -dims.h * 0.25;
      const woofR = type === "tower" ? 0.19 : 0.2;
      addNamedMesh(
        root,
        "woofer_ring",
        new THREE.TorusGeometry(woofR, 0.016, 14, 40),
        m.gold,
        [0, woofY, frontZ + 0.028]
      );
      addNamedMesh(
        root,
        "woofer",
        new THREE.CylinderGeometry(woofR - 0.01, woofR * 0.58, 0.055, 36),
        m.cone,
        [0, woofY, frontZ + 0.02],
        [Math.PI / 2, 0, 0]
      );
    }
  }

  // 3. Bass Port (rear flared reflex port)
  addNamedMesh(
    root,
    "bass_port_ring",
    new THREE.TorusGeometry(0.09, 0.014, 12, 32),
    m.gold,
    [0, dims.h * 0.16, backZ - 0.012]
  );
  addNamedMesh(
    root,
    "bass_port",
    new THREE.CylinderGeometry(0.08, 0.08, 0.04, 28),
    m.port,
    [0, dims.h * 0.16, backZ - 0.005],
    [Math.PI / 2, 0, 0]
  );

  // 4. Terminal Connections (rear binding posts)
  addNamedMesh(
    root,
    "terminals",
    new THREE.BoxGeometry(0.24, 0.18, 0.02),
    m.terminalPlate,
    [0, -dims.h * 0.28, backZ - 0.012]
  );
  addNamedMesh(
    root,
    "terminal_post_l",
    new THREE.CylinderGeometry(0.02, 0.02, 0.05, 16),
    m.gold,
    [-0.055, -dims.h * 0.28, backZ - 0.03],
    [Math.PI / 2, 0, 0]
  );
  addNamedMesh(
    root,
    "terminal_post_r",
    new THREE.CylinderGeometry(0.02, 0.02, 0.05, 16),
    m.gold,
    [0.055, -dims.h * 0.28, backZ - 0.03],
    [Math.PI / 2, 0, 0]
  );

  // 5. Removable Protective Grille
  addNamedMesh(
    root,
    "grille",
    new THREE.BoxGeometry(dims.w * 0.86, dims.h * 0.88, 0.022),
    m.grille,
    [0, 0, frontZ + 0.065]
  );

  return root;
}

const exporter = new GLTFExporter();
const types = ["tower", "bookshelf", "inwall", "subwoofer"];

for (const type of types) {
  const scene = new THREE.Scene();
  scene.add(buildSpeakerModel(type));

  const arrayBuffer = await exporter.parseAsync(scene, { binary: true });
  const targetPath = path.join(outDir, `${type}.glb`);
  fs.writeFileSync(targetPath, Buffer.from(arrayBuffer));
  console.log(`Generated ${targetPath} (${arrayBuffer.byteLength} bytes)`);
}
