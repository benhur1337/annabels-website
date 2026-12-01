"use client";

import { Component, Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Group, MathUtils, OrthographicCamera, SRGBColorSpace, TextureLoader } from "three";
import { LAST_SPREAD, pageImage, pagesForSpread, prospectusPages } from "@/lib/prospectus";
import { PAGE_HEIGHT, PAGE_WIDTH, TurningPage } from "./TurningPage";

export type PageTurn = { from: number; to: number; direction: 1 | -1 };
type Props = { spread: number; turn: PageTurn | null; onFinish: () => void;
  onReady: () => void; onUnavailable: () => void; onTurn: (direction: 1 | -1) => void };

class SceneBoundary extends Component<{ children: React.ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function ContextMonitor({ onUnavailable }: { onUnavailable: () => void }) {
  const gl = useThree((state) => state.gl);
  useEffect(() => {
    const lost = (event: Event) => { event.preventDefault(); onUnavailable(); };
    gl.domElement.addEventListener("webglcontextlost", lost);
    // Remove before the canvas disposes its context when switching to reading view.
    return () => gl.domElement.removeEventListener("webglcontextlost", lost);
  }, [gl, onUnavailable]);
  return null;
}

function usePageTexture(index: number) {
  const texture = useLoader(TextureLoader, pageImage(index));
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function SheetTurn({ front, back, direction, onFinish }: {
  front: number; back: number; direction: 1 | -1; onFinish: () => void;
}) {
  const frontTexture = usePageTexture(front);
  const backTexture = usePageTexture(back);
  return <TurningPage front={frontTexture} back={backTexture} direction={direction} onFinish={onFinish} />;
}

function FlatPage({ page, side, onClick }: { page: number; side: -1 | 1; onClick: () => void }) {
  const texture = usePageTexture(page);
  return (
    <group position={[side * PAGE_WIDTH / 2, 0, 0]}>
      {/* Fine paper edges below the artwork make the resting book feel tangible. */}
      <mesh position={[side * 0.012, -0.016, -0.035]}>
        <boxGeometry args={[PAGE_WIDTH + 0.018, PAGE_HEIGHT + 0.018, 0.05]} />
        <meshBasicMaterial color="#dddccf" />
      </mesh>
      <mesh onClick={(event) => { event.stopPropagation(); onClick(); }}>
        <planeGeometry args={[PAGE_WIDTH, PAGE_HEIGHT]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh position={[-side * (PAGE_WIDTH / 2 - 0.012), 0, 0.003]}>
        <planeGeometry args={[0.024, PAGE_HEIGHT]} />
        <meshBasicMaterial color="#26382c" transparent opacity={0.1} depthWrite={false} />
      </mesh>
    </group>
  );
}

function Book({ spread, turn, onFinish, onReady, onTurn }: Omit<Props, "onUnavailable">) {
  const group = useRef<Group>(null);
  const { camera, size, invalidate } = useThree();
  const current = pagesForSpread(spread);
  const next = turn ? pagesForSpread(turn.to) : current;

  useEffect(() => {
    const orthographic = camera as OrthographicCamera;
    orthographic.zoom = Math.min(size.width / (PAGE_WIDTH * 2 + 0.45), size.height / (PAGE_HEIGHT + 0.45));
    orthographic.updateProjectionMatrix();
    invalidate();
  }, [camera, size, invalidate]);

  useEffect(() => {
    onReady();
    // Fetch neighbouring pages before the reader asks to turn, without loading the entire book.
    const start = Math.max(0, spread * 2 - 3);
    const end = Math.min(prospectusPages.length - 1, spread * 2 + 4);
    for (let i = start; i <= end; i++) useLoader.preload(TextureLoader, pageImage(i));
  }, [spread, onReady]);

  const targetOffset = (position: number) => position === 0 ? -PAGE_WIDTH / 2 : position === LAST_SPREAD ? PAGE_WIDTH / 2 : 0;
  useFrame((_, delta) => {
    if (!group.current) return;
    const target = targetOffset(turn ? turn.to : spread);
    group.current.position.x = MathUtils.damp(group.current.position.x, target, 6, delta);
    if (Math.abs(group.current.position.x - target) > 0.001) invalidate();
  });

  const left = turn?.direction === -1 ? next[0] : current[0];
  const right = turn?.direction === 1 ? next[1] : current[1];
  const front = turn ? (turn.direction === 1 ? current[1] : next[1]) : null;
  const back = turn ? (turn.direction === 1 ? next[0] : current[0]) : null;

  return (
    <group ref={group} position={[targetOffset(spread), 0, 0]}>
      {left !== null && <FlatPage page={left} side={-1} onClick={() => onTurn(-1)} />}
      {right !== null && <FlatPage page={right} side={1} onClick={() => onTurn(1)} />}
      {turn && front !== null && back !== null && (
        <SheetTurn key={`${turn.from}-${turn.to}`} front={front} back={back}
          direction={turn.direction} onFinish={onFinish} />
      )}
    </group>
  );
}

export default function BookScene(props: Props) {
  return (
    <SceneBoundary onError={props.onUnavailable}>
      <Canvas orthographic camera={{ position: [0, 0, 8], zoom: 100, near: 0.1, far: 30 }}
        dpr={[1, 2]} frameloop="demand" flat gl={{ alpha: true, antialias: true }}
        fallback={<p>3D is unavailable. Choose Read pages to explore the prospectus.</p>}>
        <ContextMonitor onUnavailable={props.onUnavailable} />
        <Suspense fallback={null}><Book {...props} /></Suspense>
      </Canvas>
    </SceneBoundary>
  );
}
