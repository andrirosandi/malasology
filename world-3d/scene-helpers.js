import * as THREE from 'three';

export function createHelpers() {
  const inkLines = [];
  const inkMat = new THREE.LineBasicMaterial({ color: 0x22293d, transparent: true, opacity: 0.62 });

  // 3-step cel gradient map for authentic 90s anime light/shadow bands
  const gradData = new Uint8Array([120, 120, 120, 255, 198, 198, 198, 255, 255, 255, 255, 255]);
  const celGradient = new THREE.DataTexture(gradData, 3, 1, THREE.RGBAFormat);
  celGradient.minFilter = THREE.NearestFilter;
  celGradient.magFilter = THREE.NearestFilter;
  celGradient.needsUpdate = true;

  function makeCanvasTex(size, drawFn, repeatX = 1, repeatY = 1) {
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    drawFn(c.getContext('2d'), size);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // Subtle hand-painted gouache / weathered plaster grain so flat surfaces have organic warmth
  const texGouache = makeCanvasTex(256, (ctx, s) => {
    ctx.fillStyle = '#faf7f0';
    ctx.fillRect(0, 0, s, s);
    let seed = 1337;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let i = 0; i < 420; i++) {
      const x = rnd() * s, y = rnd() * s, r = 4 + rnd() * 22;
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(218, 206, 184, 0.09)' : 'rgba(255, 252, 244, 0.10)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = 'rgba(130, 118, 98, 0.045)';
      ctx.fillRect(rnd() * s, rnd() * s, 2, 1.5);
    }
  }, 2, 2);

  function mat(colorOrOpts) {
    const opts = typeof colorOrOpts === 'number' ? { color: colorOrOpts } : { ...colorOrOpts };
    if (!opts.map && !opts.transparent) opts.map = texGouache;
    if (!opts.transparent) opts.gradientMap = celGradient;
    return new THREE.MeshToonMaterial(opts);
  }

  function addOutline(mesh, threshold = 24) {
    const edges = new THREE.EdgesGeometry(mesh.geometry, threshold);
    const line = new THREE.LineSegments(edges, inkMat);
    mesh.add(line);
    inkLines.push(line);
  }

  function addBox(parent, x0, y0, z0, x1, y1, z1, materialOrHex, { cast = true, receive = true, outline = true } = {}) {
    const geo = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    const m = (materialOrHex && materialOrHex.isMaterial) ? materialOrHex : mat(materialOrHex);
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    if (outline) addOutline(mesh);
    parent.add(mesh);
    return mesh;
  }

  function addGroundRect(parent, x0, z0, x1, z1, y, materialOrHex, outline = false) {
    const geo = new THREE.PlaneGeometry(x1 - x0, z1 - z0);
    geo.rotateX(-Math.PI / 2);
    const m = (materialOrHex && materialOrHex.isMaterial) ? materialOrHex : mat(materialOrHex);
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set((x0 + x1) / 2, y, (z0 + z1) / 2);
    mesh.receiveShadow = true;
    if (outline) addOutline(mesh, 45);
    parent.add(mesh);
    return mesh;
  }

  function addHipRoof(parent, x0, z0, x1, z1, y0, y1, material) {
    const cx = (x0 + x1) / 2;
    const w = x1 - x0;
    const rz0 = z0 + w * 0.35;
    const rz1 = z1 - w * 0.35;
    const r0 = Math.min(rz0, rz1), r1 = Math.max(rz0, rz1);

    const verts = new Float32Array([
      x0, y0, z0,   x1, y0, z0,   cx, y1, r0,
      x1, y0, z1,   x0, y0, z1,   cx, y1, r1,
      x0, y0, z1,   x0, y0, z0,   cx, y1, r0,
      x0, y0, z1,   cx, y1, r0,   cx, y1, r1,
      x1, y0, z0,   x1, y0, z1,   cx, y1, r1,
      x1, y0, z0,   cx, y1, r1,   cx, y1, r0,
      x0, y0, z0,   x0, y0, z1,   x1, y0, z1,
      x0, y0, z0,   x1, y0, z1,   x1, y0, z0
    ]);
    const uvs = new Float32Array(verts.length / 3 * 2);
    for (let i = 0; i < verts.length; i += 3) {
      const ui = (i / 3) * 2;
      uvs[ui] = (verts[i] - x0) * 0.35;
      uvs[ui + 1] = (verts[i + 2] - z0) * 0.35;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    addOutline(mesh, 18);
    parent.add(mesh);
    return mesh;
  }

  function addPyramidRoof(parent, x0, z0, x1, z1, y0, y1, material) {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const verts = new Float32Array([
      x0, y0, z0,  x1, y0, z0,  cx, y1, cz,
      x1, y0, z0,  x1, y0, z1,  cx, y1, cz,
      x1, y0, z1,  x0, y0, z1,  cx, y1, cz,
      x0, y0, z1,  x0, y0, z0,  cx, y1, cz,
      x0, y0, z0,  x0, y0, z1,  x1, y0, z1,
      x0, y0, z0,  x1, y0, z1,  x1, y0, z0,
    ]);
    const uvs = new Float32Array(verts.length / 3 * 2);
    for (let i = 0; i < verts.length; i += 3) {
      const ui = (i / 3) * 2;
      uvs[ui] = (verts[i] - x0) * 0.25;
      uvs[ui + 1] = (verts[i + 2] - z0) * 0.25;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    addOutline(mesh, 18);
    parent.add(mesh);
    return mesh;
  }

  function addWallX(parent, x0, x1, zFixed, thick, yTop, matWall, openings = []) {
    const z0 = zFixed - thick / 2, z1 = zFixed + thick / 2;
    const sorted = [...openings].sort((a, b) => a.a - b.a);
    let cursor = x0;
    for (const op of sorted) {
      if (op.a > cursor) addBox(parent, cursor, 0, z0, op.a, yTop, z1, matWall);
      if (op.y0 > 0) addBox(parent, op.a, 0, z0, op.b, op.y0, z1, matWall);
      if (op.y1 < yTop) addBox(parent, op.a, op.y1, z0, op.b, yTop, z1, matWall);
      cursor = op.b;
    }
    if (cursor < x1) addBox(parent, cursor, 0, z0, x1, yTop, z1, matWall);
  }

  function addWallZ(parent, z0, z1, xFixed, thick, yTop, matWall, openings = []) {
    const x0 = xFixed - thick / 2, x1 = xFixed + thick / 2;
    const sorted = [...openings].sort((a, b) => a.a - b.a);
    let cursor = z0;
    for (const op of sorted) {
      if (op.a > cursor) addBox(parent, x0, 0, cursor, x1, yTop, op.a, matWall);
      if (op.y0 > 0) addBox(parent, x0, 0, op.a, x1, op.y0, op.b, matWall);
      if (op.y1 < yTop) addBox(parent, x0, op.y1, op.a, x1, yTop, op.b, matWall);
      cursor = op.b;
    }
    if (cursor < z1) addBox(parent, x0, 0, cursor, x1, yTop, z1, matWall);
  }

  function addWindowDetailZ(parent, xFixed, zA, zB, y0 = 0.95, y1 = 2.15) {
    const matWood = mat(0x7c5334);
    const matGlass = new THREE.MeshLambertMaterial({ color: 0xdff1fa, transparent: true, opacity: 0.45 });
    const matCurtain = mat(0xf6f0e2);
    addBox(parent, xFixed - 0.09, y0, zA, xFixed + 0.09, y0 + 0.06, zB, matWood);
    addBox(parent, xFixed - 0.09, y1 - 0.06, zA, xFixed + 0.09, y1, zB, matWood);
    addBox(parent, xFixed - 0.09, y0, zA, xFixed + 0.09, y1, zA + 0.06, matWood);
    addBox(parent, xFixed - 0.09, y0, zB - 0.06, xFixed + 0.09, y1, zB, matWood);
    addBox(parent, xFixed - 0.02, y0 + 0.06, zA + 0.06, xFixed + 0.02, y1 - 0.06, zB - 0.06, matGlass, { cast: false, outline: false });
    addBox(parent, xFixed - 0.13, y0 + 0.02, zA + 0.04, xFixed - 0.09, y1 + 0.08, zA + 0.28, matCurtain);
    addBox(parent, xFixed - 0.13, y0 + 0.02, zB - 0.28, xFixed - 0.09, y1 + 0.08, zB - 0.04, matCurtain);
  }

  function addDoorDetail(parent, x0, z0, x1, z1, h = 2.08, color = 0x8b5e3c) {
    addBox(parent, x0, 0, z0, x1, h, z1, mat(color));
  }

  return {
    inkLines, makeCanvasTex, mat, addOutline, addBox, addGroundRect,
    addHipRoof, addPyramidRoof, addWallX, addWallZ, addWindowDetailZ, addDoorDetail
  };
}
