import * as THREE from 'three';

function createRoundedSquareShape(size, radius) {
  const half = size / 2;
  const r = Math.min(radius, half);
  const shape = new THREE.Shape();
  shape.moveTo(-half + r, -half);
  shape.lineTo(half - r, -half);
  shape.quadraticCurveTo(half, -half, half, -half + r);
  shape.lineTo(half, half - r);
  shape.quadraticCurveTo(half, half, half - r, half);
  shape.lineTo(-half + r, half);
  shape.quadraticCurveTo(-half, half, -half, half - r);
  shape.lineTo(-half, -half + r);
  shape.quadraticCurveTo(-half, -half, -half + r, -half);
  return shape;
}

function drawGlyph(ctx, iconKey, cx, cy, size, accent) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#ffffff';
  ctx.fillStyle = accent;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const s = size * 0.36;

  if (iconKey === 'code') {
    // < / > brackets
    ctx.beginPath();
    ctx.moveTo(-s * 0.35, -s * 0.48);
    ctx.lineTo(-s * 0.85, 0);
    ctx.lineTo(-s * 0.35, s * 0.48);
    ctx.moveTo(s * 0.35, -s * 0.48);
    ctx.lineTo(s * 0.85, 0);
    ctx.lineTo(s * 0.35, s * 0.48);
    ctx.moveTo(s * 0.14, -s * 0.56);
    ctx.lineTo(-s * 0.14, s * 0.56);
    ctx.stroke();
  } else if (iconKey === 'radar') {
    // Geospatial pin + orbital waves
    ctx.beginPath();
    ctx.arc(0, -s * 0.15, s * 0.42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -s * 0.15, s * 0.15, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, s * 0.05, s * 0.78, Math.PI * 1.15, Math.PI * 1.85);
    ctx.strokeStyle = accent;
    ctx.stroke();
  } else if (iconKey === 'layers') {
    // Stacked isometric layers
    for (let i = -1; i <= 1; i++) {
      const y = i * s * 0.42;
      ctx.beginPath();
      ctx.moveTo(0, y - s * 0.25);
      ctx.lineTo(s * 0.72, y);
      ctx.lineTo(0, y + s * 0.25);
      ctx.lineTo(-s * 0.72, y);
      ctx.closePath();
      ctx.strokeStyle = i === -1 ? accent : '#ffffff';
      ctx.stroke();
    }
  } else if (iconKey === 'sparkles') {
    // 4-point star + secondary star
    const star = (ox, oy, r, col) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(ox, oy - r);
      ctx.quadraticCurveTo(ox, oy, ox + r, oy);
      ctx.quadraticCurveTo(ox, oy, ox, oy + r);
      ctx.quadraticCurveTo(ox, oy, ox - r, oy);
      ctx.quadraticCurveTo(ox, oy, ox, oy - r);
      ctx.fill();
    };
    star(-s * 0.12, 0, s * 0.75, '#ffffff');
    star(s * 0.56, -s * 0.52, s * 0.34, accent);
  } else if (iconKey === 'cpu') {
    // Hardware chip
    const b = s * 0.52;
    ctx.strokeRect(-b, -b, b * 2, b * 2);
    ctx.fillStyle = accent;
    ctx.fillRect(-b * 0.42, -b * 0.42, b * 0.84, b * 0.84);
    for (const p of [-0.3, 0.3]) {
      ctx.beginPath();
      ctx.moveTo(p * s, -b);
      ctx.lineTo(p * s, -b - s * 0.26);
      ctx.moveTo(p * s, b);
      ctx.lineTo(p * s, b + s * 0.26);
      ctx.moveTo(-b, p * s);
      ctx.lineTo(-b - s * 0.26, p * s);
      ctx.moveTo(b, p * s);
      ctx.lineTo(b + s * 0.26, p * s);
      ctx.stroke();
    }
  } else {
    // Play / showcase glyph
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.68, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-s * 0.18, -s * 0.3);
    ctx.lineTo(s * 0.35, 0);
    ctx.lineTo(-s * 0.18, s * 0.3);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  }

  ctx.restore();
}

export function createIconTexture(iconKey, accent = '#FFB86C', label = '') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Glass backing gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 256, 256);
  bgGrad.addColorStop(0, 'rgba(255, 255, 255, 0.18)');
  bgGrad.addColorStop(0.45, 'rgba(34, 22, 74, 0.84)');
  bgGrad.addColorStop(1, 'rgba(13, 9, 30, 0.96)');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 256, 256);

  // Inner soft colored glow
  const glow = ctx.createRadialGradient(128, 118, 8, 128, 118, 115);
  glow.addColorStop(0, accent + '66');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle rim highlight
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
  ctx.lineWidth = 4;
  ctx.strokeRect(12, 12, 232, 232);

  drawGlyph(ctx, iconKey, 128, label ? 114 : 128, 190, accent);

  if (label) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.font = '600 22px "Space Grotesk", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label.toUpperCase(), 128, 214);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createGlassTile({ iconKey, accent = '#FFB86C', label = '', size = 0.72 }) {
  const group = new THREE.Group();

  const shape = createRoundedSquareShape(size, size * 0.22);
  const bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 4,
  });
  bodyGeo.center();

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#201542'),
    metalness: 0.12,
    roughness: 0.18,
    transmission: 0.32,
    transparent: true,
    opacity: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.12,
    emissive: new THREE.Color(accent),
    emissiveIntensity: 0.08,
  });

  const body = new THREE.Mesh(bodyGeo, bodyMat);
  group.add(body);

  // Front face crisp icon decal
  const tex = createIconTexture(iconKey, accent, label);
  const faceGeo = new THREE.PlaneGeometry(size * 0.86, size * 0.86);
  const faceMat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity: 0.95,
  });
  const face = new THREE.Mesh(faceGeo, faceMat);
  face.position.z = 0.073;
  group.add(face);

  // Luminous border rim
  const edgesGeo = new THREE.EdgesGeometry(bodyGeo, 25);
  const edgesMat = new THREE.LineBasicMaterial({
    color: new THREE.Color(accent),
    transparent: true,
    opacity: 0.45,
  });
  const rim = new THREE.LineSegments(edgesGeo, edgesMat);
  group.add(rim);

  return {
    group,
    bodyMat,
    edgesMat,
    faceMat,
    setActive(activeAmount) {
      bodyMat.emissiveIntensity = 0.08 + activeAmount * 0.32;
      edgesMat.opacity = 0.35 + activeAmount * 0.65;
    },
    dispose() {
      bodyGeo.dispose();
      bodyMat.dispose();
      faceGeo.dispose();
      faceMat.dispose();
      tex.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
    },
  };
}
