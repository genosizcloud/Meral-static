"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import type { Product } from "@/types/content";
import { ProductNode } from "./ProductNode";
import {
  computeFibonacciPoints,
  computeSphereLayout,
} from "./sphere-math";
import {
  createPlaceholderCardTexture,
  ProductTextureCache,
} from "./texture-cache";

interface ProductSphereCanvasProps {
  products: Product[];
  selectedProduct: Product | null;
  hoveredProductId: string | null;
  isAutoRotatePaused: boolean;
  resetSignal: number;
  reducedMotion: boolean;
  onSelectProduct: (product: Product) => void;
  onHoverChange: (product: Product | null) => void;
  onWebGLFailure: () => void;
}

interface SphereSceneProps extends Omit<ProductSphereCanvasProps, "onWebGLFailure"> {
  onContextLost: () => void;
}

const ORIGIN = new THREE.Vector3(0, 0, 0);
const DEFAULT_CAMERA_DIR = new THREE.Vector3(0, 0.08, 1).normalize();

function SphereScene({
  products,
  selectedProduct,
  hoveredProductId,
  isAutoRotatePaused,
  resetSignal,
  reducedMotion,
  onSelectProduct,
  onHoverChange,
  onContextLost,
}: SphereSceneProps) {
  const { size, gl } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const sphereGroupRef = useRef<THREE.Group | null>(null);

  const isDraggingRef = useRef(false);
  const focusTargetDirRef = useRef<THREE.Vector3 | null>(null);
  const autoRotateSpeedRef = useRef(0);
  const resumeDelayRef = useRef(0);
  const prevResetRef = useRef(resetSignal);
  const didInitCameraRef = useRef(false);

  const layout = useMemo(
    () => computeSphereLayout(products.length, size.width, size.height),
    [products.length, size.width, size.height]
  );

  const points = useMemo(
    () => computeFibonacciPoints(products.length, layout.radius),
    [products.length, layout.radius]
  );

  // Shared geometry and lifecycle-managed texture cache across all product nodes
  const sharedPlaneGeometry = useMemo(() => new THREE.PlaneGeometry(1, 1), []);
  const placeholderTexture = useMemo(() => createPlaceholderCardTexture(), []);
  const textureCache = useMemo(() => new ProductTextureCache(), []);

  useEffect(() => {
    return () => {
      sharedPlaneGeometry.dispose();
      placeholderTexture.dispose();
      textureCache.disposeAll();
      document.body.style.cursor = "";
    };
  }, [sharedPlaneGeometry, placeholderTexture, textureCache]);

  // Monitor WebGL context loss to seamlessly swap to 2D fallback
  useEffect(() => {
    const canvas = gl.domElement;
    const handleLost = (e: Event) => {
      e.preventDefault();
      onContextLost();
    };
    canvas.addEventListener("webglcontextlost", handleLost);
    return () => {
      canvas.removeEventListener("webglcontextlost", handleLost);
    };
  }, [gl, onContextLost]);

  // Reset viewing angle when user requests reset
  useEffect(() => {
    if (prevResetRef.current !== resetSignal) {
      prevResetRef.current = resetSignal;
      focusTargetDirRef.current = DEFAULT_CAMERA_DIR.clone();
    }
  }, [resetSignal]);

  // Clear focus lock when selection closes so the current viewing position is preserved
  useEffect(() => {
    if (!selectedProduct) {
      focusTargetDirRef.current = null;
      resumeDelayRef.current = 0.6;
    }
  }, [selectedProduct]);

  const handleNodeSelect = useCallback(
    (product: Product, worldPos: THREE.Vector3) => {
      if (worldPos.lengthSq() > 0.001) {
        focusTargetDirRef.current = worldPos.clone().normalize();
      }
      onSelectProduct(product);
    },
    [onSelectProduct]
  );

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);

    // Smoothly align camera radial distance on initial mount, filter change, or viewport resize
    if (!didInitCameraRef.current) {
      didInitCameraRef.current = true;
      camera.position.copy(DEFAULT_CAMERA_DIR).multiplyScalar(layout.cameraDistance);
      camera.lookAt(ORIGIN);
      controlsRef.current?.update();
    } else if (!isDraggingRef.current) {
      const currentDist = camera.position.length();
      if (Math.abs(currentDist - layout.cameraDistance) > 0.01) {
        const nextDist = reducedMotion
          ? layout.cameraDistance
          : THREE.MathUtils.lerp(
              currentDist,
              layout.cameraDistance,
              1 - Math.exp(-dt * 6)
            );
        camera.position.normalize().multiplyScalar(nextDist);
        controlsRef.current?.update();
      }
    }

    // 1. Slow, dignified continuous sphere rotation with smooth pause/resume damping
    const shouldSpin =
      !reducedMotion &&
      !isAutoRotatePaused &&
      !isDraggingRef.current &&
      hoveredProductId === null &&
      selectedProduct === null &&
      focusTargetDirRef.current === null;

    if (resumeDelayRef.current > 0) {
      resumeDelayRef.current = Math.max(0, resumeDelayRef.current - dt);
    }

    const targetSpin =
      shouldSpin && resumeDelayRef.current <= 0 ? 0.085 : 0;
    autoRotateSpeedRef.current = THREE.MathUtils.lerp(
      autoRotateSpeedRef.current,
      targetSpin,
      1 - Math.exp(-dt * 3.5)
    );

    if (sphereGroupRef.current && autoRotateSpeedRef.current > 0.0005) {
      sphereGroupRef.current.rotation.y += autoRotateSpeedRef.current * dt;
    }

    // 2. Smoothly rotate camera onto selected product (or reset target) without snapping
    const focusDir = focusTargetDirRef.current;
    if (focusDir && !isDraggingRef.current) {
      const targetPos = focusDir.clone().multiplyScalar(layout.cameraDistance);
      const damp = reducedMotion ? 1 : 1 - Math.exp(-dt * 6.5);
      camera.position.lerp(targetPos, damp);
      camera.position.normalize().multiplyScalar(layout.cameraDistance);
      camera.lookAt(ORIGIN);
      controlsRef.current?.update();

      if (camera.position.distanceTo(targetPos) < 0.04) {
        camera.position.copy(targetPos);
        controlsRef.current?.update();
        focusTargetDirRef.current = null;
      }
    }
  });

  const isCompactViewport = size.width < 640;

  return (
    <>
      <ambientLight intensity={1.15} color="#FAF7F2" />
      <directionalLight position={[6, 8, 10]} intensity={0.65} color="#FFFFFF" />
      <directionalLight position={[-8, -4, -6]} intensity={0.25} color="#F0C4A8" />

      <group ref={sphereGroupRef}>
        {/* Subtle editorial wireframe sphere & meridian guides for clear 3D volume */}
        {products.length > 1 ? (
          <group>
            <mesh>
              <sphereGeometry args={[layout.radius * 0.92, 24, 16]} />
              <meshBasicMaterial
                color="#1D6C3F"
                wireframe
                transparent
                opacity={0.075}
                depthWrite={false}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry
                args={[layout.radius * 0.945, layout.radius * 0.955, 72]}
              />
              <meshBasicMaterial
                color="#A64B2A"
                transparent
                opacity={0.14}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          </group>
        ) : null}

        {products.map((product, index) => {
          const point = points[index] ?? { x: 0, y: 0, z: layout.radius };
          return (
            <ProductNode
              key={product.id}
              product={product}
              targetPosition={point}
              cardSize={layout.cardSize}
              geometry={sharedPlaneGeometry}
              placeholderTexture={placeholderTexture}
              textureCache={textureCache}
              isCompactViewport={isCompactViewport}
              isSelected={selectedProduct?.id === product.id}
              hasActiveSelection={selectedProduct !== null}
              isHovered={hoveredProductId === product.id}
              reducedMotion={reducedMotion}
              onSelect={handleNodeSelect}
              onHoverChange={onHoverChange}
            />
          );
        })}
      </group>

      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.68}
        touches={{
          ONE: THREE.TOUCH.ROTATE,
          TWO: THREE.TOUCH.DOLLY_PAN,
        }}
        onStart={() => {
          isDraggingRef.current = true;
          focusTargetDirRef.current = null;
        }}
        onEnd={() => {
          isDraggingRef.current = false;
          resumeDelayRef.current = 1.4;
        }}
      />
    </>
  );
}

export default function ProductSphereCanvas(props: ProductSphereCanvasProps) {
  const { onWebGLFailure, ...sceneProps } = props;
  const [contextFailed, setContextFailed] = useState(false);

  const handleContextLost = useCallback(() => {
    setContextFailed(true);
    onWebGLFailure();
  }, [onWebGLFailure]);

  if (contextFailed) {
    return null;
  }

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.1, 14.2], fov: 42, near: 0.5, far: 60 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
      }}
      className="h-full w-full touch-pan-y select-none"
    >
      <SphereScene {...sceneProps} onContextLost={handleContextLost} />
    </Canvas>
  );
}
