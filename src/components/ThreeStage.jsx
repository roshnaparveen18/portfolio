import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { CAPABILITIES_3D } from '../data/showcaseData';
import { createVolumetricBackground } from '../three/volumetricBg';
import { createSculptedHand } from '../three/handBuilder';
import { createGlassTile } from '../three/glassTiles';

function getPoseForSection(section, processStep, isMobile) {
  const m = isMobile ? 0.68 : 1;
  const xOffset = isMobile ? 0 : 1;

  if (section === 'hero') {
    return {
      x: 1.05 * xOffset,
      y: -0.78,
      z: 0.12,
      rx: 0.08,
      ry: -0.22,
      rz: 0.03,
      scale: 0.94 * m,
      index: 0.04,
      middle: 1.08,
      ring: 1.15,
      pinky: 1.22,
      thumb: 0.56,
      orb: 1.15,
      spread: 1.0,
    };
  }

  if (section === 'capabilities') {
    return {
      x: 1.48 * xOffset,
      y: -0.72,
      z: 0.1,
      rx: 0.06,
      ry: -0.26,
      rz: 0.05,
      scale: 0.96 * m,
      index: 0.03,
      middle: 1.12,
      ring: 1.18,
      pinky: 1.24,
      thumb: 0.58,
      orb: 1.1,
      spread: 0.9,
    };
  }

  if (section === 'work') {
    return {
      x: -0.95 * xOffset,
      y: -0.92,
      z: -0.1,
      rx: 0.18,
      ry: 0.34,
      rz: -0.08,
      scale: 0.92 * m,
      index: 0.22,
      middle: 0.34,
      ring: 0.45,
      pinky: 0.56,
      thumb: 0.38,
      orb: 0.65,
      spread: 1.15,
    };
  }

  if (section === 'process') {
    const count = Math.max(1, Math.min(4, processStep + 1));
    return {
      x: 1.45 * xOffset,
      y: -0.65,
      z: 0.22,
      rx: 0.04,
      ry: -0.2,
      rz: 0.02,
      scale: 0.98 * m,
      index: count >= 1 ? 0.03 : 1.32,
      middle: count >= 2 ? 0.04 : 1.35,
      ring: count >= 3 ? 0.06 : 1.38,
      pinky: count >= 4 ? 0.08 : 1.42,
      thumb: 0.92,
      orb: 1.2,
      spread: 1.25,
    };
  }

  if (section === 'collab') {
    return {
      x: 0.05 * xOffset,
      y: -0.78,
      z: -0.15,
      rx: 0.14,
      ry: 0.05,
      rz: 0.0,
      scale: 0.92 * m,
      index: 0.15,
      middle: 0.18,
      ring: 0.22,
      pinky: 0.28,
      thumb: 0.25,
      orb: 0.72,
      spread: 1.3,
    };
  }

  if (section === 'inquiry') {
    return {
      x: 0.95 * xOffset,
      y: -0.9,
      z: -0.2,
      rx: 0.22,
      ry: -0.35,
      rz: 0.12,
      scale: 0.88 * m,
      index: 0.08,
      middle: 0.45,
      ring: 0.72,
      pinky: 0.88,
      thumb: 0.42,
      orb: 1.0,
      spread: 1.1,
    };
  }

  // footer
  return {
    x: 1.55 * xOffset,
    y: -0.85,
    z: -0.85,
    rx: 0.1,
    ry: -0.32,
    rz: 0.08,
    scale: 0.82 * m,
    index: 0.08,
    middle: 0.95,
    ring: 1.05,
    pinky: 1.12,
    thumb: 0.5,
    orb: 0.55,
    spread: 1.0,
  };
}

