import { useEffect, useRef, useState } from 'react';
import {
  Map as MapLibreMap,
  Marker,
  setWorkerUrl,
  type GeoJSONSource,
  type StyleSpecification,
} from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Layers,
  Minus,
  Pause,
  Play,
  Plus,
} from 'lucide-react';
import type { TerritoryNode } from '../../types/cms';

setWorkerUrl(maplibreWorkerUrl);

interface MonterreyTacticalMapProps {
  nodes: TerritoryNode[];
  selectedNode: TerritoryNode;
  onSelectNode: (node: TerritoryNode) => void;
}

const MAQUETTE_STYLE: StyleSpecification = {
  version: 8,
  glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources: {
    openmaptiles: {
      type: 'vector',
      url: 'https://tiles.openfreemap.org/planet',
    },
  },
  light: {
    anchor: 'viewport',
    color: '#FFF8EA',
    intensity: 0.68,
    position: [1.55, 225, 48],
  },
  layers: [
    {
      id: 'background',
      type: 'background',
      paint: {
        'background-color': '#F2EEE0',
      },
    },
    {
      id: 'park',
      type: 'fill',
      source: 'openmaptiles',
      'source-layer': 'park',
      paint: {
        'fill-color': '#DFD9C3',
      },
    },
    {
      id: 'landcover-wood',
      type: 'fill',
      source: 'openmaptiles',
      'source-layer': 'landcover',
      paint: {
        'fill-color': '#DAD3BC',
        'fill-opacity': 0.72,
      },
    },
    {
      id: 'water',
      type: 'fill',
      source: 'openmaptiles',
      'source-layer': 'water',
      paint: {
        'fill-color': '#C9C2AE',
      },
    },
    {
      id: 'waterway',
      type: 'line',
      source: 'openmaptiles',
      'source-layer': 'waterway',
      paint: {
        'line-color': '#B8B09A',
        'line-width': 2.4,
      },
    },
    {
      id: 'aeroway-runway',
      type: 'line',
      source: 'openmaptiles',
      'source-layer': 'aeroway',
      paint: {
        'line-color': '#D0C8B2',
        'line-width': 6,
      },
    },
    {
      id: 'road-minor-casing',
      type: 'line',
      source: 'openmaptiles',
      'source-layer': 'transportation',
      filter: ['in', 'class', 'minor', 'service', 'street'],
      paint: {
        'line-color': '#DDD6C3',
        'line-width': ['interpolate', ['linear'], ['zoom'], 12, 1.3, 16, 6],
      },
    },
    {
      id: 'road-minor',
      type: 'line',
      source: 'openmaptiles',
      'source-layer': 'transportation',
      filter: ['in', 'class', 'minor', 'service', 'street'],
      paint: {
        'line-color': '#FCFBF4',
        'line-width': ['interpolate', ['linear'], ['zoom'], 12, 0.8, 16, 4.5],
      },
    },
    {
      id: 'road-secondary',
      type: 'line',
      source: 'openmaptiles',
      'source-layer': 'transportation',
      filter: ['in', 'class', 'secondary', 'tertiary'],
      paint: {
        'line-color': '#FFFFFF',
        'line-width': ['interpolate', ['linear'], ['zoom'], 11, 1.2, 16, 7.5],
      },
    },
    {
      id: 'road-major-casing',
      type: 'line',
      source: 'openmaptiles',
      'source-layer': 'transportation',
      filter: ['in', 'class', 'motorway', 'trunk', 'primary'],
      paint: {
        'line-color': '#BFB6A2',
        'line-width': ['interpolate', ['linear'], ['zoom'], 10, 2.5, 16, 14],
      },
    },
    {
      id: 'road-major',
      type: 'line',
      source: 'openmaptiles',
      'source-layer': 'transportation',
      filter: ['in', 'class', 'motorway', 'trunk', 'primary'],
      paint: {
        'line-color': '#FFFFFF',
        'line-width': ['interpolate', ['linear'], ['zoom'], 10, 1.5, 16, 10.5],
      },
    },
    {
      id: 'road-tactical-artery',
      type: 'line',
      source: 'openmaptiles',
      'source-layer': 'transportation',
      filter: ['in', 'class', 'motorway', 'trunk'],
      paint: {
        'line-color': '#C22F29',
        'line-opacity': 0.36,
        'line-width': ['interpolate', ['linear'], ['zoom'], 10, 1.1, 16, 3.2],
      },
    },
    {
      id: 'buildings-3d',
      type: 'fill-extrusion',
      source: 'openmaptiles',
      'source-layer': 'building',
      minzoom: 13,
      filter: ['!', ['has', 'hide_3d']],
      paint: {
        'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
        'fill-extrusion-height': [
          'max',
          ['coalesce', ['get', 'render_height'], 11],
          8,
        ],
        'fill-extrusion-color': [
          'interpolate',
          ['linear'],
          ['coalesce', ['get', 'render_height'], 11],
          0,
          '#D8D0BC',
          30,
          '#C2B8A3',
          90,
          '#9E9284',
          200,
          '#6E6059',
        ],
        'fill-extrusion-vertical-gradient': true,
        'fill-extrusion-opacity': 0.97,
      },
    },
  ],
};

