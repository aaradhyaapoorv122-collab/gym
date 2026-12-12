import { Environment, Lightformer } from '@react-three/drei';

interface VaultEnvironmentRigProps {
  intensity?: number;
}

export function VaultEnvironmentRig({ intensity = 1 }: VaultEnvironmentRigProps) {
  return (
    <>
      <ambientLight intensity={0.42 * intensity} color="#d6dde6" />
      <hemisphereLight args={['#dce4ee', '#FF6A22', 0.75 * intensity]} />
      <directionalLight
        position={[6, 9, 6]}
        intensity={2.2 * intensity}
        color="#f4f7fb"
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-6, 4, 4]} intensity={1.1 * intensity} color="#BFC5CC" />
      <pointLight position={[-4.2, 2.5, 3.2]} intensity={3.2 * intensity} color="#FF6A22" distance={18} decay={1.6} />
      <pointLight position={[4.2, 1.8, -2.5]} intensity={2.6 * intensity} color="#FF6A22" distance={18} decay={1.6} />
      <pointLight position={[0, 1.2, -5]} intensity={3.0 * intensity} color="#FF6A22" distance={18} decay={1.5} />
      <spotLight
        position={[0, 8, -2]}
        angle={0.65}
        penumbra={0.75}
        intensity={2.8 * intensity}
        color="#eef3f8"
      />

      {/* Procedural studio HDRI via Lightformers so reflections never depend on external CDN files */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={3.0}
            color="#eef3f8"
            scale={[14, 4, 1]}
            position={[0, 5, -2]}
          />
          <Lightformer
            form="rect"
            intensity={5.5}
            color="#FF6A22"
            scale={[12, 0.7, 1]}
            position={[-6, 1.5, 1]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="rect"
            intensity={5.5}
            color="#FF6A22"
            scale={[12, 0.7, 1]}
            position={[6, 1.5, 1]}
            rotation={[0, -Math.PI / 2, 0]}
          />
          <Lightformer
            form="ring"
            intensity={2.2}
            color="#BFC5CC"
            scale={7}
            position={[0, -2, -5]}
          />
        </group>
      </Environment>
    </>
  );
}
