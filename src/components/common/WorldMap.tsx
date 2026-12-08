"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { geoGraticule10, geoNaturalEarth1, geoPath } from "d3-geo";
import { select } from "d3-selection";
import { zoom as d3Zoom, zoomIdentity, type ZoomBehavior, type ZoomTransform } from "d3-zoom";
import { feature } from "topojson-client";
import worldAtlas from "world-atlas/countries-110m.json";
import { ArrowRight, Minus, Plus, RotateCcw, X } from "lucide-react";
import { useInquiryModal } from "@/components/common/InquiryModal";
import { EXPORT_MARKETS_DATA } from "@/data/site-content";
import { cn } from "@/lib/utils";
import type {
  ExportDestinationConfig,
  ExportMarketsDataset,
  ExportOriginConfig,
} from "@/types/content";

type WorldTopology = Parameters<typeof feature>[0] & {
  objects: {
    countries: Parameters<typeof feature>[1];
  };
};

type SelectableLocation =
  | { kind: "origin"; data: ExportOriginConfig }
  | { kind: "destination"; data: ExportDestinationConfig };

interface WorldMapProps {
  dataset?: ExportMarketsDataset;
  statusFilter?: "all" | "active" | "expansion";
  className?: string;
}

const VIEWBOX_WIDTH = 1000;
const VIEWBOX_HEIGHT = 500;
const MIN_ZOOM = 1;
const MAX_ZOOM = 4.5;

