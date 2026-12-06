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
} from 'lucide-react';
import {
  SOLAR_SYSTEM_BODIES,
  DEEP_SKY_OBJECTS,
  CelestialBody,
  DeepSkyObject,
} from '../data/solarSystemData';
import { fetchNasaImageUrl } from '../services/spaceApis';

interface SpaceMap3DProps {
  showArabicLabels: boolean;
}

type MapMode = 'solar' | 'deepsky';

function OrbitRing({ radius }: { radius: number }) {
  const points = useMemo(() => {
    const pts: [number, number, number][] = [];
    const segments = 96;
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      pts.push([Math.cos(theta) * radius, 0, Math.sin(theta) * radius]);
    }
    return pts;
  }, [radius]);

  if (radius === 0) return null;
  return <Line points={points} color="#ffffff" opacity={0.14} transparent lineWidth={1} />;
}

interface PlanetMeshProps {
  body: CelestialBody;
  speedMultiplier: number;
  isSelected: boolean;
  showLabels: boolean;
  showArabicLabels: boolean;
  onSelect: (body: CelestialBody, pos: THREE.Vector3) => void;
  positionRefMap: React.MutableRefObject<Record<string, THREE.Vector3>>;
}

function PlanetMesh({
  body,
  speedMultiplier,
  isSelected,
  showLabels,
  showArabicLabels,
  onSelect,
  positionRefMap,
}: PlanetMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const moonRef = useRef<THREE.Mesh>(null);
  const angleRef = useRef<number>(
    // Spread initial angles deterministically by distance
    (body.distance * 1.37) % (Math.PI * 2)
  );

  useFrame((_, delta) => {
    if (body.distance > 0) {
      angleRef.current += delta * body.speed * 0.35 * speedMultiplier;
      const x = Math.cos(angleRef.current) * body.distance;
      const z = Math.sin(angleRef.current) * body.distance;
      if (groupRef.current) {
        groupRef.current.position.set(x, 0, z);
        positionRefMap.current[body.id] = groupRef.current.position.clone();
      }
    } else {
      positionRefMap.current[body.id] = new THREE.Vector3(0, 0, 0);
    }

    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4;
    }

    if (moonRef.current && body.hasMoon) {
      const mAngle = angleRef.current * 4.5 + performance.now() * 0.0012 * speedMultiplier;
      moonRef.current.position.set(Math.cos(mAngle) * 1.15, 0.08, Math.sin(mAngle) * 1.15);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          const worldPos = new THREE.Vector3();
          groupRef.current?.getWorldPosition(worldPos);
          onSelect(body, worldPos);
        }}
      >
        <sphereGeometry args={[body.radius, 32, 32]} />
        {body.id === 'sun' ? (
          <meshBasicMaterial color={body.color} />
        ) : (
          <meshStandardMaterial
            color={body.color}
            roughness={0.65}
            metalness={0.1}
            emissive={isSelected ? '#25D162' : '#000000'}
            emissiveIntensity={isSelected ? 0.25 : 0}
          />
        )}
      </mesh>

      {/* Sun Corona Halo */}
      {body.id === 'sun' && (
        <mesh>
          <sphereGeometry args={[body.radius * 1.22, 32, 32]} />
          <meshBasicMaterial color="#FF9E00" transparent opacity={0.18} />
        </mesh>
      )}

      {/* Saturn Rings */}
      {body.hasRings && (
        <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
          <ringGeometry args={[body.radius * 1.35, body.radius * 2.25, 64]} />
          <meshStandardMaterial
            color="#E9C46A"
            side={THREE.DoubleSide}
            transparent
            opacity={0.75}
          />
        </mesh>
      )}

      {/* Earth's Moon */}
      {body.hasMoon && (
        <mesh ref={moonRef} position={[1.15, 0.08, 0]}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial color="#D1D5DB" roughness={0.9} />
        </mesh>
      )}

      {/* Selection Ring */}
      {isSelected && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[body.radius * 1.3, body.radius * 1.45, 48]} />
          <meshBasicMaterial color="#25D162" side={THREE.DoubleSide} />
        </mesh>
      )}

      {showLabels && (
        <Html position={[0, body.radius + 0.55, 0]} center distanceFactor={22}>
          <button
            onClick={() => {
              const worldPos = new THREE.Vector3();
              groupRef.current?.getWorldPosition(worldPos);
              onSelect(body, worldPos);
            }}
            className={`whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-medium transition-all cursor-pointer ${
              isSelected
                ? 'bg-[#25D162] text-[#1D1D1D] font-bold shadow'
                : 'bg-[#1D1D1D]/80 text-white/90 ring-1 ring-white/15 hover:ring-[#25D162]'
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

function CameraController({
  selectedBody,
  positionRefMap,
  resetSignal,
}: {
  selectedBody: CelestialBody | null;
  positionRefMap: React.MutableRefObject<Record<string, THREE.Vector3>>;
  resetSignal: number;
}) {
  const { camera } = useThree();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    camera.position.set(0, 18, 34);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [resetSignal, camera]);

  useFrame(() => {
    if (!controlsRef.current) return;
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
        camera.position.lerp(desiredCam, 0.04);
      }
    }
    controlsRef.current.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.07}
      minDistance={3}
      maxDistance={85}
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
    const count = 2600;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color(primaryColor);
    const c2 = new THREE.Color(secondaryColor);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      if (category === 'Galaxy') {
        const radius = Math.pow(Math.random(), 0.7) * 9;
        const spinAngle = radius * 1.15;
        const branchAngle = ((i % 3) / 3) * Math.PI * 2;
        const scatter = (Math.random() - 0.5) * 0.9;
        pos[i3] = Math.cos(branchAngle + spinAngle) * radius + scatter;
        pos[i3 + 1] = (Math.random() - 0.5) * (0.65 - radius * 0.04);
        pos[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + scatter;
      } else if (category === 'Black Hole') {
        const radius = 2.1 + Math.pow(Math.random(), 1.4) * 6.5;
        const angle = Math.random() * Math.PI * 2;
        pos[i3] = Math.cos(angle) * radius;
        pos[i3 + 1] = (Math.random() - 0.5) * 0.35;
        pos[i3 + 2] = Math.sin(angle) * radius;
      } else {
        const r = Math.pow(Math.random(), 0.6) * 7.5;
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
        <mesh>
          <sphereGeometry args={[1.65, 32, 32]} />
          <meshBasicMaterial color="#000000" />
        </mesh>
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
        <pointsMaterial size={0.12} vertexColors transparent opacity={0.88} />
      </points>
    </group>
  );
}

export function SpaceMap3D({ showArabicLabels }: SpaceMap3DProps) {
  const [mode, setMode] = useState<MapMode>('solar');
  const [selectedBody, setSelectedBody] = useState<CelestialBody | null>(
    SOLAR_SYSTEM_BODIES[3] // Start focused on Earth
  );
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [showLabels, setShowLabels] = useState<boolean>(true);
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

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Top Toolbar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#2B2B2B] p-3 ring-1 ring-white/10">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMode('solar')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
              mode === 'solar'
                ? 'bg-[#25D162] text-[#1D1D1D]'
                : 'bg-[#1D1D1D] text-neutral-300 hover:text-white'
            }`}
          >
            <Orbit className="h-4 w-4" />
            Solar System 3D
          </button>
          <button
            onClick={() => setMode('deepsky')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
              mode === 'deepsky'
                ? 'bg-[#25D162] text-[#1D1D1D]'
                : 'bg-[#1D1D1D] text-neutral-300 hover:text-white'
            }`}
          >
            <Telescope className="h-4 w-4" />
            Deep-Sky Explorer
          </button>
        </div>

        {mode === 'solar' && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-xl bg-[#1D1D1D] p-1 ring-1 ring-white/10">
              <button
                onClick={() => setSpeedMultiplier((s) => (s === 0 ? 1 : 0))}
                className="flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-neutral-200 hover:bg-white/10 cursor-pointer"
              >
                {speedMultiplier === 0 ? (
                  <>
                    <Play className="h-3.5 w-3.5 text-[#25D162]" /> Play
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[#25D162]" /> Pause
                  </>
                )}
              </button>
              {[0.5, 1, 3, 8].map((spd) => (
                <button
                  key={spd}
                  onClick={() => setSpeedMultiplier(spd)}
                  className={`rounded-lg px-2 py-1 text-xs font-semibold cursor-pointer ${
                    speedMultiplier === spd
                      ? 'bg-[#25D162] text-[#1D1D1D]'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {spd}×
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowLabels((v) => !v)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium cursor-pointer ring-1 ${
                showLabels
                  ? 'bg-[#25D162]/15 text-[#25D162] ring-[#25D162]/40'
                  : 'bg-[#1D1D1D] text-neutral-300 ring-white/10'
              }`}
            >
              Labels {showLabels ? 'On' : 'Off'}
            </button>

            <button
              onClick={() => {
                setSelectedBody(null);
                setResetSignal((n) => n + 1);
              }}
              className="flex items-center gap-1.5 rounded-xl bg-[#1D1D1D] px-3 py-1.5 text-xs font-medium text-neutral-200 ring-1 ring-white/10 hover:ring-[#25D162] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset View
            </button>
          </div>
        )}
      </div>

      {/* Main 3D Viewport + Side Drawer */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="relative h-[520px] overflow-hidden rounded-2xl bg-[#0e1111] ring-1 ring-white/10 lg:col-span-8">
          {mode === 'solar' ? (
            <Canvas camera={{ position: [0, 18, 34], fov: 48 }}>
              <color attach="background" args={['#090b0b']} />
              <ambientLight intensity={0.38} />
              <pointLight position={[0, 0, 0]} intensity={2.8} decay={0} color="#FFF3D6" />
              <Stars radius={120} depth={50} count={3500} factor={4} saturation={0} fade />

              {SOLAR_SYSTEM_BODIES.map((body) => (
                <OrbitRing key={`orbit-${body.id}`} radius={body.distance} />
              ))}

              {SOLAR_SYSTEM_BODIES.map((body) => (
                <PlanetMesh
                  key={body.id}
                  body={body}
                  speedMultiplier={speedMultiplier}
                  isSelected={selectedBody?.id === body.id}
                  showLabels={showLabels}
                  showArabicLabels={showArabicLabels}
                  onSelect={(b) => setSelectedBody(b)}
                  positionRefMap={positionRefMap}
                />
              ))}

              <CameraController
                selectedBody={selectedBody}
                positionRefMap={positionRefMap}
                resetSignal={resetSignal}
              />
            </Canvas>
          ) : (
            <Canvas camera={{ position: [0, 4, 15], fov: 50 }}>
              <color attach="background" args={['#090b0b']} />
              <Stars radius={100} depth={40} count={2500} factor={3.5} fade />
              <DeepSkyParticleCloud
                primaryColor={selectedDeepSky.primaryColor}
                secondaryColor={selectedDeepSky.secondaryColor}
                category={selectedDeepSky.category}
              />
              <OrbitControls enableDamping autoRotate autoRotateSpeed={0.6} />
            </Canvas>
          )}

          {/* Bottom Quick Selector */}
          {mode === 'solar' ? (
            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 overflow-x-auto rounded-xl bg-[#1D1D1D]/85 p-2 backdrop-blur-md ring-1 ring-white/10">
              {SOLAR_SYSTEM_BODIES.map((body) => (
                <button
                  key={body.id}
                  onClick={() => setSelectedBody(body)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all cursor-pointer ${
                    selectedBody?.id === body.id
                      ? 'bg-[#25D162] text-[#1D1D1D] font-bold'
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
          ) : (
            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 overflow-x-auto rounded-xl bg-[#1D1D1D]/85 p-2 backdrop-blur-md ring-1 ring-white/10">
              {DEEP_SKY_OBJECTS.map((obj) => (
                <button
                  key={obj.id}
                  onClick={() => setSelectedDeepSky(obj)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    selectedDeepSky.id === obj.id
                      ? 'bg-[#25D162] text-[#1D1D1D] font-bold'
                      : 'bg-[#2B2B2B] text-neutral-300 hover:text-white'
                  }`}
                >
                  {obj.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Info Drawer */}
        <aside className="flex h-[520px] flex-col overflow-y-auto rounded-2xl bg-[#2B2B2B] p-5 ring-1 ring-white/10 lg:col-span-4">
          {mode === 'solar' ? (
            selectedBody ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-full bg-[#25D162]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#25D162]">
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
                    title="Close panel"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="text-sm leading-relaxed text-neutral-300">
                  {selectedBody.summary}
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-[#1D1D1D] p-3 ring-1 ring-white/5">
                    <div className="text-[11px] text-neutral-400">Diameter</div>
                    <div className="mt-0.5 text-xs font-semibold text-white">
                      {selectedBody.diameterKm}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#1D1D1D] p-3 ring-1 ring-white/5">
                    <div className="text-[11px] text-neutral-400">Distance</div>
                    <div className="mt-0.5 text-xs font-semibold text-white">
                      {selectedBody.distanceFromSun}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#1D1D1D] p-3 ring-1 ring-white/5">
                    <div className="text-[11px] text-neutral-400">Orbital Period</div>
                    <div className="mt-0.5 text-xs font-semibold text-white">
                      {selectedBody.orbitalPeriod}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#1D1D1D] p-3 ring-1 ring-white/5">
                    <div className="text-[11px] text-neutral-400">Moons / Temp</div>
                    <div className="mt-0.5 text-xs font-semibold text-white">
                      {selectedBody.moonsCount} · {selectedBody.temperature.split(' ')[0]}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    <Sparkles className="h-3.5 w-3.5 text-[#25D162]" />
                    Key Scientific Facts
                  </h3>
                  <ul className="space-y-2 text-xs leading-relaxed text-neutral-200">
                    {selectedBody.facts.map((fact, idx) => (
                      <li
                        key={idx}
                        className="flex gap-2 rounded-xl bg-[#1D1D1D]/70 p-2.5 ring-1 ring-white/5"
                      >
                        <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#25D162]" />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedBody.quranNote && (
                  <div className="rounded-xl bg-[#25D162]/10 p-3.5 ring-1 ring-[#25D162]/30">
                    <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#25D162]">
                      <BookOpen className="h-3.5 w-3.5" /> Quranic Reflection
                    </div>
                    <p className="text-xs leading-relaxed text-neutral-200">
                      {selectedBody.quranNote}
                    </p>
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
                  Drag to orbit the 3D Solar System, scroll to zoom, and click any celestial body to inspect its live facts.
                </p>
              </div>
            )
          ) : (
            <div className="space-y-4">
              <div>
                <span className="inline-block rounded-full bg-[#25D162]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#25D162]">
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
                  <div className="bg-[#1D1D1D] px-2.5 py-1 text-[10px] text-neutral-400">
                    Live image via NASA Image Library
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl bg-[#1D1D1D] p-2.5">
                  <div className="text-neutral-400">Distance</div>
                  <div className="mt-0.5 font-semibold text-white">
                    {selectedDeepSky.distanceLightYears}
                  </div>
                </div>
                <div className="rounded-xl bg-[#1D1D1D] p-2.5">
                  <div className="text-neutral-400">Scale</div>
                  <div className="mt-0.5 font-semibold text-white">
                    {selectedDeepSky.sizeLightYears}
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-neutral-300">
                {selectedDeepSky.discoveryNote}
              </p>

              <div className="rounded-xl bg-[#1D1D1D] p-3 ring-1 ring-white/5">
                <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#25D162]">
                  Observational Proof
                </div>
                <p className="text-xs leading-relaxed text-neutral-200">
                  {selectedDeepSky.scientificProof}
                </p>
              </div>

              <div className="rounded-xl bg-[#25D162]/10 p-3 ring-1 ring-[#25D162]/30">
                <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#25D162]">
                  Quranic & Historical Reflection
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
