import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Line, OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import {
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Telescope,
  X,
  Orbit,
  BookOpen,
  Crosshair,
  Eye,
  Layers,
  Tag,
  Rewind,
  FastForward,
  Clock,
  Maximize2,
  Compass,
} from 'lucide-react';
import {
  SOLAR_SYSTEM_BODIES,
  DEEP_SKY_OBJECTS,
  CONSTELLATIONS,
  CelestialBody,
  DeepSkyObject,
} from '../data/solarSystemData';
import { fetchNasaImageUrl } from '../services/spaceApis';
import { getPlanetTexture } from '../utils/planetTextures';

interface SpaceMap3DProps {
  showArabicLabels: boolean;
}

type MapMode = 'orbit' | 'nightsky' | 'deepsky';
type DrawerTab = 'encyclopedia' | 'structure' | 'quran';

const J2000_MS = Date.UTC(2000, 0, 1, 12, 0, 0);
const MS_PER_DAY = 86400000;

function OrbitRing({ radius, isHighlighted }: { radius: number; isHighlighted: boolean }) {
  const points = useMemo(() => {
    const pts: [number, number, number][] = [];
    const segments = 120;
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      pts.push([Math.cos(theta) * radius, 0, Math.sin(theta) * radius]);
    }
    return pts;
  }, [radius]);

  if (radius === 0) return null;
  return (
    <Line
      points={points}
      color={isHighlighted ? '#25D162' : '#ffffff'}
      opacity={isHighlighted ? 0.55 : 0.14}
      transparent
      lineWidth={isHighlighted ? 1.8 : 1}
    />
  );
}

function ConstellationDome({
  visible,
  showLabels,
  showArabicLabels,
}: {
  visible: boolean;
  showLabels: boolean;
  showArabicLabels: boolean;
}) {
  if (!visible) return null;
  return (
    <group>
      {CONSTELLATIONS.map((c) => (
        <group key={c.name}>
          {c.stars.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <sphereGeometry args={[0.38, 12, 12]} />
              <meshBasicMaterial color="#E0F2FE" />
            </mesh>
          ))}
          {c.lines.map(([a, b], idx) => (
            <Line
              key={idx}
              points={[c.stars[a], c.stars[b]]}
              color="#38BDF8"
              opacity={0.42}
              transparent
              lineWidth={1.1}
            />
          ))}
          {showLabels && (
            <Html position={c.stars[0]} center distanceFactor={140}>
              <div className="pointer-events-none whitespace-nowrap rounded bg-[#1D1D1D]/75 px-2 py-0.5 text-[11px] font-medium text-sky-300 ring-1 ring-sky-400/30">
                {c.name}
                {showArabicLabels ? ` · ${c.arabicName}` : ''}
              </div>
            </Html>
          )}
        </group>
      ))}
    </group>
  );
}

function AsteroidBelt({ simDaysRef }: { simDaysRef: React.MutableRefObject<number> }) {
  const beltRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 950;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 12.8 + Math.random() * 1.5;
      const angle = Math.random() * Math.PI * 2;
      arr[i * 3] = Math.cos(angle) * r;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 0.45;
      arr[i * 3 + 2] = Math.sin(angle) * r;
    }
    return arr;
  }, []);

  useFrame(() => {
    if (beltRef.current) {
      beltRef.current.rotation.y = (simDaysRef.current / 1600) * Math.PI * 2;
    }
  });

  return (
    <points ref={beltRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color="#9CA3AF" size={0.075} transparent opacity={0.55} />
    </points>
  );
}

interface PlanetMeshProps {
  body: CelestialBody;
  simDaysRef: React.MutableRefObject<number>;
  useRelativeScale: boolean;
  isSelected: boolean;
  showLabels: boolean;
  showArabicLabels: boolean;
  onSelect: (body: CelestialBody, pos: THREE.Vector3) => void;
  positionRefMap: React.MutableRefObject<Record<string, THREE.Vector3>>;
}

