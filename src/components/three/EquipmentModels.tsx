import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface ModelProps {
  animated?: boolean;
  wireframe?: boolean;
}

function useEquipmentMaterials(wireframe = false) {
  return useMemo(
    () => ({
      graphiteFrame: new THREE.MeshStandardMaterial({
        color: '#20252d',
        metalness: 0.78,
        roughness: 0.34,
        wireframe,
      }),
      obsidianBase: new THREE.MeshStandardMaterial({
        color: '#0e1117',
        metalness: 0.52,
        roughness: 0.56,
        wireframe,
      }),
      chromeSteel: new THREE.MeshStandardMaterial({
        color: '#cfd5dc',
        metalness: 0.96,
        roughness: 0.18,
        wireframe,
      }),
      rubberPlate: new THREE.MeshStandardMaterial({
        color: '#14171c',
        metalness: 0.22,
        roughness: 0.72,
        wireframe,
      }),
      electricOrange: new THREE.MeshStandardMaterial({
        color: '#FF6A22',
        metalness: 0.55,
        roughness: 0.26,
        emissive: '#FF6A22',
        emissiveIntensity: 0.45,
        wireframe,
      }),
      ledOrange: new THREE.MeshStandardMaterial({
        color: '#FF6A22',
        emissive: '#FF6A22',
        emissiveIntensity: 2.2,
        wireframe,
      }),
    }),
    [wireframe]
  );
}

/**
 * 1. Smith & Counterbalance Power Rack (IV-01)
 */
