'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas, extend, useFrame, type ThreeEvent } from '@react-three/fiber';
import {
  useGLTF,
  useTexture,
  Environment,
  Lightformer,
} from '@react-three/drei';
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RapierRigidBody,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from '@react-three/rapier';
import * as THREE from 'three';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';

extend({ MeshLineGeometry, MeshLineMaterial });

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface LanyardCardProps {
  /** Path to the profile image shown on the card face */
  imageSrc?: string;
  /** Gravity strength (positive = pulls down) */
  gravity?: number;
  /** Camera distance from scene */
  cameraDistance?: number;
  /** Where the card starts: 'left' | 'right' | 'top' | 'bottom' */
  startPosition?: 'left' | 'right' | 'top' | 'bottom';
  /** Accent / clip colour for the metal clip */
  clipColor?: string;
  /** Card background colour when no image */
  cardColor?: string;
  /** String / lanyard colour */
  stringColor?: string;
  /** Ambient lighting intensity 0-100 */
  lightingIntensity?: number;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------
const CARD_GLB_URL =
  'https://framerusercontent.com/assets/mv3nY4GEDXqOTCVSvcDUNBfFOI.glb';

const STRING_IMAGE_URL =
  'https://framerusercontent.com/images/7z2NUtv9Vd9AMoaXZ7U5TbGrV0.png';

const EMPTY_TEXTURE_URL =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=';

const START_POSITION_MAP: Record<string, [number, number]> = {
  left: [-1, 0],
  right: [1, 0],
  top: [0, 0],
  bottom: [0, -2.2],
};

// ---------------------------------------------------------------------------
// Helper: apply texture wrapping / anisotropy
// ---------------------------------------------------------------------------
function applyTextureOptions(texture: THREE.Texture) {
  if (!texture) return;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 16;
}

// ---------------------------------------------------------------------------
// CameraController – set camera position every frame
// ---------------------------------------------------------------------------
function CameraController({ position }: { position: [number, number, number] }) {
  useFrame(({ camera }) => {
    camera.position.set(...position);
  });
  return null;
}

// ---------------------------------------------------------------------------
// Band – the rope + physics card
// ---------------------------------------------------------------------------

// Teach R3F / TypeScript about the extended meshline JSX elements
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      meshLineGeometry: object;
      meshLineMaterial: object;
    }
  }
}

interface BandProps {
  cardImageSrc: string;
  clipColor: string;
  cardColor: string;
  stringColor: string;
  cardStartPosition: [number, number];
  interactive: boolean;
  width: number;
  height: number;
}

// ---------------------------------------------------------------------------
// Rope stretch constants — defined at module scope to avoid per-frame allocation
// ---------------------------------------------------------------------------
/** Maximum world-space distance the card can be pulled from the fixed anchor. */
const MAX_ROPE_LENGTH = 4.5;
/** World position of the fixed anchor (group y=4, RigidBody at local [0,0,0]). */
const ANCHOR_POS = new THREE.Vector3(0, 4, 0);