function PlanetMesh({
  body,
  simDaysRef,
  useRelativeScale,
  isSelected,
  showLabels,
  showArabicLabels,
  onSelect,
  positionRefMap,
}: PlanetMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const coronaRef = useRef<THREE.Mesh>(null);
  const moonRef = useRef<THREE.Mesh>(null);

  const texture = useMemo(() => getPlanetTexture(body.id, body.color), [body.id, body.color]);
  const moonTexture = useMemo(() => getPlanetTexture('moon', '#D1D5DB'), []);

  const visualRadius = useRelativeScale ? body.relativeRadius : body.radius;

  useFrame((_, delta) => {
    const daysSinceJ2000 = simDaysRef.current;

    if (body.distance > 0) {
      const meanLonRad =
        ((body.j2000LongitudeDeg + (daysSinceJ2000 / body.orbitalPeriodDays) * 360) *
          Math.PI) /
        180;
      const x = Math.cos(meanLonRad) * body.distance;
      const z = Math.sin(meanLonRad) * body.distance;
      if (groupRef.current) {
        groupRef.current.position.set(x, 0, z);
        positionRefMap.current[body.id] = groupRef.current.position.clone();
      }
    } else {
      positionRefMap.current[body.id] = new THREE.Vector3(0, 0, 0);
    }

    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.35;
    }

    if (coronaRef.current && body.id === 'sun') {
      const pulse = 1 + Math.sin(performance.now() * 0.0022) * 0.035;
      coronaRef.current.scale.set(pulse, pulse, pulse);
    }

    if (moonRef.current && body.hasMoon) {
      const mAngle = (daysSinceJ2000 / 27.32) * Math.PI * 2;
      const orbitDist = visualRadius + 0.55;
      moonRef.current.position.set(
        Math.cos(mAngle) * orbitDist,
        0.08,
        Math.sin(mAngle) * orbitDist
      );
    }
  });

  const hasAtmosphere = body.id === 'earth' || body.id === 'venus' || body.id === 'neptune';
  const tiltRad = (body.axialTiltDeg * Math.PI) / 180;

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        rotation={[0, 0, tiltRad]}
        onClick={(e) => {
          e.stopPropagation();
          const worldPos = new THREE.Vector3();
          groupRef.current?.getWorldPosition(worldPos);
          onSelect(body, worldPos);
        }}
      >
        <sphereGeometry args={[visualRadius, 40, 40]} />
        {body.id === 'sun' ? (
          <meshBasicMaterial map={texture} />
        ) : (
          <meshStandardMaterial
            map={texture}
            roughness={0.62}
            metalness={0.08}
            emissive={isSelected ? '#25D162' : '#000000'}
            emissiveIntensity={isSelected ? 0.18 : 0}
          />
        )}
      </mesh>

      {hasAtmosphere && (
        <mesh>
          <sphereGeometry args={[visualRadius * 1.11, 28, 28]} />
          <meshBasicMaterial
            color={body.id === 'earth' ? '#38BDF8' : body.color}
            transparent
            opacity={0.16}
          />
        </mesh>
      )}

      {body.id === 'sun' && (
        <>
          <mesh ref={coronaRef}>
            <sphereGeometry args={[visualRadius * 1.24, 32, 32]} />
            <meshBasicMaterial color="#FF9E00" transparent opacity={0.22} />
          </mesh>
          <mesh>
            <sphereGeometry args={[visualRadius * 1.48, 32, 32]} />
            <meshBasicMaterial color="#FDB813" transparent opacity={0.08} />
          </mesh>
        </>
      )}

      {body.hasRings && (
        <>
          <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
            <ringGeometry args={[visualRadius * 1.32, visualRadius * 1.85, 64]} />
            <meshStandardMaterial
              color="#E9C46A"
              side={THREE.DoubleSide}
              transparent
              opacity={0.78}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
            <ringGeometry args={[visualRadius * 1.92, visualRadius * 2.32, 64]} />
            <meshStandardMaterial
              color="#D4A373"
              side={THREE.DoubleSide}
              transparent
              opacity={0.45}
            />
          </mesh>
        </>
      )}

      {body.hasMoon && (
        <mesh ref={moonRef} position={[visualRadius + 0.55, 0.08, 0]}>
          <sphereGeometry args={[Math.max(0.12, visualRadius * 0.26), 18, 18]} />
          <meshStandardMaterial map={moonTexture} roughness={0.9} />
        </mesh>
      )}

      {isSelected && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[visualRadius * 1.34, visualRadius * 1.48, 48]} />
          <meshBasicMaterial color="#25D162" side={THREE.DoubleSide} />
        </mesh>
      )}

      {showLabels && (
        <Html position={[0, visualRadius + 0.62, 0]} center distanceFactor={22}>
          <button
            onClick={() => {
              const worldPos = new THREE.Vector3();
              groupRef.current?.getWorldPosition(worldPos);
              onSelect(body, worldPos);
            }}
            className={`whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-medium transition-all cursor-pointer ${
              isSelected
                ? 'bg-[#25D162] text-[#1D1D1D] font-bold shadow-[0_0_12px_rgba(37,209,98,0.65)]'
                : 'bg-[#1D1D1D]/85 text-white/90 ring-1 ring-white/15 hover:ring-[#25D162]'
            }`}
          >
            {body.name}
            {showArabicLabels ? ` · ${body.arabicName}` : ''}
          </button>
        </Html>
      )}
    </group>
  );
}

