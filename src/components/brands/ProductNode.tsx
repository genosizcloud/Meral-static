"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import type { Product } from "@/types/content";
import type { SpherePoint } from "./sphere-math";
import type { ProductTextureCache } from "./texture-cache";

interface ProductNodeProps {
  product: Product;
  targetPosition: SpherePoint;
  cardSize: number;
  geometry: THREE.PlaneGeometry;
  placeholderTexture: THREE.Texture;
  textureCache: ProductTextureCache;
  isCompactViewport: boolean;
  isSelected: boolean;
  hasActiveSelection: boolean;
  isHovered: boolean;
  reducedMotion: boolean;
  onSelect: (product: Product, worldPos: THREE.Vector3) => void;
  onHoverChange: (product: Product | null) => void;
}

const TEMP_WORLD_POS = new THREE.Vector3();
const TEMP_CAM_DIR = new THREE.Vector3();
const TEMP_OFFSET = new THREE.Vector3();

/**
 * Lightweight 3D product panel positioned on the Fibonacci sphere.
 * Shares geometry, reuses cached rounded-card textures, and smoothly billboards
 * toward the camera with depth-aware opacity and scale attenuation.
 */
export function ProductNode({
  product,
  targetPosition,
  cardSize,
  geometry,
  placeholderTexture,
  textureCache,
  isCompactViewport,
  isSelected,
  hasActiveSelection,
  isHovered,
  reducedMotion,
  onSelect,
  onHoverChange,
}: ProductNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial>(null);
  const ringMaterialRef = useRef<THREE.MeshBasicMaterial>(null);

  const currentPosRef = useRef<THREE.Vector3 | null>(null);
  const currentScaleRef = useRef<number>(cardSize);
  const currentOpacityRef = useRef<number>(1);
  const popOffsetRef = useRef<number>(0);

  const cachedTexture = textureCache.get(product.image.src);
  const [loadedTexture, setLoadedTexture] = useState<THREE.Texture | null>(null);
  const activeTexture = cachedTexture ?? loadedTexture ?? placeholderTexture;

  useEffect(() => {
    if (cachedTexture) return;
    let cancelled = false;

    textureCache
      .load(product.image.src, isCompactViewport, product.name)
      .then((loaded) => {
        if (!cancelled && loaded) {
          setLoadedTexture(loaded);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [cachedTexture, product.image.src, product.name, textureCache, isCompactViewport]);

  useFrame(({ camera }, delta) => {
    const mesh = meshRef.current;
    const mat = materialRef.current;
    if (!mesh || !mat) return;

    if (!currentPosRef.current) {
      currentPosRef.current = new THREE.Vector3(
        targetPosition.x,
        targetPosition.y,
        targetPosition.z
      );
    }

    const dt = Math.min(delta, 0.05);
    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-dt * 8);

    // Smoothly interpolate toward the target Fibonacci coordinate on filter switches
    const pos = currentPosRef.current;
    pos.x = THREE.MathUtils.lerp(pos.x, targetPosition.x, lerpFactor);
    pos.y = THREE.MathUtils.lerp(pos.y, targetPosition.y, lerpFactor);
    pos.z = THREE.MathUtils.lerp(pos.z, targetPosition.z, lerpFactor);

    // Subtle forward pop toward the camera when selected
    const targetPop = isSelected ? 0.95 : isHovered ? 0.22 : 0;
    popOffsetRef.current = THREE.MathUtils.lerp(
      popOffsetRef.current,
      targetPop,
      lerpFactor
    );

    mesh.position.copy(pos);
    if (popOffsetRef.current > 0.002) {
      TEMP_CAM_DIR.copy(camera.position).normalize();
      // Convert world camera direction to parent local space via inverse parent quaternion
      if (mesh.parent) {
        TEMP_OFFSET.copy(TEMP_CAM_DIR)
          .applyQuaternion(mesh.parent.quaternion.clone().invert())
          .multiplyScalar(popOffsetRef.current);
        mesh.position.add(TEMP_OFFSET);
      }
    }

    // Billboard to face camera cleanly while rotating
    mesh.quaternion.copy(camera.quaternion);
    if (mesh.parent) {
      mesh.quaternion.premultiply(mesh.parent.quaternion.clone().invert());
    }

    // Compute normalized hemisphere depth relative to camera direction (-1 back, +1 front)
    mesh.getWorldPosition(TEMP_WORLD_POS);
    const radialLen = Math.max(0.001, TEMP_WORLD_POS.length());
    TEMP_CAM_DIR.copy(camera.position).normalize();
    const facing = THREE.MathUtils.clamp(
      TEMP_WORLD_POS.dot(TEMP_CAM_DIR) / radialLen,
      -1,
      1
    );

    // Depth-based scale & opacity cues
    const depthNorm = (facing + 1) * 0.5; // 0 (back) .. 1 (front)
    let targetScale = cardSize * THREE.MathUtils.lerp(0.76, 1.04, depthNorm);
    let targetOpacity = THREE.MathUtils.lerp(0.28, 1, Math.pow(depthNorm, 0.85));

    if (hasActiveSelection) {
      if (isSelected) {
        targetScale = cardSize * 1.28;
        targetOpacity = 1;
      } else {
        targetOpacity *= 0.36;
        targetScale *= 0.94;
      }
    } else if (isHovered) {
      targetScale = cardSize * 1.18;
      targetOpacity = 1;
    }

    currentScaleRef.current = THREE.MathUtils.lerp(
      currentScaleRef.current,
      targetScale,
      lerpFactor
    );
    currentOpacityRef.current = THREE.MathUtils.lerp(
      currentOpacityRef.current,
      targetOpacity,
      lerpFactor
    );

    mesh.scale.setScalar(currentScaleRef.current);
    mat.opacity = currentOpacityRef.current;

    // Subtle terracotta editorial frame highlight behind hovered/selected node
    const ring = ringRef.current;
    const ringMat = ringMaterialRef.current;
    if (ring && ringMat) {
      const showHighlight = isSelected || isHovered;
      ring.visible = showHighlight;
      if (showHighlight) {
        ring.position.copy(mesh.position);
        ring.quaternion.copy(mesh.quaternion);
        ring.translateZ(-0.015);
        ring.scale.setScalar(currentScaleRef.current * 1.09);
        ringMat.opacity = isSelected ? 0.92 : 0.65;
      }
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    // Ignore drag releases so rotating the sphere never accidentally opens a product
    if (e.delta > 6) return;
    if (meshRef.current) {
      meshRef.current.getWorldPosition(TEMP_WORLD_POS);
      onSelect(product, TEMP_WORLD_POS.clone());
    } else {
      onSelect(product, new THREE.Vector3(targetPosition.x, targetPosition.y, targetPosition.z));
    }
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (e.pointerType === "mouse") {
      document.body.style.cursor = "pointer";
      onHoverChange(product);
    }
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (e.pointerType === "mouse") {
      document.body.style.cursor = "";
      onHoverChange(null);
    }
  };

  return (
    <>
      <mesh
        ref={ringRef}
        geometry={geometry}
        visible={false}
        raycast={() => null}
      >
        <meshBasicMaterial
          ref={ringMaterialRef}
          color={isSelected ? "#A64B2A" : "#00391C"}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      <mesh
        ref={meshRef}
        geometry={geometry}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <meshBasicMaterial
          ref={materialRef}
          map={activeTexture}
          transparent
          alphaTest={0.04}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </>
  );
}
