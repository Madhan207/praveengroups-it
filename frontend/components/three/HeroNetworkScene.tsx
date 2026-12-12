"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface OrbitItem {
  label: string;
  sublabel: string;
  logoPath: string;
  accent: string;
  radius: number;
  speed: number;
  phase: number;
  yOffset: number;
}

const CENTER_LOGO_PATH = "/images/logos/pg-group.png";
const CENTER_LABEL = "Praveen Groups of Companies";
const CENTER_SUBLABEL = "Holding Company & Corporate Headquarters";

const ORBIT_LOGOS: OrbitItem[] = [
  {
    label: "PraveenMart",
    sublabel: "E-Commerce Division",
    logoPath: "/images/logos/ecommerce.png",
    accent: "#FB923C",
    radius: 1.85,
    speed: 0.25,
    phase: 0,
    yOffset: 0.42,
  },
  {
    label: "Praveen Events & Studios",
    sublabel: "Service Division",
    logoPath: "/images/logos/service.png",
    accent: "#60A5FA",
    radius: 1.85,
    speed: 0.25,
    phase: (Math.PI * 2) / 5,
    yOffset: -0.35,
  },
  {
    label: "Praveen Welfare & Educational Trust",
    sublabel: "Trust Division",
    logoPath: "/images/logos/trust.png",
    accent: "#C9A45C",
    radius: 1.85,
    speed: 0.25,
    phase: (Math.PI * 4) / 5,
    yOffset: 0.35,
  },
  {
    label: "Praveen Transports",
    sublabel: "Travels & Transport Division",
    logoPath: "/images/logos/transports.png",
    accent: "#F97316",
    radius: 1.85,
    speed: 0.25,
    phase: (Math.PI * 6) / 5,
    yOffset: -0.4,
  },
  {
    label: "Praveen Groups Corporate IT",
    sublabel: "Holding & Digital Solutions",
    logoPath: "/images/logos/pg-group.png",
    accent: "#38BDF8",
    radius: 1.85,
    speed: 0.25,
    phase: (Math.PI * 8) / 5,
    yOffset: 0.08,
  },
];

function useLogoSpriteTexture(logoPath: string, isCenter = false): THREE.CanvasTexture {
  const texture = useMemo(() => {
    const size = isCenter ? 512 : 384;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d")!;

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const cx = size / 2;
      const cy = size / 2;
      ctx.clearRect(0, 0, size, size);

      const halo = ctx.createRadialGradient(cx, cy, size * 0.05, cx, cy, size * 0.48);
      halo.addColorStop(0, "rgba(255, 255, 255, 0.92)");
      halo.addColorStop(0.58, "rgba(245, 247, 251, 0.78)");
      halo.addColorStop(0.84, "rgba(226, 232, 240, 0.24)");
      halo.addColorStop(1, "rgba(255, 255, 255, 0)");

      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.48, 0, Math.PI * 2);
      ctx.fillStyle = halo;
      ctx.fill();

      ctx.save();
      ctx.shadowColor = "rgba(255, 255, 255, 0.95)";
      ctx.shadowBlur = isCenter ? 14 : 10;
      const pad = size * 0.16;
      const drawSize = size - pad * 2;
      ctx.drawImage(img, pad, pad, drawSize, drawSize);
      ctx.restore();

      tex.needsUpdate = true;
    };
    img.src = logoPath;

    return tex;
  }, [logoPath, isCenter]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return texture;
}

interface HeroNetworkSceneProps {
  isMobile: boolean;
}

