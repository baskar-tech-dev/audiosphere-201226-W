"use client";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, ThreeEvent, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Info,
  Layers,
  Loader2,
  MessageCircle,
  Rotate3d,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { DriverModelType, SpeakerNode } from "@/data/rooms";

export type ComponentKey =
  | "tweeter"
  | "midrange"
  | "woofer"
  | "bass_port"
  | "cabinet"
  | "grille"
  | "terminals";

interface ComponentMeta {
  key: ComponentKey;
  name: string;
  functionText: string;
}

const COMPONENT_CATALOG: Record<ComponentKey, ComponentMeta> = {
  tweeter: {
    key: "tweeter",
    name: "Tweeter",
    functionText:
      "Reproduces crisp upper harmonics and spatial air with wide off-axis dispersion.",
  },
  midrange: {
    key: "midrange",
    name: "Midrange Driver",
    functionText:
      "Delivers natural vocal timbre, acoustic instruments, and seamless crossover integration.",
  },
  woofer: {
    key: "woofer",
    name: "Woofer",
    functionText:
      "Moves low-frequency air cleanly with controlled excursion and minimal cabinet coloration.",
  },
  bass_port: {
    key: "bass_port",
    name: "Bass Port",
    functionText:
      "Rear flared acoustic reflex port extending low-frequency output without port chuffing.",
  },
  cabinet: {
    key: "cabinet",
    name: "Speaker Cabinet",
    functionText:
      "Braced architectural enclosure engineered to suppress internal standing waves and resonance.",
  },
  grille: {
    key: "grille",
    name: "Protective Grille",
    functionText:
      "Acoustically transparent woven front grille that shields drivers while blending into interiors.",
  },
  terminals: {
    key: "terminals",
    name: "Terminal Connections",
    functionText:
      "Gold-plated rear binding posts providing low-resistance amplification coupling.",
  },
};

function mapMeshNameToComponent(meshName: string): ComponentKey | null {
  const n = meshName.toLowerCase();
  if (n.includes("tweeter")) return "tweeter";
  if (n.includes("midrange")) return "midrange";
  if (n.includes("woofer")) return "woofer";
  if (n.includes("bass_port")) return "bass_port";
  if (n.includes("grille")) return "grille";
  if (n.includes("terminal")) return "terminals";
  if (n.includes("cabinet")) return "cabinet";
  return null;
}

function getAvailableComponents(driverType: DriverModelType): ComponentKey[] {
  if (driverType === "subwoofer") {
    return ["woofer", "cabinet", "bass_port", "grille", "terminals"];
  }
  if (driverType === "bookshelf") {
    return [
      "tweeter",
      "midrange",
      "cabinet",
      "bass_port",
      "grille",
      "terminals",
    ];
  }
  return [
    "tweeter",
    "midrange",
    "woofer",
    "cabinet",
    "bass_port",
    "grille",
    "terminals",
  ];
}

// Keep procedural speaker export for DiscoverSolutions section compatibility
export function ProceduralSpeakerMesh({
  driverType,
}: {
  driverType: DriverModelType;
}) {
  const { scene } = useGLTF(`/models/${driverType}.glb`);
  const cloned = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} />;
}

interface GLBSpeakerProps {
  driverType: DriverModelType;
  showGrille: boolean;
  selectedComponent: ComponentKey | null;
  onSelectComponent: (comp: ComponentKey) => void;
}

function GLBSpeaker({
  driverType,
  showGrille,
  selectedComponent,
  onSelectComponent,
}: GLBSpeakerProps) {
  const { scene } = useGLTF(`/models/${driverType}.glb`);

  const clonedScene = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        if (mesh.material) {
          mesh.material = (mesh.material as THREE.Material).clone();
        }
      }
    });
    return copy;
  }, [scene]);

  useEffect(() => {
    clonedScene.traverse((obj) => {
      if (!(obj as THREE.Mesh).isMesh) return;
      const mesh = obj as THREE.Mesh;
      const comp = mapMeshNameToComponent(mesh.name);

      if (comp === "grille") {
        mesh.visible = showGrille;
      }

      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (mat && "emissive" in mat) {
        if (selectedComponent && comp === selectedComponent) {
          mat.emissive.setHex(0xc69b50);
          mat.emissiveIntensity = 0.45;
        } else {
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
        }
      }
    });
  }, [clonedScene, showGrille, selectedComponent]);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const comp = mapMeshNameToComponent(e.object.name);
    if (comp) {
      onSelectComponent(comp);
    }
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const comp = mapMeshNameToComponent(e.object.name);
    if (comp) {
      document.body.style.cursor = "pointer";
    }
  };

  const handlePointerOut = () => {
    document.body.style.cursor = "";
  };

  return (
    <primitive
      object={clonedScene}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    />
  );
}

