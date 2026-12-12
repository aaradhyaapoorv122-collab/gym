import React, { Component, ReactNode, useEffect, useState } from 'react';

interface FallbackProps {
  image?: string;
  title?: string;
  subtitle?: string;
}

export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function useWebGLSupport(): boolean {
  const [supported, setSupported] = useState(true);
  useEffect(() => {
    setSupported(isWebGLAvailable());
  }, []);
  return supported;
}

function WebGLFallbackView({
  image = '/media/vault-portal.png',
  title = 'IRONVAULT 3D ARCHITECTURAL VIEW',
  subtitle = 'Interactive 3D rendering is paused on this device; displaying calibrated architectural reference.',
}: FallbackProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#090B10]">
      <img
        src={image}
        alt={title}
        className="h-full w-full object-cover opacity-70 scale-105 transition-transform duration-1000"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/45 to-transparent" />
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-lg border border-[#BFC5CC]/15 bg-[#090B10]/85 px-4 py-2.5 backdrop-blur-md">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6A22]">{title}</p>
          <p className="text-xs text-[#BFC5CC]/75">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}

interface BoundaryProps {
  children: ReactNode;
  fallbackImage?: string;
  fallbackTitle?: string;
}

interface BoundaryState {
  hasError: boolean;
}

export class WebGLErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Graceful degradation handled via state
  }

  render() {
    if (this.state.hasError) {
      return (
        <WebGLFallbackView
          image={this.props.fallbackImage}
          title={this.props.fallbackTitle}
        />
      );
    }
    return this.props.children;
  }
}

export function SafeWebGLWrapper({
  children,
  fallbackImage,
  fallbackTitle,
}: BoundaryProps) {
  const supported = useWebGLSupport();
  if (!supported) {
    return <WebGLFallbackView image={fallbackImage} title={fallbackTitle} />;
  }
  return (
    <WebGLErrorBoundary fallbackImage={fallbackImage} fallbackTitle={fallbackTitle}>
      {children}
    </WebGLErrorBoundary>
  );
}
