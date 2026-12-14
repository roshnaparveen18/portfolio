import * as THREE from 'three';

export function createVolumetricBackground() {
  const group = new THREE.Group();

  const uniforms = {
    uTime: { value: 0 },
    uOrigin: { value: new THREE.Vector2(0.62, 0.56) },
    uIntensity: { value: 1.0 },
    uWarmth: { value: 1.0 },
    uColorCore: { value: new THREE.Color('#ffd6c9') },
    uColorMid: { value: new THREE.Color('#6644d9') },
    uColorEdge: { value: new THREE.Color('#070511') },
  };

  const rayShader = new THREE.ShaderMaterial({
    uniforms,
    depthWrite: false,
    transparent: true,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec2 uOrigin;
      uniform float uIntensity;
      uniform float uWarmth;
      uniform vec3 uColorCore;
      uniform vec3 uColorMid;
      uniform vec3 uColorEdge;
      varying vec2 vUv;

      float hash(float n) {
        return fract(sin(n) * 43758.5453123);
      }

      void main() {
        vec2 delta = vUv - uOrigin;
        // Aspect-normalized radial distance
        vec2 aspectDelta = vec2(delta.x * 1.45, delta.y);
        float dist = length(aspectDelta);
        float angle = atan(aspectDelta.y, aspectDelta.x);

        // Multi-layered soft volumetric light rays
        float ray1 = pow(0.5 + 0.5 * sin(angle * 7.0 + uTime * 0.22), 2.5);
        float ray2 = pow(0.5 + 0.5 * sin(angle * 13.0 - uTime * 0.16 + 1.4), 3.2);
        float ray3 = pow(0.5 + 0.5 * cos(angle * 4.0 + uTime * 0.11), 2.0);
        float rays = (ray1 * 0.45 + ray2 * 0.35 + ray3 * 0.3);

        // Radial attenuation from glowing fingertip origin
        float coreGlow = exp(-dist * 4.8);
        float midNebula = exp(-dist * 1.85);
        float rayFalloff = exp(-dist * 1.7) * smoothstep(0.02, 0.22, dist);

        vec3 base = mix(uColorEdge, uColorMid, clamp(midNebula * 0.82, 0.0, 1.0));
        vec3 warmBeam = mix(uColorMid * 1.35, uColorCore, clamp(coreGlow * 0.9 + uWarmth * 0.35, 0.0, 1.0));

        vec3 col = base;
        col += warmBeam * rays * rayFalloff * 0.72 * uIntensity;
        col += uColorCore * coreGlow * 0.55 * uIntensity;

        // Subtle violet ambient sweep bottom-left
        float cornerGlow = exp(-length(vUv - vec2(0.15, 0.2)) * 2.2);
        col += vec3(0.22, 0.11, 0.42) * cornerGlow * 0.45;

        float alpha = clamp(midNebula * 0.85 + coreGlow * 0.9 + rays * rayFalloff * 0.5, 0.18, 0.96);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });

  const plane = new THREE.Mesh(new THREE.PlaneGeometry(24, 14), rayShader);
  plane.position.set(0, 0, -5.5);
  group.add(plane);

  // Soft cosmic dust particles
  const count = 160;
  const positions = new Float32Array(count * 3);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1.2;
    phases[i] = Math.random() * Math.PI * 2;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const spriteCanvas = document.createElement('canvas');
  spriteCanvas.width = 64;
  spriteCanvas.height = 64;
  const ctx = spriteCanvas.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 240, 210, 1)');
  grad.addColorStop(0.35, 'rgba(255, 196, 130, 0.55)');
  grad.addColorStop(1, 'rgba(130, 95, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const spriteTex = new THREE.CanvasTexture(spriteCanvas);
  const particleMat = new THREE.PointsMaterial({
    size: 0.11,
    map: spriteTex,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const particles = new THREE.Points(particleGeo, particleMat);
  group.add(particles);

  return {
    group,
    uniforms,
    particles,
    phases,
    update(time, originX, originY, intensity = 1.0) {
      uniforms.uTime.value = time;
      uniforms.uOrigin.value.lerp(new THREE.Vector2(originX, originY), 0.08);
      uniforms.uIntensity.value += (intensity - uniforms.uIntensity.value) * 0.08;

      const posAttr = particleGeo.attributes.position;
      for (let i = 0; i < count; i++) {
        const phase = phases[i];
        posAttr.array[i * 3 + 1] += Math.sin(time * 0.5 + phase) * 0.0012;
        posAttr.array[i * 3] += Math.cos(time * 0.35 + phase) * 0.0009;
      }
      posAttr.needsUpdate = true;
    },
    dispose() {
      plane.geometry.dispose();
      rayShader.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      spriteTex.dispose();
    },
  };
}
