"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BackSide, FrontSide, Group, PlaneGeometry, Texture } from "three";

export const PAGE_HEIGHT = 3.7;
export const PAGE_WIDTH = PAGE_HEIGHT * (595.125 / 842.25);

export function TurningPage({ front, back, direction, onFinish }: {
  front: Texture; back: Texture; direction: 1 | -1; onFinish: () => void;
}) {
  const group = useRef<Group>(null);
  const elapsed = useRef(0);
  const finished = useRef(false);
  const invalidate = useThree((state) => state.invalidate);
  const [frontGeometry, backGeometry] = useMemo(() => {
    const front = new PlaneGeometry(PAGE_WIDTH, PAGE_HEIGHT, 36, 1);
    front.translate(PAGE_WIDTH / 2, 0, 0);
    const back = front.clone();
    const uv = back.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
    return [front, back];
  }, []);

  useEffect(() => {
    invalidate();
    return () => { frontGeometry.dispose(); backGeometry.dispose(); };
  }, [frontGeometry, backGeometry, invalidate]);

  useFrame((_, delta) => {
    if (!group.current || finished.current) return;
    elapsed.current += Math.min(delta, 0.05);
    const progress = Math.min(elapsed.current / 0.85, 1);
    const eased = progress * progress * (3 - 2 * progress);
    const turn = direction === 1 ? eased : 1 - eased;
    group.current.rotation.y = -Math.PI * turn;
    // Curl the paper across its width while keeping its bound edge at the spine.
    for (const geometry of [frontGeometry, backGeometry]) {
      const position = geometry.attributes.position;
      for (let i = 0; i < position.count; i++) {
        const x = position.getX(i);
        position.setZ(i, Math.sin((x / PAGE_WIDTH) * Math.PI) * Math.sin(turn * Math.PI) * 0.28);
      }
      position.needsUpdate = true;
    }
    if (progress === 1) {
      finished.current = true;
      onFinish();
    } else invalidate();
  });

  return (
    <group ref={group} position={[0, 0, 0.06]} rotation={[0, direction === -1 ? -Math.PI : 0, 0]}>
      <mesh geometry={frontGeometry} frustumCulled={false}>
        <meshBasicMaterial map={front} side={FrontSide} toneMapped={false} />
      </mesh>
      <mesh geometry={backGeometry} frustumCulled={false}>
        <meshBasicMaterial map={back} side={BackSide} toneMapped={false} />
      </mesh>
    </group>
  );
}