function offsetMeters(
  lng: number,
  lat: number,
  dxMeters: number,
  dyMeters: number
): [number, number] {
  const dLat = dyMeters / 111320;
  const dLng = dxMeters / (111320 * Math.cos((lat * Math.PI) / 180));
  return [lng + dLng, lat + dLat];
}

function makeSquareRing(
  lng: number,
  lat: number,
  halfSideMeters: number
): [number, number][] {
  const p1 = offsetMeters(lng, lat, -halfSideMeters, -halfSideMeters);
  const p2 = offsetMeters(lng, lat, halfSideMeters, -halfSideMeters);
  const p3 = offsetMeters(lng, lat, halfSideMeters, halfSideMeters);
  const p4 = offsetMeters(lng, lat, -halfSideMeters, halfSideMeters);
  return [p1, p2, p3, p4, p1];
}

function makeCircleRing(
  lng: number,
  lat: number,
  radiusMeters: number,
  segments = 36,
  clockwise = false
): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2 * (clockwise ? -1 : 1);
    pts.push(
      offsetMeters(
        lng,
        lat,
        Math.cos(angle) * radiusMeters,
        Math.sin(angle) * radiusMeters
      )
    );
  }
  return pts;
}

function makeCurvedArc(
  from: TerritoryNode,
  to: TerritoryNode,
  steps = 28
): [number, number][] {
  const coords: [number, number][] = [];
  const midLng = (from.lng + to.lng) / 2;
  const midLat = (from.lat + to.lat) / 2 + 0.012;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    const lng = u * u * from.lng + 2 * u * t * midLng + t * t * to.lng;
    const lat = u * u * from.lat + 2 * u * t * midLat + t * t * to.lat;
    coords.push([lng, lat]);
  }
  return coords;
}

function build3DStructuresGeoJSON(
  nodes: TerritoryNode[]
): GeoJSON.FeatureCollection {
  const features: GeoJSON.Feature[] = [];
  for (const node of nodes) {
    // Obsidian base plinth (52m x 52m, 0 -> 24m)
    features.push({
      type: 'Feature',
      properties: { height: 24, base: 0, color: '#170204', opacity: 0.96 },
      geometry: {
        type: 'Polygon',
        coordinates: [makeSquareRing(node.lng, node.lat, 26)],
      },
    });
    // Crimson command spire (22m x 22m, 24 -> 165m)
    features.push({
      type: 'Feature',
      properties: { height: 165, base: 24, color: '#C22F29', opacity: 0.95 },
      geometry: {
        type: 'Polygon',
        coordinates: [makeSquareRing(node.lng, node.lat, 11)],
      },
    });
    // Vivid beacon crown (14m x 14m, 165 -> 182m)
    features.push({
      type: 'Feature',
      properties: { height: 182, base: 165, color: '#DF3733', opacity: 1 },
      geometry: {
        type: 'Polygon',
        coordinates: [makeSquareRing(node.lng, node.lat, 7)],
      },
    });
    // 3D translucent perimeter ring wall (235m..246m, 0 -> 16m)
    features.push({
      type: 'Feature',
      properties: { height: 16, base: 0, color: '#C22F29', opacity: 0.42 },
      geometry: {
        type: 'Polygon',
        coordinates: [
          makeCircleRing(node.lng, node.lat, 246, 36, false),
          makeCircleRing(node.lng, node.lat, 235, 36, true),
        ],
      },
    });
  }
  return { type: 'FeatureCollection', features };
}