function SimulationClock({
  daysPerSec,
  simDaysRef,
  onTickDisplay,
}: {
  daysPerSec: number;
  simDaysRef: React.MutableRefObject<number>;
  onTickDisplay: (daysSinceJ2000: number) => void;
}) {
  const accumRef = useRef(0);

  useFrame((_, delta) => {
    if (daysPerSec !== 0) {
      simDaysRef.current += delta * daysPerSec;
    }
    accumRef.current += delta;
    if (accumRef.current > 0.12) {
      accumRef.current = 0;
      onTickDisplay(simDaysRef.current);
    }
  });

  return null;
}

function CameraController({
  selectedBody,
  positionRefMap,
  resetSignal,
  mode,
}: {
  selectedBody: CelestialBody | null;
  positionRefMap: React.MutableRefObject<Record<string, THREE.Vector3>>;
  resetSignal: number;
  mode: MapMode;
}) {
  const { camera } = useThree();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    if (mode === 'nightsky') {
      camera.position.set(0, 0.2, 0.1);
      if (controlsRef.current) {
        controlsRef.current.target.set(0, 0.5, -12);
        controlsRef.current.update();
      }
    } else {
      camera.position.set(0, 18, 34);
      if (controlsRef.current) {
        controlsRef.current.target.set(0, 0, 0);
        controlsRef.current.update();
      }
    }
  }, [resetSignal, mode, camera]);

  useFrame(() => {
    if (!controlsRef.current || mode !== 'orbit') return;
    if (selectedBody) {
      const targetPos = positionRefMap.current[selectedBody.id];
      if (targetPos) {
        controlsRef.current.target.lerp(targetPos, 0.08);
        const offset = new THREE.Vector3(
          selectedBody.radius * 3.5 + 3,
          selectedBody.radius * 2 + 2.2,
          selectedBody.radius * 3.5 + 4
        );
        const desiredCam = targetPos.clone().add(offset);
        camera.position.lerp(desiredCam, 0.045);
      }
    }
    controlsRef.current.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.07}
      minDistance={mode === 'nightsky' ? 0.1 : 2.5}
      maxDistance={mode === 'nightsky' ? 2 : 95}
    />
  );
}

function DeepSkyParticleCloud({
  primaryColor,
  secondaryColor,
  category,
}: {
  primaryColor: string;
  secondaryColor: string;
  category: DeepSkyObject['category'];
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 3400;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color(primaryColor);
    const c2 = new THREE.Color(secondaryColor);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      if (category === 'Galaxy') {
        const radius = Math.pow(Math.random(), 0.7) * 9.5;
        const spinAngle = radius * 1.15;
        const branchAngle = ((i % 3) / 3) * Math.PI * 2;
        const scatter = (Math.random() - 0.5) * 0.95;
        pos[i3] = Math.cos(branchAngle + spinAngle) * radius + scatter;
        pos[i3 + 1] = (Math.random() - 0.5) * (0.7 - radius * 0.04);
        pos[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + scatter;
      } else if (category === 'Black Hole') {
        const radius = 2.0 + Math.pow(Math.random(), 1.4) * 6.8;
        const angle = Math.random() * Math.PI * 2;
        pos[i3] = Math.cos(angle) * radius;
        pos[i3 + 1] = (Math.random() - 0.5) * 0.35;
        pos[i3 + 2] = Math.sin(angle) * radius;
      } else {
        const r = Math.pow(Math.random(), 0.6) * 7.8;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        pos[i3] = r * Math.sin(phi) * Math.cos(theta);
        pos[i3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.65;
        pos[i3 + 2] = r * Math.cos(phi);
      }

      const mixed = c1.clone().lerp(c2, Math.random());
      col[i3] = mixed.r;
      col[i3 + 1] = mixed.g;
      col[i3 + 2] = mixed.b;
    }

    return { positions: pos, colors: col };
  }, [primaryColor, secondaryColor, category]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group>
      {category === 'Black Hole' && (
        <>
          <mesh>
            <sphereGeometry args={[1.65, 32, 32]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.72, 1.95, 64]} />
            <meshBasicMaterial color="#F59E0B" side={THREE.DoubleSide} transparent opacity={0.75} />
          </mesh>
        </>
      )}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.12} vertexColors transparent opacity={0.9} />
      </points>
    </group>
  );
}

