import type { Product } from "@/types/content";

export type SphereCategoryFilter = "all" | "frozen" | "dried";

export interface SpherePoint {
  x: number;
  y: number;
  z: number;
}

export interface SphereLayoutMetrics {
  radius: number;
  cardSize: number;
  cameraDistance: number;
  fov: number;
}

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/**
 * Distributes `count` points evenly across the surface of a sphere of `radius`
 * using a pole-safe Fibonacci spiral. Single-item filters center directly
 * facing the camera (+Z).
 */
export function computeFibonacciPoints(
  count: number,
  radius: number
): SpherePoint[] {
  if (count <= 0) return [];
  if (count === 1) {
    return [{ x: 0, y: 0, z: radius }];
  }

  const points: SpherePoint[] = [];
  for (let i = 0; i < count; i += 1) {
    // Offset by 0.5 to avoid exact polar singularities at y = ±1.
    const yUnit = 1 - (2 * (i + 0.5)) / count;
    const radialUnit = Math.sqrt(Math.max(0, 1 - yUnit * yUnit));
    const theta = GOLDEN_ANGLE * i;

    points.push({
      x: Math.cos(theta) * radialUnit * radius,
      y: yUnit * radius,
      z: Math.sin(theta) * radialUnit * radius,
    });
  }
  return points;
}

/**
 * Computes responsive sphere radius, product card world size, and camera distance
 * so the sphere fills the viewport cleanly without horizontal or vertical clipping
 * across mobile (375px+), tablet (768px), and desktop (1024px–1440px+).
 */
export function computeSphereLayout(
  count: number,
  viewportWidth: number,
  viewportHeight: number
): SphereLayoutMetrics {
  const fov = 42;
  const safeHeight = Math.max(1, viewportHeight);
  const aspect = Math.max(0.5, viewportWidth / safeHeight);
  const halfFovRad = ((fov / 2) * Math.PI) / 180;
  const tanHalfFov = Math.tan(halfFovRad);
  const minHalfTan = Math.min(1, aspect) * tanHalfFov;

  if (count <= 1) {
    const cardSize = viewportWidth < 640 ? 2.15 : 2.55;
    const radius = 0.8;
    const outerRadius = radius + cardSize * 0.72;
    const cameraDistance = Math.max(6.2, outerRadius / (0.62 * minHalfTan));
    return { radius, cardSize, cameraDistance, fov };
  }

  const isMobile = viewportWidth < 640;
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024;

  // Scale radius gently when filtered subset is smaller so spacing remains balanced.
  const densityFactor = Math.min(1, Math.max(0.68, Math.sqrt(count / 53)));
  const baseRadius = isMobile ? 3.8 : isTablet ? 4.3 : 4.7;
  const radius = Number((baseRadius * densityFactor).toFixed(2));

  const baseCard = isMobile ? 0.88 : isTablet ? 0.98 : 1.06;
  const cardSize = Number(
    (baseCard * (count < 16 ? 1.18 : 1)).toFixed(2)
  );

  const outerRadius = radius + cardSize * 0.78;
  const fillRatio = isMobile ? 0.84 : 0.86;
  const cameraDistance = Math.max(
    9.5,
    outerRadius / (fillRatio * minHalfTan)
  );

  return { radius, cardSize, cameraDistance, fov };
}

/**
 * Filters the centralized product array by category without mutating or duplicating records.
 */
export function filterUniverseProducts(
  products: Product[],
  filter: SphereCategoryFilter
): Product[] {
  if (filter === "all") return products;
  return products.filter((product) => product.category === filter);
}
