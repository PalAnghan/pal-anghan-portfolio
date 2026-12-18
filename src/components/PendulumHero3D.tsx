import React, { Component, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { HeroTheme } from '../data/portfolio';

interface WebGLErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  WebGLErrorBoundaryState
> {
  state: WebGLErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function PendulumFallback({ accent }: { accent: string }) {
  return (
    <div
      className="w-full h-full flex items-center justify-center pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className="relative flex flex-col items-center">
        <div className="w-[1.5px] h-36 bg-white/30" />
        <div
          className="w-16 h-16 rounded-full border border-white/20 shadow-2xl"
          style={{ backgroundColor: accent }}
        />
      </div>
    </div>
  );
}

function DomainBobMesh({ theme }: { theme: HeroTheme }) {
  switch (theme.id) {
    case 'data-analytics':
      return (
        <group>
          {/* Smoked glass outer prism shell */}
          <mesh>
            <octahedronGeometry args={[0.64, 0]} />
            <meshPhysicalMaterial
              color="#14161D"
              metalness={0.2}
              roughness={0.12}
              transmission={0.48}
              transparent
              opacity={0.86}
              thickness={0.5}
              ior={1.52}
              clearcoat={1}
              clearcoatRoughness={0.08}
            />
          </mesh>
          {/* Inner brushed champagne-gold core */}
          <mesh scale={0.56} rotation={[0, Math.PI / 4, 0]}>
            <octahedronGeometry args={[0.62, 0]} />
            <meshStandardMaterial color={theme.accentBg} metalness={0.92} roughness={0.22} />
          </mesh>
          {/* Precision horizontal ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.76, 0.018, 14, 64]} />
            <meshStandardMaterial color={theme.accentBg} metalness={0.9} roughness={0.25} />
          </mesh>
        </group>
      );

    case 'bi-dashboards':
      return (
        <group>
          {/* Slate base monolith plinth */}
          <RoundedBox args={[0.92, 0.14, 0.56]} radius={0.03} position={[0, -0.42, 0]}>
            <meshStandardMaterial color="#0F172A" metalness={0.75} roughness={0.28} />
          </RoundedBox>
          {/* 4 Ascending Ice-Silver KPI Bars */}
          {[
            { x: -0.28, h: 0.34 },
            { x: -0.09, h: 0.56 },
            { x: 0.09, h: 0.74 },
            { x: 0.28, h: 0.96 },
          ].map((bar, i) => (
            <RoundedBox
              key={i}
              args={[0.13, bar.h, 0.22]}
              radius={0.02}
              position={[bar.x, -0.35 + bar.h / 2, 0]}
            >
              <meshStandardMaterial
                color={i === 3 ? theme.accentBg : '#94A3B8'}
                metalness={0.82}
                roughness={0.2}
              />
            </RoundedBox>
          ))}
          {/* Outer translucent glass enclosure */}
          <RoundedBox args={[1.04, 1.12, 0.66]} radius={0.04} position={[0, 0.06, 0]}>
            <meshPhysicalMaterial
              color="#1E293B"
              metalness={0.1}
              roughness={0.14}
              transmission={0.58}
              transparent
              opacity={0.42}
              clearcoat={1}
            />
          </RoundedBox>
        </group>
      );

    case 'frontend-web':
      return (
        <group>
          {/* Sleek 3D Glass Browser Cube */}
          <RoundedBox args={[0.96, 0.76, 0.24]} radius={0.045} smoothness={4}>
            <meshPhysicalMaterial
              color="#18191E"
              metalness={0.18}
              roughness={0.12}
              transmission={0.45}
              transparent
              opacity={0.85}
              clearcoat={1}
            />
          </RoundedBox>
          {/* Warm Alabaster UI Header Bar */}
          <RoundedBox args={[0.78, 0.11, 0.04]} radius={0.015} position={[0, 0.22, 0.13]}>
            <meshStandardMaterial color={theme.accentBg} metalness={0.35} roughness={0.3} />
          </RoundedBox>
          {/* UI Card Elements */}
          <RoundedBox args={[0.35, 0.34, 0.04]} radius={0.015} position={[-0.21, -0.08, 0.13]}>
            <meshStandardMaterial color={theme.accentBg} metalness={0.4} roughness={0.35} />
          </RoundedBox>
          <RoundedBox args={[0.35, 0.34, 0.04]} radius={0.015} position={[0.21, -0.08, 0.13]}>
            <meshStandardMaterial color="#D4AF7A" metalness={0.85} roughness={0.25} />
          </RoundedBox>
        </group>
      );

    case 'backend-apis':
      return (
        <group>
          {/* 4 Stacked Server Cylinder Tiers */}
          {[-0.36, -0.12, 0.12, 0.36].map((y, idx) => (
            <group key={idx} position={[0, y, 0]}>
              <mesh>
                <cylinderGeometry args={[0.52, 0.52, 0.14, 36]} />
                <meshStandardMaterial color="#121417" metalness={0.78} roughness={0.26} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
                <torusGeometry args={[0.53, 0.014, 12, 48]} />
                <meshStandardMaterial color={theme.accentBg} metalness={0.85} roughness={0.24} />
              </mesh>
            </group>
          ))}
          {/* Central Core Spine */}
          <mesh>
            <cylinderGeometry args={[0.14, 0.14, 0.98, 24]} />
            <meshStandardMaterial color={theme.accentBg} metalness={0.88} roughness={0.2} />
          </mesh>
        </group>
      );

    case 'full-stack':
      return (
        <group>
          {/* Interlocking Terracotta Coral Geometric Knot */}
          <mesh>
            <torusKnotGeometry args={[0.36, 0.11, 128, 24]} />
            <meshStandardMaterial color={theme.accentBg} metalness={0.68} roughness={0.24} />
          </mesh>
          {/* Outer Smoked-Glass Sphere */}
          <mesh>
            <sphereGeometry args={[0.66, 36, 36]} />
            <meshPhysicalMaterial
              color="#191412"
              metalness={0.12}
              roughness={0.1}
              transmission={0.62}
              transparent
              opacity={0.44}
              clearcoat={1}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2.6, 0.4, 0]}>
            <torusGeometry args={[0.76, 0.016, 12, 64]} />
            <meshStandardMaterial color={theme.accentBg} metalness={0.85} roughness={0.25} />
          </mesh>
        </group>
      );
  }
}