function Band({
  cardImageSrc,
  cardColor,
  clipColor,
  stringColor,
  cardStartPosition,
  interactive,
  width,
  height,
}: BandProps) {
  const band = useRef<THREE.Mesh>(null!);
  const materialRef = useRef<MeshLineMaterial>(null!);
  type LerpedBody = RapierRigidBody & { lerped?: THREE.Vector3 };
  const fixed = useRef<RapierRigidBody>(null!);
  const j1 = useRef<LerpedBody>(null!);
  const j2 = useRef<LerpedBody>(null!);
  const j3 = useRef<RapierRigidBody>(null!);
  const card = useRef<RapierRigidBody>(null!);

  const vec = new THREE.Vector3();
  const ang = new THREE.Vector3();
  const rot = new THREE.Vector3();
  const dir = new THREE.Vector3();
  // Pre-allocated vectors for drag-clamping (avoids GC pressure in useFrame)
  const desired = new THREE.Vector3();
  const fromAnchor = new THREE.Vector3();

  const segmentProps = {
    type: 'dynamic' as const,
    canSleep: true,
    colliders: false as const,
    angularDamping: 4,
    linearDamping: 4,
  };

  const { nodes } = useGLTF(CARD_GLB_URL) as unknown as {
    nodes: Record<string, THREE.Mesh>;
  };

  // Instant fallback woven strap texture + remote pattern load so strap is always visible
  const [stringTexture, setStringTexture] = useState<THREE.Texture | null>(() => {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 64;
    const g = c.getContext('2d');
    if (!g) return null;
    g.fillStyle = '#141720';
    g.fillRect(0, 0, 128, 64);
    g.fillStyle = '#F8FAFC';
    g.beginPath();
    g.arc(64, 32, 11, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#141720';
    g.fillRect(60, 20, 14, 14);
    const fallbackTex = new THREE.CanvasTexture(c);
    applyTextureOptions(fallbackTex);
    return fallbackTex;
  });
  const [stringAspectRatio, setStringAspectRatio] = useState(2);
  useEffect(() => {
    let mounted = true;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    loader.load(
      STRING_IMAGE_URL,
      (tex) => {
        if (!mounted) return;
        applyTextureOptions(tex);
        const ar = (tex.image?.width ?? 1) / (tex.image?.height ?? 1);
        setStringAspectRatio(ar || 1);
        setStringTexture(tex);
      },
      undefined,
      () => { /* keep procedural strap fallback */ }
    );
    return () => { mounted = false; };
  }, []);

  // Update rope material reactively
  useEffect(() => {
    if (!materialRef.current) return;
    const mat = materialRef.current as unknown as Record<string, unknown>;
    mat.color = new THREE.Color(stringTexture ? '#FFFFFF' : stringColor);
    mat.depthTest = false;
    mat.resolution = new THREE.Vector2(Math.max(width, 1), Math.max(height, 1));
    mat.useMap = stringTexture ? 1 : 0;
    mat.map = stringTexture ?? null;
    if (stringTexture) {
      mat.repeat = new THREE.Vector2(-17 / stringAspectRatio, 1);
    }
    mat.lineWidth = 1;
    mat.needsUpdate = true;
  }, [stringTexture, stringColor, width, height, stringAspectRatio]);

  // Load card texture
  const cardTexture = useTexture(cardImageSrc || EMPTY_TEXTURE_URL);
  useEffect(() => {
    if (cardTexture) applyTextureOptions(cardTexture);
  }, [cardTexture]);

  // Catmull-Rom curve for the rope (non-degenerate initial points prevent NaN boundingSphere)
  const [curve] = useState(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(0, 2, 0),
      new THREE.Vector3(0, 3, 0),
      new THREE.Vector3(0, 4, 0),
    ]);
    c.curveType = 'chordal';
    return c;
  });

  useEffect(() => {
    if (band.current?.geometry) {
      (band.current.geometry as MeshLineGeometry).setPoints(curve.getPoints(32));
    }
  }, [curve]);

  const [dragged, setDragged] = useState<THREE.Vector3 | false>(false);
  const [hovered, setHovered] = useState(false);

  // Physics joints
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.45, 0]]);

  // Cursor style
  useEffect(() => {
    if (hovered && interactive) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => { document.body.style.cursor = 'auto'; };
    }
  }, [hovered, dragged, interactive]);

  const maxSpeed = 50;
  const minSpeed = 0;

  useFrame((state, delta) => {
    if (dragged) {
      vec
        .set(state.pointer.x, state.pointer.y, 0.5)
        .unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));

      // Desired card world position (after subtracting grab offset)
      desired.set(
        vec.x - (dragged as THREE.Vector3).x,
        vec.y - (dragged as THREE.Vector3).y,
        vec.z - (dragged as THREE.Vector3).z,
      );

      // Clamp to MAX_ROPE_LENGTH from the anchor point
      fromAnchor.copy(desired).sub(ANCHOR_POS);
      if (fromAnchor.length() > MAX_ROPE_LENGTH) {
        fromAnchor.setLength(MAX_ROPE_LENGTH);
        desired.copy(ANCHOR_POS).add(fromAnchor);
      }

      [card, j1, j2, j3, fixed].forEach((r) => r.current?.wakeUp());
      card.current?.setNextKinematicTranslation({
        x: desired.x,
        y: desired.y,
        z: desired.z,
      });
    }

    if (fixed.current) {
      [j1, j2].forEach((ref) => {
        if (!ref.current.lerped)
          ref.current.lerped = new THREE.Vector3().copy(ref.current.translation());
        const dist = Math.max(
          0.1,
          Math.min(1, ref.current.lerped.distanceTo(ref.current.translation()))
        );
        ref.current.lerped.lerp(
          ref.current.translation(),
          delta * (minSpeed + dist * (maxSpeed - minSpeed))
        );
      });

      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy(j2.current.lerped ?? j2.current.translation());
      curve.points[2].copy(j1.current.lerped ?? j1.current.translation());
      curve.points[3].copy(fixed.current.translation());
      (band.current.geometry as MeshLineGeometry).setPoints(curve.getPoints(32));

      ang.copy(card.current.angvel());
      rot.copy(card.current.rotation() as unknown as THREE.Vector3);
      card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, true);
    }
  });

  const [cardX, cardY] = cardStartPosition;

  return (
    <>
      <group position={[0, 4, 0]}>
        {/* Fixed anchor at top */}
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />

        <RigidBody position={[cardX * 0.5, cardY * 0.5, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[cardX, cardY, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[cardX * 1.5, cardY * 1.5, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>

        <RigidBody
          position={[cardX * 2, cardY * 2, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            scale={2.25}
            position={[0, -1.2, -0.05]}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerUp={(e: ThreeEvent<PointerEvent>) => {
              if (!interactive) return;
              (e.target as unknown as Element).releasePointerCapture(e.pointerId);
              setDragged(false);
              e.stopPropagation();
            }}
            onPointerDown={(e: ThreeEvent<PointerEvent>) => {
              if (!interactive) return;
              (e.target as unknown as Element).setPointerCapture(e.pointerId);
              if (card.current) {
                setDragged(
                  new THREE.Vector3()
                    .copy(e.point)
                    .sub(vec.copy(card.current.translation()))
                );
              }
              e.stopPropagation();
            }}
            onPointerMove={(e: ThreeEvent<PointerEvent>) => {
              if (interactive && dragged) e.stopPropagation();
            }}
          >
            {/* Card mesh */}
            <mesh geometry={nodes.card.geometry}>
              <meshPhysicalMaterial
                color={new THREE.Color(cardImageSrc ? '#FFFFFF' : cardColor)}
                map={cardTexture}
                clearcoat={1}
                clearcoatRoughness={0.15}
                roughness={0.9}
                metalness={0.8}
              />
            </mesh>
            {/* Clip */}
            <mesh geometry={nodes.clip.geometry}>
              <meshPhysicalMaterial
                color={new THREE.Color(clipColor)}
                roughness={0.3}
                metalness={0.8}
              />
            </mesh>
            {/* Clamp */}
            <mesh geometry={nodes.clamp.geometry}>
              <meshPhysicalMaterial
                color={new THREE.Color(clipColor)}
                roughness={0.3}
                metalness={0.8}
              />
            </mesh>
          </group>
        </RigidBody>
      </group>

      {/* Rope */}
      <mesh ref={band} frustumCulled={false}>
        {/* @ts-expect-error meshline registered via extend() at runtime */}
        <meshLineGeometry />
        {/* @ts-expect-error meshline JSX types not fully compatible */}
        <meshLineMaterial ref={materialRef} />
      </mesh>
    </>
  );
}

// ---------------------------------------------------------------------------
// LanyardScene – the Canvas wrapper
// ---------------------------------------------------------------------------
interface LanyardSceneProps {
  cardImageSrc: string;
  cardColor: string;
  clipColor: string;
  stringColor: string;
  startPosition: 'left' | 'right' | 'top' | 'bottom';
  gravity: number;
  cameraDistance: number;
  lightingIntensity: number;
  interactive: boolean;
}

function LanyardScene({
  cardImageSrc,
  cardColor,
  clipColor,
  stringColor,
  startPosition,
  gravity,
  cameraDistance,
  lightingIntensity,
  interactive,
}: LanyardSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver(() => {
      if (!containerRef.current) return;
      setDims({
        width: containerRef.current.offsetWidth,
        height: containerRef.current.offsetHeight,
      });
    });
    ro.observe(containerRef.current);
    setDims({
      width: containerRef.current.offsetWidth,
      height: containerRef.current.offsetHeight,
    });
    return () => ro.disconnect();
  }, []);

  const camPos: [number, number, number] = [0, 0, cameraDistance];
  const li = 1 + (lightingIntensity - 50) / 50;

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%', position: 'relative' }}>
      {dims.width > 0 && dims.height > 0 && (
        <Canvas
          camera={{ position: new THREE.Vector3(...camPos), fov: 20 }}
          gl={{ alpha: true }}
          onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0), 0)}
          style={{
            width: dims.width,
            height: dims.height,
            touchAction: interactive ? 'none' : 'auto',
          }}
        >
          <CameraController position={camPos} />
          <ambientLight intensity={Math.PI * li} />

          <Physics gravity={[0, -gravity, 0]} timeStep={1 / 60}>
            <Band
              cardImageSrc={cardImageSrc}
              cardColor={cardColor}
              clipColor={clipColor}
              stringColor={stringColor}
              cardStartPosition={START_POSITION_MAP[startPosition]}
              interactive={interactive}
              width={dims.width}
              height={dims.height}
            />
          </Physics>

          <Environment blur={0.75}>
            <Lightformer
              intensity={2 * li}
              color="white"
              position={[0, -1, 5]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.1, 1]}
            />
            <Lightformer
              intensity={3 * li}
              color="white"
              position={[-1, -1, 1]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.1, 1]}
            />
            <Lightformer
              intensity={3 * li}
              color="white"
              position={[1, 1, 1]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.1, 1]}
            />
            <Lightformer
              intensity={10 * li}
              color="white"
              position={[-10, 0, 14]}
              rotation={[0, Math.PI / 2, Math.PI / 3]}
              scale={[100, 10, 1]}
            />
          </Environment>
        </Canvas>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// LanyardCard – public API that generates the card texture from imageSrc