function CameraController({
  controlsRef,
  zoomDeltaSignal,
  resetSignal,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  zoomDeltaSignal: { seq: number; factor: number };
  resetSignal: number;
}) {
  const { camera } = useThree();

  useEffect(() => {
    if (zoomDeltaSignal.seq === 0) return;
    const target = controlsRef.current?.target ?? new THREE.Vector3(0, 0, 0);
    const offset = camera.position.clone().sub(target);
    const nextLength = Math.min(
      5.0,
      Math.max(1.6, offset.length() * zoomDeltaSignal.factor)
    );
    offset.setLength(nextLength);
    camera.position.copy(target.clone().add(offset));
    controlsRef.current?.update();
  }, [zoomDeltaSignal, camera, controlsRef]);

  useEffect(() => {
    if (resetSignal === 0) return;
    camera.position.set(2.1, 1.05, 2.75);
    controlsRef.current?.target.set(0, 0, 0);
    controlsRef.current?.update();
  }, [resetSignal, camera, controlsRef]);

  return null;
}

interface SpeakerInspectorModalProps {
  speaker: SpeakerNode | null;
  roomName: string;
  onClose: () => void;
  onEnquire: () => void;
}

export function SpeakerInspectorModal({
  speaker,
  roomName,
  onClose,
  onEnquire,
}: SpeakerInspectorModalProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const lastTapRef = useRef<number>(0);

  const [autoRotate, setAutoRotate] = useState(true);
  const [showGrille, setShowGrille] = useState(false);
  const [showComponents, setShowComponents] = useState(true);
  const [showInfoPanel, setShowInfoPanel] = useState(true);
  const [selectedComponent, setSelectedComponent] =
    useState<ComponentKey | null>(null);
  const [zoomSignal, setZoomSignal] = useState({ seq: 0, factor: 1 });
  const [resetSignal, setResetSignal] = useState(0);

  const webglSupported = useMemo(() => {
    if (typeof window === "undefined") return true;
    try {
      const canvas = document.createElement("canvas");
      return Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext("webgl2") || canvas.getContext("webgl"))
      );
    } catch {
      return false;
    }
  }, []);

  const handleResetView = useCallback(() => {
    setResetSignal((s) => s + 1);
    setSelectedComponent(null);
  }, []);

  useEffect(() => {
    if (!speaker) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [speaker, onClose]);

  if (!speaker) return null;

  const availableComponents = getAvailableComponents(speaker.driverType);
  const activeComponentMeta = selectedComponent
    ? COMPONENT_CATALOG[selectedComponent]
    : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`3D Speaker Inspection: ${speaker.model}`}
      className="fixed inset-0 z-50 flex flex-col bg-gradient-to-b from-[#FAF8F4] via-[#F4F0E8] to-[#EAE4D8] text-[#242424]"
    >
      {/* Top Bar */}
      <header className="relative z-20 flex items-center justify-between px-4 py-3.5 sm:px-8 sm:py-5">
        <button
          type="button"
          onClick={onClose}
          className="luxury-pill flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[#242424] transition hover:border-[#C69B50] hover:bg-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#C69B50]" />
          <span>Back to {roomName}</span>
        </button>

        <div className="luxury-pill hidden items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-medium text-[#77736C] sm:flex">
          <Rotate3d className="h-3.5 w-3.5 text-[#C69B50]" />
          <span>
            Drag to rotate • Scroll to zoom • Right-drag to pan • Double-click to
            reset
          </span>
        </div>

        <button
          type="button"
          onClick={onEnquire}
          className="rounded-full bg-[#C69B50] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#B48940]"
        >
          Enquire Now
        </button>
      </header>

      {/* Main 3D Studio Viewport */}
      <div className="relative flex-1 overflow-hidden">
        <div
          className="h-full w-full touch-none"
          onDoubleClick={handleResetView}
          onTouchEnd={() => {
            const now = Date.now();
            if (now - lastTapRef.current < 280) {
              handleResetView();
            }
            lastTapRef.current = now;
          }}
        >
          {webglSupported ? (
            <Suspense
              fallback={
                <div className="flex h-full w-full flex-col items-center justify-center gap-3">
                  <Loader2 className="h-7 w-7 animate-spin text-[#C69B50]" />
                  <span className="text-xs font-medium text-[#77736C]">
                    Loading 3D Studio Model…
                  </span>
                </div>
              }
            >
              <Canvas
                shadows
                dpr={[1, 2]}
                camera={{ position: [2.1, 1.05, 2.75], fov: 40 }}
              >
                <ambientLight intensity={0.95} />
                <directionalLight
                  position={[4, 6, 5]}
                  intensity={1.6}
                  color="#FFF9EE"
                  castShadow
                />
                <pointLight
                  position={[-3, 1.5, 2]}
                  intensity={0.7}
                  color="#C69B50"
                />

                <GLBSpeaker
                  driverType={speaker.driverType}
                  showGrille={showGrille}
                  selectedComponent={selectedComponent}
                  onSelectComponent={setSelectedComponent}
                />

                <ContactShadows
                  position={[0, -1.2, 0]}
                  opacity={0.34}
                  scale={6}
                  blur={2.4}
                />
                <Environment preset="apartment" />
                <OrbitControls
                  ref={controlsRef}
                  makeDefault
                  enableDamping
                  dampingFactor={0.06}
                  autoRotate={autoRotate && !selectedComponent}
                  autoRotateSpeed={1.2}
                  minDistance={1.6}
                  maxDistance={5.0}
                />
                <CameraController
                  controlsRef={controlsRef}
                  zoomDeltaSignal={zoomSignal}
                  resetSignal={resetSignal}
                />
              </Canvas>
            </Suspense>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <p className="text-base font-semibold text-[#242424]">
                3D WebGL Preview Unavailable
              </p>
              <p className="mt-2 max-w-md text-xs text-[#77736C]">
                Your browser has WebGL disabled. Please enable hardware
                acceleration to inspect {speaker.model} in interactive 3D.
              </p>
            </div>
          )}
        </div>

        {/* Left Floating Component Inspector */}
        {showComponents && (
          <aside className="luxury-glass absolute left-4 top-2 z-20 hidden w-64 rounded-2xl p-4 lg:block sm:left-8">
            <div className="mb-2.5 flex items-center justify-between border-b border-[#E8E3DA] pb-2">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#242424] uppercase">
                <Layers className="h-3.5 w-3.5 text-[#C69B50]" />
                Components
              </span>
              <span className="text-[10px] text-[#77736C]">Click in 3D</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {availableComponents.map((key) => {
                const meta = COMPONENT_CATALOG[key];
                const active = selectedComponent === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      if (key === "grille" && !showGrille) setShowGrille(true);
                      setSelectedComponent(active ? null : key);
                    }}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                      active
                        ? "bg-[#C69B50] text-white"
                        : "border border-[#E8E3DA] bg-[#F7F5F0] text-[#242424] hover:border-[#C69B50]"
                    }`}
                  >
                    {meta.name}
                  </button>
                );
              })}
            </div>

            {activeComponentMeta && (
              <div className="mt-3 rounded-xl border border-[#E8E3DA] bg-white p-3">
                <p className="text-xs font-semibold text-[#C69B50]">
                  {activeComponentMeta.name}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#77736C]">
                  {activeComponentMeta.functionText}
                </p>
              </div>
            )}
          </aside>
        )}

        {/* Right Floating Product Information Panel */}
        {showInfoPanel && (
          <aside className="luxury-glass absolute right-4 top-2 z-20 hidden w-80 rounded-3xl p-5 lg:block sm:right-8">
            <span className="inline-flex rounded-full border border-[#C69B50]/35 bg-[#C69B50]/12 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#9A7430] uppercase">
              {speaker.label} • Studio 3D Model
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#242424]">
              {speaker.model}
            </h2>
            <p className="mt-1 text-[11px] font-medium text-[#77736C]">
              AudioSphere Architectural Series
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#57534E]">
              {speaker.description}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#E8E3DA] pt-4">
              <div className="rounded-xl bg-[#F7F5F0] p-2.5">
                <span className="text-[9.5px] text-[#77736C] uppercase">
                  Amplification
                </span>
                <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#242424]">
                  {speaker.power}
                </p>
              </div>
              <div className="rounded-xl bg-[#F7F5F0] p-2.5">
                <span className="text-[9.5px] text-[#77736C] uppercase">
                  Response
                </span>
                <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#242424]">
                  {speaker.frequency}
                </p>
              </div>
              <div className="col-span-2 rounded-xl bg-[#F7F5F0] p-2.5">
                <span className="text-[9.5px] text-[#77736C] uppercase">
                  Dispersion Pattern
                </span>
                <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#242424]">
                  {speaker.dispersion}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onEnquire}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#242424] py-2.5 text-xs font-semibold text-white transition hover:bg-[#C69B50]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Enquire About This Speaker</span>
            </button>
          </aside>
        )}

        {/* Mobile Selected Component Banner */}
        {activeComponentMeta && (
          <div className="luxury-glass absolute inset-x-4 bottom-20 z-20 rounded-2xl p-3.5 lg:hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#C69B50]">
                {activeComponentMeta.name}
              </span>
              <button
                type="button"
                onClick={() => setSelectedComponent(null)}
                className="text-[11px] text-[#77736C]"
              >
                Clear
              </button>
            </div>
            <p className="mt-1 text-[11px] text-[#57534E]">
              {activeComponentMeta.functionText}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Product Exploration Navigation */}
      <footer className="relative z-20 flex justify-center px-3 pb-4 sm:pb-6">
        <div className="luxury-pill no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1.5">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition ${
              autoRotate
                ? "bg-[#C69B50] text-white"
                : "text-[#77736C] hover:text-[#242424]"
            }`}
          >
            <Rotate3d className="h-3.5 w-3.5" />
            <span>Rotate</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setZoomSignal((s) => ({ seq: s.seq + 1, factor: 0.84 }))
            }
            className="flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium text-[#77736C] hover:bg-[#F7F5F0] hover:text-[#242424]"
          >
            <ZoomIn className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Zoom In</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setZoomSignal((s) => ({ seq: s.seq + 1, factor: 1.18 }))
            }
            className="flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium text-[#77736C] hover:bg-[#F7F5F0] hover:text-[#242424]"
          >
            <ZoomOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Zoom Out</span>
          </button>

          <button
            type="button"
            onClick={handleResetView}
            className="flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium text-[#77736C] hover:bg-[#F7F5F0] hover:text-[#242424]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset View</span>
          </button>

          <button
            type="button"
            onClick={() => setShowGrille((v) => !v)}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition ${
              showGrille
                ? "bg-[#242424] text-white"
                : "text-[#77736C] hover:bg-[#F7F5F0] hover:text-[#242424]"
            }`}
          >
            {showGrille ? (
              <EyeOff className="h-3.5 w-3.5" />
            ) : (
              <Eye className="h-3.5 w-3.5" />
            )}
            <span>{showGrille ? "Remove Grille" : "Show Grille"}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowComponents((v) => !v)}
            className={`hidden shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-medium lg:flex ${
              showComponents
                ? "bg-[#F7F5F0] text-[#242424]"
                : "text-[#77736C] hover:text-[#242424]"
            }`}
          >
            <Layers className="h-3.5 w-3.5 text-[#C69B50]" />
            <span>View Components</span>
          </button>

          <button
            type="button"
            onClick={() => setShowInfoPanel((v) => !v)}
            className={`hidden shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-medium lg:flex ${
              showInfoPanel
                ? "bg-[#F7F5F0] text-[#242424]"
                : "text-[#77736C] hover:text-[#242424]"
            }`}
          >
            <Info className="h-3.5 w-3.5 text-[#C69B50]" />
            <span>Product Info</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