const TIME_PRESETS = [
  { label: '-1 Mo/s', value: -30 },
  { label: '-1 Day/s', value: -1 },
  { label: '1× Real', value: 1 / 86400 },
  { label: '1 Day/s', value: 1 },
  { label: '1 Wk/s', value: 7 },
  { label: '1 Mo/s', value: 30 },
];

export function SpaceMap3D({ showArabicLabels }: SpaceMap3DProps) {
  const [mode, setMode] = useState<MapMode>('orbit');
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('encyclopedia');
  const [selectedBody, setSelectedBody] = useState<CelestialBody | null>(
    SOLAR_SYSTEM_BODIES[3]
  );

  // Real astronomical days since J2000 epoch
  const initialDays = useMemo(() => (Date.now() - J2000_MS) / MS_PER_DAY, []);
  const simDaysRef = useRef<number>(initialDays);
  const [displayDays, setDisplayDays] = useState<number>(initialDays);
  const [daysPerSec, setDaysPerSec] = useState<number>(7); // Smooth 1 week/sec default

  const [showOrbits, setShowOrbits] = useState<boolean>(true);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [showConstellations, setShowConstellations] = useState<boolean>(true);
  const [useRelativeScale, setUseRelativeScale] = useState<boolean>(false);
  const [resetSignal, setResetSignal] = useState<number>(0);

  const [selectedDeepSky, setSelectedDeepSky] = useState<DeepSkyObject>(
    DEEP_SKY_OBJECTS[0]
  );
  const [deepSkyImg, setDeepSkyImg] = useState<string | null>(null);

  const positionRefMap = useRef<Record<string, THREE.Vector3>>({});

  useEffect(() => {
    if (mode !== 'deepsky') return;
    let cancelled = false;
    setDeepSkyImg(null);
    fetchNasaImageUrl(selectedDeepSky.imageQuery).then((url) => {
      if (!cancelled) setDeepSkyImg(url);
    });
    return () => {
      cancelled = true;
    };
  }, [mode, selectedDeepSky]);

  const simDate = useMemo(() => new Date(J2000_MS + displayDays * MS_PER_DAY), [displayDays]);
  const formattedSimDate = simDate.toISOString().slice(0, 16).replace('T', ' ') + ' UTC';

  const snapToNow = () => {
    const nowDays = (Date.now() - J2000_MS) / MS_PER_DAY;
    simDaysRef.current = nowDays;
    setDisplayDays(nowDays);
    setDaysPerSec(1 / 86400);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 animate-fade-up">
      {/* Compact Mission Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#2B2B2B]/80 px-5 py-3.5 ring-1 ring-white/10">
        <div>
          <div className="font-mono-tech flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#25D162]">
            <Crosshair className="h-3.5 w-3.5" />
            Solar System Scope Mode // Keplerian J2000 Simulation
          </div>
          <h1 className="font-display mt-0.5 text-xl font-bold text-white sm:text-2xl">
            Interactive 3D Planetarium &amp; Orbital Observatory
          </h1>
        </div>

        {/* Mode Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#1D1D1D] p-1 ring-1 ring-white/10">
          <button
            onClick={() => setMode('orbit')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              mode === 'orbit'
                ? 'bg-[#25D162] text-[#1D1D1D]'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            <Orbit className="h-3.5 w-3.5" /> Solar System
          </button>
          <button
            onClick={() => {
              setMode('nightsky');
              setShowConstellations(true);
            }}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              mode === 'nightsky'
                ? 'bg-[#25D162] text-[#1D1D1D]'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            <Compass className="h-3.5 w-3.5" /> Night Sky
          </button>
          <button
            onClick={() => setMode('deepsky')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              mode === 'deepsky'
                ? 'bg-[#25D162] text-[#1D1D1D]'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            <Telescope className="h-3.5 w-3.5" /> Deep Sky
          </button>
        </div>
      </div>

      {/* Main 3D Viewport + Side Encyclopedia/Structure Drawer */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="relative h-[590px] overflow-hidden rounded-2xl bg-[#07090b] ring-1 ring-white/15 lg:col-span-8">
          {/* Top-Left Target Lock HUD */}
          <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-2 rounded-xl glass-hud px-3 py-1.5 ring-1 ring-[#25D162]/35">
            <span className="h-2 w-2 rounded-full bg-[#25D162] animate-emerald-pulse" />
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-white">
              {mode === 'orbit'
                ? selectedBody
                  ? `LOCK: ${selectedBody.name.toUpperCase()} · ${selectedBody.distanceFromSun}`
                  : 'HELIOCENTRIC ORBIT'
                : mode === 'nightsky'
                ? 'NIGHT SKY PLANETARIUM · DRAG TO LOOK AROUND'
                : `DEEP SKY: ${selectedDeepSky.catalogId}`}
            </span>
          </div>

          {/* Left Vertical Solar System Scope Tool Rail */}
          {mode !== 'deepsky' && (
            <div className="absolute left-3 top-16 z-10 flex flex-col gap-1.5 rounded-xl glass-hud p-1.5 ring-1 ring-white/10">
              {mode === 'orbit' && (
                <>
                  <button
                    onClick={() => setShowOrbits((v) => !v)}
                    title="Toggle Orbital Paths"
                    className={`flex flex-col items-center gap-0.5 rounded-lg px-2 py-2 text-[10px] font-medium transition-colors cursor-pointer ${
                      showOrbits
                        ? 'bg-[#25D162]/20 text-[#25D162]'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <Orbit className="h-4 w-4" />
                    <span>Orbits</span>
                  </button>

                  <button
                    onClick={() => setUseRelativeScale((v) => !v)}
                    title="Toggle Symbolic vs Relative Planet Size"
                    className={`flex flex-col items-center gap-0.5 rounded-lg px-2 py-2 text-[10px] font-medium transition-colors cursor-pointer ${
                      useRelativeScale
                        ? 'bg-[#25D162]/20 text-[#25D162]'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <Maximize2 className="h-4 w-4" />
                    <span>{useRelativeScale ? 'Real' : 'Scale'}</span>
                  </button>
                </>
              )}

              <button
                onClick={() => setShowLabels((v) => !v)}
                title="Toggle Name Labels"
                className={`flex flex-col items-center gap-0.5 rounded-lg px-2 py-2 text-[10px] font-medium transition-colors cursor-pointer ${
                  showLabels
                    ? 'bg-[#25D162]/20 text-[#25D162]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Tag className="h-4 w-4" />
                <span>Labels</span>
              </button>

              <button
                onClick={() => setShowConstellations((v) => !v)}
                title="Toggle 3D Constellations"
                className={`flex flex-col items-center gap-0.5 rounded-lg px-2 py-2 text-[10px] font-medium transition-colors cursor-pointer ${
                  showConstellations
                    ? 'bg-[#25D162]/20 text-[#25D162]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Eye className="h-4 w-4" />
                <span>Stars</span>
              </button>

              <button
                onClick={() => {
                  setSelectedBody(null);
                  setResetSignal((n) => n + 1);
                }}
                title="Reset Camera"
                className="flex flex-col items-center gap-0.5 rounded-lg px-2 py-2 text-[10px] font-medium text-neutral-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset</span>
              </button>
            </div>
          )}

          {/* 3D Canvas */}
          {mode !== 'deepsky' ? (
            <Canvas camera={{ position: [0, 18, 34], fov: 48 }}>
              <color attach="background" args={['#06080a']} />
              <ambientLight intensity={0.42} />
              <pointLight position={[0, 0, 0]} intensity={2.9} decay={0} color="#FFF3D6" />
              <Stars radius={130} depth={55} count={4600} factor={4.2} saturation={0} fade />

              <SimulationClock
                daysPerSec={daysPerSec}
                simDaysRef={simDaysRef}
                onTickDisplay={setDisplayDays}
              />

              <ConstellationDome
                visible={showConstellations || mode === 'nightsky'}
                showLabels={showLabels}
                showArabicLabels={showArabicLabels}
              />

              {mode === 'orbit' && (
                <>
                  <AsteroidBelt simDaysRef={simDaysRef} />

                  {showOrbits &&
                    SOLAR_SYSTEM_BODIES.map((body) => (
                      <OrbitRing
                        key={`orbit-${body.id}`}
                        radius={body.distance}
                        isHighlighted={selectedBody?.id === body.id}
                      />
                    ))}

                  {SOLAR_SYSTEM_BODIES.map((body) => (
                    <PlanetMesh
                      key={body.id}
                      body={body}
                      simDaysRef={simDaysRef}
                      useRelativeScale={useRelativeScale}
                      isSelected={selectedBody?.id === body.id}
                      showLabels={showLabels}
                      showArabicLabels={showArabicLabels}
                      onSelect={(b) => setSelectedBody(b)}
                      positionRefMap={positionRefMap}
                    />
                  ))}
                </>
              )}

              <CameraController
                selectedBody={selectedBody}
                positionRefMap={positionRefMap}
                resetSignal={resetSignal}
                mode={mode}
              />
            </Canvas>
          ) : (
            <Canvas camera={{ position: [0, 4, 15], fov: 50 }}>
              <color attach="background" args={['#06080a']} />
              <Stars radius={100} depth={40} count={2800} factor={3.5} fade />
              <DeepSkyParticleCloud
                primaryColor={selectedDeepSky.primaryColor}
                secondaryColor={selectedDeepSky.secondaryColor}
                category={selectedDeepSky.category}
              />
              <OrbitControls enableDamping autoRotate autoRotateSpeed={0.6} />
            </Canvas>
          )}

          {/* Bottom Solar System Scope Time Machine + Planet Bar */}
          {mode !== 'deepsky' ? (
            <div className="absolute bottom-3 left-3 right-3 z-10 space-y-2">
              {/* Time Machine Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl glass-hud px-3 py-2 ring-1 ring-white/15">
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#25D162]" />
                  <span className="font-mono-tech text-xs font-semibold text-white">
                    {formattedSimDate}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1">
                  <button
                    onClick={() => setDaysPerSec((d) => (d === 0 ? 7 : 0))}
                    className="flex items-center gap-1 rounded-lg bg-[#2B2B2B] px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/15 cursor-pointer"
                  >
                    {daysPerSec === 0 ? (
                      <>
                        <Play className="h-3 w-3 text-[#25D162]" /> Play
                      </>
                    ) : (
                      <>
                        <Pause className="h-3 w-3 text-[#25D162]" /> Pause
                      </>
                    )}
                  </button>

                  {TIME_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      onClick={() => setDaysPerSec(preset.value)}
                      className={`font-mono-tech flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                        Math.abs(daysPerSec - preset.value) < 0.0001
                          ? 'bg-[#25D162] text-[#1D1D1D]'
                          : 'text-neutral-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {preset.value < 0 && <Rewind className="h-2.5 w-2.5" />}
                      {preset.value > 1 && <FastForward className="h-2.5 w-2.5" />}
                      {preset.label}
                    </button>
                  ))}

                  <button
                    onClick={snapToNow}
                    className="font-mono-tech rounded-lg bg-[#25D162]/15 px-2.5 py-1 text-[11px] font-bold text-[#25D162] ring-1 ring-[#25D162]/40 hover:bg-[#25D162]/25 cursor-pointer"
                  >
                    NOW
                  </button>
                </div>
              </div>

              {/* Planet Quick-Jump Strip */}
              {mode === 'orbit' && (
                <div className="flex items-center gap-1.5 overflow-x-auto rounded-xl glass-hud p-1.5 ring-1 ring-white/10">
                  {SOLAR_SYSTEM_BODIES.map((body) => (
                    <button
                      key={body.id}
                      onClick={() => setSelectedBody(body)}
                      className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all cursor-pointer ${
                        selectedBody?.id === body.id
                          ? 'bg-[#25D162] text-[#1D1D1D] font-bold shadow-[0_0_12px_rgba(37,209,98,0.4)]'
                          : 'bg-[#2B2B2B] text-neutral-300 hover:text-white'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: body.color }}
                      />
                      {body.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 overflow-x-auto rounded-xl glass-hud p-2 ring-1 ring-white/10">
              {DEEP_SKY_OBJECTS.map((obj) => (
                <button
                  key={obj.id}
                  onClick={() => setSelectedDeepSky(obj)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    selectedDeepSky.id === obj.id
                      ? 'bg-[#25D162] text-[#1D1D1D] font-bold shadow-[0_0_12px_rgba(37,209,98,0.4)]'
                      : 'bg-[#2B2B2B] text-neutral-300 hover:text-white'
                  }`}
                >
                  {obj.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Solar System Scope Encyclopedia / Structure Drawer */}
        <aside className="flex h-[590px] flex-col overflow-y-auto rounded-2xl bg-[#2B2B2B]/90 p-5 ring-1 ring-white/10 lg:col-span-4">
          {mode !== 'deepsky' ? (
            selectedBody ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono-tech inline-block rounded-full bg-[#25D162]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#25D162]">
                      {selectedBody.type}
                    </span>
                    <h2 className="font-display mt-1.5 text-2xl font-bold text-white">
                      {selectedBody.name}
                    </h2>
                    <p className="font-arabic text-lg text-[#25D162]" dir="rtl">
                      {selectedBody.arabicName}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedBody(null)}
                    className="rounded-lg p-1.5 text-neutral-400 hover:bg-white/10 hover:text-white cursor-pointer"
                    title="Unlock camera"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Drawer Sub-Tabs: Encyclopedia / Structure / Quran */}
                <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#1D1D1D] p-1 ring-1 ring-white/10">
                  <button
                    onClick={() => setDrawerTab('encyclopedia')}
                    className={`rounded-lg py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      drawerTab === 'encyclopedia'
                        ? 'bg-[#25D162] text-[#1D1D1D]'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Encyclopedia
                  </button>
                  <button
                    onClick={() => setDrawerTab('structure')}
                    className={`flex items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      drawerTab === 'structure'
                        ? 'bg-[#25D162] text-[#1D1D1D]'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <Layers className="h-3 w-3" /> Structure
                  </button>
                  <button
                    onClick={() => setDrawerTab('quran')}
                    className={`rounded-lg py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      drawerTab === 'quran'
                        ? 'bg-[#25D162] text-[#1D1D1D]'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Quran
                  </button>
                </div>

                {drawerTab === 'encyclopedia' && (
                  <>
                    <p className="text-sm leading-relaxed text-neutral-300">
                      {selectedBody.summary}
                    </p>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-xl bg-[#1D1D1D] p-2.5 ring-1 ring-white/5">
                        <div className="font-mono-tech text-[10px] uppercase text-neutral-400">Diameter</div>
                        <div className="mt-0.5 text-xs font-semibold text-white">
                          {selectedBody.diameterKm}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#1D1D1D] p-2.5 ring-1 ring-white/5">
                        <div className="font-mono-tech text-[10px] uppercase text-neutral-400">Mass</div>
                        <div className="mt-0.5 text-xs font-semibold text-white">
                          {selectedBody.massEarth}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#1D1D1D] p-2.5 ring-1 ring-white/5">
                        <div className="font-mono-tech text-[10px] uppercase text-neutral-400">Orbit Period</div>
                        <div className="mt-0.5 text-xs font-semibold text-white">
                          {selectedBody.orbitalPeriod}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#1D1D1D] p-2.5 ring-1 ring-white/5">
                        <div className="font-mono-tech text-[10px] uppercase text-neutral-400">Day Length</div>
                        <div className="mt-0.5 text-xs font-semibold text-white">
                          {selectedBody.rotationPeriod}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#1D1D1D] p-2.5 ring-1 ring-white/5">
                        <div className="font-mono-tech text-[10px] uppercase text-neutral-400">Distance</div>
                        <div className="mt-0.5 text-xs font-semibold text-white">
                          {selectedBody.distanceFromSun}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#1D1D1D] p-2.5 ring-1 ring-white/5">
                        <div className="font-mono-tech text-[10px] uppercase text-neutral-400">Moons / Tilt</div>
                        <div className="mt-0.5 text-xs font-semibold text-white">
                          {selectedBody.moonsCount} · {selectedBody.axialTiltDeg}°
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-mono-tech mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                        <Sparkles className="h-3.5 w-3.5 text-[#25D162]" />
                        Key Scientific Facts
                      </h3>
                      <ul className="space-y-2 text-xs leading-relaxed text-neutral-200">
                        {selectedBody.facts.map((fact, idx) => (
                          <li
                            key={idx}
                            className="flex gap-2 rounded-xl bg-[#1D1D1D]/75 p-2.5 ring-1 ring-white/5"
                          >
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#25D162]" />
                            <span>{fact}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}

                {drawerTab === 'structure' && (
                  <div className="space-y-4">
                    {/* Concentric Interior Cutaway Diagram */}
                    <div className="flex items-center justify-center rounded-2xl bg-[#1D1D1D] p-5 ring-1 ring-white/10">
                      <div className="relative flex h-44 w-44 items-center justify-center">
                        {[...selectedBody.layers].reverse().map((layer, idx, arr) => {
                          const sizePct = 100 - idx * (72 / arr.length);
                          return (
                            <div
                              key={layer.name}
                              style={{
                                width: `${sizePct}%`,
                                height: `${sizePct}%`,
                                backgroundColor: layer.color,
                              }}
                              className="absolute rounded-full border border-black/35 shadow-inner transition-transform duration-300"
                              title={layer.name}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2">
                      {selectedBody.layers.map((layer) => (
                        <div
                          key={layer.name}
                          className="rounded-xl bg-[#1D1D1D] p-3 ring-1 ring-white/5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span
                                className="h-3 w-3 rounded-full ring-1 ring-white/30"
                                style={{ backgroundColor: layer.color }}
                              />
                              <span className="font-display text-xs font-bold text-white">
                                {layer.name}
                              </span>
                            </div>
                            <span className="font-mono-tech text-[10px] text-[#25D162]">
                              {layer.thickness}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-neutral-300">
                            {layer.composition}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {drawerTab === 'quran' && (
                  <div className="space-y-3">
                    <div className="rounded-xl bg-[#25D162]/10 p-4 ring-1 ring-[#25D162]/30">
                      <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#25D162]">
                        <BookOpen className="h-4 w-4" /> Quranic Reflection
                      </div>
                      <p className="text-xs leading-relaxed text-neutral-200">
                        {selectedBody.quranNote ??
                          'Surah Al-Anbiya (21:33) reminds us that every celestial body glides smoothly in its appointed orbit (falak) with mathematical precision.'}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#1D1D1D] p-3.5 text-xs leading-relaxed text-neutral-300 ring-1 ring-white/5">
                      <strong className="text-white">Temperature:</strong> {selectedBody.temperature}
                      <br />
                      <strong className="text-white">Orbital Speed &amp; Period:</strong>{' '}
                      {selectedBody.orbitalPeriod} at {selectedBody.distanceFromSun}.
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-center text-neutral-400">
                <Orbit className="mb-3 h-10 w-10 text-[#25D162]" />
                <p className="font-display text-base font-semibold text-white">
                  Click any planet or the Sun
                </p>
                <p className="mt-1 max-w-xs text-xs">
                  Drag to orbit the 3D Solar System, scrub the Time Machine at the bottom, or switch to Night Sky to explore constellations.
                </p>
              </div>
            )
          ) : (
            <div className="space-y-4">
              <div>
                <span className="font-mono-tech inline-block rounded-full bg-[#25D162]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#25D162]">
                  {selectedDeepSky.category} · {selectedDeepSky.catalogId}
                </span>
                <h2 className="font-display mt-1.5 text-2xl font-bold text-white">
                  {selectedDeepSky.name}
                </h2>
                <p className="font-arabic text-lg text-[#25D162]" dir="rtl">
                  {selectedDeepSky.arabicName}
                </p>
              </div>

              {deepSkyImg && (
                <div className="overflow-hidden rounded-xl ring-1 ring-white/10">
                  <img
                    src={deepSkyImg}
                    alt={selectedDeepSky.name}
                    className="h-40 w-full object-cover"
                  />
                  <div className="font-mono-tech bg-[#1D1D1D] px-2.5 py-1 text-[10px] uppercase text-neutral-400">
                    Live image via NASA Image Library
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl bg-[#1D1D1D] p-2.5">
                  <div className="font-mono-tech text-[10px] uppercase text-neutral-400">Distance</div>
                  <div className="mt-0.5 font-semibold text-white">
                    {selectedDeepSky.distanceLightYears}
                  </div>
                </div>
                <div className="rounded-xl bg-[#1D1D1D] p-2.5">
                  <div className="font-mono-tech text-[10px] uppercase text-neutral-400">Scale</div>
                  <div className="mt-0.5 font-semibold text-white">
                    {selectedDeepSky.sizeLightYears}
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-neutral-300">
                {selectedDeepSky.discoveryNote}
              </p>

              <div className="rounded-xl bg-[#1D1D1D] p-3 ring-1 ring-white/5">
                <div className="font-mono-tech mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#25D162]">
                  Observational Proof
                </div>
                <p className="text-xs leading-relaxed text-neutral-200">
                  {selectedDeepSky.scientificProof}
                </p>
              </div>

              <div className="rounded-xl bg-[#25D162]/10 p-3 ring-1 ring-[#25D162]/30">
                <div className="font-mono-tech mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#25D162]">
                  Quranic &amp; Historical Reflection
                </div>
                <p className="text-xs leading-relaxed text-neutral-200">
                  {selectedDeepSky.quranReflection}
                </p>
              </div>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