// ---------------------------------------------------------------------------
export function LanyardCard({
  imageSrc = '/your_picture.jpeg',
  gravity = 40,
  cameraDistance = 20,
  startPosition = 'right',
  clipColor = '#667073',
  cardColor = '#1a1a1a',
  stringColor = '#444444',
  lightingIntensity = 55,
}: LanyardCardProps) {
  const [cardImageUrl, setCardImageUrl] = useState('');

  // Build a double-wide canvas texture: left=front photo, right=back (solid)
  useEffect(() => {
    if (!imageSrc) return;
    let mounted = true;
    const resolution = 1024;

    const canvas = document.createElement('canvas');
    canvas.width = resolution;
    canvas.height = resolution;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fill card background
    ctx.fillStyle = cardColor;
    ctx.fillRect(0, 0, resolution, resolution);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!mounted) return;
      // Draw image on the left half (front face)
      const targetW = resolution / 2;
      const targetH = resolution * 0.757;
      const imgAR = img.width / img.height;
      const targetAR = targetW / targetH;

      let drawW: number, drawH: number, drawX: number, drawY: number;
      if (imgAR > targetAR) {
        drawH = targetH;
        drawW = targetH * imgAR;
        drawX = (targetW - drawW) / 2;
        drawY = 0;
      } else {
        drawW = targetW;
        drawH = targetW / imgAR;
        drawX = 0;
        drawY = (targetH - drawH) / 2;
      }

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, targetW, resolution);
      ctx.clip();
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();

      // Flip canvas vertically (Three.js UV origin is bottom-left)
      const tmp = document.createElement('canvas');
      tmp.width = resolution;
      tmp.height = resolution;
      const tc = tmp.getContext('2d')!;
      tc.scale(1, -1);
      tc.translate(0, -resolution);
      tc.drawImage(canvas, 0, 0);

      if (mounted) setCardImageUrl(tmp.toDataURL());
    };
    img.onerror = () => {
      // No image – just use solid card color
      if (mounted) setCardImageUrl('');
    };
    img.src = imageSrc;

    return () => { mounted = false; };
  }, [imageSrc, cardColor]);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        /* Ensure this sits above the particle layer */
        zIndex: 10,
        touchAction: 'none',
        pointerEvents: 'auto',
      }}
    >
      <LanyardScene
        cardImageSrc={cardImageUrl}
        cardColor={cardColor}
        clipColor={clipColor}
        stringColor={stringColor}
        startPosition={startPosition}
        gravity={gravity}
        cameraDistance={cameraDistance}
        lightingIntensity={lightingIntensity}
        interactive={true}
      />
    </div>
  );
}
