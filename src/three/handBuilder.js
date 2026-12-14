import * as THREE from 'three';

function createSegment(radiusTop, radiusBottom, length, mat) {
  const geo = new THREE.CylinderGeometry(radiusTop, radiusBottom, length, 24, 1);
  // Shift geometry up so pivot is at the base joint
  geo.translate(0, length / 2, 0);
  const mesh = new THREE.Mesh(geo, mat);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(radiusTop * 1.01, 20, 16), mat);
  cap.position.y = length;
  mesh.add(cap);
  return { mesh, geo, capGeo: cap.geometry };
}

function buildFinger({ length1, length2, length3, radius, mat }) {
  const base = new THREE.Group();

  const knuckle = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.06, 20, 16), mat);
  base.add(knuckle);

  const seg1 = createSegment(radius * 0.9, radius, length1, mat);
  base.add(seg1.mesh);

  const pip = new THREE.Group();
  pip.position.y = length1;
  base.add(pip);

  const seg2 = createSegment(radius * 0.82, radius * 0.9, length2, mat);
  pip.add(seg2.mesh);

  const dip = new THREE.Group();
  dip.position.y = length2;
  pip.add(dip);

  const seg3 = createSegment(radius * 0.72, radius * 0.82, length3, mat);
  dip.add(seg3.mesh);

  const tipAnchor = new THREE.Object3D();
  tipAnchor.position.y = length3;
  dip.add(tipAnchor);

  return {
    base,
    pip,
    dip,
    tipAnchor,
    setCurl(curl, spreadZ = 0, curlBias = 1) {
      base.rotation.x = curl * 0.92 * curlBias;
      base.rotation.z = spreadZ;
      pip.rotation.x = curl * 1.08 * curlBias;
      dip.rotation.x = curl * 0.72 * curlBias;
    },
  };
}