function buildPerimetersGeoJSON(
  nodes: TerritoryNode[]
): GeoJSON.FeatureCollection {
  const primary = nodes.find((n) => n.isPrimary) ?? nodes[0];
  const features: GeoJSON.Feature[] = [];

  for (const node of nodes) {
    features.push({
      type: 'Feature',
      properties: { kind: 'radar' },
      geometry: {
        type: 'LineString',
        coordinates: makeCircleRing(node.lng, node.lat, 440, 48),
      },
    });
    if (node.id !== primary.id) {
      features.push({
        type: 'Feature',
        properties: { kind: 'link' },
        geometry: {
          type: 'LineString',
          coordinates: makeCurvedArc(primary, node),
        },
      });
    }
  }
  return { type: 'FeatureCollection', features };
}

function buildPatrolsGeoJSON(
  nodes: TerritoryNode[],
  timeSec: number
): GeoJSON.FeatureCollection {
  const features: GeoJSON.Feature[] = [];
  const radii = [180, 290, 380];
  const speeds = [0.38, -0.26, 0.2];

  nodes.forEach((node, nIdx) => {
    radii.forEach((radius, pIdx) => {
      const phase = nIdx * 1.4 + pIdx * 2.1 + timeSec * speeds[pIdx];
      const [lng, lat] = offsetMeters(
        node.lng,
        node.lat,
        Math.cos(phase) * radius,
        Math.sin(phase) * radius
      );
      features.push({
        type: 'Feature',
        properties: { id: `${node.id}-p${pIdx}` },
        geometry: { type: 'Point', coordinates: [lng, lat] },
      });
    });
  });

  return { type: 'FeatureCollection', features };
}