interface PendulumSceneProps {
  thetaRef: React.MutableRefObject<number>;
  theme: HeroTheme;
  isMobileOrTouch: boolean;
  prefersReducedMotion: boolean;
}

function PendulumScene({
  thetaRef,
  theme,
  isMobileOrTouch,
  prefersReducedMotion,
}: PendulumSceneProps) {
  const { viewport } = useThree();
  const pivotRef = useRef<THREE.Group>(null);
  const bobSpinRef = useRef<THREE.Group>(null);
  const popScaleRef = useRef(0.75);

  useEffect(() => {
    popScaleRef.current = 0.72;
  }, [theme.id]);

  useFrame((_, delta) => {
    const cableLen = viewport.height * 0.56;

    if (pivotRef.current) {
      pivotRef.current.position.set(0, viewport.height / 2, 0);
      pivotRef.current.rotation.z = thetaRef.current;
    }

    if (bobSpinRef.current) {
      bobSpinRef.current.position.set(0, -cableLen, 0);
      if (!prefersReducedMotion) {
        bobSpinRef.current.rotation.y += delta * 0.65;
        bobSpinRef.current.rotation.x = Math.sin(thetaRef.current) * 0.18;
      }
      const targetScale = isMobileOrTouch ? 0.72 : 1.0;
      popScaleRef.current = THREE.MathUtils.lerp(popScaleRef.current, targetScale, 0.14);
      bobSpinRef.current.scale.setScalar(popScaleRef.current);
    }
  });

  const cableLen = viewport.height * 0.56;
  const fullHeight = viewport.height * 1.45;

  return (
    <group ref={pivotRef} position={[0, viewport.height / 2, 0]}>
      {/* Taut Metallic Suspension Cable */}
      <mesh position={[0, -cableLen / 2, 0]}>
        <cylinderGeometry args={[0.012, 0.012, cableLen, 12]} />
        <meshStandardMaterial color="#F4F4F5" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Precision Diagonal Seam Line Extending to Viewport Bottom */}
      <mesh position={[0, -fullHeight / 2, -0.04]}>
        <cylinderGeometry args={[0.0045, 0.0045, fullHeight, 8]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.35} />
      </mesh>

      {/* Top Anchor Collar */}
      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.08, 16]} />
        <meshStandardMaterial color={theme.accentBg} metalness={0.9} roughness={0.22} />
      </mesh>

      {/* Swinging Domain 3D Bob */}
      <group ref={bobSpinRef} position={[0, -cableLen, 0]}>
        <DomainBobMesh theme={theme} />
      </group>
    </group>
  );
}

interface PendulumHero3DProps {
  thetaRef: React.MutableRefObject<number>;
  theme: HeroTheme;
  isMobileOrTouch: boolean;
  prefersReducedMotion: boolean;
  isVisible: boolean;
}

export function PendulumHero3D({
  thetaRef,
  theme,
  isMobileOrTouch,
  prefersReducedMotion,
  isVisible,
}: PendulumHero3DProps) {
  return (
    <WebGLErrorBoundary fallback={<PendulumFallback accent={theme.accentBg} />}>
      <div className="w-full h-full pointer-events-none">
        <Canvas
          dpr={isMobileOrTouch ? 1 : [1, 1.75]}
          frameloop={isVisible ? 'always' : 'demand'}
          camera={{ position: [0, 0, 8], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.55} color="#FFFFFF" />
          <directionalLight position={[5, 6, 6]} intensity={1.9} color="#FFFFFF" />
          <directionalLight position={[-5, -3, 3]} intensity={1.1} color={theme.accentBg} />
          <pointLight position={[0, 0, 3]} intensity={1.0} distance={8} color={theme.accentBg} />

          {/* Local Procedural Studio Reflections */}
          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#FFFFFF"
              scale={[8, 2.4, 1]}
              position={[0, 5, 3]}
              rotation={[Math.PI / 2, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              color={theme.accentBg}
              scale={[6, 2, 1]}
              position={[5, 0, 3]}
              rotation={[0, -Math.PI / 2, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.2}
              color="#FFFFFF"
              scale={4}
              position={[-5, -2, -2]}
            />
          </Environment>

          <PendulumScene
            thetaRef={thetaRef}
            theme={theme}
            isMobileOrTouch={isMobileOrTouch}
            prefersReducedMotion={prefersReducedMotion}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