export function WorldMap({
  dataset = EXPORT_MARKETS_DATA,
  statusFilter = "all",
  className,
}: WorldMapProps) {
  const { openInquiryModal } = useInquiryModal();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const zoomBehaviorRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const currentScaleRef = useRef(1);

  const [transform, setTransform] = useState<ZoomTransform>(zoomIdentity);
  const [animateZoom, setAnimateZoom] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<{
    id: string;
    name: string;
    x: number;
    y: number;
  } | null>(null);

  const visibleDestinations = useMemo(
    () =>
      dataset.destinations.filter(
        (d) => statusFilter === "all" || d.status === statusFilter
      ),
    [dataset.destinations, statusFilter]
  );

  // Lookup maps by ISO numeric code so clicking/hovering either a country polygon or a marker shares state
  const destinationByIsoNumeric = useMemo(() => {
    const map = new Map<string, ExportDestinationConfig>();
    for (const dest of visibleDestinations) {
      map.set(dest.isoNumeric, dest);
    }
    return map;
  }, [visibleDestinations]);

  const locationById = useMemo(() => {
    const map = new Map<string, SelectableLocation>();
    map.set(dataset.origin.id, { kind: "origin", data: dataset.origin });
    for (const dest of visibleDestinations) {
      map.set(dest.id, { kind: "destination", data: dest });
    }
    return map;
  }, [dataset.origin, visibleDestinations]);

  // Clear selection if a filter change hides the currently selected destination
  const activeSelectedLocation = selectedId
    ? (locationById.get(selectedId) ?? null)
    : null;

  // Build projected GeoJSON countries, graticule, markers, and geodesic trade arcs
  const { graticulePath, countryPaths, originPoint, projectedRoutes } = useMemo(() => {
    const topology = worldAtlas as unknown as WorldTopology;
    const rawGeo = feature(topology, topology.objects.countries);

    const countryFeatures =
      "features" in rawGeo
        ? rawGeo.features.filter((f) => String(f.id ?? "") !== "010")
        : [];

    const filteredCollection = {
      type: "FeatureCollection" as const,
      features: countryFeatures,
    };

    const projection = geoNaturalEarth1().fitExtent(
      [
        [24, 18],
        [VIEWBOX_WIDTH - 24, VIEWBOX_HEIGHT - 18],
      ],
      filteredCollection
    );

    const pathGen = geoPath(projection);

    const graticule = pathGen(geoGraticule10()) ?? "";

    const paths = countryFeatures.map((f) => {
      const props = (f.properties ?? {}) as { name?: string };
      return {
        id: String(f.id ?? ""),
        name: props.name ?? "Country",
        d: pathGen(f) ?? "",
      };
    });

    const oPoint = projection(dataset.origin.coordinates) ?? [712, 268];

    const routes = visibleDestinations.map((dest) => {
      const point = projection(dest.coordinates);
      const routeD =
        pathGen({
          type: "LineString",
          coordinates: [dataset.origin.coordinates, dest.coordinates],
        }) ?? "";
      return {
        dest,
        point,
        routeD,
      };
    });

    return {
      graticulePath: graticule,
      countryPaths: paths,
      originPoint: oPoint,
      projectedRoutes: routes,
    };
  }, [dataset.origin.coordinates, visibleDestinations]);

  // Attach D3 zoom & pan behavior
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const behavior = d3Zoom<SVGSVGElement, unknown>()
      .scaleExtent([MIN_ZOOM, MAX_ZOOM])
      .translateExtent([
        [0, 0],
        [VIEWBOX_WIDTH, VIEWBOX_HEIGHT],
      ])
      .filter((event: Event) => {
        if (event.type === "wheel") {
          const we = event as globalThis.WheelEvent;
          return we.ctrlKey || we.metaKey;
        }
        if (event.type === "touchstart") {
          const te = event as globalThis.TouchEvent;
          if (te.touches.length > 1) return true;
          return currentScaleRef.current > 1.02;
        }
        return true;
      })
      .on("start", (event) => {
        if (event.sourceEvent) {
          setAnimateZoom(false);
        }
      })
      .on("zoom", (event) => {
        currentScaleRef.current = event.transform.k;
        setTransform(event.transform);
      });

    zoomBehaviorRef.current = behavior;
    const selection = select(svgEl);
    selection.call(behavior);

    return () => {
      selection.on(".zoom", null);
    };
  }, []);

  const handleZoomBy = useCallback((factor: number) => {
    const svgEl = svgRef.current;
    const behavior = zoomBehaviorRef.current;
    if (!svgEl || !behavior) return;

    setAnimateZoom(true);
    const svgSelection = select(svgEl);
    const currentK = currentScaleRef.current;
    const nextK = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, currentK * factor));
    svgSelection.call(behavior.scaleTo, nextK);
  }, []);

  const handleReset = useCallback(() => {
    const svgEl = svgRef.current;
    const behavior = zoomBehaviorRef.current;
    setAnimateZoom(true);
    if (svgEl && behavior) {
      select(svgEl).call(behavior.transform, zoomIdentity);
    }
    currentScaleRef.current = 1;
    setTransform(zoomIdentity);
    setSelectedId(null);
  }, []);

  const handleCountryMouseMove = useCallback(
    (e: MouseEvent<SVGPathElement>, id: string, name: string) => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      setHoveredCountry({
        id,
        name,
        x: Math.max(16, Math.min(rect.width - 16, relX)),
        y: Math.max(16, Math.min(rect.height - 16, relY)),
      });
    },
    []
  );

  // Keep strokes & markers visually crisp regardless of zoom level
  const invScale = 1 / Math.pow(transform.k, 0.55);
  const strokeScale = 1 / Math.pow(transform.k, 0.75);

  const hoveredOrigin =
    hoveredCountry && hoveredCountry.id === dataset.origin.isoNumeric
      ? dataset.origin
      : null;
  const hoveredDest = hoveredCountry
    ? destinationByIsoNumeric.get(hoveredCountry.id) ?? null
    : null;

  return (
    <div
      className={cn(
        "bg-light-surface border border-border-subtle rounded-card overflow-hidden shadow-[0_6px_22px_-8px_rgba(29,27,26,0.08)]",
        className
      )}
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-white border-b border-border-subtle">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-base leading-none" aria-hidden="true">
            {dataset.origin.flag}
          </span>
          <p className="font-label text-label-sm sm:text-label-md uppercase tracking-wider text-light-primary truncate">
            {dataset.origin.cityLabel} → Global Export Corridors
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="hidden sm:inline-block font-label text-label-sm text-slate-muted tabular-nums mr-1.5">
            {transform.k.toFixed(1)}×
          </span>
          <button
            type="button"
            onClick={() => handleZoomBy(1.4)}
            disabled={transform.k >= MAX_ZOOM - 0.05}
            aria-label="Zoom in map"
            title="Zoom in"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-border-subtle bg-light-surface text-light-primary hover:bg-light-primary hover:text-white hover:border-light-primary disabled:opacity-40 disabled:pointer-events-none transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleZoomBy(1 / 1.4)}
            disabled={transform.k <= MIN_ZOOM + 0.02}
            aria-label="Zoom out map"
            title="Zoom out"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-border-subtle bg-light-surface text-light-primary hover:bg-light-primary hover:text-white hover:border-light-primary disabled:opacity-40 disabled:pointer-events-none transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Minus className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset map view"
            title="Reset map"
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-border-subtle bg-light-surface text-charcoal font-label text-label-sm uppercase tracking-wider hover:bg-light-primary hover:text-white hover:border-light-primary transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Interactive SVG Map Stage */}
      <div
        ref={containerRef}
        className={cn(
          "relative w-full bg-[#F6F1E9] select-none overflow-hidden",
          transform.k > 1.02 ? "cursor-grab active:cursor-grabbing" : "cursor-default"
        )}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
          className="block w-full h-auto touch-pan-y"
          role="img"
          aria-label="Interactive world export map originating from Kochi, India to international markets"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedId(null);
            }
          }}
        >
          <g
            style={{
              transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.k})`,
              transformOrigin: "0 0",
              transition: animateZoom
                ? "transform 280ms cubic-bezier(0.16, 1, 0.3, 1)"
                : "none",
            }}
          >
            {/* Subtle cartographic graticule */}
            <path
              d={graticulePath}
              fill="none"
              stroke="#E2D9CE"
              strokeOpacity={0.55}
              strokeWidth={0.6 * strokeScale}
            />

            {/* Country polygons */}
            <g>
              {countryPaths.map((country) => {
                const isOrigin = country.id === dataset.origin.isoNumeric;
                const dest = destinationByIsoNumeric.get(country.id);
                const isSelected =
                  (isOrigin && selectedId === dataset.origin.id) ||
                  (dest && selectedId === dest.id);
                const isHovered = hoveredCountry?.id === country.id;

                let fill = "#E6DDD0";
                let stroke = "#FAF7F2";
                let strokeWidth = 0.65 * strokeScale;

                if (isOrigin) {
                  fill = isSelected || isHovered ? "#002B15" : "#00391C";
                  stroke = "#F0C4A8";
                  strokeWidth = 1.1 * strokeScale;
                } else if (dest?.status === "active") {
                  fill = isSelected || isHovered ? "#00391C" : "#1D6C3F";
                  stroke = "#FAF7F2";
                  strokeWidth = 0.9 * strokeScale;
                } else if (dest?.status === "expansion") {
                  fill = isSelected || isHovered ? "#C47D61" : "#DFBBAE";
                  stroke = "#A64B2A";
                  strokeWidth = 0.85 * strokeScale;
                } else if (isHovered) {
                  fill = "#D9CFC0";
                }

                const isInteractiveCountry = Boolean(isOrigin || dest);

                return (
                  <path
                    key={country.id || country.name}
                    d={country.d}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                    className={cn(
                      "transition-colors duration-150",
                      isInteractiveCountry ? "cursor-pointer" : "cursor-default"
                    )}
                    onMouseMove={(e) =>
                      handleCountryMouseMove(
                        e,
                        country.id,
                        dest?.countryName ?? (isOrigin ? dataset.origin.countryName : country.name)
                      )
                    }
                    onMouseLeave={() => setHoveredCountry(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isOrigin) {
                        setSelectedId(dataset.origin.id);
                      } else if (dest) {
                        setSelectedId(dest.id);
                      }
                    }}
                  />
                );
              })}
            </g>

            {/* Animated Trade Routes originating from India */}
            <g fill="none" strokeLinecap="round" className="pointer-events-none">
              {projectedRoutes.map(({ dest, routeD }) => {
                if (!routeD) return null;
                const isActive = dest.status === "active";
                const isSelected = selectedId === dest.id;
                const baseStroke = isActive ? "#00391C" : "#A64B2A";

                return (
                  <g key={`route-${dest.id}`}>
                    <path
                      d={routeD}
                      stroke={baseStroke}
                      strokeOpacity={isSelected ? 0.35 : 0.18}
                      strokeWidth={(isActive ? 2.4 : 1.7) * strokeScale}
                    />
                    <path
                      d={routeD}
                      stroke={baseStroke}
                      strokeOpacity={isSelected ? 1 : isActive ? 0.92 : 0.78}
                      strokeWidth={(isSelected ? 2.6 : isActive ? 2.1 : 1.55) * strokeScale}
                      strokeDasharray={
                        isActive
                          ? `${8 * strokeScale} ${4 * strokeScale}`
                          : `${5 * strokeScale} ${5 * strokeScale}`
                      }
                      className="trade-route-flow"
                    />
                  </g>
                );
              })}
            </g>

            {/* Origin Marker (Kochi, India) */}
            <g
              transform={`translate(${originPoint[0]}, ${originPoint[1]})`}
              className="cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedId(dataset.origin.id);
              }}
              onMouseEnter={() => {
                setHoveredCountry(null);
              }}
            >
              <circle
                r={12 * invScale}
                fill="#00391C"
                className="origin-pulse-ring"
              />
              <circle
                r={6.5 * invScale}
                fill="#00391C"
                stroke="#FAF7F2"
                strokeWidth={2 * invScale}
              />
              <circle r={2.2 * invScale} fill="#F0C4A8" />
              <g transform={`translate(${10 * invScale}, ${4 * invScale})`}>
                <rect
                  x={-3 * invScale}
                  y={-11 * invScale}
                  width={108 * invScale}
                  height={16 * invScale}
                  rx={4 * invScale}
                  fill="#00391C"
                  fillOpacity={0.9}
                />
                <text
                  fontFamily="var(--font-manrope), sans-serif"
                  fontSize={10.5 * invScale}
                  fontWeight={700}
                  fill="#FFFFFF"
                >
                  {dataset.origin.cityLabel}
                </text>
              </g>
            </g>

            {/* Destination Markers */}
            {projectedRoutes.map(({ dest, point }) => {
              if (!point) return null;
              const isActive = dest.status === "active";
              const isSelected = selectedId === dest.id;
              const labelWidth = Math.max(58, dest.countryName.length * 6.4 + 14);
              const labelOffsetY = dest.id === "uk" ? -12 : dest.id === "germany" ? 15 : -11;
              const labelOffsetX = dest.id === "uk" ? -labelWidth * 0.55 : 8;

              return (
                <g
                  key={`marker-${dest.id}`}
                  transform={`translate(${point[0]}, ${point[1]})`}
                  className="cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedId(dest.id);
                  }}
                >
                  {/* Invisible generous touch/click target */}
                  <circle r={14 * invScale} fill="transparent" />

                  {isSelected ? (
                    <circle
                      r={10 * invScale}
                      fill="none"
                      stroke={isActive ? "#00391C" : "#A64B2A"}
                      strokeWidth={1.6 * invScale}
                      strokeOpacity={0.55}
                    />
                  ) : null}

                  <circle
                    r={(isSelected ? 6 : 5) * invScale}
                    fill={isActive ? "#00391C" : "#FFFFFF"}
                    stroke={isActive ? "#FFFFFF" : "#A64B2A"}
                    strokeWidth={2 * invScale}
                  />

                  <g
                    transform={`translate(${labelOffsetX * invScale}, ${labelOffsetY * invScale})`}
                    className="pointer-events-none"
                  >
                    <rect
                      x={-4 * invScale}
                      y={-10 * invScale}
                      width={labelWidth * invScale}
                      height={14.5 * invScale}
                      rx={3.5 * invScale}
                      fill={isSelected ? "#1D1B1A" : "#FFFFFF"}
                      fillOpacity={0.92}
                      stroke={isActive ? "#00391C" : "#E2D9CE"}
                      strokeWidth={0.75 * invScale}
                    />
                    <text
                      fontFamily="var(--font-manrope), sans-serif"
                      fontSize={9.5 * invScale}
                      fontWeight={700}
                      fill={isSelected ? "#FFFFFF" : isActive ? "#00391C" : "#1D1B1A"}
                    >
                      {dest.countryName}
                    </text>
                  </g>
                </g>
              );
            })}
          </g>
        </svg>

        {/* Hover Tooltip */}
        {hoveredCountry ? (
          <div
            role="status"
            className="pointer-events-none hidden sm:flex items-center gap-2 absolute z-20 -translate-x-1/2 -translate-y-[calc(100%+12px)] rounded-lg bg-charcoal/95 text-white px-3 py-1.5 shadow-md whitespace-nowrap"
            style={{
              left: `${hoveredCountry.x}px`,
              top: `${hoveredCountry.y}px`,
            }}
          >
            {hoveredOrigin ? (
              <span aria-hidden="true">{hoveredOrigin.flag}</span>
            ) : hoveredDest ? (
              <span aria-hidden="true">{hoveredDest.flag}</span>
            ) : null}
            <span className="font-label text-label-sm">{hoveredCountry.name}</span>
            {hoveredOrigin ? (
              <span className="rounded-full bg-light-secondary px-2 py-0.5 font-label text-[10px] uppercase tracking-wider text-white">
                Origin
              </span>
            ) : hoveredDest ? (
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 font-label text-[10px] uppercase tracking-wider text-white",
                  hoveredDest.status === "active" ? "bg-light-secondary" : "bg-accent"
                )}
              >
                {hoveredDest.statusLabel}
              </span>
            ) : null}
          </div>
        ) : null}

        {/* Desktop & Tablet Overlaid Information Card */}
        {activeSelectedLocation ? (
          <div className="hidden sm:block absolute bottom-4 left-4 z-20 w-[min(360px,calc(100%-2rem))]">
            <SelectedLocationCard
              location={activeSelectedLocation}
              onClose={() => setSelectedId(null)}
              onInquire={(label) =>
                openInquiryModal({ subject: `Export Market — ${label}` })
              }
            />
          </div>
        ) : null}

        {/* Subtle zoom guidance badge */}
        <div className="hidden md:flex items-center gap-2 absolute bottom-4 right-4 z-10 rounded-full bg-white/90 border border-border-subtle px-3 py-1 font-label text-[11px] text-slate-muted pointer-events-none">
          <span>Click any marker or country · Drag when zoomed</span>
        </div>
      </div>

      {/* Mobile Docked Information Card (avoids covering map on 375px viewports) */}
      {activeSelectedLocation ? (
        <div className="sm:hidden p-4 bg-white border-t border-border-subtle">
          <SelectedLocationCard
            location={activeSelectedLocation}
            onClose={() => setSelectedId(null)}
            onInquire={(label) =>
              openInquiryModal({ subject: `Export Market — ${label}` })
            }
          />
        </div>
      ) : null}

      {/* Interactive Destination Selector Strip */}
      <div className="bg-white border-t border-border-subtle px-4 sm:px-6 py-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() =>
            setSelectedId((prev) =>
              prev === dataset.origin.id ? null : dataset.origin.id
            )
          }
          aria-pressed={selectedId === dataset.origin.id}
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-label text-label-sm transition-colors duration-150 cursor-pointer border focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
            selectedId === dataset.origin.id
              ? "bg-forest-deep text-white border-forest-deep"
              : "bg-light-surface text-light-primary border-border-subtle hover:border-light-primary"
          )}
        >
          <span aria-hidden="true">{dataset.origin.flag}</span>
          <span>{dataset.origin.cityLabel}</span>
        </button>

        {visibleDestinations.map((dest) => {
          const isSelected = selectedId === dest.id;
          const isActive = dest.status === "active";

          return (
            <button
              key={dest.id}
              type="button"
              onClick={() =>
                setSelectedId((prev) => (prev === dest.id ? null : dest.id))
              }
              aria-pressed={isSelected}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-label text-label-sm transition-colors duration-150 cursor-pointer border focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                isSelected
                  ? isActive
                    ? "bg-light-primary text-white border-light-primary"
                    : "bg-accent text-white border-accent"
                  : "bg-white text-charcoal border-border-subtle hover:border-light-primary"
              )}
            >
              <span aria-hidden="true">{dest.flag}</span>
              <span>{dest.countryName}</span>
              <span
                aria-hidden="true"
                className={cn(
                  "w-2 h-2 rounded-full shrink-0",
                  isSelected
                    ? "bg-white"
                    : isActive
                      ? "bg-light-primary"
                      : "border-[1.5px] border-accent"
                )}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface SelectedLocationCardProps {
  location: SelectableLocation;
  onClose: () => void;
  onInquire: (countryLabel: string) => void;
}

function SelectedLocationCard({
  location,
  onClose,
  onInquire,
}: SelectedLocationCardProps) {
  const isOrigin = location.kind === "origin";
  const isActive = location.kind === "destination" && location.data.status === "active";
  const data = location.data;

  const title = isOrigin ? `${data.countryName} · Kochi HQ` : data.countryName;
  const statusLabel = isOrigin
    ? "Origin Hub"
    : location.data.statusLabel;

  return (
    <div
      role="region"
      aria-label={`${title} export market details`}
      className="bg-white/95 backdrop-blur-sm border border-border-subtle rounded-xl p-4 sm:p-5 shadow-[0_12px_30px_-10px_rgba(29,27,26,0.2)] flex flex-col gap-3"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-lg leading-none" aria-hidden="true">
              {data.flag}
            </span>
            <h3 className="font-headline text-[18px] leading-[24px] text-light-primary">
              {title}
            </h3>
            <span className="font-label text-[11px] uppercase tracking-wider text-slate-muted">
              ({data.isoCode})
            </span>
          </div>

          <span
            className={cn(
              "inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 font-label text-[11px] uppercase tracking-wider",
              isOrigin || isActive
                ? "bg-light-primary text-white"
                : "bg-light-surface text-accent border border-accent/30"
            )}
          >
            {statusLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close country information card"
          className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-border-subtle bg-light-surface text-charcoal hover:bg-light-primary hover:text-white transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col gap-1">
        <p className="font-label text-[11px] uppercase tracking-wider text-light-secondary">
          {isOrigin
            ? "Origin Capabilities"
            : isActive
              ? "Export Category"
              : "Planned Market Focus"}
        </p>
        <p className="font-label text-label-md text-charcoal">
          {data.exportCategory}
        </p>
      </div>

      {data.exportCategories && data.exportCategories.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {data.exportCategories.map((cat) => (
            <span
              key={cat}
              className="rounded-md bg-light-surface border border-border-subtle px-2.5 py-1 font-body text-[12px] text-slate-muted"
            >
              {cat}
            </span>
          ))}
        </div>
      ) : null}

      {data.description ? (
        <p className="font-body text-body-sm text-slate-muted text-pretty">
          {data.description}
        </p>
      ) : null}

      <div className="pt-1 border-t border-border-subtle flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onInquire(data.countryName)}
          className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-accent transition-colors cursor-pointer"
        >
          <span>Inquire About {data.countryName}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