export function MonterreyTacticalMap({
  nodes,
  selectedNode,
  onSelectNode,
}: MonterreyTacticalMapProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const mobileBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const onSelectRef = useRef(onSelectNode);
  onSelectRef.current = onSelectNode;

  const [isOrbiting, setIsOrbiting] = useState(true);
  const [viewMode, setViewMode] = useState<'isometric' | 'metro'>('isometric');
  const [webglError, setWebglError] = useState(false);

  const isOrbitingRef = useRef(isOrbiting);
  isOrbitingRef.current = isOrbiting;
  const isVisibleRef = useRef(true);
  const isDraggingRef = useRef(false);
  const isFlyingRef = useRef(false);
  const isInitialMountRef = useRef(true);
  const flyTokenRef = useRef(0);
  const flyUntilRef = useRef(0);

  // Initialize MapLibre 3D Isometric Diorama
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    let map: MapLibreMap;
    try {
      map = new MapLibreMap({
        container,
        style: MAQUETTE_STYLE,
        center: [selectedNode.lng, selectedNode.lat],
        zoom: selectedNode.zoom,
        pitch: 62,
        bearing: selectedNode.bearing,
        scrollZoom: false,
        dragRotate: true,
        touchZoomRotate: true,
        attributionControl: { compact: true },
      });
    } catch {
      setWebglError(true);
      return;
    }

    mapRef.current = map;

    const createdMarkers: Marker[] = [];

    map.on('dragstart', () => {
      isDraggingRef.current = true;
    });
    map.on('dragend', () => {
      isDraggingRef.current = false;
    });

    map.on('load', () => {
      map.addSource('alerta-3d-structures', {
        type: 'geojson',
        data: build3DStructuresGeoJSON(nodes),
      });

      map.addLayer({
        id: 'alerta-3d-structures-layer',
        type: 'fill-extrusion',
        source: 'alerta-3d-structures',
        paint: {
          'fill-extrusion-color': ['get', 'color'],
          'fill-extrusion-height': ['get', 'height'],
          'fill-extrusion-base': ['get', 'base'],
          'fill-extrusion-opacity': ['get', 'opacity'],
        },
      });

      map.addSource('alerta-perimeters', {
        type: 'geojson',
        data: buildPerimetersGeoJSON(nodes),
      });

      map.addLayer({
        id: 'alerta-perimeters-layer',
        type: 'line',
        source: 'alerta-perimeters',
        paint: {
          'line-color': '#C22F29',
          'line-opacity': 0.52,
          'line-width': 1.4,
          'line-dasharray': [3, 4],
        },
      });

      map.addSource('alerta-patrols', {
        type: 'geojson',
        data: buildPatrolsGeoJSON(nodes, 0),
      });

      map.addLayer({
        id: 'alerta-patrols-halo',
        type: 'circle',
        source: 'alerta-patrols',
        paint: {
          'circle-radius': 8.5,
          'circle-color': '#DF3733',
          'circle-opacity': 0.25,
        },
      });

      map.addLayer({
        id: 'alerta-patrols-core',
        type: 'circle',
        source: 'alerta-patrols',
        paint: {
          'circle-radius': 4,
          'circle-color': '#DF3733',
          'circle-stroke-width': 1.5,
          'circle-stroke-color': '#170204',
        },
      });

      // Custom interactive architectural DOM beacons at each hub
      nodes.forEach((node) => {
        const el = document.createElement('button');
        el.type = 'button';
        el.setAttribute('data-cursor', 'VOLAR');
        el.className =
          'flex items-center gap-2 rounded-full border px-3 py-1 text-left transition-all duration-300 shadow-sm cursor-pointer';
        el.innerHTML = `
          <span class="h-1.5 w-1.5 rounded-full bg-[#DF3733] inline-block shrink-0"></span>
          <span style="font-family:Barlow,sans-serif;font-size:9px;letter-spacing:0.2em;text-transform:uppercase;white-space:nowrap;">${node.name}</span>
        `;
        el.addEventListener('click', () => {
          onSelectRef.current(node);
        });

        markersRef.current.set(node.id, el);
        const marker = new Marker({ element: el, anchor: 'bottom' })
          .setLngLat([node.lng, node.lat])
          .setOffset([0, -14])
          .addTo(map);
        createdMarkers.push(marker);
      });

      // Highlight initial marker
      markersRef.current.forEach((el, id) => {
        const active = id === selectedNode.id;
        el.style.backgroundColor = active ? '#170204' : 'rgba(247,245,228,0.9)';
        el.style.borderColor = active ? '#C22F29' : 'rgba(23,2,4,0.28)';
        el.style.color = active ? '#F7F5E4' : '#170204';
      });
    });

    // Observe viewport visibility so animation pauses offscreen
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry?.isIntersecting ?? false;
      },
      { threshold: 0.05 }
    );
    if (stageRef.current) {
      observer.observe(stageRef.current);
    }

    // Continuous 3D orbital drift + live patrol unit telemetry
    let rafId = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      if (isVisibleRef.current && map.isStyleLoaded()) {
        const elapsed = (now - startTime) / 1000;
        const patrolSrc = map.getSource('alerta-patrols') as
          | GeoJSONSource
          | undefined;
        if (patrolSrc) {
          patrolSrc.setData(buildPatrolsGeoJSON(nodes, elapsed));
        }

        if (
          isOrbitingRef.current &&
          !isDraggingRef.current &&
          !isFlyingRef.current &&
          performance.now() > flyUntilRef.current &&
          !map.isMoving()
        ) {
          map.setBearing(map.getBearing() + 0.05);
        }
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      createdMarkers.forEach((m) => m.remove());
      markersRef.current.clear();
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cinematic 3D drone flyTo when selected city or viewMode changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((el, id) => {
      const active = id === selectedNode.id;
      el.style.backgroundColor = active ? '#170204' : 'rgba(247,245,228,0.9)';
      el.style.borderColor = active ? '#C22F29' : 'rgba(23,2,4,0.28)';
      el.style.color = active ? '#F7F5E4' : '#170204';
    });

    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      return;
    }

    const token = ++flyTokenRef.current;
    // Stop any previous flight before attaching moveend so cancelling it never clears the new lock
    map.stop();
    isFlyingRef.current = true;
    flyUntilRef.current = performance.now() + 1500;

    const onMoveEnd = () => {
      if (flyTokenRef.current === token) {
        isFlyingRef.current = false;
      }
      map.off('moveend', onMoveEnd);
    };
    map.on('moveend', onMoveEnd);

    if (viewMode === 'metro') {
      map.flyTo({
        center: [-100.22, 25.56],
        zoom: 9.85,
        pitch: 48,
        bearing: 0,
        duration: 1350,
        essential: true,
      });
      return () => {
        map.off('moveend', onMoveEnd);
      };
    }

    map.flyTo({
      center: [selectedNode.lng, selectedNode.lat],
      zoom: selectedNode.zoom,
      pitch: 62,
      bearing: selectedNode.bearing,
      duration: 1350,
      essential: true,
    });

    return () => {
      map.off('moveend', onMoveEnd);
    };
  }, [selectedNode, viewMode]);

  // Horizontally center active city pill inside mobile carousel only (never vertical page scroll)
  useEffect(() => {
    const carousel = mobileCarouselRef.current;
    const activeBtn = mobileBtnRefs.current[selectedNode.id];
    if (!carousel || !activeBtn) return;

    const targetLeft =
      activeBtn.offsetLeft -
      carousel.clientWidth / 2 +
      activeBtn.clientWidth / 2;
    carousel.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [selectedNode.id]);

  const scrollMobileCarousel = (deltaX: number) => {
    mobileCarouselRef.current?.scrollBy({
      left: deltaX,
      behavior: 'smooth',
    });
  };

  const handleZoom = (delta: number) => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({ zoom: map.getZoom() + delta, duration: 420 });
  };

  const orderedCityIds = [
    'monterrey',
    'san-pedro',
    'guadalupe',
    'apodaca',
    'santa-catarina',
    'pesqueria',
    'allende',
  ];
  const orderedNodes = [
    ...orderedCityIds
      .map((id) => nodes.find((n) => n.id === id))
      .filter((n): n is TerritoryNode => Boolean(n)),
    ...nodes.filter((n) => !orderedCityIds.includes(n.id)),
  ];

  return (
    <div ref={stageRef} className="relative mt-8 border-b border-[#170204]/15 pb-10">
      {/* 3D Isometric WebGL Maquette Stage */}
      <div className="relative h-[500px] w-full overflow-hidden rounded-[32px] bg-[#F7F5E4] md:h-[620px] max-md:h-[370px] max-md:rounded-[24px]">
        {webglError ? (
          <div className="flex h-full w-full items-center justify-center border border-[#170204]/15 bg-[#ECE8D5] p-8 text-center">
            <p className="font-sans-editorial text-sm text-[#4F3F3C]">
              Vista 3D interactiva no disponible en este navegador sin aceleración WebGL.
            </p>
          </div>
        ) : (
          <div
            ref={mapContainerRef}
            data-cursor="ROTAR"
            className="h-full w-full"
          />
        )}

        {/* Seamless Ivory Edge Feathering Masks */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#F7F5E4] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#F7F5E4] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#F7F5E4] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F7F5E4] to-transparent" />

        {/* Top-Left Floating Sector Lens Vignette */}
        <div className="pointer-events-none absolute top-4 left-4 z-20 hidden w-56 rounded-2xl bg-[#F7F5E4]/90 p-2.5 shadow-[0_14px_40px_rgba(23,2,4,0.12)] backdrop-blur-sm md:block">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#170204]">
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedNode.id}
                src={selectedNode.previewImage}
                alt={selectedNode.name}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#170204]/85 to-transparent" />
            <div className="absolute bottom-2 left-2.5 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#DF3733]" />
              <span className="font-hud text-[9px] tracking-[0.22em] text-[#F7F5E4] uppercase">
                ENLACE 3D EN VIVO
              </span>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between border-t border-[#170204]/15 pt-2">
            <div>
              <span className="font-hud block text-[8px] tracking-[0.24em] text-[#877C74] uppercase">
                DESPLIEGUE
              </span>
              <span className="font-display text-sm font-bold text-[#C22F29]">
                {selectedNode.responseTime}
              </span>
            </div>
            <div className="text-right">
              <span className="font-hud block text-[8px] tracking-[0.24em] text-[#877C74] uppercase">
                FUERZA ACTIVA
              </span>
              <span className="font-display text-sm font-bold text-[#170204]">
                {selectedNode.activeUnits}
              </span>
            </div>
          </div>
        </div>

        {/* Top-Right Minimal Architectural Camera Controls */}
        <div className="absolute top-4 right-4 z-20 flex flex-wrap items-center justify-end gap-2 max-md:top-3 max-md:right-3 max-md:left-3 max-md:justify-between max-md:gap-1.5">
          <button
            type="button"
            onClick={() => setIsOrbiting((prev) => !prev)}
            data-cursor="ÓRBITA"
            className="flex items-center gap-2 rounded-full border border-[#170204]/25 bg-[#F7F5E4]/90 px-3.5 py-2 font-hud text-[10px] font-medium tracking-[0.2em] text-[#170204] uppercase backdrop-blur-sm transition-colors hover:border-[#C22F29] hover:text-[#C22F29] max-md:px-2.5 max-md:py-1.5 max-md:text-[9px] max-md:tracking-[0.14em]"
          >
            {isOrbiting ? (
              <Pause className="h-3 w-3 text-[#C22F29]" />
            ) : (
              <Play className="h-3 w-3 text-[#C22F29]" />
            )}
            <span>ÓRBITA 3D</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setViewMode((prev) =>
                prev === 'isometric' ? 'metro' : 'isometric'
              )
            }
            data-cursor="CÁMARA"
            className="flex items-center gap-2 rounded-full border border-[#170204]/25 bg-[#F7F5E4]/90 px-3.5 py-2 font-hud text-[10px] font-medium tracking-[0.2em] text-[#170204] uppercase backdrop-blur-sm transition-colors hover:border-[#C22F29] hover:text-[#C22F29] max-md:px-2.5 max-md:py-1.5 max-md:text-[9px] max-md:tracking-[0.14em]"
          >
            {viewMode === 'isometric' ? (
              <>
                <Globe className="h-3 w-3 text-[#C22F29]" />
                <span>VISTA METRÓPOLI</span>
              </>
            ) : (
              <>
                <Layers className="h-3 w-3 text-[#C22F29]" />
                <span>VISTA DISTRITO</span>
              </>
            )}
          </button>

          <div className="flex overflow-hidden rounded-full border border-[#170204]/25 bg-[#F7F5E4]/90 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => handleZoom(0.75)}
              aria-label="Acercar"
              className="flex h-8 w-8 items-center justify-center text-[#170204] transition-colors hover:bg-[#170204] hover:text-[#F7F5E4] max-md:h-7 max-md:w-7"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleZoom(-0.75)}
              aria-label="Alejar"
              className="flex h-8 w-8 items-center justify-center border-l border-[#170204]/20 text-[#170204] transition-colors hover:bg-[#170204] hover:text-[#F7F5E4] max-md:h-7 max-md:w-7"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom-Left Subtle Interaction Hint */}
        <div className="pointer-events-none absolute bottom-4 left-4 z-20 hidden font-hud text-[9px] tracking-[0.24em] text-[#4F3F3C]/85 uppercase md:block">
          ARRASTRA PARA ROTAR LA MAQUETA 3D · SELECCIONA UN NODO PARA VOLAR
        </div>
      </div>

      {/* Mobile Selected Sector Lens Strip */}
      <div className="mt-4 flex items-center gap-4 border-t border-[#170204]/15 pt-4 md:hidden">
        <img
          src={selectedNode.previewImage}
          alt={selectedNode.name}
          className="h-16 w-24 shrink-0 rounded-xl object-cover"
        />
        <div className="flex flex-1 items-center justify-between gap-2">
          <div>
            <span className="font-hud block text-[9px] tracking-[0.22em] text-[#C22F29] uppercase">
              DESPLIEGUE {selectedNode.responseTime}
            </span>
            <p className="font-display text-base font-bold text-[#170204]">
              {selectedNode.name}
            </p>
          </div>
          <span className="font-hud text-[9px] tracking-[0.2em] text-[#877C74] uppercase">
            {selectedNode.activeUnits}
          </span>
        </div>
      </div>

      {/* Mobile: Compact Horizontal City Carousel + Slide Hint */}
      <div className="mt-5 border-t border-[#170204]/15 pt-4 md:hidden">
        <div className="flex items-center justify-between gap-2">
          <span className="font-hud inline-flex items-center gap-1.5 text-[9.5px] font-semibold tracking-[0.2em] text-[#877C74] uppercase">
            <span>DESLIZA PARA EXPLORAR ZONAS</span>
            <span className="inline-block animate-pulse text-[#C22F29]">→</span>
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollMobileCarousel(-180)}
              aria-label="Deslizar zonas a la izquierda"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#170204]/16 bg-white/80 text-[#170204] active:border-[#C22F29] cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollMobileCarousel(180)}
              aria-label="Deslizar zonas a la derecha"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#170204]/16 bg-white/80 text-[#170204] active:border-[#C22F29] cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="relative mt-2.5">
          <div
            ref={mobileCarouselRef}
            className="no-scrollbar flex snap-x snap-mandatory items-center gap-2 overflow-x-auto py-1 pr-7"
          >
            {orderedNodes.map((node, idx) => {
              const isSelected = selectedNode.id === node.id;
              return (
                <button
                  key={`mobile-index-${node.id}`}
                  ref={(el) => {
                    mobileBtnRefs.current[node.id] = el;
                  }}
                  type="button"
                  onClick={() => {
                    setViewMode('isometric');
                    onSelectNode(node);
                  }}
                  className={`shrink-0 snap-start rounded-xl border px-3.5 py-2 text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#C22F29] bg-[#170204] text-[#F7F5E4] shadow-[0_6px_16px_rgba(23,2,4,0.18)]'
                      : 'border-[#170204]/15 bg-white/75 text-[#170204] hover:border-[#C22F29]/50'
                  }`}
                >
                  <span
                    className={`font-hud block text-[8.5px] tracking-[0.18em] uppercase ${
                      isSelected ? 'text-[#DF3733]' : 'text-[#877C74]'
                    }`}
                  >
                    0{idx + 1} · {node.responseTime}
                  </span>
                  <span
                    className={`font-display mt-0.5 block text-[12.5px] leading-tight font-bold whitespace-nowrap ${
                      isSelected ? 'text-[#F7F5E4]' : 'text-[#170204]'
                    }`}
                  >
                    {node.name}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-[#F7F5E4] to-transparent" />
        </div>
      </div>

      {/* Desktop: Interactive City Index Strip with Shared Layout Indicator (Untouched) */}
      <div className="mt-6 hidden grid-cols-4 gap-3 border-t border-[#170204]/15 pt-5 md:grid lg:grid-cols-7">
        {orderedNodes.map((node, idx) => {
          const isSelected = selectedNode.id === node.id;
          return (
            <button
              key={`index-${node.id}`}
              type="button"
              onClick={() => {
                setViewMode('isometric');
                onSelectNode(node);
              }}
              data-cursor="VOLAR"
              className="group relative flex flex-col items-start pt-2 text-left focus:outline-none cursor-pointer"
            >
              {isSelected && (
                <motion.span
                  layoutId="territory-active-bar"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute top-0 right-0 left-0 h-[2px] bg-[#C22F29]"
                />
              )}
              <span
                className={`font-hud text-[9px] tracking-[0.22em] uppercase transition-colors ${
                  isSelected ? 'text-[#C22F29]' : 'text-[#877C74]'
                }`}
              >
                0{idx + 1} · {node.responseTime}
              </span>
              <span
                className={`font-display mt-1 text-sm font-bold transition-colors md:text-base ${
                  isSelected
                    ? 'text-[#170204]'
                    : 'text-[#4F3F3C]/75 group-hover:text-[#170204]'
                }`}
              >
                {node.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
