'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RotateCw, Shuffle } from 'lucide-react';

interface MoveSpec {
  axis: 'x' | 'y' | 'z';
  layer: -1 | 0 | 1;
  dir: 1 | -1;
}

const AXES: ('x' | 'y' | 'z')[] = ['x', 'y', 'z'];
const LAYERS: (-1 | 0 | 1)[] = [-1, 0, 1];

export function RubiksCube3D({
  className = '',
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const queueRef = useRef<MoveSpec[]>([]);
  const [moveLabel, setMoveLabel] = useState<string>('IDLE · DRAG TO ORBIT');

  const enqueueRandomTurn = (count = 1) => {
    for (let i = 0; i < count; i++) {
      const axis = AXES[Math.floor(Math.random() * AXES.length)];
      const layer = LAYERS[Math.floor(Math.random() * LAYERS.length)];
      const dir: 1 | -1 = Math.random() > 0.5 ? 1 : -1;
      queueRef.current.push({ axis, layer, dir });
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, compact ? 9.4 : 8.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth || 320, container.clientHeight || 320);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Studio Lighting matching 70% Black / 20% Cobalt / 10% Vermilion + Crisp White
    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const cobaltRim = new THREE.PointLight(0x2b1bd8, 3.6, 22);
    cobaltRim.position.set(-6, -4, 5);
    scene.add(cobaltRim);

    const orangeRim = new THREE.PointLight(0xef5514, 2.6, 20);
    orangeRim.position.set(5, -5, -4);
    scene.add(orangeRim);

    // Root Cube Group (user-rotatable)
    const rootGroup = new THREE.Group();
    rootGroup.rotation.set(0.48, -0.62, 0.12);
    scene.add(rootGroup);

    // Build 27 Machined Cubies
    const cubieSize = 0.92;
    const spacing = 0.98;
    const coreGeo = new RoundedBoxGeometry(cubieSize, cubieSize, cubieSize, 4, 0.085);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0b0d13,
      roughness: 0.28,
      metalness: 0.75,
    });

    const tileGeo = new THREE.PlaneGeometry(0.72, 0.72);

    // Face Sticker Materials (70% Dark Carbon, 20% Cobalt #120094, 10% Orange #EF5514, Crisp White)
    const faceMats = {
      px: new THREE.MeshStandardMaterial({ color: 0xef5514, roughness: 0.22, metalness: 0.15 }), // Right: Signal Orange
      nx: new THREE.MeshStandardMaterial({ color: 0x161b28, roughness: 0.3, metalness: 0.55 }),  // Left: Machined Carbon
      py: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.18, metalness: 0.08 }), // Top: Crisp White
      ny: new THREE.MeshStandardMaterial({ color: 0x120094, roughness: 0.24, metalness: 0.25 }), // Bottom: Royal Cobalt
      pz: new THREE.MeshStandardMaterial({ color: 0x120094, roughness: 0.22, metalness: 0.25 }), // Front: Royal Cobalt
      nz: new THREE.MeshStandardMaterial({ color: 0x10131c, roughness: 0.32, metalness: 0.6 }),  // Back: Deep Obsidian
    };

    const cubies: THREE.Mesh[] = [];
    const offset = cubieSize / 2 + 0.006;

    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          const cubie = new THREE.Mesh(coreGeo, coreMat);
          cubie.position.set(x * spacing, y * spacing, z * spacing);
          cubie.userData = { gx: x, gy: y, gz: z };

          if (x === 1) {
            const t = new THREE.Mesh(tileGeo, faceMats.px);
            t.position.set(offset, 0, 0);
            t.rotation.y = Math.PI / 2;
            cubie.add(t);
          }
          if (x === -1) {
            const t = new THREE.Mesh(tileGeo, faceMats.nx);
            t.position.set(-offset, 0, 0);
            t.rotation.y = -Math.PI / 2;
            cubie.add(t);
          }
          if (y === 1) {
            const t = new THREE.Mesh(tileGeo, faceMats.py);
            t.position.set(0, offset, 0);
            t.rotation.x = -Math.PI / 2;
            cubie.add(t);
          }
          if (y === -1) {
            const t = new THREE.Mesh(tileGeo, faceMats.ny);
            t.position.set(0, -offset, 0);
            t.rotation.x = Math.PI / 2;
            cubie.add(t);
          }
          if (z === 1) {
            const t = new THREE.Mesh(tileGeo, faceMats.pz);
            t.position.set(0, 0, offset);
            cubie.add(t);
          }
          if (z === -1) {
            const t = new THREE.Mesh(tileGeo, faceMats.nz);
            t.position.set(0, 0, -offset);
            t.rotation.y = Math.PI;
            cubie.add(t);
          }

          rootGroup.add(cubie);
          cubies.push(cubie);
        }
      }
    }

    // Pivot group for active 90-degree slice turn
    const pivot = new THREE.Group();
    rootGroup.add(pivot);

    let activeMove: {
      spec: MoveSpec;
      slices: THREE.Mesh[];
      progress: number;
    } | null = null;

    let lastAutoTime = performance.now();
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0.0025;
    let velY = 0.004;
    let inViewport = true;
    let rafId = 0;

    const snapCoord = (v: number) => Math.round(v / spacing) * spacing;

    const startNextMove = (spec: MoveSpec) => {
      pivot.rotation.set(0, 0, 0);
      pivot.updateMatrixWorld();

      const matching = cubies.filter((c) => {
        const coord = Math.round(c.position[spec.axis] / spacing);
        return coord === spec.layer;
      });

      matching.forEach((c) => {
        pivot.attach(c);
      });

      activeMove = { spec, slices: matching, progress: 0 };
      setMoveLabel(
        `ROTATING ${spec.axis.toUpperCase()}-LAYER [${spec.layer >= 0 ? `+${spec.layer}` : spec.layer}]`
      );
    };

    const finishActiveMove = () => {
      if (!activeMove) return;
      const { spec, slices } = activeMove;
      const targetAngle = (Math.PI / 2) * spec.dir;
      pivot.rotation[spec.axis] = targetAngle;
      pivot.updateMatrixWorld();

      slices.forEach((c) => {
        rootGroup.attach(c);
        c.position.set(
          snapCoord(c.position.x),
          snapCoord(c.position.y),
          snapCoord(c.position.z)
        );
        // Snap Euler angles to clean 90-deg multiples to prevent drift
        c.rotation.set(
          Math.round(c.rotation.x / (Math.PI / 2)) * (Math.PI / 2),
          Math.round(c.rotation.y / (Math.PI / 2)) * (Math.PI / 2),
          Math.round(c.rotation.z / (Math.PI / 2)) * (Math.PI / 2)
        );
      });

      pivot.rotation.set(0, 0, 0);
      activeMove = null;
      if (queueRef.current.length === 0) {
        setMoveLabel('STATE LOCKED · DRAG OR PERMUTE');
      }
    };

    // Pointer Drag Orbit
    const dom = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      dom.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.0075;
      velX = dy * 0.0075;
      rootGroup.rotation.y += velY;
      rootGroup.rotation.x += velX;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        dom.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointercancel', onPointerUp);

    // ResizeObserver & IntersectionObserver (pause off-screen for zero GPU waste)
    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!inViewport) return;

      if (!isDragging && !prefersReduced) {
        velX *= 0.96;
        velY *= 0.96;
        rootGroup.rotation.y += velY + 0.0028;
        rootGroup.rotation.x += velX + Math.sin(now * 0.0007) * 0.0008;
      }

      // Trigger automatic periodic layer turns
      if (!activeMove) {
        if (queueRef.current.length > 0) {
          const next = queueRef.current.shift()!;
          startNextMove(next);
          lastAutoTime = now;
        } else if (!prefersReduced && now - lastAutoTime > 2100) {
          enqueueRandomTurn(1);
          lastAutoTime = now;
        }
      } else {
        activeMove.progress += prefersReduced ? 0.25 : 0.036;
        if (activeMove.progress >= 1) {
          finishActiveMove();
        } else {
          const eased = easeInOutCubic(activeMove.progress);
          pivot.rotation[activeMove.spec.axis] =
            eased * (Math.PI / 2) * activeMove.spec.dir;
        }
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointercancel', onPointerUp);
      coreGeo.dispose();
      tileGeo.dispose();
      coreMat.dispose();
      Object.values(faceMats).forEach((m) => m.dispose());
      renderer.dispose();
      if (dom.parentElement === container) {
        container.removeChild(dom);
      }
    };
  }, [compact]);

  return (
    <div className={`relative select-none ${className}`}>
      {/* Subtle Cobalt/Orange Ambient Backlight */}
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full pointer-events-none blur-3xl opacity-45"
        style={{
          background:
            'radial-gradient(circle at 38% 40%, rgba(18, 0, 148, 0.75), rgba(239, 85, 20, 0.22) 58%, transparent 78%)',
        }}
      />

      <div
        ref={mountRef}
        className={`w-full ${
          compact ? 'h-[300px] sm:h-[340px]' : 'h-[360px] sm:h-[430px] lg:h-[470px]'
        } cursor-grab active:cursor-grabbing relative z-10`}
        aria-label="Interactive 3D architectural Rubik's cube — drag to rotate or click controls to permute layers"
      />

      {/* Minimal Instrument Control Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl border border-white/10 bg-[#0D0F15]/85 backdrop-blur-md max-w-[400px] mx-auto -mt-2">
        <span className="font-mono text-[10px] tracking-wider text-[#A1AABD] truncate">
          {moveLabel}
        </span>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => enqueueRandomTurn(1)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#120094] text-white font-mono text-[10px] font-semibold hover:bg-[#1A08B8] transition-colors"
          >
            <RotateCw size={11} aria-hidden="true" /> Turn
          </button>
          <button
            type="button"
            onClick={() => enqueueRandomTurn(4)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EF5514] text-white font-mono text-[10px] font-semibold hover:bg-[#FF6B2B] transition-colors"
          >
            <Shuffle size={11} aria-hidden="true" /> Permute
          </button>
        </div>
      </div>
    </div>
  );
}