export function createSculptedHand() {
  const root = new THREE.Group();
  const handPivot = new THREE.Group();
  root.add(handPivot);

  // Warm sculpted ceramic-peach skin material with subtle subsurface sheen
  const skinMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#E3A68A'),
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.25,
    clearcoatRoughness: 0.55,
    emissive: new THREE.Color('#4a1f16'),
    emissiveIntensity: 0.12,
  });

  // Forearm & wrist
  const forearmGeo = new THREE.CylinderGeometry(0.46, 0.56, 2.2, 32);
  const forearm = new THREE.Mesh(forearmGeo, skinMat);
  forearm.position.set(0, -1.65, 0);
  handPivot.add(forearm);

  // Sleek cosmic cuff / wrist ring (matches 00:09 floating cuff accent)
  const cuffGeo = new THREE.TorusGeometry(0.49, 0.042, 16, 48);
  const cuffMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#1a1238'),
    roughness: 0.18,
    metalness: 0.72,
    clearcoat: 1.0,
    emissive: new THREE.Color('#7c5cff'),
    emissiveIntensity: 0.28,
  });
  const cuff = new THREE.Mesh(cuffGeo, cuffMat);
  cuff.rotation.x = Math.PI / 2;
  cuff.position.set(0, -0.78, 0);
  handPivot.add(cuff);

  // Sculpted palm (capsule-flattened rounded block + thumb muscle pad)
  const palmGroup = new THREE.Group();
  palmGroup.position.set(0, -0.05, 0);
  handPivot.add(palmGroup);

  const palmShape = new THREE.Shape();
  const pw = 0.62;
  const ph = 0.64;
  palmShape.moveTo(-pw * 0.76, -ph);
  palmShape.quadraticCurveTo(0, -ph * 1.12, pw * 0.78, -ph);
  palmShape.quadraticCurveTo(pw * 1.05, -ph * 0.2, pw * 0.96, ph * 0.72);
  palmShape.quadraticCurveTo(pw * 0.88, ph * 1.02, 0, ph * 1.02);
  palmShape.quadraticCurveTo(-pw * 0.9, ph * 1.02, -pw * 0.96, ph * 0.68);
  palmShape.quadraticCurveTo(-pw * 1.02, -ph * 0.15, -pw * 0.76, -ph);

  const palmGeo = new THREE.ExtrudeGeometry(palmShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.11,
    bevelSegments: 5,
  });
  palmGeo.center();
  const palmMesh = new THREE.Mesh(palmGeo, skinMat);
  palmGroup.add(palmMesh);

  // Thenar pad (organic base of thumb blended cleanly into palm)
  const thenarGeo = new THREE.SphereGeometry(0.32, 24, 20);
  const thenar = new THREE.Mesh(thenarGeo, skinMat);
  thenar.scale.set(0.84, 1.15, 0.68);
  thenar.position.set(-0.36, -0.18, 0.09);
  thenar.rotation.z = 0.28;
  palmGroup.add(thenar);

  // Build 4 main fingers + thumb
  const indexFinger = buildFinger({ length1: 0.56, length2: 0.38, length3: 0.28, radius: 0.115, mat: skinMat });
  indexFinger.base.position.set(-0.44, 0.65, 0.02);
  palmGroup.add(indexFinger.base);

  const middleFinger = buildFinger({ length1: 0.63, length2: 0.42, length3: 0.3, radius: 0.12, mat: skinMat });
  middleFinger.base.position.set(-0.14, 0.71, 0.04);
  palmGroup.add(middleFinger.base);

  const ringFinger = buildFinger({ length1: 0.57, length2: 0.38, length3: 0.27, radius: 0.112, mat: skinMat });
  ringFinger.base.position.set(0.16, 0.67, 0.02);
  palmGroup.add(ringFinger.base);

  const pinkyFinger = buildFinger({ length1: 0.44, length2: 0.3, length3: 0.23, radius: 0.095, mat: skinMat });
  pinkyFinger.base.position.set(0.45, 0.57, -0.02);
  palmGroup.add(pinkyFinger.base);

  const thumb = buildFinger({ length1: 0.44, length2: 0.34, length3: 0.26, radius: 0.128, mat: skinMat });
  thumb.base.position.set(-0.62, -0.08, 0.18);
  thumb.base.rotation.z = 0.72;
  thumb.base.rotation.y = -0.45;
  palmGroup.add(thumb.base);

  // Glowing golden orb anchored above index tip with soft radial bloom sprite
  const orbGroup = new THREE.Group();
  const orbCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 24, 24),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff9eb') })
  );

  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = 128;
  glowCanvas.height = 128;
  const gctx = glowCanvas.getContext('2d');
  const ggrad = gctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  ggrad.addColorStop(0, 'rgba(255, 245, 215, 1)');
  ggrad.addColorStop(0.22, 'rgba(255, 200, 128, 0.78)');
  ggrad.addColorStop(0.55, 'rgba(255, 165, 95, 0.22)');
  ggrad.addColorStop(1, 'rgba(255, 150, 90, 0)');
  gctx.fillStyle = ggrad;
  gctx.fillRect(0, 0, 128, 128);
  const orbGlowTex = new THREE.CanvasTexture(glowCanvas);

  const orbHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: orbGlowTex,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  orbHalo.scale.set(1.2, 1.2, 1);
  const orbLight = new THREE.PointLight('#ffd08a', 4.5, 7, 1.5);
  orbGroup.add(orbCore, orbHalo, orbLight);
  root.add(orbGroup);

  // Pose state (smoothly damped)
  const state = {
    pos: new THREE.Vector3(1.15, -0.75, 0),
    rot: new THREE.Euler(0.08, -0.25, 0.04),
    scale: 1,
    index: 0.05,
    middle: 1.05,
    ring: 1.15,
    pinky: 1.22,
    thumb: 0.55,
    orbIntensity: 1.0,
    spread: 1.0,
  };

  const target = {
    pos: state.pos.clone(),
    rot: state.rot.clone(),
    scale: 1,
    index: 0.05,
    middle: 1.05,
    ring: 1.15,
    pinky: 1.22,
    thumb: 0.55,
    orbIntensity: 1.0,
    spread: 1.0,
  };

  const worldTip = new THREE.Vector3();

  return {
    root,
    handPivot,
    orbGroup,
    cuff,
    setTargetPose(pose) {
      target.pos.set(pose.x, pose.y, pose.z);
      target.rot.set(pose.rx, pose.ry, pose.rz);
      target.scale = pose.scale ?? 1;
      target.index = pose.index;
      target.middle = pose.middle;
      target.ring = pose.ring;
      target.pinky = pose.pinky;
      target.thumb = pose.thumb;
      target.orbIntensity = pose.orb ?? 1.0;
      target.spread = pose.spread ?? 1.0;
    },
    update(dt, time, mouseX = 0, mouseY = 0) {
      const k = 1 - Math.exp(-6.5 * Math.min(dt, 0.05));
      state.pos.lerp(target.pos, k);
      state.rot.x += (target.rot.x - state.rot.x) * k;
      state.rot.y += (target.rot.y - state.rot.y) * k;
      state.rot.z += (target.rot.z - state.rot.z) * k;
      state.scale += (target.scale - state.scale) * k;

      state.index += (target.index - state.index) * k;
      state.middle += (target.middle - state.middle) * k;
      state.ring += (target.ring - state.ring) * k;
      state.pinky += (target.pinky - state.pinky) * k;
      state.thumb += (target.thumb - state.thumb) * k;
      state.orbIntensity += (target.orbIntensity - state.orbIntensity) * k;
      state.spread += (target.spread - state.spread) * k;

      // Subtle breathing + spring mouse parallax
      const floatY = Math.sin(time * 1.4) * 0.05;
      handPivot.position.set(
        state.pos.x + mouseX * 0.16,
        state.pos.y + floatY + mouseY * 0.12,
        state.pos.z
      );
      handPivot.rotation.set(
        state.rot.x - mouseY * 0.09,
        state.rot.y + mouseX * 0.14,
        state.rot.z - mouseX * 0.04
      );
      handPivot.scale.setScalar(state.scale);

      indexFinger.setCurl(state.index, 0.07 * state.spread);
      middleFinger.setCurl(state.middle, 0.01 * state.spread);
      ringFinger.setCurl(state.ring, -0.05 * state.spread);
      pinkyFinger.setCurl(state.pinky, -0.12 * state.spread);

      // Thumb tuck / relax cleanly across palm front (+Z)
      thumb.base.rotation.z = 0.72 - state.thumb * 0.78;
      thumb.base.rotation.y = 0.25 + state.thumb * 0.42;
      thumb.base.rotation.x = 0.15 + state.thumb * 0.55;
      thumb.pip.rotation.x = state.thumb * 0.65;
      thumb.dip.rotation.x = state.thumb * 0.52;

      // Keep glowing orb anchored right above index tip
      handPivot.updateMatrixWorld(true);
      indexFinger.tipAnchor.getWorldPosition(worldTip);
      orbGroup.position.set(worldTip.x, worldTip.y + 0.14, worldTip.z + 0.05);
      const pulse = 1 + Math.sin(time * 3.1) * 0.1;
      orbGroup.scale.setScalar(Math.max(0.01, state.orbIntensity) * pulse);
      orbLight.intensity = 4.2 * state.orbIntensity;
      orbHalo.material.opacity = 0.92 * state.orbIntensity;
    },
    getOrbWorldPosition() {
      return orbGroup.position;
    },
  };
}
