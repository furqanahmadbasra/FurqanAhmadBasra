"use client";
// Three.js buffers, camera projection and cursor update imperatively outside React render.
/* eslint-disable react-hooks/immutability */

import { Suspense, useEffect, useMemo, useRef } from "react";
import {
  Canvas,
  useFrame,
  useThree,
  type ThreeEvent,
} from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useBeforePhysicsStep,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
} from "@react-three/rapier";
import * as THREE from "three";

const anchor = new THREE.Vector3(0, 2.48, 0);
const segment = 0.62;
const attachment = new THREE.Vector3(0, 1.2, 0);
const atOrigin: [number, number, number] = [0, 0, 0];
const gripPlaneNormal = new THREE.Vector3(0, 0, 1);
const steps = 32;

function CameraFraming() {
  const camera = useThree((s) => s.camera) as THREE.OrthographicCamera;
  const size = useThree((s) => s.size);
  useEffect(() => {
    camera.zoom = Math.min(size.height / 5.75, size.width / 3.35);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);
  return null;
}

function BadgeFace() {
  const portrait = useTexture("/portrait.webp");
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 736;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#181b23";
    ctx.fillRect(0, 0, 512, 736);
    const img = portrait.image as HTMLImageElement;
    const edge = Math.min(img.width, img.height);
    ctx.drawImage(
      img,
      (img.width - edge) / 2,
      (img.height - edge) / 2,
      edge,
      edge,
      24,
      48,
      464,
      464,
    );
    ctx.fillStyle = "#f08b5c";
    ctx.fillRect(24, 540, 46, 4);
    ctx.fillStyle = "#f0efe9";
    ctx.font = "bold 39px system-ui";
    ctx.fillText("Furqan Ahmad Basra", 24, 610, 464);
    ctx.font = "24px monospace";
    ctx.fillStyle = "#b5bbc6";
    ctx.fillText("Software engineering", 24, 662);
    const result = new THREE.CanvasTexture(canvas);
    result.colorSpace = THREE.SRGBColorSpace;
    result.anisotropy = 4;
    return result;
  }, [portrait]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <mesh position={[0, 0, 0.052]}>
      <planeGeometry args={[1.24, 1.78]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

function StrapNode({
  bodyRef,
  index,
}: {
  bodyRef: React.RefObject<RapierRigidBody>;
  index: number;
}) {
  return (
    <RigidBody
      ref={bodyRef}
      colliders={false}
      linearDamping={1.4}
      position={[0, anchor.y - index * segment, 0]}
    >
      <BallCollider args={[0.055]} mass={0.022} collisionGroups={0} />
    </RigidBody>
  );
}
function LanyardRig({ nudge }: { nudge: number }) {
  const fixed = useRef<RapierRigidBody>(null!);
  const first = useRef<RapierRigidBody>(null!);
  const second = useRef<RapierRigidBody>(null!);
  const third = useRef<RapierRigidBody>(null!);
  const tip = useRef<RapierRigidBody>(null!);
  const badge = useRef<RapierRigidBody>(null!);
  const ribbon = useRef<THREE.BufferGeometry>(null!);
  const grab = useRef<number | null>(null);
  const lastNudge = useRef(nudge);
  const { gl, camera, size } = useThree();

  const scratch = useMemo(
    () => ({
      plane: new THREE.Plane(),
      target: new THREE.Vector3(),
      local: new THREE.Vector3(),
      center: new THREE.Vector3(),
      joint: new THREE.Vector3(),
      lever: new THREE.Vector3(),
      force: new THREE.Vector3(),
      velocity: new THREE.Vector3(),
      angular: new THREE.Vector3(),
      q: new THREE.Quaternion(),
      inverse: new THREE.Quaternion(),
      curve: new THREE.CatmullRomCurve3(
        Array.from({ length: 5 }, () => new THREE.Vector3()),
        false,
        "centripetal",
      ),
      position: new THREE.Vector3(),
      side: new THREE.Vector3(),
      tangent: new THREE.Vector3(),
      widthAxis: new THREE.Vector3(),
    }),
    [],
  );
  const vertices = useMemo(() => new Float32Array((steps + 1) * 6), []);
  const uvs = useMemo(
    () =>
      Float32Array.from({ length: (steps + 1) * 4 }, (_, i) =>
        i % 2 === 0 ? Math.floor(i / 4) / steps : i % 4 === 1 ? 0 : 1,
      ),
    [],
  );
  const indices = useMemo(
    () =>
      Uint16Array.from({ length: steps * 6 }, (_, i) => {
        const base = Math.floor(i / 6) * 2;
        return base + [0, 1, 2, 1, 3, 2][i % 6];
      }),
    [],
  );
  const fabric = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 192;
    c.height = 32;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#363b46";
    ctx.fillRect(0, 0, 192, 32);
    for (let x = 0; x < 192; x += 3) {
      ctx.fillStyle = x % 6 === 0 ? "#666d7a" : "#282d38";
      for (let y = 3; y < 30; y += 3) ctx.fillRect(x + (y % 2), y, 2, 2);
    }
    ctx.fillStyle = "#b3a092";
    ctx.fillRect(0, 3, 192, 1);
    ctx.fillRect(0, 28, 192, 1);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.repeat.x = 6;
    t.anisotropy = 4;
    return t;
  }, []);
  useEffect(() => () => fabric.dispose(), [fabric]);

  useRopeJoint(fixed, first, [atOrigin, atOrigin, segment]);
  useRopeJoint(first, second, [atOrigin, atOrigin, segment]);
  useRopeJoint(second, third, [atOrigin, atOrigin, segment]);
  useRopeJoint(third, tip, [atOrigin, atOrigin, segment]);
  useSphericalJoint(tip, badge, [atOrigin, attachment.toArray()]);

  function release() {
    grab.current = null;
    gl.domElement.style.cursor = "";
  }
  useEffect(() => {
    const canvas = gl.domElement;
    function cancel() {
      grab.current = null;
      canvas.style.cursor = "";
    }
    window.addEventListener("pointerup", cancel);
    window.addEventListener("pointercancel", cancel);
    window.addEventListener("blur", cancel);
    canvas.addEventListener("lostpointercapture", cancel);
    return () => {
      window.removeEventListener("pointerup", cancel);
      window.removeEventListener("pointercancel", cancel);
      window.removeEventListener("blur", cancel);
      canvas.removeEventListener("lostpointercapture", cancel);
      canvas.style.cursor = "";
    };
  }, [gl]);

  function down(event: ThreeEvent<PointerEvent>) {
    if (grab.current !== null || event.button !== 0) return;
    const body = badge.current;
    const s = scratch,
      r = body.rotation();
    s.inverse.set(r.x, r.y, r.z, r.w).invert();
    s.local
      .copy(event.point)
      .sub(body.translation())
      .applyQuaternion(s.inverse);
    s.target.copy(event.point);
    s.plane.setFromNormalAndCoplanarPoint(gripPlaneNormal, event.point);
    grab.current = event.pointerId;
    (event.target as Element | null)?.setPointerCapture(event.pointerId);
    gl.domElement.style.cursor = "grabbing";
    event.stopPropagation();
  }

  useBeforePhysicsStep((world) => {
    const body = badge.current;
    if (!body) return;
    if (lastNudge.current !== nudge) {
      lastNudge.current = nudge;
      body.applyImpulseAtPoint(
        { x: 0.19, y: 0, z: 0.035 },
        body.translation(),
        true,
      );
    }
    if (grab.current === null) return;
    const s = scratch,
      r = body.rotation();
    s.q.set(r.x, r.y, r.z, r.w);
    s.center.copy(body.translation());
    s.lever.copy(s.local).applyQuaternion(s.q);
    s.joint.copy(attachment).sub(s.local).applyQuaternion(s.q).add(s.target);
    // Limit the requested position at the clip, where strap tension acts.
    s.force.copy(s.joint).sub(anchor);
    if (s.force.length() > 4 * segment) {
      s.joint
        .copy(anchor)
        .add(s.force.setLength(4 * segment))
        .sub(s.angular.copy(attachment).sub(s.local).applyQuaternion(s.q));
    } else s.joint.copy(s.target);
    const halfWidth =
      size.width / (2 * (camera as THREE.OrthographicCamera).zoom);
    const travel = Math.max(0.22, halfWidth - 0.78);
    s.joint.x = THREE.MathUtils.clamp(s.joint.x, -travel, travel);
    s.joint.y = Math.min(0.48, s.joint.y);
    s.velocity
      .copy(body.linvel())
      .add(s.angular.copy(body.angvel()).cross(s.lever));
    s.force
      .subVectors(s.joint, s.center)
      .sub(s.lever)
      .multiplyScalar(64)
      .addScaledVector(s.velocity, -10)
      .clampLength(0, 38);
    body.applyImpulseAtPoint(
      s.force.multiplyScalar(world.timestep * body.mass()),
      s.joint.copy(s.center).add(s.lever),
      true,
    );
  });

  useFrame(() => {
    if (!ribbon.current || !badge.current || !tip.current) return;
    const s = scratch;
    s.curve.points[0].copy(anchor);
    s.curve.points[1].copy(first.current.translation());
    s.curve.points[2].copy(second.current.translation());
    s.curve.points[3].copy(third.current.translation());
    const r = badge.current.rotation();
    s.q.set(r.x, r.y, r.z, r.w);
    // Use the badge attachment itself to avoid a visible joint gap.
    s.curve.points[4]
      .copy(attachment)
      .applyQuaternion(s.q)
      .add(badge.current.translation());
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      s.curve.getPoint(t, s.position);
      s.curve.getTangent(t, s.tangent);
      s.widthAxis.set(1, 0, 0).applyQuaternion(s.q);
      s.widthAxis.x = THREE.MathUtils.lerp(s.widthAxis.x, 1, smoothAnchor(t));
      s.widthAxis.y *= 1 - smoothAnchor(t);
      s.widthAxis.z *= 1 - smoothAnchor(t);
      if (Math.abs(s.widthAxis.dot(s.tangent)) > 0.97) s.widthAxis.set(0, 0, 1);
      s.side
        .copy(s.widthAxis)
        .addScaledVector(s.tangent, -s.widthAxis.dot(s.tangent))
        .normalize()
        .multiplyScalar(0.095);
      s.joint
        .copy(s.position)
        .sub(s.side)
        .toArray(vertices, i * 6);
      s.joint
        .copy(s.position)
        .add(s.side)
        .toArray(vertices, i * 6 + 3);
    }
    ribbon.current.attributes.position.needsUpdate = true;
  });

  return (
    <>
      <RigidBody
        ref={fixed}
        type="fixed"
        position={anchor.toArray()}
        colliders={false}
      />
      <StrapNode bodyRef={first} index={1} />
      <StrapNode bodyRef={second} index={2} />
      <StrapNode bodyRef={third} index={3} />
      <StrapNode bodyRef={tip} index={4} />
      <RigidBody
        ref={badge}
        position={[0, anchor.y - 4 * segment - attachment.y, 0]}
        colliders={false}
        linearDamping={0.95}
        angularDamping={2.1}
        enabledRotations={[true, false, true]}
      >
        <CuboidCollider
          args={[0.67, 0.94, 0.05]}
          mass={0.3}
          collisionGroups={0}
        />
        <group
          onPointerDown={down}
          onPointerOver={() => {
            if (grab.current === null) gl.domElement.style.cursor = "grab";
          }}
          onPointerOut={() => {
            if (grab.current === null) gl.domElement.style.cursor = "";
          }}
          onPointerMove={(e) => {
            if (grab.current === e.pointerId)
              e.ray.intersectPlane(scratch.plane, scratch.target);
          }}
          onPointerUp={(e) => {
            if (grab.current === e.pointerId) {
              release();
              (e.target as Element | null)?.releasePointerCapture(e.pointerId);
            }
          }}
        >
          <RoundedBox args={[1.34, 1.88, 0.1]} radius={0.075} smoothness={3}>
            <meshStandardMaterial color="#303744" roughness={0.42} />
          </RoundedBox>
          <BadgeFace />
          <mesh position={[0, 1.08, 0]}>
            <torusGeometry args={[0.125, 0.028, 12, 28]} />
            <meshStandardMaterial
              color="#ef935d"
              roughness={0.3}
              metalness={0.42}
            />
          </mesh>
          <mesh position={[0, 0.96, 0]}>
            <boxGeometry args={[0.13, 0.14, 0.1]} />
            <meshStandardMaterial
              color="#9d694c"
              roughness={0.35}
              metalness={0.4}
            />
          </mesh>
        </group>
      </RigidBody>
      <mesh position={anchor.toArray()}>
        <boxGeometry args={[0.3, 0.17, 0.11]} />
        <meshStandardMaterial color="#737783" roughness={0.43} />
      </mesh>
      <mesh frustumCulled={false}>
        <bufferGeometry ref={ribbon}>
          <bufferAttribute
            attach="attributes-position"
            args={[vertices, 3]}
            usage={THREE.DynamicDrawUsage}
          />
          <bufferAttribute attach="attributes-uv" args={[uvs, 2]} />
          <bufferAttribute attach="index" args={[indices, 1]} />
        </bufferGeometry>
        <meshBasicMaterial side={THREE.DoubleSide} map={fabric} />
      </mesh>
    </>
  );
}

// The fixed end stays flat, while the lower strap follows the clip.
function smoothAnchor(t: number) {
  return (1 - t) * (1 - t);
}

export function LanyardCard({
  active,
  nudge,
  onReady,
}: {
  active: boolean;
  nudge: number;
  onReady: () => void;
}) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 10] }}
      dpr={[1, 1.65]}
      frameloop={active ? "always" : "demand"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      style={{ touchAction: "pan-y" }}
    >
      <CameraFraming />
      <ambientLight intensity={1.9} />
      <directionalLight position={[3, 5, 7]} intensity={2.6} />
      <Suspense fallback={null}>
        <Physics
          gravity={[0, -9.81, 0]}
          timeStep={1 / 120}
          numSolverIterations={12}
          interpolate={false}
          paused={!active}
        >
          <LanyardRig nudge={nudge} />
          <Ready onReady={onReady} />
        </Physics>
      </Suspense>
    </Canvas>
  );
}
function Ready({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady();
  }, [onReady]);
  return null;
}
