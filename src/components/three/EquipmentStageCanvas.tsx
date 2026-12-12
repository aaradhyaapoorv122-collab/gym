import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Play, Pause, RotateCw, Grid3X3 } from 'lucide-react';
import { EquipmentModelId } from '../../data/equipment';
import { VaultEnvironmentRig } from './VaultEnvironmentRig';
import { SafeWebGLWrapper } from './WebGLErrorBoundary';
import {
  SmithMachineModel,
  CableCrossoverModel,
  DumbbellRackModel,
  CardioTreadmillModel,
} from './EquipmentModels';

interface EquipmentStageCanvasProps {
  modelId: EquipmentModelId;
  fallbackImage: string;
  title: string;
  compact?: boolean;
  showControls?: boolean;
}

function ActiveModel({
  modelId,
  animated,
  wireframe,
}: {
  modelId: EquipmentModelId;
  animated: boolean;
  wireframe: boolean;
}) {
  switch (modelId) {
    case 'smith-machine':
      return <SmithMachineModel animated={animated} wireframe={wireframe} />;
    case 'cable-crossover':
      return <CableCrossoverModel animated={animated} wireframe={wireframe} />;
    case 'dumbbell-rack':
      return <DumbbellRackModel animated={animated} wireframe={wireframe} />;
    case 'cardio-treadmill':
      return <CardioTreadmillModel animated={animated} wireframe={wireframe} />;
  }
}

export function EquipmentStageCanvas({
  modelId,
  fallbackImage,
  title,
  compact = false,
  showControls = true,
}: EquipmentStageCanvasProps) {
  const [animated, setAnimated] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden rounded-2xl border border-[#BFC5CC]/15 bg-[#0b0e14]"
    >
      {/* Subtle architectural floor grid glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,rgba(255,106,34,0.12),transparent_65%)]" />

      {inView ? (
        <SafeWebGLWrapper fallbackImage={fallbackImage} fallbackTitle={title}>
          <Canvas
            shadows
            dpr={[1, 1.5]}
            camera={{
              position: compact ? [3.4, 2.0, 3.8] : [3.8, 2.2, 4.4],
              fov: 40,
              near: 0.1,
              far: 40,
            }}
            gl={{
              antialias: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.15,
            }}
          >
          <color attach="background" args={['#0b0e14']} />
          <VaultEnvironmentRig intensity={1.05} />
          <Suspense fallback={null}>
            <ActiveModel modelId={modelId} animated={animated} wireframe={wireframe} />
            <ContactShadows
              position={[0, -1.16, 0]}
              opacity={0.62}
              scale={9}
              blur={2.4}
              far={4}
              color="#000000"
            />
          </Suspense>
          <OrbitControls
            enablePan={false}
            enableZoom={!compact}
            minDistance={2.8}
            maxDistance={6.8}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 2 - 0.05}
            autoRotate={autoRotate}
            autoRotateSpeed={0.9}
          />
          </Canvas>
        </SafeWebGLWrapper>
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#BFC5CC]/55">
            Initializing 3D PBR Stage…
          </span>
        </div>
      )}

      {/* Top badge */}
      <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full border border-[#BFC5CC]/15 bg-[#090B10]/80 px-3 py-1 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF6A22] animate-pulse" />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#BFC5CC]">
          Real-Time 3D PBR Stage
        </span>
      </div>

      {showControls && (
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-[#BFC5CC]/15 bg-[#090B10]/85 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setAnimated((v) => !v)}
            aria-label={animated ? 'Pause mechanism motion' : 'Animate mechanism motion'}
            title={animated ? 'Pause Motion' : 'Animate Motion'}
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition ${
              animated ? 'bg-[#FF6A22] text-[#090B10] font-semibold' : 'text-[#BFC5CC] hover:text-white'
            }`}
          >
            {animated ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span className="hidden sm:inline">Motion</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            aria-label={autoRotate ? 'Disable auto-orbit' : 'Enable auto-orbit'}
            title="Toggle Auto-Orbit"
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition ${
              autoRotate ? 'bg-[#252A32] text-white' : 'text-[#BFC5CC]/70 hover:text-white'
            }`}
          >
            <RotateCw className="h-3 w-3" />
            <span className="hidden sm:inline">Orbit</span>
          </button>

          <button
            type="button"
            onClick={() => setWireframe((v) => !v)}
            aria-label="Toggle wireframe geometry inspection"
            title="Toggle CAD Wireframe"
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition ${
              wireframe ? 'bg-[#252A32] text-[#FF6A22]' : 'text-[#BFC5CC]/70 hover:text-white'
            }`}
          >
            <Grid3X3 className="h-3 w-3" />
            <span className="hidden sm:inline">CAD</span>
          </button>
        </div>
      )}
    </div>
  );
}
