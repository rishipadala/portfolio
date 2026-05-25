'use client';

import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

/* ═══════════════════════════════════════════════════════════════
   HERO 3D — Dark Interactive Sculpture

   A professional torus-knot sculpture with:
   • 360° mouse-driven rotation (move mouse = rotate object)
   • PBR glossy dark-metal material with studio-lit reflections
   • Subtle organic noise morphing (alive, breathing surface)
   • Custom studio environment (Lightformers, no external HDR)
   • Zero colour. Monochrome dark premium.
   ═══════════════════════════════════════════════════════════════ */

/* ─── Simplex 3D Noise (Ashima / stegu) — injected into PBR vertex shader ─── */
const NOISE_GLSL = `
  vec3 mod289(vec3 x){ return x - floor(x*(1.0/289.0))*289.0; }
  vec4 mod289(vec4 x){ return x - floor(x*(1.0/289.0))*289.0; }
  vec4 permute(vec4 x){ return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159-0.85373472095314*r; }
  float snoise(vec3 v){
    const vec2 C=vec2(1.0/6.0,1.0/3.0);
    const vec4 D=vec4(0.0,0.5,1.0,2.0);
    vec3 i=floor(v+dot(v,C.yyy));
    vec3 x0=v-i+dot(i,C.xxx);
    vec3 g=step(x0.yzx,x0.xyz);
    vec3 l=1.0-g;
    vec3 i1=min(g.xyz,l.zxy);
    vec3 i2=max(g.xyz,l.zxy);
    vec3 x1=x0-i1+C.xxx;
    vec3 x2=x0-i2+C.yyy;
    vec3 x3=x0-D.yyy;
    i=mod289(i);
    vec4 p=permute(permute(permute(
        i.z+vec4(0.0,i1.z,i2.z,1.0))
      + i.y+vec4(0.0,i1.y,i2.y,1.0))
      + i.x+vec4(0.0,i1.x,i2.x,1.0));
    float n_=0.142857142857;
    vec3 ns=n_*D.wyz-D.xzx;
    vec4 j=p-49.0*floor(p*ns.z*ns.z);
    vec4 x_=floor(j*ns.z);
    vec4 y_=floor(j-7.0*x_);
    vec4 x=x_*ns.x+ns.yyyy;
    vec4 y=y_*ns.x+ns.yyyy;
    vec4 h=1.0-abs(x)-abs(y);
    vec4 b0=vec4(x.xy,y.xy);
    vec4 b1=vec4(x.zw,y.zw);
    vec4 s0=floor(b0)*2.0+1.0;
    vec4 s1=floor(b1)*2.0+1.0;
    vec4 sh=-step(h,vec4(0.0));
    vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
    vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
    vec3 p0=vec3(a0.xy,h.x);
    vec3 p1=vec3(a0.zw,h.y);
    vec3 p2=vec3(a1.xy,h.z);
    vec3 p3=vec3(a1.zw,h.w);
    vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
    vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
    m=m*m;
    return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }
`;

/* ═══════════════════════════════════════════════════════════════
   INTERACTIVE SCULPTURE — Torus knot with PBR + noise morphing
   Mouse controls full 360° rotation
   ═══════════════════════════════════════════════════════════════ */
function InteractiveSculpture({ setIsHovered }) {
  const groupRef  = useRef();
  const meshRef   = useRef();
  const shaderRef = useRef(null);
  const autoRotZ  = useRef(0);

  /* Inject subtle noise displacement into PBR vertex shader */
  const onBeforeCompile = useCallback((shader) => {
    shader.uniforms.uTime = { value: 0 };

    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
      uniform float uTime;
      ${NOISE_GLSL}`
    );

    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float n  = snoise(transformed * 0.5 + uTime * 0.12) * 0.07;
      float n2 = snoise(transformed * 1.1 - uTime * 0.09) * 0.035;
      transformed += objectNormal * (n + n2);`
    );

    shaderRef.current = shader;
  }, []);

  useFrame((state, delta) => {
    const { pointer } = state;

    /* ── Noise time ── */
    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value += delta;
    }

    /* ── 360° mouse rotation ──
       Full viewport width  = 360° Y
       Full viewport height = ±70° X */
    const targetY = pointer.x * Math.PI;
    const targetX = pointer.y * Math.PI * 0.38;
    groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.035;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.035;

    /* ── Slow auto-spin on Z (always alive) ── */
    autoRotZ.current += delta * 0.06;
    meshRef.current.rotation.z = autoRotZ.current;
  });

  return (
    <group ref={groupRef} scale={1.5}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setIsHovered(true); }}
        onPointerOut={() => setIsHovered(false)}
      >
        <torusKnotGeometry args={[1.6, 0.5, 256, 64, 2, 3]} />
        <meshPhysicalMaterial
          color="#080808"
          roughness={0.08}
          metalness={0.97}
          clearcoat={0.5}
          clearcoatRoughness={0.08}
          envMapIntensity={0.9}
          onBeforeCompile={onBeforeCompile}
        />
      </mesh>
    </group>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HERO 3D — Main export
   Canvas + Studio lighting + Environment
   ═══════════════════════════════════════════════════════════════ */
export default function Hero3D() {
  const [isHovered, setIsHovered] = useState(false);

  /* Sync with custom cursor */
  useEffect(() => {
    const cur = document.querySelector('.cur');
    if (!cur) return;
    isHovered ? cur.classList.add('is-hover') : cur.classList.remove('is-hover');
  }, [isHovered]);

  return (
    <div
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, zIndex: 0 }}
    >
      <Canvas
        camera={{ position: [0, 0, 14], fov: 45, near: 0.1, far: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 0.85;
        }}
      >
        {/* ── Studio environment for PBR reflections ── */}
        <Environment resolution={256} background={false}>
          {/* Key light — upper right */}
          <Lightformer
            form="rect"
            intensity={2}
            position={[4, 5, 3]}
            scale={[10, 5, 1]}
            rotation-y={Math.PI / 4}
          />
          {/* Rim light — back left (strongest — edge separation) */}
          <Lightformer
            form="ring"
            intensity={3}
            position={[-5, 1, -4]}
            scale={4}
          />
          {/* Fill — bottom (subtle) */}
          <Lightformer
            form="rect"
            intensity={0.4}
            position={[0, -6, 0]}
            rotation-x={Math.PI / 2}
            scale={[20, 20, 1]}
          />
          {/* Accent — upper left (softer secondary) */}
          <Lightformer
            form="rect"
            intensity={0.8}
            position={[-3, 4, 2]}
            scale={[6, 3, 1]}
            rotation-y={-Math.PI / 4}
          />
        </Environment>

        {/* ── Direct lighting for specular punch ── */}
        <spotLight
          position={[8, 6, 8]}
          intensity={20}
          angle={0.5}
          penumbra={0.6}
          decay={2}
        />
        <pointLight position={[-6, -3, 6]} intensity={5} decay={2} />
        <ambientLight intensity={0.015} />

        <InteractiveSculpture setIsHovered={setIsHovered} />
      </Canvas>
    </div>
  );
}