export function SmithMachineModel({ animated = true, wireframe = false }: ModelProps) {
  const carriageRef = useRef<THREE.Group>(null);
  const mats = useEquipmentMaterials(wireframe);

  useFrame((state) => {
    if (!carriageRef.current || !animated) return;
    const t = state.clock.getElapsedTime();
    carriageRef.current.position.y = 1.25 + Math.sin(t * 1.15) * 0.42;
  });

  const baseZ = [-0.88, 0.88];
  const sideX = [-0.95, 0.95];

  return (
    <group position={[0, -1.15, 0]} scale={0.95}>
      {/* Floor base rails */}
      {sideX.map((x, i) => (
        <mesh key={`base-${i}`} position={[x, 0.06, 0]} material={mats.obsidianBase} castShadow receiveShadow>
          <boxGeometry args={[0.12, 0.12, 2.05]} />
        </mesh>
      ))}
      <mesh position={[0, 0.06, -0.88]} material={mats.obsidianBase} castShadow receiveShadow>
        <boxGeometry args={[2.02, 0.12, 0.12]} />
      </mesh>

      {/* Main front & rear vertical columns */}
      {sideX.map((x, i) =>
        [-0.52, 0.36].map((z, j) => (
          <group key={`col-${i}-${j}`} position={[x, 1.38, z]}>
            <mesh material={mats.graphiteFrame} castShadow receiveShadow>
              <boxGeometry args={[0.1, 2.64, 0.1]} />
            </mesh>
            {/* Laser-indexed metallic rack pegs */}
            {Array.from({ length: 10 }).map((_, k) => (
              <mesh
                key={k}
                position={[x < 0 ? 0.06 : -0.06, -0.9 + k * 0.2, 0]}
                material={mats.chromeSteel}
              >
                <cylinderGeometry args={[0.012, 0.012, 0.03, 12]} />
              </mesh>
            ))}
          </group>
        ))
      )}

      {/* Top crossbeams & structural gussets */}
      {sideX.map((x, i) => (
        <mesh key={`top-side-${i}`} position={[x, 2.66, -0.08]} material={mats.graphiteFrame} castShadow>
          <boxGeometry args={[0.11, 0.11, 1.05]} />
        </mesh>
      ))}
      <mesh position={[0, 2.66, -0.52]} material={mats.graphiteFrame} castShadow>
        <boxGeometry args={[2.02, 0.11, 0.12]} />
      </mesh>
      <mesh position={[0, 2.66, 0.36]} material={mats.graphiteFrame} castShadow>
        <boxGeometry args={[2.02, 0.11, 0.12]} />
      </mesh>

      {/* Vertical linear chrome guide rods */}
      {sideX.map((x, i) => (
        <mesh key={`guide-${i}`} position={[x * 0.88, 1.38, 0.1]} material={mats.chromeSteel} castShadow>
          <cylinderGeometry args={[0.022, 0.022, 2.48, 20]} />
        </mesh>
      ))}

      {/* Integrated storage horns & calibrated plates */}
      {sideX.map((x, i) =>
        [0.65, 1.25, 1.85].map((y, hIdx) => (
          <group key={`horn-${i}-${hIdx}`} position={[x + (x < 0 ? -0.18 : 0.18), y, -0.52]}>
            <mesh rotation={[0, 0, Math.PI / 2]} material={mats.chromeSteel} castShadow>
              <cylinderGeometry args={[0.024, 0.024, 0.32, 16]} />
            </mesh>
            <mesh
              position={[x < 0 ? -0.05 : 0.05, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              material={mats.rubberPlate}
              castShadow
            >
              <cylinderGeometry args={[0.26 - hIdx * 0.04, 0.26 - hIdx * 0.04, 0.06, 32]} />
            </mesh>
          </group>
        ))
      )}

      {/* Safety stop brackets in electric orange */}
      {sideX.map((x, i) => (
        <mesh key={`stop-${i}`} position={[x * 0.88, 0.56, 0.1]} material={mats.electricOrange}>
          <boxGeometry args={[0.12, 0.09, 0.12]} />
        </mesh>
      ))}

      {/* Animated guided barbell carriage */}
      <group ref={carriageRef} position={[0, 1.25, 0.1]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={mats.chromeSteel} castShadow>
          <cylinderGeometry args={[0.026, 0.026, 2.75, 24]} />
        </mesh>
        {[-0.84, 0.84].map((x, idx) => (
          <group key={`latch-${idx}`} position={[x, 0, 0]}>
            <mesh material={mats.electricOrange} castShadow>
              <boxGeometry args={[0.09, 0.15, 0.11]} />
            </mesh>
          </group>
        ))}
        {/* Loaded Olympic plates */}
        {[-1.12, -1.03, 1.03, 1.12].map((x, idx) => (
          <group key={`loaded-${idx}`} position={[x, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]} material={mats.rubberPlate} castShadow>
              <cylinderGeometry args={[0.29, 0.29, 0.06, 36]} />
            </mesh>
            <mesh rotation={[0, Math.PI / 2, 0]} position={[x > 0 ? 0.032 : -0.032, 0, 0]} material={mats.ledOrange}>
              <torusGeometry args={[0.19, 0.008, 10, 32]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Reference footprint subtle floor pad */}
      <mesh position={[0, 0.005, baseZ[0] * 0 + 0.05]} rotation={[-Math.PI / 2, 0, 0]} material={mats.obsidianBase} receiveShadow>
        <planeGeometry args={[2.5, 2.3]} />
      </mesh>
    </group>
  );
}

/**
 * 2. Dual Pulley Cable Crossover Rig (IV-02)
 */
export function CableCrossoverModel({ animated = true, wireframe = false }: ModelProps) {
  const leftStackRef = useRef<THREE.Group>(null);
  const rightStackRef = useRef<THREE.Group>(null);
  const leftHandleRef = useRef<THREE.Group>(null);
  const rightHandleRef = useRef<THREE.Group>(null);
  const mats = useEquipmentMaterials(wireframe);

  useFrame((state) => {
    if (!animated) return;
    const t = state.clock.getElapsedTime();
    const lift = Math.max(0, Math.sin(t * 1.4)) * 0.36;
    if (leftStackRef.current) leftStackRef.current.position.y = 0.56 + lift;
    if (rightStackRef.current) rightStackRef.current.position.y = 0.56 + lift;
    if (leftHandleRef.current) leftHandleRef.current.position.set(-1.05 + lift * 0.65, 1.38 - lift * 0.45, 0.25);
    if (rightHandleRef.current) rightHandleRef.current.position.set(1.05 - lift * 0.65, 1.38 - lift * 0.45, 0.25);
  });

  const towers = [-1.45, 1.45];

  return (
    <group position={[0, -1.15, 0]} scale={0.86}>
      {/* Twin rubber floor mats under each tower */}
      {towers.map((x, i) => (
        <group key={`tower-${i}`} position={[x, 0, 0]}>
          <mesh position={[0, 0.015, 0]} material={mats.obsidianBase} receiveShadow>
            <boxGeometry args={[0.92, 0.03, 1.25]} />
          </mesh>
          {/* Tower base plates */}
          <mesh position={[0, 0.06, 0]} material={mats.graphiteFrame} castShadow>
            <boxGeometry args={[0.65, 0.08, 0.92]} />
          </mesh>
          {/* Front & rear uprights */}
          <mesh position={[0, 1.45, 0.34]} material={mats.graphiteFrame} castShadow>
            <boxGeometry args={[0.09, 2.75, 0.09]} />
          </mesh>
          <mesh position={[0, 1.45, -0.34]} material={mats.graphiteFrame} castShadow>
            <boxGeometry args={[0.09, 2.75, 0.09]} />
          </mesh>
          {/* Top tower cap */}
          <mesh position={[0, 2.82, 0]} material={mats.graphiteFrame} castShadow>
            <boxGeometry args={[0.14, 0.1, 0.82]} />
          </mesh>

          {/* Vertical brushed steel pulley column */}
          <mesh position={[x < 0 ? 0.12 : -0.12, 1.45, 0.34]} material={mats.chromeSteel}>
            <boxGeometry args={[0.04, 2.4, 0.04]} />
          </mesh>

          {/* Weight stack guide rods */}
          {[-0.08, 0.08].map((rz, j) => (
            <mesh key={j} position={[0, 1.3, rz]} material={mats.chromeSteel}>
              <cylinderGeometry args={[0.015, 0.015, 2.2, 14]} />
            </mesh>
          ))}

          {/* Static base weight plates */}
          {Array.from({ length: 6 }).map((_, p) => (
            <mesh key={`basep-${p}`} position={[0, 0.16 + p * 0.065, 0]} material={mats.obsidianBase} castShadow>
              <boxGeometry args={[0.28, 0.048, 0.42]} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Animated upper weight stacks with electric orange selector pin */}
      <group ref={leftStackRef} position={[-1.45, 0.56, 0]}>
        {Array.from({ length: 6 }).map((_, p) => (
          <mesh key={p} position={[0, p * 0.065, 0]} material={mats.graphiteFrame} castShadow>
            <boxGeometry args={[0.28, 0.048, 0.42]} />
          </mesh>
        ))}
        <mesh position={[0.16, 0.13, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.electricOrange}>
          <cylinderGeometry args={[0.018, 0.018, 0.08, 12]} />
        </mesh>
      </group>

      <group ref={rightStackRef} position={[1.45, 0.56, 0]}>
        {Array.from({ length: 6 }).map((_, p) => (
          <mesh key={p} position={[0, p * 0.065, 0]} material={mats.graphiteFrame} castShadow>
            <boxGeometry args={[0.28, 0.048, 0.42]} />
          </mesh>
        ))}
        <mesh position={[-0.16, 0.13, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.electricOrange}>
          <cylinderGeometry args={[0.018, 0.018, 0.08, 12]} />
        </mesh>
      </group>

      {/* Overhead multi-grip pull-up bridge */}
      <mesh position={[0, 2.72, 0.25]} material={mats.graphiteFrame} castShadow>
        <boxGeometry args={[2.95, 0.09, 0.1]} />
      </mesh>
      {[-0.45, -0.22, 0.22, 0.45].map((gx, idx) => (
        <mesh key={`grip-${idx}`} position={[gx, 2.66, 0.38]} rotation={[Math.PI / 2, 0, 0]} material={mats.chromeSteel}>
          <cylinderGeometry args={[0.02, 0.02, 0.24, 16]} />
        </mesh>
      ))}

      {/* Adjustable pulley carriages + orange accent levers */}
      {[-1.29, 1.29].map((px, idx) => (
        <group key={`pulley-${idx}`} position={[px, 1.65, 0.34]}>
          <mesh material={mats.graphiteFrame} castShadow>
            <boxGeometry args={[0.12, 0.2, 0.16]} />
          </mesh>
          <mesh position={[0, 0, 0.09]} material={mats.electricOrange}>
            <cylinderGeometry args={[0.055, 0.055, 0.04, 20]} />
          </mesh>
        </group>
      ))}

      {/* Animated stirrup handles */}
      <group ref={leftHandleRef} position={[-1.05, 1.38, 0.25]}>
        <mesh material={mats.chromeSteel}>
          <torusGeometry args={[0.065, 0.012, 12, 24]} />
        </mesh>
      </group>
      <group ref={rightHandleRef} position={[1.05, 1.38, 0.25]}>
        <mesh material={mats.chromeSteel}>
          <torusGeometry args={[0.065, 0.012, 12, 24]} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * 3. Three-Tier Hex Dumbbell Vault (IV-03)
 */
export function DumbbellRackModel({ animated = true, wireframe = false }: ModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const mats = useEquipmentMaterials(wireframe);

  useFrame((state) => {
    if (!groupRef.current || !animated) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.35) * 0.12;
  });

  const tiers = [
    { y: 1.18, z: -0.22, headRadius: 0.075, width: 0.22 },
    { y: 0.78, z: 0.02, headRadius: 0.095, width: 0.25 },
    { y: 0.38, z: 0.26, headRadius: 0.115, width: 0.28 },
  ];

  const columns = [-1.1, -0.66, -0.22, 0.22, 0.66, 1.1];

  return (
    <group ref={groupRef} position={[0, -0.78, 0]} scale={0.96}>
      {/* Three A-frame structural side & center uprights */}
      {[-1.38, 0, 1.38].map((x, idx) => (
        <group key={`frame-${idx}`} position={[x, 0, 0]}>
          {/* Floor foot */}
          <mesh position={[0, 0.04, 0.06]} material={mats.obsidianBase} castShadow>
            <boxGeometry args={[0.1, 0.08, 0.96]} />
          </mesh>
          {/* Angled vertical strut */}
          <mesh position={[0, 0.7, 0.02]} rotation={[-0.44, 0, 0]} material={mats.graphiteFrame} castShadow>
            <boxGeometry args={[0.08, 1.35, 0.12]} />
          </mesh>
        </group>
      ))}

      {/* Three angled steel shelves + glowing orange under-shelf LED strips + hex dumbbells */}
      {tiers.map((tier, tIdx) => (
        <group key={`tier-${tIdx}`} position={[0, tier.y, tier.z]}>
          {/* Shelf tray */}
          <mesh rotation={[0.25, 0, 0]} material={mats.graphiteFrame} castShadow receiveShadow>
            <boxGeometry args={[2.86, 0.05, 0.28]} />
          </mesh>

          {/* Under-shelf warm orange LED strip (as seen in dumbbell-rack.png) */}
          <mesh position={[0, -0.032, 0.1]} material={mats.ledOrange}>
            <boxGeometry args={[2.68, 0.016, 0.02]} />
          </mesh>

          {/* 6 Hexagonal dumbbells per tier */}
          {columns.map((dx, dIdx) => (
            <group key={`db-${tIdx}-${dIdx}`} position={[dx, 0.11 + tier.headRadius * 0.45, 0]} rotation={[0.25, 0, 0]}>
              {/* Chrome contoured handle */}
              <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.chromeSteel} castShadow>
                <cylinderGeometry args={[0.019, 0.019, tier.width, 16]} />
              </mesh>
              {/* Front & rear hexagonal rubber heads (6-sided cylinder) */}
              {[-tier.width * 0.52, tier.width * 0.52].map((hz, hIdx) => (
                <mesh
                  key={hIdx}
                  position={[0, 0, hz]}
                  rotation={[Math.PI / 2, 0, 0]}
                  material={mats.rubberPlate}
                  castShadow
                >
                  <cylinderGeometry args={[tier.headRadius, tier.headRadius, 0.075, 6]} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}

/**
 * 4. Panoramic Conditioning Treadmill (IV-04)
 */
export function CardioTreadmillModel({ animated = true, wireframe = false }: ModelProps) {
  const slatGroupRef = useRef<THREE.Group>(null);
  const mats = useEquipmentMaterials(wireframe);

  useFrame((state) => {
    if (!slatGroupRef.current || !animated) return;
    const t = state.clock.getElapsedTime();
    slatGroupRef.current.children.forEach((child, idx) => {
      const offset = ((idx * 0.14 - t * 0.55) % 1.68 + 1.68) % 1.68;
      child.position.z = -0.84 + offset;
    });
  });

  return (
    <group position={[0, -0.82, 0]} scale={0.96}>
      {/* Main base deck */}
      <mesh position={[0, 0.14, 0.18]} rotation={[-0.06, 0, 0]} material={mats.graphiteFrame} castShadow receiveShadow>
        <boxGeometry args={[0.98, 0.14, 2.02]} />
      </mesh>
      {/* Running belt surface */}
      <mesh position={[0, 0.215, 0.24]} rotation={[-0.06, 0, 0]} material={mats.obsidianBase} receiveShadow>
        <boxGeometry args={[0.72, 0.02, 1.78]} />
      </mesh>

      {/* Animated belt marker slats */}
      <group ref={slatGroupRef} position={[0, 0.228, 0.24]} rotation={[-0.06, 0, 0]}>
        {Array.from({ length: 12 }).map((_, idx) => (
          <mesh key={idx} position={[0, 0, -0.84 + idx * 0.14]} material={mats.graphiteFrame}>
            <boxGeometry args={[0.68, 0.008, 0.025]} />
          </mesh>
        ))}
      </group>

      {/* Side silver foot rails */}
      {[-0.43, 0.43].map((x, idx) => (
        <mesh key={idx} position={[x, 0.22, 0.22]} rotation={[-0.06, 0, 0]} material={mats.chromeSteel}>
          <boxGeometry args={[0.09, 0.024, 1.82]} />
        </mesh>
      ))}

      {/* Front motor shroud */}
      <mesh position={[0, 0.24, -0.78]} material={mats.obsidianBase} castShadow>
        <boxGeometry args={[0.98, 0.26, 0.44]} />
      </mesh>

      {/* Twin angled upright arms */}
      {[-0.44, 0.44].map((x, idx) => (
        <group key={`arm-${idx}`}>
          <mesh position={[x, 0.78, -0.74]} rotation={[0.24, 0, 0]} material={mats.graphiteFrame} castShadow>
            <boxGeometry args={[0.09, 1.18, 0.12]} />
          </mesh>
          <mesh position={[x, 1.15, -0.45]} rotation={[Math.PI / 2 - 0.15, 0, 0]} material={mats.obsidianBase} castShadow>
            <cylinderGeometry args={[0.036, 0.036, 0.48, 16]} />
          </mesh>
        </group>
      ))}

      {/* Console bridge & telemetry screen */}
      <group position={[0, 1.32, -0.62]} rotation={[-0.45, 0, 0]}>
        <mesh material={mats.graphiteFrame} castShadow>
          <boxGeometry args={[0.92, 0.46, 0.08]} />
        </mesh>
        <mesh position={[0, 0.01, 0.044]} material={mats.obsidianBase}>
          <boxGeometry args={[0.78, 0.34, 0.01]} />
        </mesh>
        {/* Glowing orange telemetry readout bars */}
        {[-0.22, 0, 0.22].map((bx, i) => (
          <mesh key={i} position={[bx, 0.02, 0.052]} material={mats.ledOrange}>
            <boxGeometry args={[0.14, 0.06 + i * 0.03, 0.006]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