export function HeroNetworkScene({ isMobile }: HeroNetworkSceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const satRefs = useRef<(THREE.Group | null)[]>([]);
  const lineRefs = useRef<(THREE.Line | null)[]>([]);
  const { pointer } = useThree();

  // "center" or index 0..4
  const [hoveredKey, setHoveredKey] = useState<"center" | number | null>(null);

  useEffect(() => {
    document.body.style.cursor = hoveredKey !== null ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hoveredKey]);

  const centerTexture = useLogoSpriteTexture(CENTER_LOGO_PATH, true);
  const tex0 = useLogoSpriteTexture(ORBIT_LOGOS[0].logoPath);
  const tex1 = useLogoSpriteTexture(ORBIT_LOGOS[1].logoPath);
  const tex2 = useLogoSpriteTexture(ORBIT_LOGOS[2].logoPath);
  const tex3 = useLogoSpriteTexture(ORBIT_LOGOS[3].logoPath);
  const tex4 = useLogoSpriteTexture(ORBIT_LOGOS[4].logoPath);
  const satTextures = [tex0, tex1, tex2, tex3, tex4];

  const particleCount = isMobile ? 70 : 140;

  const particlePositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.15 + (i % 5) * 0.16;
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, [particleCount]);

  const connectorLines = useMemo(() => {
    return ORBIT_LOGOS.map((item) => {
      const geom = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(item.radius, item.yOffset, 0),
      ]);
      const mat = new THREE.LineBasicMaterial({
        color: item.accent,
        transparent: true,
        opacity: 0.65,
      });
      return new THREE.Line(geom, mat);
    });
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (rootRef.current) {
      const targetX = pointer.y * 0.12;
      const targetY = pointer.x * 0.16;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetX,
        0.04
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetY,
        0.04
      );
      rootRef.current.position.y = Math.sin(t * 0.65) * 0.05;
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.16;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.12;

    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.03;
    }

    ORBIT_LOGOS.forEach((item, idx) => {
      const angle = t * item.speed + item.phase;
      const x = Math.cos(angle) * item.radius;
      const z = Math.sin(angle) * item.radius * 0.58;
      const y = item.yOffset + Math.sin(angle) * 0.42;

      const satGroup = satRefs.current[idx];
      if (satGroup) {
        satGroup.position.set(x, y, z);
        const depthScale = 0.94 + (z / item.radius + 1) * 0.14;
        const hoverBoost = hoveredKey === idx ? 1.18 : 1.0;
        satGroup.scale.setScalar(depthScale * hoverBoost);
      }

      const line = lineRefs.current[idx];
      if (line) {
        const posAttr = line.geometry.getAttribute("position") as THREE.BufferAttribute;
        posAttr.setXYZ(1, x, y, z);
        posAttr.needsUpdate = true;
      }
    });
  });

  const centerScale = hoveredKey === "center" ? 1.76 : 1.62;

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 5, 5]} intensity={1.35} color="#60A5FA" />
      <pointLight position={[-4, -2, 3]} intensity={1.0} color="#C9A45C" />

      <group ref={rootRef} position={[0, 0, 0]}>
        <mesh renderOrder={1}>
          <icosahedronGeometry args={[1.78, 2]} />
          <meshBasicMaterial
            color="#60A5FA"
            wireframe
            transparent
            opacity={0.14}
            depthWrite={false}
          />
        </mesh>

        <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.2, 0]} renderOrder={2}>
          <torusGeometry args={[1.96, 0.015, 12, 96]} />
          <meshStandardMaterial
            color="#3478F6"
            emissive="#3478F6"
            emissiveIntensity={0.6}
            transparent
            opacity={0.6}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 3.2, 0.45, 0]} renderOrder={2}>
          <torusGeometry args={[1.6, 0.012, 12, 96]} />
          <meshStandardMaterial
            color="#C9A45C"
            emissive="#C9A45C"
            emissiveIntensity={0.55}
            transparent
            opacity={0.52}
          />
        </mesh>

        {connectorLines.map((lineObj, idx) => (
          <primitive
            key={`conn-${idx}`}
            object={lineObj}
            renderOrder={3}
            ref={(el: THREE.Line | null) => {
              lineRefs.current[idx] = el;
            }}
          />
        ))}

        {/* Center Praveen Groups Logo with Hover Name Tooltip */}
        <group position={[0, 0, 0]}>
          <sprite
            scale={[centerScale, centerScale, 1]}
            renderOrder={10}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredKey("center");
            }}
            onPointerOut={() => setHoveredKey(null)}
          >
            <spriteMaterial
              map={centerTexture}
              transparent
              depthTest={false}
              depthWrite={false}
            />
          </sprite>
          {hoveredKey === "center" && (
            <Html position={[0, 0.96, 0]} center style={{ pointerEvents: "none" }}>
              <div className="whitespace-nowrap rounded-xl border border-metallic-gold/50 bg-deep-navy/95 px-3.5 py-2 text-center shadow-xl backdrop-blur-md">
                <p className="font-heading text-xs font-bold text-white">{CENTER_LABEL}</p>
                <p className="text-[10px] font-medium text-metallic-gold">{CENTER_SUBLABEL}</p>
              </div>
            </Html>
          )}
        </group>

        {/* Five Revolving Logos with Hover Name Tooltip */}
        {ORBIT_LOGOS.map((item, idx) => (
          <group
            key={item.label}
            ref={(el) => {
              satRefs.current[idx] = el;
            }}
          >
            <sprite
              scale={[1.0, 1.0, 1]}
              renderOrder={12}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredKey(idx);
              }}
              onPointerOut={() => setHoveredKey(null)}
            >
              <spriteMaterial
                map={satTextures[idx]}
                transparent
                depthTest={false}
                depthWrite={false}
              />
            </sprite>
            {hoveredKey === idx && (
              <Html position={[0, 0.68, 0]} center style={{ pointerEvents: "none" }}>
                <div className="whitespace-nowrap rounded-xl border border-electric-blue/50 bg-deep-navy/95 px-3 py-1.5 text-center shadow-xl backdrop-blur-md">
                  <p className="font-heading text-xs font-bold text-white">{item.label}</p>
                  <p className="text-[10px] font-medium text-electric-blue">{item.sublabel}</p>
                </div>
              </Html>
            )}
          </group>
        ))}
      </group>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#9EC3FF"
          size={isMobile ? 0.03 : 0.022}
          transparent
          opacity={0.5}
          sizeAttenuation
        />
      </points>
    </>
  );
}
