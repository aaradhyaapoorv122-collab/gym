import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { VaultEnvironmentRig } from './VaultEnvironmentRig';
import { SafeWebGLWrapper } from './WebGLErrorBoundary';

interface HeroVaultSceneProps {
  scrollProgress?: number;
}

function VaultArchTunnel() {
  const groupRef = useRef<THREE.Group>(null);

  const rings = useMemo(
    () => [
      { z: -0.8, radius: 4.1, tube: 0.25, glowRadius: 3.82 },
      { z: -3.6, radius: 3.65, tube: 0.22, glowRadius: 3.39 },
      { z: -6.4, radius: 3.2, tube: 0.2, glowRadius: 2.96 },
      { z: -9.2, radius: 2.75, tube: 0.18, glowRadius: 2.53 },
      { z: -12.0, radius: 2.3, tube: 0.16, glowRadius: 2.1 },
    ],
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.z = Math.sin(t * 0.18) * 0.025;
  });

  return (
    <group ref={groupRef} position={[1.1, 0.35, 0]}>
      {rings.map((ring, idx) => (
        <group key={idx} position={[0, 0, ring.z]}>
          {/* Outer machined graphite steel ring */}
          <mesh castShadow receiveShadow>
            <torusGeometry args={[ring.radius, ring.tube, 24, 96]} />
            <meshStandardMaterial
              color="#252A32"
              metalness={0.78}
              roughness={0.28}
            />
          </mesh>

          {/* Brushed metallic silver bevel flange */}
          <mesh position={[0, 0, 0.16]}>
            <torusGeometry args={[ring.radius - 0.11, 0.055, 16, 96]} />
            <meshStandardMaterial
              color="#BFC5CC"
              metalness={0.88}
              roughness={0.22}
            />
          </mesh>

          {/* Glowing electric orange LED ring channel */}
          <mesh position={[0, 0, 0.12]}>
            <torusGeometry args={[ring.glowRadius, 0.052, 14, 96]} />
            <meshStandardMaterial
              color="#FF6A22"
              emissive="#FF6A22"
              emissiveIntensity={2.6 - idx * 0.15}
              toneMapped={false}
              roughness={0.15}
            />
          </mesh>

          {/* 4 Structural radial clamp gussets */}
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, bIdx) => (
            <mesh
              key={bIdx}
              position={[
                Math.cos(angle) * ring.radius,
                Math.sin(angle) * ring.radius,
                0.04,
              ]}
              rotation={[0, 0, angle]}
            >
              <boxGeometry args={[0.56, 0.28, 0.46]} />
              <meshStandardMaterial
                color="#2c323d"
                metalness={0.78}
                roughness={0.3}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Glowing core vault horizon disc */}
      <mesh position={[0, 0, -14.2]}>
        <circleGeometry args={[2.1, 64]} />
        <meshBasicMaterial color="#FF6A22" transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

function HeroBarbellSculpture() {
  const barbellRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const isCompact = viewport.width < 7;

  useFrame((state) => {
    if (!barbellRef.current) return;
    const t = state.clock.getElapsedTime();
    barbellRef.current.rotation.y = -0.58 + Math.sin(t * 0.45) * 0.18 + state.pointer.x * 0.25;
    barbellRef.current.rotation.x = 0.18 + Math.cos(t * 0.35) * 0.06 - state.pointer.y * 0.16;
  });

  const plateOffsets = [-1.42, -1.27, 1.27, 1.42];

  return (
    <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.45}>
      <group
        ref={barbellRef}
        position={isCompact ? [0, 0.7, 1.3] : [1.85, 0.72, 1.4]}
        scale={isCompact ? 0.65 : 0.94}
      >
        {/* Knurled Olympic shaft */}
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.036, 0.036, 3.6, 28]} />
          <meshStandardMaterial color="#d9dfe6" metalness={0.92} roughness={0.2} />
        </mesh>

        {/* Center grip ring accent */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.042, 0.042, 0.08, 24]} />
          <meshStandardMaterial
            color="#FF6A22"
            emissive="#FF6A22"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>

        {/* Rotating Olympic sleeves */}
        {[-1.55, 1.55].map((x, idx) => (
          <mesh key={idx} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 0.72, 28]} />
            <meshStandardMaterial color="#BFC5CC" metalness={0.9} roughness={0.18} />
          </mesh>
        ))}

        {/* Calibrated bumper plates with glowing orange ring inlays */}
        {plateOffsets.map((x, idx) => {
          const isOuter = idx === 0 || idx === 3;
          const radius = isOuter ? 0.46 : 0.54;
          return (
            <group key={idx} position={[x, 0, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
                <cylinderGeometry args={[radius, radius, 0.115, 48]} />
                <meshStandardMaterial color="#1a1f28" metalness={0.55} roughness={0.38} />
              </mesh>
              <mesh rotation={[0, Math.PI / 2, 0]} position={[x > 0 ? 0.062 : -0.062, 0, 0]}>
                <torusGeometry args={[radius * 0.66, 0.018, 12, 48]} />
                <meshStandardMaterial
                  color="#FF6A22"
                  emissive="#FF6A22"
                  emissiveIntensity={2.2}
                  toneMapped={false}
                />
              </mesh>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.135, 0.135, 0.124, 28]} />
                <meshStandardMaterial color="#BFC5CC" metalness={0.88} roughness={0.22} />
              </mesh>
            </group>
          );
        })}

        {/* Anodized electric orange locking collars */}
        {[-1.12, 1.12].map((x, idx) => (
          <mesh key={idx} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.095, 0.095, 0.09, 24]} />
            <meshStandardMaterial
              color="#FF6A22"
              metalness={0.7}
              roughness={0.24}
              emissive="#FF6A22"
              emissiveIntensity={0.7}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function VaultFloor() {
  return (
    <group position={[1.1, -2.25, -5]}>
      {/* Obsidian architectural floor with subtle steel reflection */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[46, 46]} />
        <meshStandardMaterial
          color="#0d1118"
          metalness={0.72}
          roughness={0.26}
        />
      </mesh>

      {/* Twin receding electric orange floor trim lines */}
      {[-3.4, 3.4].map((x, idx) => (
        <mesh key={idx} position={[x, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.07, 36]} />
          <meshStandardMaterial
            color="#FF6A22"
            emissive="#FF6A22"
            emissiveIntensity={2.4}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function CameraRig({ scrollProgress = 0 }: { scrollProgress: number }) {
  const { camera } = useThree();
  const targetPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const px = state.pointer.x * 0.45;
    const py = state.pointer.y * 0.25;
    const dollyZ = 6.4 - scrollProgress * 4.2;
    const dollyY = 0.25 + scrollProgress * 0.35;
    targetPos.set(px, dollyY + py, dollyZ);
    camera.position.lerp(targetPos, 0.07);
    camera.lookAt(0.75 + px * 0.15, 0.25, -5.5);
  });

  return null;
}

export function HeroVaultScene({ scrollProgress = 0 }: HeroVaultSceneProps) {
  return (
    <SafeWebGLWrapper
      fallbackImage="/media/vault-portal.png"
      fallbackTitle="IRONVAULT PORTAL — ARCHITECTURAL VIEW"
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.25, 6.4], fov: 46, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.25,
        }}
      >
        <color attach="background" args={['#090B10']} />
        <fog attach="fog" args={['#090B10', 11, 28]} />
        <VaultEnvironmentRig intensity={1.15} />
        <CameraRig scrollProgress={scrollProgress} />
        <VaultArchTunnel />
        <HeroBarbellSculpture />
        <VaultFloor />
        <Sparkles
          count={52}
          scale={[14, 7, 16]}
          size={2.1}
          speed={0.28}
          opacity={0.55}
          color="#FF6A22"
        />
      </Canvas>
    </SafeWebGLWrapper>
  );
}
