import * as THREE from 'three';
import { createHelpers } from '../scene-helpers.js';

export function buildLocation() {
  const h = createHelpers();
  const { inkLines, makeCanvasTex, mat, addOutline, addBox, addGroundRect, addHipRoof, addPyramidRoof, addWallX, addWallZ, addWindowDetailZ, addDoorDetail } = h;
  const pjuLampBulbs = [];
  const pjuPointLights = [];

    const texPorchDiamond = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#ebdcc4'; ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#c8b496'; ctx.lineWidth = 3; ctx.strokeRect(0, 0, s, s);
      ctx.strokeStyle = '#b9956b'; ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(s/2, 10); ctx.lineTo(s-10, s/2); ctx.lineTo(s/2, s-10); ctx.lineTo(10, s/2);
      ctx.closePath(); ctx.stroke();
    }, 6, 4);

    const texFloorTiles = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#f6efe2'; ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#ddd2be'; ctx.lineWidth = 2; ctx.strokeRect(0, 0, s, s);
    }, 6, 18);

    const texBathTiles = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#d7e9f0'; ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#adc7d2'; ctx.lineWidth = 2;
      ctx.strokeRect(0, 0, s/2, s/2); ctx.strokeRect(s/2, 0, s/2, s/2);
      ctx.strokeRect(0, s/2, s/2, s/2); ctx.strokeRect(s/2, s/2, s/2, s/2);
    }, 5, 4);

    const texTerracotta = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#d27345'; ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#9a4722'; ctx.lineWidth = 2.5;
      for (let x = 0; x < s; x += 32) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, s); ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(130, 55, 22, 0.55)'; ctx.lineWidth = 2;
      for (let y = 0; y < s; y += 32) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(s, y); ctx.stroke();
      }
    }, 4, 4);

    const texMosqueRoof = makeCanvasTex(128, (ctx, s) => {
      ctx.fillStyle = '#478658'; ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#244f30'; ctx.lineWidth = 2;
      for (let i = 0; i < s; i += 24) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, s); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(s, i); ctx.stroke();
      }
    }, 5, 5);

    // Shared materials
    const mWallCream = mat(0xf1eadb);
    const mWallShade = mat(0xe3dbc9);
    const mFence = mat(0xe6dfd0);
    const mIron = mat(0x2e343e);
    const mRoofTerra = new THREE.MeshLambertMaterial({ map: texTerracotta });
    const mRoofMosque = new THREE.MeshLambertMaterial({ map: texMosqueRoof });
    const mPorchTile = new THREE.MeshLambertMaterial({ map: texPorchDiamond });
    const mFloorTile = new THREE.MeshLambertMaterial({ map: texFloorTiles });
    const mBathTile = new THREE.MeshLambertMaterial({ map: texBathTiles });
    const mGrass = mat(0xb8d493);
    const mConcrete = mat(0xd2d0c8);
    const mRoad = mat(0xb6bac0);
    const mMainRoad = mat(0x70757c);

    // =========================================================================
    // 1. BASE TERRAIN & ROADS (exact from BLUEPRINT_Neighborhood_8Houses.svg)
    // =========================================================================
    const world = new THREE.Group();

    // Surroundings: wild uninhabited green land outside the perimeter
    addGroundRect(world, -35, -25, 80, 80, -0.03, 0xa2be7f);
    addGroundRect(world, -35, -25, 2.0, 80, -0.02, 0x9ab677);
    addGroundRect(world, 45.0, -25, 80, 80, -0.02, 0x9ab677);
    addGroundRect(world, -35, 55.0, 80, 80, -0.02, 0x95b173);
    // Main Road (North Z = -3.75..1.25)
    addGroundRect(world, -25, -3.75, 70, 1.25, 0.0, mMainRoad);
    for (let dx = -22; dx < 68; dx += 3.2) {
      addGroundRect(world, dx, -1.35, dx + 1.6, -1.15, 0.005, 0xf2f0e8);
    }
    // Asphalt driveway connecting Main Road to Main Entrance (X = 14..21, Z = 1.25..3.00)
    addGroundRect(world, 14.0, 1.25, 21.0, 3.00, 0.008, mRoad);

    // Neighborhood boundary footprint (X=2..45, Z=2.85..55)
    addGroundRect(world, 2, 2.85, 45, 55, 0.002, 0xeae5d9);
    // Vertical entrance street (X=14..21, Z=3.00..55) - OPEN TO MAIN ROAD & branches Left/Right at Z=3.00..10!
    addGroundRect(world, 14, 3.00, 21, 55, 0.01, mRoad, true);
    // Horizontal street (X=2..45, Z=34..41)
    addGroundRect(world, 2, 34, 45, 41, 0.011, mRoad, true);
    // Order from lot to road: Rumah/Pagar -> Saluran Air (Got 0.40m) -> Trotoar (1.15m) -> Jalan (3.90m)
    // Road rainwater enters got via curb iron grates + covered under-trotoar pipes + corner bak kontrol.
    const mTrotoar = mat(0xcbc9c2);
    const mCurb = mat(0xb0aea6);
    const mGotWall = mat(0x888b8e);
    const mGotWater = mat(0x465855);
    const mBridge = mat(0xbab8b0);
    const mGrate = mat(0x454d55);
    const mPipeCover = mat(0xb3b1a9);

    function boxNorm(xA, y0, zA, xB, y1, zB, m, opts = {}) {
      addBox(world, Math.min(xA, xB), y0, Math.min(zA, zB), Math.max(xA, xB), y1, Math.max(zA, zB), m, opts);
    }
    function rectNorm(xA, zA, xB, zB, y, m) {
      addGroundRect(world, Math.min(xA, xB), Math.min(zA, zB), Math.max(xA, xB), Math.max(zA, zB), y, m);
    }
    function isSkipped(pos, skipRanges) {
      return skipRanges.some(([s0, s1]) => pos >= s0 - 0.55 && pos <= s1 + 0.55);
    }

    function addSidewalkAndDrainX(x0, x1, lotZ, dirToRoad, skipRanges = []) {
      const d = dirToRoad; // +1 North side (Z increases toward road), -1 South / Main Road side
      rectNorm(x0, lotZ, x1, lotZ + d * 0.40, 0.014, mGotWater);
      boxNorm(x0, 0, lotZ, x1, 0.12, lotZ + d * 0.05, mGotWall);
      boxNorm(x0, 0, lotZ + d * 0.38, x1, 0.12, lotZ + d * 0.44, mGotWall);
      boxNorm(x0, 0, lotZ + d * 0.44, x1, 0.13, lotZ + d * 1.55, mTrotoar);
      boxNorm(x0, 0, lotZ + d * 1.50, x1, 0.14, lotZ + d * 1.56, mCurb);

      for (let x = x0 + 2.4; x <= x1 - 1.8; x += 5.5) {
        if (isSkipped(x, skipRanges)) continue;
        boxNorm(x - 0.24, 0, lotZ + d * 1.46, x + 0.24, 0.144, lotZ + d * 1.58, mGrate);
        boxNorm(x - 0.20, 0, lotZ + d * 1.54, x + 0.20, 0.08, lotZ + d * 1.62, 0x252b31);
        boxNorm(x - 0.24, 0.126, lotZ + d * 0.40, x + 0.24, 0.135, lotZ + d * 1.46, mPipeCover);
      }
    }

    function addSidewalkAndDrainZ(z0, z1, lotX, dirToRoad, skipRanges = []) {
      const d = dirToRoad; // +1 West side (X increases toward road), -1 East side
      rectNorm(lotX, z0, lotX + d * 0.40, z1, 0.014, mGotWater);
      boxNorm(lotX, 0, z0, lotX + d * 0.05, 0.12, z1, mGotWall);
      boxNorm(lotX + d * 0.38, 0, z0, lotX + d * 0.44, 0.12, z1, mGotWall);
      boxNorm(lotX + d * 0.44, 0, z0, lotX + d * 1.55, 0.13, z1, mTrotoar);
      boxNorm(lotX + d * 1.50, 0, z0, lotX + d * 1.56, 0.14, z1, mCurb);

      for (let z = z0 + 2.4; z <= z1 - 1.8; z += 5.5) {
        if (isSkipped(z, skipRanges)) continue;
        boxNorm(lotX + d * 1.46, 0, z - 0.24, lotX + d * 1.58, 0.144, z + 0.24, mGrate);
        boxNorm(lotX + d * 1.54, 0, z - 0.20, lotX + d * 1.62, 0.08, z + 0.20, 0x252b31);
        boxNorm(lotX + d * 0.40, 0.126, z - 0.24, lotX + d * 1.46, 0.135, z + 0.24, mPipeCover);
      }
    }

    function addCornerTrotoar(cx, cz, dx, dz) {
      boxNorm(cx + dx * 0.44, 0, cz + dz * 0.44, cx + dx * 1.55, 0.13, cz + dz * 1.55, mTrotoar);
      boxNorm(cx + dx * 0.44, 0, cz + dz * 1.50, cx + dx * 1.56, 0.14, cz + dz * 1.56, mCurb);
      boxNorm(cx + dx * 1.50, 0, cz + dz * 0.44, cx + dx * 1.56, 0.14, cz + dz * 1.56, mCurb);
      // Pedestrian corner slabs bridging over the perpendicular got channels + bak kontrol iron grate
      boxNorm(cx + dx * 0.44, 0, cz, cx + dx * 1.55, 0.13, cz + dz * 0.44, mBridge);
      boxNorm(cx, 0, cz + dz * 0.44, cx + dx * 0.44, 0.13, cz + dz * 1.55, mBridge);
      boxNorm(cx + dx * 0.04, 0, cz + dz * 0.04, cx + dx * 0.42, 0.132, cz + dz * 0.42, mGrate);
    }

    // Main Road front got + trotoar (Pagar Z=2.80 -> Got 2.40..2.80 -> Trotoar 1.25..2.40 -> Jalan Utama -3.75..1.25)
    addSidewalkAndDrainX(-25, 14.0, 2.80, -1, [[-14.5, -13.5], [1.7, 2.8]]);
    addSidewalkAndDrainX(21.0, 70.0, 2.80, -1, [[20.8, 21.8], [44.2, 45.3], [61.5, 62.5]]);
    addBox(world, 14.0, 0, 2.37, 21.0, 0.09, 2.85, mBridge); // Main Entrance flush culvert bridge

    // Vertical street West & East (Rumah -> Got -> Trotoar -> Jalan)
    addSidewalkAndDrainZ(10.0, 34.0, 14.0, +1, [[12.2, 17.8]]); // West side (Masjid & R2)
    addSidewalkAndDrainZ(41.0, 55.0, 14.0, +1);                // West side (R8 East hook)
    addSidewalkAndDrainZ(10.0, 34.0, 21.0, -1, [[10.0, 10.8]]); // East side (Ruko 1 & R3)
    addSidewalkAndDrainZ(41.0, 55.0, 21.0, -1, [[54.0, 55.0]]); // East side (Taman)
    // Masjid East entrance bridge over got + trotoar
    addBox(world, 13.98, 0, 12.2, 15.58, 0.134, 17.8, mBridge);

    // Horizontal street North & South (Rumah -> Got -> Trotoar -> Jalan)
    const northCarports = [
      [2.05, 4.70], [11.30, 13.95], // R1, R2
      [21.05, 23.70], [30.30, 32.95], [33.05, 35.70], [42.30, 44.95] // R3, R4, R5, R6
    ];
    const southCarports = [
      [2.05, 4.70], [11.30, 13.95] // R7, R8
    ];
    addSidewalkAndDrainX(2.0, 14.0, 34.0, +1, northCarports.slice(0, 2)); // North side (R1 & R2)
    addSidewalkAndDrainX(21.0, 45.0, 34.0, +1, northCarports.slice(2));   // North side (R3..R6)
    addSidewalkAndDrainX(2.0, 14.0, 41.0, -1, [...southCarports, [1.9, 2.9]]); // South side (R7 & R8)
    addSidewalkAndDrainX(21.0, 45.0, 41.0, -1, [[44.0, 45.0]]); // South side (Taman)

    // Flush Concrete Carport Bridges (Plat Cor) spanning got + trotoar at EVERY house gate (R1..R8)
    for (const [cx0, cx1] of northCarports) {
      addBox(world, cx0, 0, 33.98, cx1, 0.134, 35.58, mBridge);
    }
    for (const [cx0, cx1] of southCarports) {
      addBox(world, cx0, 0, 39.42, cx1, 0.134, 41.02, mBridge);
    }

    // 4 Continuous Intersection Corner Trotoar Slabs + Bak Kontrol Grates
    addCornerTrotoar(14.0, 34.0, +1, +1); // NW corner (R2)
    addCornerTrotoar(21.0, 34.0, -1, +1); // NE corner (R3)
    addCornerTrotoar(14.0, 41.0, +1, -1); // SW corner (R8)
    addCornerTrotoar(21.0, 41.0, -1, -1); // SE corner (Taman)

    // Full Continuous Perimeter Wall (Tembok Keliling Perumahan: West, South, East, H=2.3m + pillars)
    addBox(world, 1.84, 0, 2.85, 2.04, 2.3, 55.16, mFence);
    addBox(world, 1.84, 0, 55.0, 45.16, 2.3, 55.20, mFence);
    addBox(world, 44.96, 0, 2.85, 45.16, 2.3, 55.16, mFence);
    for (let pz = 3.2; pz <= 55.0; pz += 6.5) {
      addBox(world, 1.78, 0, pz - 0.14, 2.10, 2.48, pz + 0.14, mWallShade);
      addBox(world, 44.90, 0, pz - 0.14, 45.22, 2.48, pz + 0.14, mWallShade);
    }
    for (let px = 2.0; px <= 45.0; px += 6.8) {
      addBox(world, px - 0.14, 0, 54.94, px + 0.14, 2.48, 55.26, mWallShade);
    }

    // Wire-rope fence separating Masjid & 4 Ruko parking from Main Road trotoar/got (Z=2.85)
    function addFrontFenceSegment(fx0, fx1) {
      for (const wy of [0.45, 0.85]) {
        addBox(world, fx0, wy - 0.012, 2.84, fx1, wy + 0.012, 2.86, mIron, { outline: false });
      }
      for (let px = fx0; px <= fx1 + 0.01; px += 3.0) {
        addBox(world, px - 0.03, 0, 2.82, px + 0.03, 0.95, 2.88, mIron);
      }
    }
    addFrontFenceSegment(2.0, 14.0);
    addFrontFenceSegment(21.0, 45.0);

    // Main Entrance gate pillars (X=14.0 & X=21.0)
    addBox(world, 13.78, 0, 2.70, 14.12, 2.15, 3.10, mWallCream);
    addBox(world, 20.88, 0, 2.70, 21.22, 2.15, 3.10, mWallCream);

    // =========================================================================
    // 2. MASJID KOMPLEK (NW: X=2..14, Z=10..20, Parking Z=2.85..8.00, Trotoar 2m Z=8..10)
    // =========================================================================
    addGroundRect(world, 2, 2.85, 14, 10, 0.015, 0xd4dde3);
    addBox(world, 2.0, 0, 8.00, 14.0, 0.08, 10.0, 0xdedad0); // Masjid front sidewalk (2.0 m)
    for (let px = 4.4; px <= 11.6; px += 2.4) {
      addGroundRect(world, px - 0.05, 3.2, px + 0.05, 7.85, 0.02, 0xffffff);
    }
    addGroundRect(world, 2, 10, 14, 20, 0.015, mGrass);
    // Low mosque courtyard fence (0.55m) with wide gates (North X=4.6..9.6, East Z=12.2..17.8)
    addBox(world, 2, 0, 10, 4.6, 0.55, 10.16, mFence);
    addBox(world, 9.6, 0, 10, 14.0, 0.55, 10.16, mFence);
    addBox(world, 2, 0, 10, 2.16, 0.55, 20, mFence);
    addBox(world, 13.84, 0, 10, 14.0, 0.55, 12.2, mFence);
    addBox(world, 13.84, 0, 17.8, 14.0, 0.55, 20, mFence);
    // Gate pillars flanking the enlarged North & East gates
    for (const [gx, gz] of [[4.55, 10.08], [9.65, 10.08], [13.92, 12.15], [13.92, 17.85]]) {
      addBox(world, gx - 0.13, 0, gz - 0.13, gx + 0.13, 1.45, gz + 0.13, mWallCream);
    }
    // North & East tiled verandas matching wide gates
    addGroundRect(world, 4.6, 10.0, 9.6, 11.2, 0.04, 0xe8e2d2);
    addGroundRect(world, 11.2, 12.2, 14.0, 17.8, 0.04, 0xe8e2d2);

    // Mosque raised floor plinth (leveling +0.24m) & 1 step (anak tangga) at North & East entrances
    addBox(world, 2.85, 0, 10.55, 11.65, 0.24, 19.15, 0xe5dfd1);
    addBox(world, 5.4, 0, 10.18, 8.8, 0.12, 10.55, 0xd8d1c2);   // North step
    addBox(world, 11.65, 0, 13.3, 12.05, 0.12, 16.7, 0xd8d1c2); // East step

    const mosqueGrp = new THREE.Group();
    mosqueGrp.position.y = 0.24;
    world.add(mosqueGrp);

    // Mosque interior floor + minimal cream wall framing + large glass panels & glass doors
    addGroundRect(mosqueGrp, 3.0, 11.0, 11.2, 19.0, 0.008, 0xf2ece0);
    const mMosqueGlass = new THREE.MeshLambertMaterial({ color: 0xd8effa, transparent: true, opacity: 0.40 });
    function addMosqueGlassX(zFixed, xA, xB, y0, y1, isDoor = false) {
      addBox(mosqueGrp, xA, y0, zFixed - 0.02, xB, y1, zFixed + 0.02, mMosqueGlass, { cast: false, outline: false });
      addBox(mosqueGrp, xA, y0, zFixed - 0.04, xB, y0 + 0.05, zFixed + 0.04, mIron);
      addBox(mosqueGrp, xA, y1 - 0.05, zFixed - 0.04, xB, y1, zFixed + 0.04, mIron);
      addBox(mosqueGrp, xA, y0, zFixed - 0.04, xA + 0.05, y1, zFixed + 0.04, mIron);
      addBox(mosqueGrp, xB - 0.05, y0, zFixed - 0.04, xB, y1, zFixed + 0.04, mIron);
      if (isDoor) {
        const xm = (xA + xB) / 2;
        addBox(mosqueGrp, xm - 0.03, y0, zFixed - 0.04, xm + 0.03, y1, zFixed + 0.04, mIron);
        addBox(mosqueGrp, xm - 0.12, 1.0, zFixed - 0.07, xm - 0.08, 1.35, zFixed + 0.07, 0xd9be6c);
        addBox(mosqueGrp, xm + 0.08, 1.0, zFixed - 0.07, xm + 0.12, 1.35, zFixed + 0.07, 0xd9be6c);
      }
    }
    function addMosqueGlassZ(xFixed, zA, zB, y0, y1, isDoor = false) {
      addBox(mosqueGrp, xFixed - 0.02, y0, zA, xFixed + 0.02, y1, zB, mMosqueGlass, { cast: false, outline: false });
      addBox(mosqueGrp, xFixed - 0.04, y0, zA, xFixed + 0.04, y0 + 0.05, zB, mIron);
      addBox(mosqueGrp, xFixed - 0.04, y1 - 0.05, zA, xFixed + 0.04, y1, zB, mIron);
      addBox(mosqueGrp, xFixed - 0.04, y0, zA, xFixed + 0.04, y1, zA + 0.05, mIron);
      addBox(mosqueGrp, xFixed - 0.04, y0, zB - 0.05, xFixed + 0.04, y1, zB, mIron);
      if (isDoor) {
        const zm = (zA + zB) / 2;
        addBox(mosqueGrp, xFixed - 0.04, y0, zm - 0.03, xFixed + 0.04, y1, zm + 0.03, mIron);
        addBox(mosqueGrp, xFixed - 0.07, 1.0, zm - 0.12, xFixed + 0.07, 1.35, zm - 0.08, 0xd9be6c);
        addBox(mosqueGrp, xFixed - 0.07, 1.0, zm + 0.08, xFixed + 0.07, 1.35, zm + 0.12, 0xd9be6c);
      }
    }

    // North wall (Z=11.0): wide glass door + large flanking glass windows
    addWallX(mosqueGrp, 3.0, 11.2, 11.0, 0.16, 3.6, mWallCream, [
      { a: 3.4, b: 5.5, y0: 0.45, y1: 3.10 },
      { a: 5.8, b: 8.4, y0: 0.00, y1: 2.65 },
      { a: 8.7, b: 10.8, y0: 0.45, y1: 3.10 },
    ]);
    addMosqueGlassX(11.0, 3.4, 5.5, 0.45, 3.10);
    addMosqueGlassX(11.0, 5.8, 8.4, 0.00, 2.65, true);
    addMosqueGlassX(11.0, 8.7, 10.8, 0.45, 3.10);

    // East wall (X=11.2): wide glass door + large flanking glass windows
    addWallZ(mosqueGrp, 11.0, 19.0, 11.2, 0.16, 3.6, mWallCream, [
      { a: 11.4, b: 13.4, y0: 0.45, y1: 3.10 },
      { a: 13.7, b: 16.3, y0: 0.00, y1: 2.65 },
      { a: 16.6, b: 18.6, y0: 0.45, y1: 3.10 },
    ]);
    addMosqueGlassZ(11.2, 11.4, 13.4, 0.45, 3.10);
    addMosqueGlassZ(11.2, 13.7, 16.3, 0.00, 2.65, true);
    addMosqueGlassZ(11.2, 16.6, 18.6, 0.45, 3.10);

    // South wall (Z=19.0): two wide glass panels
    addWallX(mosqueGrp, 3.0, 11.2, 19.0, 0.16, 3.6, mWallCream, [
      { a: 3.5, b: 6.6, y0: 0.45, y1: 3.10 },
      { a: 7.6, b: 10.7, y0: 0.45, y1: 3.10 },
    ]);
    addMosqueGlassX(19.0, 3.5, 6.6, 0.45, 3.10);
    addMosqueGlassX(19.0, 7.6, 10.7, 0.45, 3.10);

    // West Qibla wall (X=3.0): solid mihrab center flanked by tall glass panels
    addWallZ(mosqueGrp, 11.0, 19.0, 3.0, 0.16, 3.6, mWallCream, [
      { a: 11.4, b: 13.6, y0: 0.45, y1: 3.10 },
      { a: 16.4, b: 18.6, y0: 0.45, y1: 3.10 },
    ]);
    addMosqueGlassZ(3.0, 11.4, 13.6, 0.45, 3.10);
    addMosqueGlassZ(3.0, 16.4, 18.6, 0.45, 3.10);
    // Interior prayer carpets (shaf) & wooden mimbar visible through glass walls
    for (const sx of [4.1, 5.6, 7.1, 8.6]) {
      addGroundRect(mosqueGrp, sx, 11.6, sx + 1.15, 18.4, 0.015, 0x3b7d52);
    }
    addBox(mosqueGrp, 3.15, 0.01, 14.4, 3.85, 0.85, 15.6, 0x7a4f2e); // mimbar
    addBox(mosqueGrp, 11.25, 0.01, 12.6, 11.58, 0.72, 13.5, 0x8b5e3c); // rak sandal timur
    addBox(mosqueGrp, 11.25, 0.01, 16.5, 11.55, 0.58, 16.8, 0xc9a354); // kotak amal

    // Two-tiered green pyramidal roof + finial
    addPyramidRoof(mosqueGrp, 2.5, 10.5, 11.7, 19.5, 3.6, 5.7, mRoofMosque);
    addPyramidRoof(mosqueGrp, 4.8, 12.8, 9.4, 17.2, 5.5, 7.5, mRoofMosque);
    addBox(mosqueGrp, 7.02, 7.45, 14.92, 7.18, 8.05, 15.08, 0xd9be6c);

    // Tempat Wudhu & WC Masjid (SE corner of courtyard: X=11.4..13.8, Z=18.0..19.85)
    addGroundRect(world, 11.4, 18.0, 13.8, 19.85, 0.04, mBathTile);
    // WC cubicle (X=12.6..13.8, Z=18.0..19.85, H=2.45m, door facing North)
    addWallX(world, 12.6, 13.8, 18.0, 0.12, 2.45, mWallCream, [{ a: 12.85, b: 13.55, y0: 0, y1: 2.0 }]);
    addDoorDetail(world, 12.85, 17.96, 13.55, 18.04, 2.0, 0x7b5638);
    addWallZ(world, 18.0, 19.85, 12.6, 0.12, 2.45, mWallCream);
    addWallZ(world, 18.0, 19.85, 13.8, 0.12, 2.45, mWallCream);
    addWallX(world, 12.6, 13.8, 19.85, 0.12, 2.45, mWallCream);
    addBox(world, 12.5, 2.45, 17.9, 13.85, 2.60, 19.9, mWallShade); // WC roof slab
    // Tempat Wudhu (X=11.4..12.6, Z=18.0..19.85): low keran wall + 3 faucets + canopy
    addBox(world, 11.4, 0, 19.45, 12.6, 0.95, 19.85, mWallShade);
    for (const wx of [11.65, 12.0, 12.35]) {
      addBox(world, wx - 0.03, 0.62, 19.30, wx + 0.03, 0.68, 19.45, mIron); // faucet
    }
    addBox(world, 11.4, 0, 18.0, 11.5, 2.35, 18.1, mIron); // corner post
    addBox(world, 11.35, 2.35, 17.95, 12.6, 2.48, 19.9, mWallShade); // wudhu canopy

    // =========================================================================
    // 3. 4 RUKO MINI (NE: X=21..45, Z=10..20, Parking Z=2.85..8.00, Trotoar 2m Z=8..10)
    // =========================================================================
    addGroundRect(world, 21, 2.85, 45, 10, 0.015, 0xd4dde3);
    addBox(world, 21.0, 0, 8.00, 45.0, 0.08, 10.0, 0xdedad0); // Ruko front sidewalk (2.0 m)
    for (let px = 23.4; px <= 42.6; px += 2.4) {
      addGroundRect(world, px - 0.05, 3.2, px + 0.05, 7.85, 0.02, 0xffffff);
    }
    for (let i = 0; i < 4; i++) {
      const rx0 = 21 + i * 6, rx1 = rx0 + 6;
      // 2-story ruko main structure
      addBox(world, rx0 + 0.05, 0, 10.0, rx1 - 0.05, 6.8, 20.0, 0xe7e1d4);
      addBox(world, rx0, 6.8, 9.9, rx1, 7.15, 20.1, 0xc5bfb3); // parapet
      // Awning on North front (Z=10)
      addBox(world, rx0 + 0.25, 3.0, 9.0, rx1 - 0.25, 3.32, 10.0, i === 1 ? 0x6f93ad : (i === 0 ? 0xba6f53 : 0x8f969e));
      // Blank signboard above awning
      addBox(world, rx0 + 0.4, 3.45, 9.88, rx1 - 0.4, 4.35, 10.0, 0xfaf8f2);
      // 2nd floor windows
      addBox(world, rx0 + 0.9, 4.7, 9.92, rx0 + 2.4, 6.0, 10.02, 0x9ab0bf);
      addBox(world, rx0 + 3.6, 4.7, 9.92, rx0 + 5.1, 6.0, 10.02, 0x9ab0bf);

      if (i <= 1) {
        // Ruko 1 (Swalayan) & Ruko 2 (ATK Moe): open glass storefront on North face
        addBox(world, rx0 + 0.4, 0, 9.92, rx1 - 0.4, 2.85, 10.02, 0xbbe0ef);
        if (i === 1) {
          // ATK Moe visible interior hint (front sign frame + counter silhouette outside glass)
          addBox(world, rx0 + 1.0, 0.1, 9.65, rx1 - 1.0, 0.25, 9.92, 0x8e6442);
        }
      } else {
        // Ruko 3 & 4: closed gray rolling doors
        addBox(world, rx0 + 0.4, 0, 9.92, rx1 - 0.4, 2.85, 10.02, 0x9ea4ab);
      }
    }

    // =========================================================================
    // 4. STANDARD KOPEL-MIRROR HOUSES (R1..R7) & SLIDING GATE HELPER
    // =========================================================================
    function addSlidingGate(parent, x0, x1, zFixed, railX0, railX1, h = 1.08) {
      // Bottom floor track extending behind the front wall for sliding travel
      addBox(parent, railX0, 0.00, zFixed - 0.03, railX1, 0.035, zFixed + 0.03, mIron, { outline: false });
      addBox(parent, x0, h - 0.05, zFixed - 0.025, x1, h, zFixed + 0.025, mIron);
      addBox(parent, x0, 0.05, zFixed - 0.025, x1, 0.10, zFixed + 0.025, mIron);
      addBox(parent, x0, 0.05, zFixed - 0.025, x0 + 0.04, h, zFixed + 0.025, mIron);
      addBox(parent, x1 - 0.04, 0.05, zFixed - 0.025, x1, h, zFixed + 0.025, mIron);
      for (let bx = x0 + 0.20; bx < x1 - 0.08; bx += 0.21) {
        addBox(parent, bx, 0.10, zFixed - 0.015, bx + 0.03, h - 0.05, zFixed + 0.015, mIron, { outline: false });
      }
    }

    function addStandardHouse(hx0, hz0, facesSouth, carportEast, hookSide = null) {
      addGroundRect(world, hx0, hz0, hx0 + 6, hz0 + 14, 0.012, mConcrete);
      if (facesSouth) {
        if (carportEast) {
          // Lorong West (0.75m) + Taman Depan SW
          addGroundRect(world, hx0, hz0, hx0 + 0.75, hz0 + 14, 0.02, mGrass);
          addGroundRect(world, hx0 + 0.75, hz0 + 12, hx0 + 3.3, hz0 + 14, 0.02, mGrass);
          addGroundRect(world, hx0 + 0.75, hz0 + 11, hx0 + 3.3, hz0 + 12, 0.025, mPorchTile);
          addGroundRect(world, hx0 + 3.3, hz0 + 9, hx0 + 6.0, hz0 + 14, 0.025, mConcrete);
          addBox(world, hx0 + 0.75, 0, hz0 + 0.15, hx0 + 3.3, 2.95, hz0 + 11.0, mWallCream);
          addBox(world, hx0 + 3.3, 0, hz0 + 0.15, hx0 + 6.0, 2.95, hz0 + 9.0, mWallCream);
          addBox(world, hx0 + 3.3, 2.80, hz0 + 9.0, hx0 + 6.0, 2.95, hz0 + 10.4, mWallShade); // porch soffit
          addDoorDetail(world, hx0 + 3.85, hz0 + 8.95, hx0 + 4.70, hz0 + 9.05, 2.1);
          addBox(world, hx0 + 1.25, 0.95, hz0 + 10.95, hx0 + 2.55, 2.1, hz0 + 11.05, 0x87a5b8);
          addHipRoof(world, hx0 + 0.50, hz0 - 0.05, hx0 + 6.15, hz0 + 11.20, 2.95, 5.15, mRoofTerra);
          // Front low fence (0.85m) & sliding iron gate (1.08m) at Z = hz0+14
          addBox(world, hx0, 0, hz0 + 13.85, hx0 + 3.3, 0.85, hz0 + 14.0, mFence);
          addSlidingGate(world, hx0 + 3.34, hx0 + 5.88, hz0 + 13.80, hx0 + 0.2, hx0 + 5.95, 1.08);
          addBox(world, hx0 + 5.9, 0, hz0 + 9.0, hx0 + 6.0, 0.85, hz0 + 14.0, mFence);
        } else {
          // Carport West (hx0..hx0+2.7), Lorong East (hx0+5.25..hx0+6)
          addGroundRect(world, hx0 + 5.25, hz0, hx0 + 6.0, hz0 + 14, 0.02, mGrass);
          addGroundRect(world, hx0 + 2.7, hz0 + 12, hx0 + 5.25, hz0 + 14, 0.02, mGrass);
          addGroundRect(world, hx0 + 2.7, hz0 + 11, hx0 + 5.25, hz0 + 12, 0.025, mPorchTile);
          addGroundRect(world, hx0, hz0 + 9, hx0 + 2.7, hz0 + 14, 0.025, mConcrete);
          addBox(world, hx0 + 2.7, 0, hz0 + 0.15, hx0 + 5.25, 2.95, hz0 + 11.0, mWallCream);
          addBox(world, hx0, 0, hz0 + 0.15, hx0 + 2.7, 2.95, hz0 + 9.0, mWallCream);
          addBox(world, hx0, 2.80, hz0 + 9.0, hx0 + 2.7, 2.95, hz0 + 10.4, mWallShade);
          addDoorDetail(world, hx0 + 1.3, hz0 + 8.95, hx0 + 2.15, hz0 + 9.05, 2.1);
          addBox(world, hx0 + 3.45, 0.95, hz0 + 10.95, hx0 + 4.75, 2.1, hz0 + 11.05, 0x87a5b8);
          addHipRoof(world, hx0 - 0.15, hz0 - 0.05, hx0 + 5.50, hz0 + 11.20, 2.95, 5.15, mRoofTerra);
          addBox(world, hx0 + 2.7, 0, hz0 + 13.85, hx0 + 6.0, 0.85, hz0 + 14.0, mFence);
          addSlidingGate(world, hx0 + 0.10, hx0 + 2.66, hz0 + 13.80, hx0 + 0.05, hx0 + 5.8, 1.08);
          addBox(world, hx0, 0, hz0 + 9.0, hx0 + 0.1, 0.85, hz0 + 14.0, mFence);
        }
        if (hookSide === 'east' || hookSide === 'west') {
          const sx = hookSide === 'east' ? hx0 + 6.0 : hx0;
          for (const [za, zb] of [[0.80, 2.20], [3.80, 5.20], [6.80, 8.20]]) {
            addBox(world, sx - 0.05, 0.95, hz0 + za, sx + 0.05, 2.15, hz0 + zb, 0x87a5b8);
          }
        }
      } else {
        // Faces North (R7: carport West, lorong East)
        addGroundRect(world, hx0 + 5.25, hz0, hx0 + 6.0, hz0 + 14, 0.02, mGrass);
        addGroundRect(world, hx0 + 2.7, hz0, hx0 + 5.25, hz0 + 2.0, 0.02, mGrass);
        addGroundRect(world, hx0 + 2.7, hz0 + 2.0, hx0 + 5.25, hz0 + 3.0, 0.025, mPorchTile);
        addGroundRect(world, hx0, hz0, hx0 + 2.7, hz0 + 5.0, 0.025, mConcrete);
        addBox(world, hx0 + 2.7, 0, hz0 + 3.0, hx0 + 5.25, 2.95, hz0 + 13.85, mWallCream);
        addBox(world, hx0, 0, hz0 + 5.0, hx0 + 2.7, 2.95, hz0 + 13.85, mWallCream);
        addBox(world, hx0, 2.80, hz0 + 3.6, hx0 + 2.7, 2.95, hz0 + 5.0, mWallShade);
        addDoorDetail(world, hx0 + 1.3, hz0 + 4.95, hx0 + 2.15, hz0 + 5.05, 2.1);
        addBox(world, hx0 + 3.45, 0.95, hz0 + 2.95, hx0 + 4.75, 2.1, hz0 + 3.05, 0x87a5b8);
        addHipRoof(world, hx0 - 0.15, hz0 + 2.80, hx0 + 5.50, hz0 + 14.05, 2.95, 5.15, mRoofTerra);
        addBox(world, hx0 + 2.7, 0, hz0, hx0 + 6.0, 0.85, hz0 + 0.15, mFence);
        addSlidingGate(world, hx0 + 0.10, hx0 + 2.66, hz0 + 0.20, hx0 + 0.05, hx0 + 5.8, 1.08);
      }
    }

    addStandardHouse(2, 20, true, false);          // R1
    addStandardHouse(8, 20, true, true, 'east');   // R2 (hook East, directly across from R8!)
    addStandardHouse(21, 20, true, false, 'west'); // R3 (hook West)
    addStandardHouse(27, 20, true, true);  // R4
    addStandardHouse(33, 20, true, false); // R5
    addStandardHouse(39, 20, true, true);  // R6
    addStandardHouse(2, 41, false, false); // R7

    // Dividing Party Walls between ALL adjacent houses + Rear Boundary at Z=20
    function addPartyWall(px, zStart, zEnd, hTall, hLow, tallFirst) {
      if (tallFirst) {
        addBox(world, px - 0.07, 0, zStart, px + 0.07, hTall, zEnd - 3.0, mFence);
        addBox(world, px - 0.07, 0, zEnd - 3.0, px + 0.07, hLow, zEnd, mFence);
      } else {
        addBox(world, px - 0.07, 0, zStart, px + 0.07, hLow, zStart + 3.0, mFence);
        addBox(world, px - 0.07, 0, zStart + 3.0, px + 0.07, hTall, zEnd, mFence);
      }
    }
    addPartyWall(8.0, 20.0, 34.0, 2.1, 1.35, true);   // R1 | R2
    addPartyWall(27.0, 20.0, 34.0, 2.1, 1.35, true);  // R3 | R4
    addPartyWall(33.0, 20.0, 34.0, 2.1, 1.35, true);  // R4 | R5
    addPartyWall(39.0, 20.0, 34.0, 2.1, 1.35, true);  // R5 | R6
    addPartyWall(8.0, 41.0, 55.0, 2.1, 1.35, false);  // R7 | R8
    // Rear walls behind Masjid/Ruko separating from R1-R6 (Z=20)
    addBox(world, 2.0, 0, 19.93, 14.0, 2.1, 20.07, mFence);
    addBox(world, 21.0, 0, 19.93, 45.0, 2.1, 20.07, mFence);

    // =========================================================================
    // 5. RUMAH 8 — FULL INTERIOR + EXTERIOR (X=8..14, Z=39..53, Hook East!)
    // Exact coordinates from BLUEPRINT_House8_6x14.svg
    // =========================================================================
    const r8 = new THREE.Group();
    world.add(r8);
    const rx = 8.0, rz = 41.0; // local mx = 0..6, mz = 0..14

    // Exterior grounds of Rumah 8
    addGroundRect(r8, rx + 0.0, rz + 0.0, rx + 3.3, rz + 2.0, 0.02, mGrass); // Taman Depan
    addGroundRect(r8, rx + 0.0, rz + 2.0, rx + 0.75, rz + 14.0, 0.02, mGrass); // Lorong Samping (0.75 m)
    // Stepping stones in Taman Depan & Lorong Samping
    for (let sz = 2.6; sz <= 13.4; sz += 1.1) {
      addBox(r8, rx + 0.22, 0.01, rz + sz, rx + 0.56, 0.05, rz + sz + 0.35, 0xc3b59b);
    }
    addGroundRect(r8, rx + 0.75, rz + 2.0, rx + 3.3, rz + 3.0, 0.025, mPorchTile); // Teras Kamar Ortu
    addGroundRect(r8, rx + 3.3, rz + 0.0, rx + 6.0, rz + 3.6, 0.025, mConcrete);   // Parkir / Carport
    addGroundRect(r8, rx + 3.3, rz + 3.6, rx + 6.0, rz + 5.0, 0.028, mPorchTile);  // Teras Pintu

    // Interior floors of Rumah 8
    addGroundRect(r8, rx + 0.75, rz + 3.0, rx + 3.3, rz + 9.5, 0.04, mFloorTile);  // Kamar Ortu + Caca
    addGroundRect(r8, rx + 0.75, rz + 9.5, rx + 3.3, rz + 11.5, 0.04, mBathTile);  // KM / WC
    addGroundRect(r8, rx + 0.75, rz + 11.5, rx + 3.3, rz + 14.0, 0.04, 0xe4e2dc);  // Area Cuci
    addGroundRect(r8, rx + 3.3, rz + 5.0, rx + 6.0, rz + 14.0, 0.04, mFloorTile);  // Ruang Tamu + Keluarga + Dapur

    // Front low fence (0.85m) + Black Iron Sliding Gate (1.08m) + Hook East Low Fence (0.85m)
    addBox(r8, rx + 0.0, 0, rz + 0.0, rx + 3.3, 0.85, rz + 0.14, mFence); // Front low wall NW
    addBox(r8, rx + 3.22, 0, rz + 0.0, rx + 3.36, 1.20, rz + 0.20, mFence); // Gate pillar W
    addBox(r8, rx + 5.86, 0, rz + 0.0, rx + 6.00, 1.20, rz + 0.20, mFence); // Gate pillar E
    addSlidingGate(r8, rx + 3.36, rx + 5.86, rz + 0.18, rx + 0.2, rx + 5.90, 1.08);
    // East low hook wall bordering vertical street (mx = 6.0, mz = 0..5.0, height 0.85 m)
    addBox(r8, rx + 5.90, 0, rz + 0.2, rx + 6.02, 0.85, rz + 5.0, mFence);
    // Porch roof support pillar at NE corner of Teras Pintu
    addBox(r8, rx + 5.84, 0, rz + 3.58, rx + 6.02, 3.05, rz + 3.76, mWallCream);

    // WALLS OF RUMAH 8 (H = 3.05 m, T = 0.14 m)
    const H8 = 3.05;
    // West wall of building (mx = 0.75, mz = 3.0..14.0) with windows & Area Cuci corner door
    addWallZ(r8, rz + 3.0, rz + 14.0, rx + 0.75, 0.14, H8, mWallCream, [
      { a: rz + 3.8, b: rz + 5.2, y0: 0.95, y1: 2.15 },   // Kamar Ortu W window
      { a: rz + 7.3, b: rz + 8.7, y0: 0.95, y1: 2.15 },   // Kamar Caca W window
      { a: rz + 10.05, b: rz + 10.95, y0: 1.55, y1: 2.25 }, // KM/WC high window
      { a: rz + 13.15, b: rz + 13.90, y0: 0.0, y1: 2.08 },  // Area Cuci corner door!
    ]);
    addBox(r8, rx + 0.72, 0.95, rz + 3.8, rx + 0.78, 2.15, rz + 5.2, 0x8fb0c4);
    addBox(r8, rx + 0.72, 0.95, rz + 7.3, rx + 0.78, 2.15, rz + 8.7, 0x8fb0c4);
    addBox(r8, rx + 0.72, 1.55, rz + 10.05, rx + 0.78, 2.25, rz + 10.95, 0x9ab5c4);
    addDoorDetail(r8, rx + 0.71, rz + 13.15, rx + 0.79, rz + 13.90, 2.08, 0x8c5e3a);
    // North wall of Kamar Ortu (mz = 3.0, mx = 0.75..3.3) with window
    addWallX(r8, rx + 0.75, rx + 3.3, rz + 3.0, 0.14, H8, mWallCream, [
      { a: rx + 1.25, b: rx + 2.55, y0: 0.95, y1: 2.15 }
    ]);
    addBox(r8, rx + 1.25, 0.95, rz + 2.98, rx + 2.55, 2.15, rz + 3.04, 0x8fb0c4);

    // Center divider wall (mx = 3.3, mz = 3.0..11.5):
    // NOTE: mz = 3.0..5.0 is SOLID blank side wall of Kamar Ortu along Carport & Teras Pintu (NO DOOR!)
    // mz = 5.0..11.5 has doors to Kamar Ortu, Kamar Caca, KM/WC
    // mz = 11.5..14.0 is OPEN between Area Cuci & Dapur!
    addWallZ(r8, rz + 3.0, rz + 11.5, rx + 3.3, 0.14, H8, mWallCream, [
      { a: rz + 5.55, b: rz + 6.35, y0: 0.0, y1: 2.08 },  // Door Kamar Ortu
      { a: rz + 8.60, b: rz + 9.40, y0: 0.0, y1: 2.08 },  // Door Kamar Caca
      { a: rz + 9.75, b: rz + 10.45, y0: 0.0, y1: 2.08 }, // Door KM/WC
    ]);
    // Recessed closed door leaves on interior West wall (facing Ruang Keluarga)
    addDoorDetail(r8, rx + 3.26, rz + 5.55, rx + 3.34, rz + 6.35, 2.08, 0x8c5e3a);
    addDoorDetail(r8, rx + 3.26, rz + 8.60, rx + 3.34, rz + 9.40, 2.08, 0x8c5e3a);
    addDoorDetail(r8, rx + 3.26, rz + 9.75, rx + 3.34, rz + 10.45, 2.08, 0x9aa9b2);

    // Front wall of Ruang Tamu at Teras Pintu (mz = 5.0, mx = 3.3..6.0) with FRONT DOOR opening!
    addWallX(r8, rx + 3.3, rx + 6.0, rz + 5.0, 0.14, H8, mWallCream, [
      { a: rx + 3.85, b: rx + 4.70, y0: 0.0, y1: 2.10 }
    ]);
    // Open front door leaf swung inward into Ruang Tamu so entry stays passable!
    addDoorDetail(r8, rx + 3.83, rz + 5.05, rx + 3.90, rz + 5.85, 2.08, 0x7b4f2f);

    // East exterior wall of Ruang Tamu + Keluarga + Dapur (mx = 6.0, mz = 5.0..14.0): 3 standardized 1.40m windows!
    addWallZ(r8, rz + 5.0, rz + 14.0, rx + 6.0, 0.14, H8, mWallCream, [
      { a: rz + 5.80, b: rz + 7.20, y0: 0.95, y1: 2.15 },  // East Window 1 (Ruang Tamu)
      { a: rz + 8.80, b: rz + 10.20, y0: 0.95, y1: 2.15 }, // East Window 2 (Ruang Tengah / Desk Kaka)
      { a: rz + 11.80, b: rz + 13.20, y0: 0.95, y1: 2.15 } // East Window 3 (Dapur)
    ]);
    addWindowDetailZ(r8, rx + 6.0, rz + 5.80, rz + 7.20, 0.95, 2.15);
    addWindowDetailZ(r8, rx + 6.0, rz + 8.80, rz + 10.20, 0.95, 2.15);
    addWindowDetailZ(r8, rx + 6.0, rz + 11.80, rz + 13.20, 0.95, 2.15);

    // Cross interior walls (Kamar Ortu/Caca at mz=6.5, Caca/KM at mz=9.5, KM/Cuci at mz=11.5)
    addWallX(r8, rx + 0.75, rx + 3.3, rz + 6.5, 0.12, H8, mWallCream);
    addWallX(r8, rx + 0.75, rx + 3.3, rz + 9.5, 0.12, H8, mWallCream);
    addWallX(r8, rx + 0.75, rx + 3.3, rz + 11.5, 0.12, H8, mWallCream);
    // Back South wall of House 8 (mz = 14.0, mx = 0.75..6.0)
    addWallX(r8, rx + 0.75, rx + 6.0, rz + 14.0, 0.14, H8, mWallCream);

    // RUMAH 8 PROPS & FURNITURE (100% realistic Indonesian details)
    // 1. Teras Pintu & Carport props (NO study desk/laptop here!)
    // kWh meter box on solid left wall
    addBox(r8, rx + 3.37, 1.55, rz + 4.45, rx + 3.48, 1.85, rz + 4.68, 0xcad0d6);
    // Small plastic sandal rack + doormat against left solid wall
    addBox(r8, rx + 3.38, 0.04, rz + 4.25, rx + 3.72, 0.55, rz + 4.85, 0x7398ad);
    addBox(r8, rx + 3.90, 0.03, rz + 4.55, rx + 4.60, 0.05, rz + 4.92, 0x9b7952); // keset
    // Two simple rattan porch chairs tucked neatly against left solid wall
    for (const cz of [3.75, 4.08]) {
      addBox(r8, rx + 3.38, 0.03, rz + cz, rx + 3.85, 0.42, rz + cz + 0.28, 0xb88b58);
      addBox(r8, rx + 3.38, 0.42, rz + cz, rx + 3.46, 0.82, rz + cz + 0.28, 0xb88b58);
    }
    // Stylized dark commuter bebek motorcycle parked in Carport (mx=4.9, mz=1.1..2.6, facing gate)
    const moto = new THREE.Group();
    addBox(moto, -0.18, 0.35, -0.68, 0.18, 0.85, 0.65, 0x2a3342); // body
    addBox(moto, -0.10, 0.85, -0.60, 0.10, 1.12, -0.45, 0x3b4454); // handlebar stem
    addBox(moto, -0.35, 1.06, -0.58, 0.35, 1.12, -0.50, 0x22262e); // handlebars
    addBox(moto, -0.08, 0.0, -0.78, 0.08, 0.50, -0.32, 0x1e2228);  // front wheel
    addBox(moto, -0.08, 0.0, 0.32, 0.08, 0.50, 0.78, 0x1e2228);   // rear wheel
    addBox(moto, -0.12, 0.45, 0.76, 0.12, 0.62, 0.80, 0x191c22);  // blank rear license plate!
    moto.position.set(rx + 4.95, 0.03, rz + 1.85);
    moto.rotation.y = 0.08;
    r8.add(moto);

    // 2. Ruang Tamu + Keluarga LOS furniture (warm, lived-in 2012 Indonesian home)
    // Wooden guest sofa with seat cushions + throw pillows against West wall
    addBox(r8, rx + 3.42, 0.04, rz + 6.6, rx + 4.10, 0.36, rz + 8.1, 0x8b5e3c);
    addBox(r8, rx + 3.42, 0.36, rz + 6.6, rx + 3.56, 0.86, rz + 8.1, 0x7a5032);
    addBox(r8, rx + 3.56, 0.36, rz + 6.64, rx + 4.08, 0.45, rz + 8.06, 0xd8c8a8); // seat cushion
    addBox(r8, rx + 3.58, 0.45, rz + 6.72, rx + 3.74, 0.72, rz + 7.05, 0xc26d4e); // terracotta pillow
    addBox(r8, rx + 3.58, 0.45, rz + 7.65, rx + 3.74, 0.72, rz + 7.98, 0x6f8f72); // sage pillow
    // Woven rug + coffee table with snack jar & teacups
    addGroundRect(r8, rx + 4.14, rz + 6.55, rx + 5.16, rz + 8.10, 0.045, 0xd9cbb4);
    addBox(r8, rx + 4.35, 0.045, rz + 6.85, rx + 4.85, 0.42, rz + 7.80, 0x8d613b);
    addBox(r8, rx + 4.52, 0.42, rz + 7.22, rx + 4.66, 0.56, rz + 7.36, 0xe8b878);  // toples kue
    addBox(r8, rx + 4.44, 0.42, rz + 7.46, rx + 4.54, 0.50, rz + 7.56, 0xf4f0e6);  // gelas teh
    // Wall clock & small framed family photo above sofa on West wall
    addBox(r8, rx + 3.37, 1.85, rz + 7.20, rx + 3.41, 2.15, rz + 7.50, 0x3b4454);  // jam dinding
    addBox(r8, rx + 3.37, 1.38, rz + 6.82, rx + 3.40, 1.66, rz + 7.12, 0x7c5334);  // bingkai foto
    // Low TV credenza + 2012 TV + small potted plant under East Window 1
    addBox(r8, rx + 5.45, 0.04, rz + 5.90, rx + 5.90, 0.50, rz + 7.10, 0x7e5534);
    addBox(r8, rx + 5.65, 0.50, rz + 6.12, rx + 5.75, 0.92, rz + 6.88, 0x252a32);
    addBox(r8, rx + 5.52, 0.04, rz + 5.22, rx + 5.84, 0.34, rz + 5.54, 0xb56b45);  // pot tanaman
    addBox(r8, rx + 5.55, 0.34, rz + 5.25, rx + 5.81, 0.68, rz + 5.51, 0x5c8c4a);  // daun hijau

    // Ruang Tengah: tikar lesehan + stacked floor mattresses with pillows & bolster (guling)
    addGroundRect(r8, rx + 3.70, rz + 7.45, rx + 5.15, rz + 10.25, 0.044, 0xc9beab); // tikar lesehan
    addBox(r8, rx + 5.18, 0.04, rz + 7.45, rx + 5.90, 0.24, rz + 8.35, 0xc7d3e3);
    addBox(r8, rx + 5.20, 0.24, rz + 7.48, rx + 5.88, 0.42, rz + 8.32, 0xd8e2ee);
    addBox(r8, rx + 5.30, 0.42, rz + 7.56, rx + 5.75, 0.53, rz + 7.90, 0xf4efe6);  // bantal tidur
    addBox(r8, rx + 5.28, 0.42, rz + 7.95, rx + 5.82, 0.55, rz + 8.18, 0x8ea8c2);  // guling

    // Kaka's Wooden Study Desk centered under East Window 2 (mx=5.22..5.90, mz=8.85..10.15)
    addBox(r8, rx + 5.22, 0.70, rz + 8.85, rx + 5.90, 0.76, rz + 10.15, 0x9e693e);
    for (const [lx, lz] of [[5.25, 8.88], [5.82, 8.88], [5.25, 10.05], [5.82, 10.05]]) {
      addBox(r8, rx + lx, 0.04, rz + lz, rx + lx + 0.06, 0.70, rz + lz + 0.06, 0x82532f);
    }
    // Chunky 2012 silver-gray laptop + spiral notebook + mug + desk lamp + small book stack
    addBox(r8, rx + 5.38, 0.76, rz + 9.25, rx + 5.72, 0.80, rz + 9.65, 0xa8aeb6);
    addBox(r8, rx + 5.68, 0.80, rz + 9.25, rx + 5.73, 1.05, rz + 9.65, 0x454d58);
    addBox(r8, rx + 5.35, 0.76, rz + 9.74, rx + 5.60, 0.78, rz + 9.98, 0xfbf8f0);
    addBox(r8, rx + 5.42, 0.76, rz + 9.02, rx + 5.52, 0.87, rz + 9.12, 0x7c4b32);
    addBox(r8, rx + 5.68, 0.76, rz + 9.86, rx + 5.84, 1.06, rz + 10.02, 0x566475); // lampu meja
    addBox(r8, rx + 5.56, 0.76, rz + 8.90, rx + 5.82, 0.86, rz + 9.12, 0xc97b53);  // tumpukan buku
    // Wooden chair tucked slightly askew beside desk
    addBox(r8, rx + 4.68, 0.42, rz + 9.28, rx + 5.14, 0.47, rz + 9.72, 0x946138);
    addBox(r8, rx + 4.68, 0.47, rz + 9.28, rx + 4.74, 0.92, rz + 9.72, 0x946138);
    for (const [cx, cz] of [[4.70,9.30],[5.08,9.30],[4.70,9.66],[5.08,9.66]]) {
      addBox(r8, rx + cx, 0.04, rz + cz, rx + cx + 0.05, 0.42, rz + cz + 0.05, 0x82532f);
    }
    // Bookshelf on East wall pier filled with colorful books (mz=10.35..11.00)
    addBox(r8, rx + 5.45, 0.04, rz + 10.35, rx + 5.90, 1.25, rz + 11.00, 0x8b5e3c);
    for (const [bz, bh, bc] of [[10.42, 0.24, 0x5c7d99], [10.52, 0.26, 0xc26d4e], [10.62, 0.22, 0xd8a84e], [10.72, 0.25, 0x5e8c61], [10.82, 0.23, 0x7b648a]]) {
      addBox(r8, rx + 5.42, 0.86, rz + bz, rx + 5.65, 0.86 + bh, rz + bz + 0.07, bc);
      addBox(r8, rx + 5.42, 0.46, rz + bz, rx + 5.65, 0.46 + bh, rz + bz + 0.07, bc);
    }

    // 3. Dapur, Kamar, KM/WC & Area Cuci furniture (visible when roof toggled off!)
    addBox(r8, rx + 3.80, 0.04, rz + 13.32, rx + 5.90, 0.84, rz + 13.90, 0xd8d3c8); // kitchen counter
    addBox(r8, rx + 3.92, 0.84, rz + 13.40, rx + 4.52, 0.88, rz + 13.82, 0x9aa4ae); // kitchen sink
    addBox(r8, rx + 4.95, 0.84, rz + 13.42, rx + 5.65, 0.91, rz + 13.80, 0x626a73); // 2-burner stove
    addBox(r8, rx + 4.58, 0.84, rz + 13.48, rx + 4.86, 1.06, rz + 13.76, 0xe8e4da); // magic com / rice cooker
    addBox(r8, rx + 5.30, 0.04, rz + 11.08, rx + 5.90, 1.52, rz + 11.68, 0xd2d8de); // kulkas
    addBox(r8, rx + 5.40, 0.04, rz + 12.60, rx + 5.82, 0.92, rz + 13.02, 0xf2f4f6); // dispenser
    addBox(r8, rx + 5.46, 0.92, rz + 12.66, rx + 5.76, 1.32, rz + 12.96, 0x66a3d2); // galon air biru
    // Compact dining table with warm tablecloth, plates & tudung saji + 2 stools
    addBox(r8, rx + 4.18, 0.72, rz + 11.75, rx + 4.92, 0.77, rz + 12.45, 0x9e693e);
    addBox(r8, rx + 4.20, 0.77, rz + 11.77, rx + 4.90, 0.79, rz + 12.43, 0xe8dfd0); // taplak
    addBox(r8, rx + 4.42, 0.79, rz + 11.96, rx + 4.72, 0.94, rz + 12.26, 0xc77d5c); // tudung saji
    for (const [lx, lz] of [[4.20, 11.77], [4.86, 11.77], [4.20, 12.39], [4.86, 12.39]]) {
      addBox(r8, rx + lx, 0.04, rz + lz, rx + lx + 0.05, 0.72, rz + lz + 0.05, 0x82532f);
    }
    addBox(r8, rx + 3.85, 0.04, rz + 11.95, rx + 4.15, 0.44, rz + 12.25, 0x946138);
    addBox(r8, rx + 4.95, 0.04, rz + 11.95, rx + 5.25, 0.44, rz + 12.25, 0x946138);
    // Kamar Ortu: bed with pillows & folded blanket + bedside table + wardrobe
    addBox(r8, rx + 0.90, 0.04, rz + 3.30, rx + 2.35, 0.45, rz + 5.20, 0xe8dfd0);
    addBox(r8, rx + 0.92, 0.45, rz + 4.20, rx + 2.33, 0.50, rz + 5.18, 0xb88b68); // selimut hangat
    addBox(r8, rx + 1.02, 0.45, rz + 3.38, rx + 1.55, 0.56, rz + 3.72, 0xf7f4ec); // bantal 1
    addBox(r8, rx + 1.68, 0.45, rz + 3.38, rx + 2.21, 0.56, rz + 3.72, 0xf7f4ec); // bantal 2
    addBox(r8, rx + 2.45, 0.04, rz + 3.30, rx + 2.90, 0.50, rz + 3.75, 0x8b5e3c);
    addBox(r8, rx + 0.90, 0.04, rz + 5.45, rx + 1.45, 1.85, rz + 6.38, 0x7d5333);
    // Kamar Caca: single bed with pillow & blanket + prayer mat + wardrobe + backpack
    addBox(r8, rx + 0.90, 0.04, rz + 6.75, rx + 1.95, 0.35, rz + 8.65, 0xdfeae2);
    addBox(r8, rx + 0.92, 0.35, rz + 7.55, rx + 1.93, 0.40, rz + 8.62, 0x88b097); // selimut
    addBox(r8, rx + 1.15, 0.35, rz + 6.84, rx + 1.70, 0.45, rz + 7.16, 0xf7f4ec); // bantal
    addBox(r8, rx + 2.05, 0.04, rz + 7.20, rx + 2.60, 0.06, rz + 8.30, 0x457a5b);
    addBox(r8, rx + 2.45, 0.04, rz + 6.62, rx + 3.15, 1.65, rz + 7.12, 0x8b6240);
    addBox(r8, rx + 2.65, 0.04, rz + 8.85, rx + 3.00, 0.42, rz + 9.20, 0xc45d4b); // tas ransel
    // KM / WC: bak mandi + kloset + ember
    addBox(r8, rx + 0.88, 0.04, rz + 9.62, rx + 1.65, 0.65, rz + 10.35, 0xc8dee8);
    addBox(r8, rx + 0.92, 0.04, rz + 10.75, rx + 1.42, 0.38, rz + 11.30, 0xf2f4f6);
    addBox(r8, rx + 1.75, 0.04, rz + 9.75, rx + 2.08, 0.36, rz + 10.08, 0xd46a4e); // ember merah
    // Area Cuci: mesin cuci + keranjang cucian
    addBox(r8, rx + 1.45, 0.04, rz + 13.30, rx + 2.05, 0.88, rz + 13.88, 0xe6eaee);
    addBox(r8, rx + 2.15, 0.04, rz + 13.40, rx + 2.55, 0.45, rz + 13.80, 0xb89668);

    // Toggleable Roof Group for Rumah 8
    const house8RoofGroup = new THREE.Group();
    addBox(house8RoofGroup, rx + 3.3, 2.92, rz + 3.6, rx + 6.02, 3.05, rz + 5.05, mWallShade); // porch ceiling
    addBox(house8RoofGroup, rx + 0.75, 2.96, rz + 3.0, rx + 6.0, 3.04, rz + 14.0, 0xf3efe6); // interior flat ceiling (plafon)
    for (const lz of [6.8, 10.2, 12.6]) {
      addBox(house8RoofGroup, rx + 4.48, 2.86, rz + lz - 0.17, rx + 4.82, 2.96, rz + lz + 0.17, 0xfaf6ea); // ceiling lamp
    }
    addHipRoof(house8RoofGroup, rx + 0.65, rz + 2.90, rx + 6.05, rz + 14.05, H8, 5.1, mRoofTerra);
    r8.add(house8RoofGroup);

    // =========================================================================
    // 6. TAMAN (SE: X=21..45, Z=41..55) + TEASER ENV PROPS + TREES + POLES
    // =========================================================================
    addGroundRect(world, 21, 41, 45, 55, 0.015, mGrass, true);
    // Worn footpath patches, stepping stones & 2 wooden park benches
    addGroundRect(world, 28, 46, 33, 49, 0.02, 0xd2c4a3);
    addGroundRect(world, 36, 48, 40, 51, 0.02, 0xd2c4a3);
    for (let pz = 41.6; pz <= 46.6; pz += 0.9) {
      addBox(world, 33.4, 0.01, pz, 34.4, 0.04, pz + 0.5, 0xc7bba3);
    }
    for (const bx of [26.0, 31.5]) {
      addBox(world, bx, 0, 42.6, bx + 2.5, 0.46, 43.15, 0x9b6b43);
      addBox(world, bx, 0.46, 43.05, bx + 2.5, 0.85, 43.15, 0x855936);
    }
    // Gazebo / Pos Ronda Taman (X=32.5..35.5, Z=47.0..50.0)
    addBox(world, 32.5, 0, 47.0, 35.5, 0.42, 50.0, 0xb88b5a);
    for (const [gx, gz] of [[32.6, 47.1], [35.4, 47.1], [32.6, 49.9], [35.4, 49.9]]) {
      addBox(world, gx - 0.07, 0.42, gz - 0.07, gx + 0.07, 2.35, gz + 0.07, 0x7c5334);
    }
    addPyramidRoof(world, 32.2, 46.7, 35.8, 50.3, 2.35, 3.55, mRoofTerra);
    // Simple playground swing set (X=37.5..39.8, Z=44.2..45.0)
    addBox(world, 37.5, 0, 44.55, 37.6, 2.1, 44.65, 0xc25444);
    addBox(world, 39.7, 0, 44.55, 39.8, 2.1, 44.65, 0xc25444);
    addBox(world, 37.45, 2.05, 44.55, 39.85, 2.15, 44.65, 0xc25444);
    for (const sx of [38.1, 39.1]) {
      addBox(world, sx - 0.015, 0.45, 44.58, sx + 0.015, 2.05, 44.62, mIron, { outline: false });
      addBox(world, sx - 0.22, 0.40, 44.46, sx + 0.22, 0.46, 44.74, 0x457396);
    }
    // Low garden bollard lamps along Taman path
    for (const [lx, lz] of [[25.5, 42.4], [32.0, 46.6], [36.2, 46.6]]) {
      addBox(world, lx - 0.06, 0, lz - 0.06, lx + 0.06, 0.95, lz + 0.06, mIron);
      addBox(world, lx - 0.08, 0.95, lz - 0.08, lx + 0.08, 1.12, lz + 0.08, 0xf7e49c);
    }

    // Reusable Teaser Environment Prop Helpers (90s-cel Indonesian neighborhood)
    function addParkedMoto(px, pz, yaw = 0, bodyHex = 0x2a3342) {
      const g = new THREE.Group();
      addBox(g, -0.17, 0.35, -0.65, 0.17, 0.84, 0.62, bodyHex);
      addBox(g, -0.09, 0.84, -0.58, 0.09, 1.10, -0.44, 0x3b4454);
      addBox(g, -0.34, 1.05, -0.56, 0.34, 1.11, -0.48, 0x22262e);
      addBox(g, -0.07, 0.0, -0.74, 0.07, 0.48, -0.30, 0x1e2228);
      addBox(g, -0.07, 0.0, 0.30, 0.07, 0.48, 0.74, 0x1e2228);
      g.position.set(px, 0.02, pz);
      g.rotation.y = yaw;
      world.add(g);
    }
    function addCar(px, pz, yaw = 0, bodyHex = 0xd6dce2) {
      const g = new THREE.Group();
      addBox(g, -0.82, 0.22, -1.90, 0.82, 0.82, 1.90, bodyHex);
      addBox(g, -0.74, 0.82, -0.95, 0.74, 1.38, 1.15, bodyHex);
      addBox(g, -0.70, 0.86, -0.97, 0.70, 1.32, 1.17, 0x60798c, { outline: false });
      for (const [wx, wz] of [[-0.84, -1.25], [0.84, -1.25], [-0.84, 1.25], [0.84, 1.25]]) {
        addBox(g, wx - 0.10, 0.0, wz - 0.28, wx + 0.10, 0.56, wz + 0.28, 0x22262e);
      }
      g.position.set(px, 0.02, pz);
      g.rotation.y = yaw;
      world.add(g);
    }
    function addPottedPlant(px, pz) {
      addBox(world, px - 0.18, 0, pz - 0.18, px + 0.18, 0.32, pz + 0.18, 0xb56b45);
      addBox(world, px - 0.22, 0.32, pz - 0.22, px + 0.22, 0.72, pz + 0.22, 0x5c8c4a);
    }
    function addTrashBin(px, pz, hex = 0x2e343e) {
      addBox(world, px - 0.18, 0, pz - 0.18, px + 0.18, 0.55, pz + 0.18, hex);
      addBox(world, px - 0.20, 0.55, pz - 0.20, px + 0.20, 0.62, pz + 0.20, 0x454d58);
    }

    // Ruko & Masjid parking vehicles + storefront props (visible in Presets 4, 6, 7, 10)
    addCar(24.6, 5.5, 0.03, 0xd8dde3);                 // Car at Ruko 1 Swalayan
    addCar(8.0, 5.5, -0.04, 0x5a6e82);                 // Car at Masjid parking
    addParkedMoto(28.8, 6.2, 0.12, 0x6f2d2d);          // Motor at Ruko 2 ATK Moe
    addParkedMoto(30.4, 6.1, -0.10, 0x263448);         // Motor 2 at Ruko 2 ATK Moe
    addParkedMoto(10.8, 6.0, 0.25, 0x2d333d);          // Motor at Masjid parking
    // Ruko 1 (Swalayan) & Ruko 2 (ATK Moe) sidewalk props + 2nd floor AC units
    addBox(world, 21.8, 0.08, 9.25, 22.8, 0.95, 9.85, 0x66a3d2); // rak galon Swalayan
    addBox(world, 27.6, 0.08, 9.20, 29.0, 0.85, 9.75, 0x9e693e); // display meja ATK Moe
    addBox(world, 31.2, 0.08, 9.25, 32.4, 0.50, 9.70, 0x8b5e3c); // bangku tunggu ATK Moe
    addTrashBin(26.6, 9.55, 0x3b6e4c);
    addTrashBin(32.8, 9.55, 0x2e343e);
    addPottedPlant(27.2, 9.55);
    addPottedPlant(32.5, 8.35);
    for (const acx of [22.2, 28.2, 31.6]) {
      addBox(world, acx, 3.65, 9.55, acx + 0.72, 4.18, 9.98, 0xe8ecee); // outdoor AC unit
    }

    // Street speed bumps (polisi tidur) + house gate plants & trash bins
    for (const sz of [24.5, 44.5]) {
      addBox(world, 15.65, 0.01, sz - 0.18, 19.35, 0.08, sz + 0.18, 0x454a52);
    }
    for (const sx of [11.5, 25.0]) {
      addBox(world, sx - 0.18, 0.01, 35.65, sx + 0.18, 0.08, 39.35, 0x454a52);
    }
    for (const [px, pz] of [[5.0, 34.4], [10.8, 34.4], [24.0, 34.4], [30.0, 34.4], [10.8, 40.6], [13.5, 45.2]]) {
      addPottedPlant(px, pz);
    }
    for (const [tx, tz] of [[2.6, 34.3], [8.5, 34.3], [21.5, 34.3], [2.6, 40.7], [8.5, 40.7]]) {
      addTrashBin(tx, tz, 0x2e343e);
    }

    function addTree(tx, tz, trunkH = 2.1, crownR = 1.45) {
      const g = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, trunkH, 7), mat(0x7c5b40));
      trunk.position.set(tx, trunkH / 2, tz);
      trunk.castShadow = true;
      addOutline(trunk, 30);
      g.add(trunk);

      const c1 = new THREE.Mesh(new THREE.DodecahedronGeometry(crownR, 1), mat(0x6da04f));
      c1.position.set(tx, trunkH + crownR * 0.72, tz);
      c1.castShadow = true; c1.receiveShadow = true;
      addOutline(c1, 28);
      g.add(c1);

      const c2 = new THREE.Mesh(new THREE.DodecahedronGeometry(crownR * 0.7, 1), mat(0x82b660));
      c2.position.set(tx + crownR * 0.35, trunkH + crownR * 1.15, tz - crownR * 0.2);
      c2.castShadow = true;
      addOutline(c2, 28);
      g.add(c2);
      world.add(g);
    }

    // Trees in Taman + small yard trees + Dense Uninhabited Land outside perimeter (NO banana trees!)
    addTree(24.5, 44.5, 2.1, 1.5);
    addTree(41.5, 44.5, 2.2, 1.65);
    addTree(25.5, 51.5, 2.0, 1.4);
    addTree(40.0, 52.0, 2.1, 1.5);
    addTree(13.2, 11.2, 1.8, 1.0); // Masjid courtyard tree

    // Outer wild uninhabited forest/scrub trees around West, South, East perimeter & North across Main Road
    const mWildTrunk = mat(0x74553c);
    const mWildCrownA = mat(0x5e8f45);
    const mWildCrownB = mat(0x73a556);
    const geoWildTrunk = new THREE.CylinderGeometry(0.16, 0.24, 1.0, 6);
    const geoWildCrown = new THREE.DodecahedronGeometry(1.0, 1);
    let seed = 4219;
    function rand() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    function addOuterTree(tx, tz, scale) {
      const th = 1.6 + scale * 1.1;
      const cr = 1.1 + scale * 0.9;
      const t = new THREE.Mesh(geoWildTrunk, mWildTrunk);
      t.scale.set(1, th, 1);
      t.position.set(tx, th / 2, tz);
      t.castShadow = true;
      world.add(t);
      const c1 = new THREE.Mesh(geoWildCrown, rand() > 0.45 ? mWildCrownA : mWildCrownB);
      c1.scale.set(cr, cr * 0.95, cr);
      c1.position.set(tx, th + cr * 0.65, tz);
      c1.castShadow = true;
      world.add(c1);
    }
    // West wild land (X = -18..0.2, Z = 6..60)
    for (let i = 0; i < 20; i++) addOuterTree(-17 + rand() * 17.0, 6 + rand() * 54, rand());
    // East wild land (X = 46.8..66, Z = 6..60)
    for (let i = 0; i < 20; i++) addOuterTree(46.8 + rand() * 18.5, 6 + rand() * 54, rand());
    // South wild land (X = -4..52, Z = 56.8..71)
    for (let i = 0; i < 22; i++) addOuterTree(-4 + rand() * 56, 56.8 + rand() * 14, rand());
    // Across North Main Road (X = -14..60, Z = -20..-5.8)
    for (let i = 0; i < 22; i++) addOuterTree(-14 + rand() * 74, -20 + rand() * 14, rand());

    // Small front garden shrubs along houses
    for (const [sx, sz] of [[11.0, 32.8], [21.8, 32.8], [9.2, 42.2], [6.6, 42.2]]) {
      const sh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45, 0), mat(0x679a48));
      sh.position.set(sx, 0.42, sz); sh.castShadow = true; addOutline(sh, 25); world.add(sh);
    }

    // Concrete PLN Utility Poles, Gooseneck PJU Street Lamps, Trunk Wires & House Drops
    // Placed strictly on corners & dividing lines (NEVER blocking any carport gate!)
    const mPole = mat(0xa8adb3);
    const mSteel = mat(0x4c545d);
    const mInsulator = mat(0xdde4ea);
    const geoPole = new THREE.CylinderGeometry(0.10, 0.17, 7.4, 8);

    function addPLNPole(px, pz, lampYawRad, hasLamp = true) {
      const g = new THREE.Group();
      const cyl = new THREE.Mesh(geoPole, mPole);
      cyl.position.set(0, 3.7, 0);
      cyl.castShadow = true; cyl.receiveShadow = true;
      addOutline(cyl, 25);
      g.add(cyl);

      // Steel crossarm (Y=6.85) + 3 ceramic insulators
      addBox(g, -0.62, 6.80, -0.05, 0.62, 6.89, 0.05, mSteel);
      for (const ix of [-0.50, 0.0, 0.50]) {
        addBox(g, ix - 0.04, 6.89, -0.04, ix + 0.04, 7.02, 0.04, mInsulator);
      }
      // Secondary twisted cable bracket (Y=6.10)
      addBox(g, -0.18, 6.06, -0.05, 0.18, 6.14, 0.05, mSteel);

      if (hasLamp) {
        const armGrp = new THREE.Group();
        armGrp.rotation.y = lampYawRad;
        // Curved/angled gooseneck arm extending +X in local rotated frame (1.60 m reach from inner trotoar)
        const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.85, 6), mSteel);
        arm1.position.set(0.38, 6.05, 0);
        arm1.rotation.z = -Math.PI * 0.34;
        armGrp.add(arm1);

        const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.95, 6), mSteel);
        arm2.position.set(1.12, 6.32, 0);
        arm2.rotation.z = -Math.PI * 0.44;
        armGrp.add(arm2);

        // Cobra-head PJU luminaire housing + glowing diffuser
        addBox(armGrp, 1.42, 6.26, -0.11, 1.86, 6.38, 0.11, 0x4b535c);
        const bulbMat = new THREE.MeshBasicMaterial({ color: 0xe8e4d4 });
        pjuLampBulbs.push(bulbMat);
        addBox(armGrp, 1.46, 6.22, -0.08, 1.82, 6.26, 0.08, bulbMat, { cast: false, outline: false });

        // Warm street point light (active in Cahaya Sore!)
        const pt = new THREE.PointLight(0xffcf75, 0.0, 14, 1.8);
        pt.position.set(1.64, 6.05, 0);
        armGrp.add(pt);
        pjuPointLights.push(pt);

        g.add(armGrp);
      }

      g.position.set(px, 0, pz);
      world.add(g);
    }

    // 1. Main Road trunk (Z=2.20 inner trotoar edge next to got — edges/entrances ONLY)
    for (const mx of [-14.0, 2.25, 21.25, 44.75, 62.0]) {
      addPLNPole(mx, 2.20, Math.PI / 2, true);
    }
    // 2. Vertical spine (East trotoar inner edge X=20.36 — corners & dead-end edges ONLY)
    addPLNPole(20.36, 10.25, Math.PI, true);  // North corner of vertical East trotoar (Ruko 1 NW corner)
    addPLNPole(20.36, 40.36, Math.PI, true);  // SE '+' corner trotoar slab inner corner
    addPLNPole(20.36, 54.55, Math.PI, true);  // South dead-end perimeter edge (Taman)
    // 3. Horizontal West dead-end edge (South trotoar inner edge Z=40.36 — dead-end edge ONLY)
    addPLNPole(2.40, 40.36, Math.PI / 2, true);  // West dead-end perimeter edge (R7 West edge)
    // 4. Horizontal East dead-end edge (South trotoar inner edge Z=40.36 — dead-end edge ONLY)
    addPLNPole(44.60, 40.36, Math.PI / 2, true); // East dead-end perimeter edge (Taman East edge)

    const wireMat = new THREE.LineBasicMaterial({ color: 0x1d2330, transparent: true, opacity: 0.72 });
    function addWireSpan(pA, pB, sag = 0.42, matLine = wireMat) {
      const mid = new THREE.Vector3((pA.x + pB.x) / 2, (pA.y + pB.y) / 2 - sag, (pA.z + pB.z) / 2);
      const curve = new THREE.QuadraticBezierCurve3(pA, mid, pB);
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(14));
      world.add(new THREE.Line(geo, matLine));
    }
    function connectPoles(chain, isNS = false) {
      for (let i = 0; i < chain.length - 1; i++) {
        const [x1, z1] = chain[i], [x2, z2] = chain[i + 1];
        const dist = Math.hypot(x2 - x1, z2 - z1);
        const sag = Math.min(0.65, dist * 0.032);
        // 3 top phase wires (Y=7.02) + 1 secondary bundle (Y=6.10)
        for (const off of [-0.45, 0.0, 0.45]) {
          const ox = isNS ? off : 0, oz = isNS ? 0 : off;
          addWireSpan(new THREE.Vector3(x1 + ox, 7.02, z1 + oz), new THREE.Vector3(x2 + ox, 7.02, z2 + oz), sag);
        }
        addWireSpan(new THREE.Vector3(x1, 6.10, z1), new THREE.Vector3(x2, 6.10, z2), sag * 1.15);
      }
    }

    // Trunk wire chains
    connectPoles([[-14.0, 2.20], [2.25, 2.20], [21.25, 2.20], [44.75, 2.20], [62.0, 2.20]], false);
    connectPoles([[21.25, 2.20], [20.36, 10.25], [20.36, 40.36], [20.36, 54.55]], true);
    connectPoles([[20.36, 40.36], [2.40, 40.36]], false);
    connectPoles([[20.36, 40.36], [44.60, 40.36]], false);

    // Subtle House Service Drop Lines (Kabel SR from secondary line Y=6.10 to house eaves/meter)
    const dropMat = new THREE.LineBasicMaterial({ color: 0x262d3a, transparent: true, opacity: 0.55 });
    const drops = [
      [[20.36, 6.10, 40.36], [11.35, 2.90, 45.45]], // Rumah 8 (near kWh meter!)
      [[2.40, 6.10, 40.36], [5.40, 2.90, 45.80]],   // Rumah 7
      [[20.36, 6.10, 40.36], [11.20, 2.90, 29.20]], // Rumah 2
      [[2.40, 6.10, 40.36], [5.10, 2.90, 29.20]],   // Rumah 1
      [[20.36, 6.10, 10.25], [11.20, 3.55, 16.20]], // Masjid
      [[20.36, 6.10, 10.25], [22.20, 3.30, 10.50]], // Ruko 1
      [[20.36, 6.10, 40.36], [21.40, 2.90, 28.80]], // Rumah 3
      [[20.36, 6.10, 40.36], [30.40, 2.90, 29.20]], // Rumah 4
      [[44.60, 6.10, 40.36], [35.60, 2.90, 29.20]], // Rumah 5
      [[44.60, 6.10, 40.36], [42.20, 2.90, 29.20]], // Rumah 6
    ];
    for (const [a, b] of drops) {
      addWireSpan(new THREE.Vector3(...a), new THREE.Vector3(...b), 0.35, dropMat);
    }

    const labelSpecs = [
      { text: 'RUMAH 8 (Kaka & Moe)', pos: new THREE.Vector3(11.0, 5.6, 48.5) },
      { text: 'Rumah 7', pos: new THREE.Vector3(5.0, 5.4, 48.5) },
      { text: 'Rumah 2', pos: new THREE.Vector3(11.0, 5.4, 27.0) },
      { text: 'Rumah 1', pos: new THREE.Vector3(5.0, 5.4, 27.0) },
      { text: 'Rumah 3', pos: new THREE.Vector3(24.0, 5.4, 27.0) },
      { text: 'MASJID', pos: new THREE.Vector3(7.1, 8.2, 15.0) },
      { text: 'Ruko 1 (Swalayan)', pos: new THREE.Vector3(24.0, 7.6, 15.0) },
      { text: 'Ruko 2 (ATK Moe)', pos: new THREE.Vector3(30.0, 7.6, 15.0) },
      { text: 'Ruko 3-4 (Kosong)', pos: new THREE.Vector3(39.0, 7.6, 15.0) },
      { text: 'TAMAN (4 Kavling Tak Laku)', pos: new THREE.Vector3(33.0, 3.2, 48.0) },
      { text: 'Jalan Utama', pos: new THREE.Vector3(17.5, 1.0, -1.25) },
    ];

    const PRESETS = [
      { name: '1. Teras R8 (Hadap Utara)', cam: [12.65, 1.55, 45.55], target: [12.85, 1.48, 30.0], roof: true, fov: 62 },
      { name: '2. Teras R8 (Serong Taman)', cam: [12.25, 1.55, 45.40], target: [19.50, 1.40, 40.0], roof: true, fov: 62 },
      { name: '3. Ruang Keluarga LOS (Meja Kaka)', cam: [12.42, 1.52, 46.55], target: [12.85, 1.15, 52.8], roof: true, fov: 62 },
      { name: '4. Perempatan "+" (Hadap Jalan Utama)', cam: [17.50, 1.65, 45.20], target: [17.50, 2.00, 8.0], roof: true, fov: 60 },
      { name: '5. Jalan Buntu Timur & Taman', cam: [17.50, 1.65, 37.50], target: [41.00, 1.50, 40.5], roof: true, fov: 60 },
      { name: '6. Masjid (Pintu Timur)', cam: [17.50, 1.65, 17.50], target: [8.50, 2.80, 14.5], roof: true, fov: 58 },
      { name: '7. Ruko 2 (ATK Moe, Jalan Utama)', cam: [30.00, 1.65, 0.20], target: [30.00, 2.40, 12.0], roof: true, fov: 58 },
      { name: '8. Bird\'s-Eye Kawasan 3D', cam: [33.50, 35.00, 64.00], target: [21.50, 0.00, 28.0], roof: true, fov: 50 },
      { name: '9. Cutaway Rumah 8 (6×14 m)', cam: [19.80, 11.20, 48.50], target: [11.00, 0.50, 48.5], roof: false, fov: 52 },
      { name: '10. Gerbang Utama (Kiri Ruko, Kanan Masjid)', cam: [17.50, 2.30, -1.50], target: [17.50, 1.60, 16.0], roof: true, fov: 64 },
    ];

  return {
    id: 'komplek',
    name: 'Komplek 8 Rumah (6×14 m)',
    world,
    roofGroup: house8RoofGroup,
    roofLabel: 'Atap Rumah 8 (Tutup / Cutaway)',
    inkLines,
    pjuLampBulbs,
    pjuPointLights,
    labelSpecs,
    presets: PRESETS,
    defaultPreset: 7,
  };
}
