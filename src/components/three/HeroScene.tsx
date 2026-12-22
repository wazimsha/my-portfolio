"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

const GREEN = "#95bf47";

/** Builds a small canvas texture so the floating "product cards" look like UI tiles. */
function useCardTexture(title: string, price: string, hue: string) {
  return useMemo(() => {
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = 360;
    c.height = 460;
    const ctx = c.getContext("2d")!;
    const g = ctx.createLinearGradient(0, 0, 360, 460);
    g.addColorStop(0, "#0f1512");
    g.addColorStop(1, "#050807");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 360, 460);
    // product "image"
    const pg = ctx.createRadialGradient(180, 170, 10, 180, 170, 170);
    pg.addColorStop(0, hue);
    pg.addColorStop(1, "#0b0f0d");
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.roundRect(24, 24, 312, 270, 22);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.font = "600 30px sans-serif";
    ctx.fillText(title, 28, 345);
    ctx.fillStyle = GREEN;
    ctx.font = "700 32px sans-serif";
    ctx.fillText(price, 28, 392);
    ctx.fillStyle = GREEN;
    ctx.beginPath();
    ctx.roundRect(232, 362, 100, 44, 22);
    ctx.fill();
    ctx.fillStyle = "#08110a";
    ctx.font = "700 20px sans-serif";
    ctx.fillText("ADD", 262, 391);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [title, price, hue]);
}

function ProductCard({
  position,
  rotation,
  title,
  price,
  hue,
  speed = 1.4,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  title: string;
  price: string;
  hue: string;
  speed?: number;
}) {
  const tex = useCardTexture(title, price, hue);
  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={1.1}>
      <group position={position} rotation={rotation}>
        <RoundedBox args={[1.1, 1.4, 0.05]} radius={0.06} smoothness={4}>
          <meshPhysicalMaterial color="#111814" metalness={0.4} roughness={0.35} clearcoat={1} />
        </RoundedBox>
        {tex && (
          <mesh position={[0, 0, 0.027]}>
            <planeGeometry args={[1.02, 1.3]} />
            <meshBasicMaterial map={tex} toneMapped={false} />
          </mesh>
        )}
      </group>
    </Float>
  );
}

function Coin({ position, delay = 0 }: { position: [number, number, number]; delay?: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((s) => {
    ref.current.rotation.y = s.clock.elapsedTime * 1.6 + delay;
  });
  return (
    <Float speed={2} floatIntensity={1.6} rotationIntensity={0.2}>
      <mesh ref={ref} position={position} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.05, 48]} />
        <meshStandardMaterial color="#d9f99d" metalness={1} roughness={0.18} />
      </mesh>
    </Float>
  );
}

function GlassBag() {
  const group = useRef<THREE.Group>(null!);
  const core = useRef<THREE.Mesh>(null!);
  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      state.pointer.x * 0.7 + Math.sin(t * 0.35) * 0.3,
      3,
      dt,
    );
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -state.pointer.y * 0.25, 3, dt);
    core.current.rotation.x = t * 0.4;
    core.current.rotation.y = t * 0.6;
  });

  return (
    <group ref={group}>
      {/* bag body */}
      <RoundedBox args={[1.9, 2.2, 0.85]} radius={0.12} smoothness={6} position={[0, -0.15, 0]}>
        <MeshTransmissionMaterial
          backside
          samples={6}
          resolution={512}
          thickness={0.55}
          roughness={0.06}
          ior={1.4}
          chromaticAberration={0.08}
          anisotropy={0.25}
          distortion={0.25}
          distortionScale={0.4}
          temporalDistortion={0.08}
          color="#f2fff0"
          background={new THREE.Color("#0c1408")}
          attenuationColor="#b6f09c"
          attenuationDistance={2.4}
        />
      </RoundedBox>
      {/* handles */}
      {[-0.22, 0.22].map((z) => (
        <mesh key={z} position={[0, 0.95, z]}>
          <torusGeometry args={[0.5, 0.055, 24, 64, Math.PI]} />
          <meshStandardMaterial color={GREEN} metalness={0.7} roughness={0.22} />
        </mesh>
      ))}
      {/* glowing core */}
      <mesh ref={core} position={[0, -0.15, 0]}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color={GREEN}
          emissive="#6fbf2b"
          emissiveIntensity={2.2}
          flatShading
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/** Soft green glow behind the bag: gives the transmission glass something to refract. */
function Backdrop() {
  const tex = useMemo(() => {
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
    g.addColorStop(0, "rgba(190,242,100,0.9)");
    g.addColorStop(0.35, "rgba(149,191,71,0.35)");
    g.addColorStop(0.7, "rgba(45,212,191,0.08)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  if (!tex) return null;
  return (
    <mesh position={[0, 0, -3]}>
      <planeGeometry args={[9, 9]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function Rig() {
  useFrame((state, dt) => {
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * 0.6, 2, dt);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, 0.2 + state.pointer.y * 0.4, 2, dt);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.2, 7], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 5, 4]} intensity={1.2} />
        <pointLight position={[-3, -1, 2]} intensity={12} color={GREEN} />

        <Backdrop />
        <GlassBag />

        <ProductCard position={[-1.75, 0.95, -1.2]} rotation={[0, 0.45, -0.06]} title="Classic Sneaker" price="AED 349" hue="#ef4444" />
        <ProductCard position={[1.8, 0.7, -1.4]} rotation={[0, -0.5, 0.05]} title="Sport Shades" price="$ 189" hue="#38bdf8" speed={1.1} />
        <ProductCard position={[1.35, -1.25, 0.3]} rotation={[0.1, -0.35, 0.08]} title="Beach Tote" price="$ 64" hue="#2dd4bf" speed={1.7} />

        <Coin position={[-1.6, -1.2, 0.8]} />
        <Coin position={[-2.0, -0.45, 0.2]} delay={1} />
        <Coin position={[1.2, 1.55, 0.5]} delay={2} />

        <Sparkles count={70} scale={[7, 4.5, 3]} size={2.2} speed={0.35} color={GREEN} opacity={0.7} />

        <ContactShadows position={[0, -1.85, 0]} opacity={0.55} scale={9} blur={2.6} far={3} color="#0a1a05" />

        {/* Studio lighting built from light-formers, no HDR download needed */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} />
            <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
            <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, -1, -1]} scale={2} />
            <Lightformer form="ring" color={GREEN} intensity={6} rotation-y={-Math.PI / 2} position={[8, 1, -1]} scale={6} />
            <Lightformer form="rect" color="#ffffff" intensity={1.5} position={[0, 0, 6]} scale={[10, 2, 1]} />
          </group>
        </Environment>

        <Rig />
      </Suspense>
    </Canvas>
  );
}