export default function ThreeStage({
  activeSection,
  activeCapabilityIndex,
  activeWorkIndex,
  activeProcessStep,
  selectedTopicsCount,
}) {
  const containerRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const stateRef = useRef({
    activeSection,
    activeCapabilityIndex,
    activeWorkIndex,
    activeProcessStep,
    selectedTopicsCount,
  });

  useEffect(() => {
    stateRef.current = {
      activeSection,
      activeCapabilityIndex,
      activeWorkIndex,
      activeProcessStep,
      selectedTopicsCount,
    };
  }, [
    activeSection,
    activeCapabilityIndex,
    activeWorkIndex,
    activeProcessStep,
    selectedTopicsCount,
  ]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 0.1, 6.2);

    // Three-point + rim cosmic studio lighting
    const ambient = new THREE.AmbientLight('#8b74ff', 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#ffd6c9', 2.4);
    keyLight.position.set(2.5, 4.2, 3.2);
    scene.add(keyLight);

    const rimViolet = new THREE.DirectionalLight('#7b61ff', 2.2);
    rimViolet.position.set(-4.0, 1.5, -2.5);
    scene.add(rimViolet);

    const warmUnder = new THREE.DirectionalLight('#f4a896', 1.15);
    warmUnder.position.set(1.2, -3.2, 2.0);
    scene.add(warmUnder);

    const bg = createVolumetricBackground();
    scene.add(bg.group);

    const hand = createSculptedHand();
    scene.add(hand.root);

    // Create 5 floating 3D glassmorphic capability/constellation tiles
    const tiles = CAPABILITIES_3D.map((cap) => {
      const tile = createGlassTile({
        iconKey: cap.iconKey,
        accent: cap.accent,
        size: 0.7,
      });
      scene.add(tile.group);
      return {
        ...tile,
        pos: new THREE.Vector3(),
        targetPos: new THREE.Vector3(),
        scale: 1,
        targetScale: 1,
      };
    });

    // Constellation lines for inquiry section
    const constellationLinesGeo = new THREE.BufferGeometry();
    const linePositions = new Float32Array(CAPABILITIES_3D.length * 2 * 3);
    constellationLinesGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const constellationLinesMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#f4a896'),
      transparent: true,
      opacity: 0,
    });
    const constellationLines = new THREE.LineSegments(constellationLinesGeo, constellationLinesMat);
    scene.add(constellationLines);

    // Mouse spring state
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e) => {
      if (prefersReduced) return;
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    let tilesInitialized = false;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = prefersReduced ? 0 : clock.getElapsedTime();
      const isMobile = window.innerWidth < 1024;
      const {
        activeSection: sec,
        activeCapabilityIndex: capIdx,
        activeWorkIndex: workIdx,
        activeProcessStep: procStep,
        selectedTopicsCount: topicCnt,
      } = stateRef.current;

      const mouseLerp = 1 - Math.exp(-5 * dt);
      mouse.x += (mouse.tx - mouse.x) * mouseLerp;
      mouse.y += (mouse.ty - mouse.y) * mouseLerp;

      hand.setTargetPose(getPoseForSection(sec, procStep, isMobile));
      hand.update(dt, elapsed, mouse.x, mouse.y);

      const orbPos = hand.getOrbWorldPosition();
      const originX = THREE.MathUtils.clamp(0.5 + orbPos.x / 10.5, 0.15, 0.88);
      const originY = THREE.MathUtils.clamp(0.5 + orbPos.y / 7.0, 0.18, 0.85);
      const bgIntensity = sec === 'footer' ? 0.45 : sec === 'collab' ? 0.72 : 1.05;
      bg.update(elapsed, originX, originY, bgIntensity);

      const tileCount = tiles.length;
      const kTile = 1 - Math.exp(-5.5 * dt);
      let lineOpacityTarget = 0;

      tiles.forEach((tile, i) => {
        const orbitAngle = ((i - (tileCount - 1) / 2) / Math.max(1, tileCount - 1)) * Math.PI * 0.92;
        const bob = Math.sin(elapsed * 1.6 + i * 1.1) * 0.05;

        if (sec === 'hero') {
          const rx = isMobile ? 1.32 : 1.72;
          const ry = isMobile ? 0.58 : 0.74;
          const angle = orbitAngle + Math.sin(elapsed * 0.35) * 0.05;
          tile.targetPos.set(
            orbPos.x + Math.sin(angle) * rx,
            orbPos.y - 0.18 - Math.cos(angle) * ry + bob,
            0.32 + (1 - Math.abs(Math.sin(angle))) * 0.38
          );
          tile.targetScale = isMobile ? 0.54 : 0.72;
          tile.group.rotation.set(
            0.08 + mouse.y * 0.1,
            -0.16 - Math.sin(angle) * 0.24 + mouse.x * 0.14,
            Math.sin(elapsed * 0.7 + i) * 0.04
          );
          tile.setActive(i === capIdx ? 0.85 : 0.28);
        } else if (sec === 'capabilities') {
          if (i === capIdx) {
            tile.targetPos.set(
              orbPos.x - (isMobile ? 0.2 : 0.72),
              orbPos.y + 0.12 + bob * 0.5,
              1.15
            );
            tile.targetScale = isMobile ? 0.95 : 1.32;
            tile.group.rotation.set(mouse.y * 0.1, -0.15 + mouse.x * 0.18, 0);
            tile.setActive(1.0);
          } else {
            const relIdx = (i - capIdx + tileCount) % tileCount;
            const ringAngle = (relIdx / (tileCount - 1)) * Math.PI * 1.25 - Math.PI * 0.55;
            tile.targetPos.set(
              orbPos.x + Math.sin(ringAngle) * 1.65,
              orbPos.y - 0.4 + Math.cos(ringAngle) * 1.05 + bob,
              -0.35
            );
            tile.targetScale = 0.55;
            tile.group.rotation.set(0.15, -0.35, 0.08 * relIdx);
            tile.setActive(0.08);
          }
        } else if (sec === 'work') {
          const activeTile = workIdx % tileCount;
          if (i === activeTile) {
            tile.targetPos.set(isMobile ? 0 : -0.82, 0.35 + bob * 0.4, 1.05);
            tile.targetScale = isMobile ? 1.0 : 1.38;
            tile.group.rotation.set(0.05 + mouse.y * 0.12, 0.22 + mouse.x * 0.18, 0);
            tile.setActive(1.0);
          } else {
            const angle = elapsed * 0.3 + i * 1.3;
            tile.targetPos.set(
              -0.9 + Math.cos(angle) * 1.4,
              -0.1 + Math.sin(angle) * 0.85,
              -0.9
            );
            tile.targetScale = 0.42;
            tile.group.rotation.set(0.2, angle * 0.4, 0);
            tile.setActive(0.15);
          }
        } else if (sec === 'process') {
          const wristAngle = elapsed * 0.75 + (i / tileCount) * Math.PI * 2;
          const r = isMobile ? 0.85 : 1.15;
          tile.targetPos.set(
            hand.handPivot.position.x + Math.cos(wristAngle) * r,
            hand.handPivot.position.y - 0.45 + Math.sin(wristAngle) * 0.28 + bob * 0.4,
            hand.handPivot.position.z + Math.sin(wristAngle) * 0.75
          );
          tile.targetScale = 0.46;
          tile.group.rotation.set(0.12, -wristAngle, 0.08);
          tile.setActive(i === procStep ? 0.95 : 0.25);
        } else if (sec === 'collab') {
          const spreadAngle = ((i - 2) / 2.2) * 0.95;
          tile.targetPos.set(
            Math.sin(spreadAngle) * (isMobile ? 1.3 : 2.1),
            0.35 + Math.cos(spreadAngle) * 0.6 + bob,
            -0.65
          );
          tile.targetScale = 0.58;
          tile.group.rotation.set(0.08, -spreadAngle * 0.35, 0);
          tile.setActive(0.45);
        } else if (sec === 'inquiry') {
          const cx = isMobile ? 0 : 1.45;
          const offsets = [
            [-0.95, 0.95, 0.2],
            [0.85, 1.1, -0.15],
            [1.65, 0.15, 0.3],
            [0.25, -0.35, 0.55],
            [-0.75, -0.95, 0.1],
          ];
          const [ox, oy, oz] = offsets[i % offsets.length];
          tile.targetPos.set(cx + ox, oy + bob, oz);
          tile.targetScale = 0.62 + Math.min(topicCnt, 4) * 0.04;
          tile.group.rotation.set(mouse.y * 0.15, mouse.x * 0.2, Math.sin(elapsed + i) * 0.08);
          tile.setActive(i < Math.max(1, topicCnt) ? 0.95 : 0.3);
          lineOpacityTarget = 0.32;
        } else {
          tile.targetPos.set(1.6 + (i - 2) * 0.8, 0.5 + bob, -2.1);
          tile.targetScale = 0.38;
          tile.setActive(0.15);
        }

        if (!tilesInitialized) {
          tile.pos.copy(tile.targetPos);
          tile.scale = tile.targetScale;
        } else {
          tile.pos.lerp(tile.targetPos, kTile);
          tile.scale += (tile.targetScale - tile.scale) * kTile;
        }
        tile.group.position.copy(tile.pos);
        tile.group.scale.setScalar(tile.scale);
      });
      tilesInitialized = true;

      constellationLinesMat.opacity += (lineOpacityTarget - constellationLinesMat.opacity) * 0.08;
      if (constellationLinesMat.opacity > 0.01) {
        const posArr = constellationLinesGeo.attributes.position.array;
        for (let i = 0; i < tileCount; i++) {
          const a = tiles[i].pos;
          const b = tiles[(i + 1) % tileCount].pos;
          posArr[i * 6] = a.x;
          posArr[i * 6 + 1] = a.y;
          posArr[i * 6 + 2] = a.z;
          posArr[i * 6 + 3] = b.x;
          posArr[i * 6 + 4] = b.y;
          posArr[i * 6 + 5] = b.z;
        }
        constellationLinesGeo.attributes.position.needsUpdate = true;
      }

      camera.position.x += (mouse.x * 0.18 - camera.position.x) * 0.04;
      camera.position.y += (0.1 + mouse.y * 0.12 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      bg.dispose();
      tiles.forEach((t) => t.dispose());
      constellationLinesGeo.dispose();
      constellationLinesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 65% 42%, rgba(244,168,150,0.22) 0%, rgba(123,97,255,0.24) 32%, #070511 75%)',
        }}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
