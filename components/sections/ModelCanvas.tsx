"use client";

import { Suspense, useEffect, useMemo, useRef, type PointerEvent, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Html, Lightformer, useGLTF, useProgress } from "@react-three/drei";
import * as THREE from "three";

const DEFAULT_MODEL_URL = "/yamaha-nvl.glb";
const TARGET_SIZE = 6.6;
const INITIAL_YAW = -0.8;
const MAX_YAW = 0.15;
const MAX_PITCH = 0.12;
const DRAG_SENSITIVITY = 0.003;

type Rotation = { x: number; y: number };

function InteractiveModel({
  modelUrl,
  rotation,
  invalidateRef,
}: {
  modelUrl: string;
  rotation: RefObject<Rotation>;
  invalidateRef: RefObject<() => void>;
}) {
  const group = useRef<THREE.Group>(null);
  const reducedMotion = useRef(false);
  const invalidate = useThree((state) => state.invalidate);
  const { scene } = useGLTF(modelUrl);

  const { object, scale } = useMemo(() => {
    const object = scene.clone(true);
    const box = new THREE.Box3().setFromObject(object);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    object.position.sub(center);
    return { object, scale: TARGET_SIZE / Math.max(size.x, size.y, size.z) };
  }, [scene]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      reducedMotion.current = query.matches;
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    invalidateRef.current = invalidate;
    invalidate();
    return () => {
      invalidateRef.current = () => {};
    };
  }, [invalidate, invalidateRef, object]);

  useFrame((_, delta) => {
    if (!group.current || !rotation.current) return;

    const targetX = rotation.current.x;
    const targetY = rotation.current.y;
    const damping = reducedMotion.current ? 1 : 1 - Math.exp(-10 * delta);
    const nextX = THREE.MathUtils.lerp(group.current.rotation.x, targetX, damping);
    const nextY = THREE.MathUtils.lerp(group.current.rotation.y, targetY, damping);

    group.current.rotation.x = nextX;
    group.current.rotation.y = nextY;

    if (Math.abs(nextX - targetX) > 0.0005 || Math.abs(nextY - targetY) > 0.0005) {
      invalidate();
    }
  });

  return (
    <group ref={group} position={[-2.0, -1.0, 0]} rotation={[0, INITIAL_YAW, 0]}>
      <primitive object={object} scale={scale} />
    </group>
  );
}

export default function ModelCanvas({ modelUrl = DEFAULT_MODEL_URL }: { modelUrl?: string }) {
  const { active, progress } = useProgress();
  const rotation = useRef<Rotation>({ x: 0, y: INITIAL_YAW });
  const invalidateRef = useRef<() => void>(() => {});
  const drag = useRef<{ pointerX: number; pointerY: number; x: number; y: number } | null>(null);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      x: rotation.current.x,
      y: rotation.current.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    rotation.current.y = THREE.MathUtils.clamp(
      drag.current.y + (event.clientX - drag.current.pointerX) * DRAG_SENSITIVITY,
      INITIAL_YAW - MAX_YAW,
      INITIAL_YAW + MAX_YAW,
    );
    rotation.current.x = THREE.MathUtils.clamp(
      drag.current.x + (event.clientY - drag.current.pointerY) * DRAG_SENSITIVITY,
      -MAX_PITCH,
      MAX_PITCH,
    );
    invalidateRef.current();
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div
      aria-label="Model 3D Yamaha NVL, geser untuk mengubah sudut pandang"
      className="relative h-[min(65vh,520px)] w-full touch-none cursor-grab select-none overflow-hidden rounded-xl border border-border bg-card/40 active:cursor-grabbing"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <Canvas
        camera={{ position: [0, 0.5, 8], fov: 35 }}
        dpr={[1, 1.75]}
        frameloop="demand"
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.4} />
        <directionalLight position={[5, 8, 6]} intensity={2.5} />
        <directionalLight position={[-6, 2, -4]} intensity={1.2} />
        <Suspense
          fallback={
            <Html center>
              <span className="whitespace-nowrap text-sm text-muted-foreground">Memuat model...</span>
            </Html>
          }
        >
          <InteractiveModel modelUrl={modelUrl} rotation={rotation} invalidateRef={invalidateRef} />
          <Environment resolution={64}>
            <Lightformer intensity={2} color="white" position={[0, 5, 5]} scale={[10, 10, 1]} />
            <Lightformer intensity={1.5} color="white" position={[-5, 0, -5]} scale={[10, 10, 1]} />
          </Environment>
        </Suspense>
      </Canvas>
      <span className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-background/80 px-2 py-1 text-xs text-muted-foreground">
        Geser untuk memutar sedikit
      </span>
      {active ? (
        <span className="pointer-events-none absolute right-3 bottom-3 rounded-md bg-background/80 px-2 py-1 text-xs text-muted-foreground">
          Memuat {Math.round(progress)}%
        </span>
      ) : null}
    </div>
  );
}
