"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const LanyardCard = dynamic(
  () => import("@/components/ui/LanyardCard").then((m) => m.LanyardCard),
  { ssr: false },
);

class GraphicsBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function LanyardCardClient() {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [nudge, setNudge] = useState(0);
  const onReady = useCallback(() => setReady(true), []);
  useEffect(() => {
    const element = host.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () =>
      setAllowed(!motion.matches && Boolean(window.WebGL2RenderingContext));
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(element);
    motion.addEventListener("change", syncMotion);
    syncMotion();
    const contextLost = (event: Event) => {
      event.preventDefault();
      setFailed(true);
    };
    element.addEventListener("webglcontextlost", contextLost, true);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      element.removeEventListener("webglcontextlost", contextLost, true);
    };
  }, []);
  const interactive = allowed && !failed;
  const initialized = interactive && ready;
  return (
    <div
      ref={host}
      aria-label="Furqan’s lanyard"
      className="relative h-[430px] w-full select-none sm:h-[490px] rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#0E121D]/70 via-[#090B11]/60 to-[#07080B]/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] overflow-hidden"
    >
      {/* Top Studio Header Strip */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-3.5 border-b border-white/[0.06]">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#697388]">
          Identity Pass · NUST CS
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A1AABD]">
          <span className="size-1.5 rounded-full bg-[#EF5514]" aria-hidden="true" />
          Interactive 3D
        </span>
      </div>

      {!initialized && (
        <div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
          aria-hidden="true"
        >
          <div className="h-[32%] w-3 border-x border-[#828794] bg-[#363b46]" />
          <div className="h-5 w-5 rounded-full border-[3px] border-[#ef935d]" />
          <div className="w-[115px] rounded-lg border border-white/25 bg-[#181b23] p-2 sm:w-[142px]">
            <Image
              src="/portrait.webp"
              width={130}
              height={130}
              alt=""
              className="aspect-square w-full object-cover"
            />
            <p className="mb-0 mt-2 text-[11px] font-semibold text-white sm:text-xs">
              Furqan Ahmad Basra
            </p>
          </div>
        </div>
      )}
      {interactive && (
        <div
          className={
            initialized ? "absolute inset-0" : "invisible absolute inset-0"
          }
        >
          <GraphicsBoundary onFailure={() => setFailed(true)}>
            <LanyardCard active={visible} nudge={nudge} onReady={onReady} />
          </GraphicsBoundary>
        </div>
      )}
      {initialized && (
        <div className="pointer-events-none absolute inset-x-4 bottom-3.5 z-10 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0D0F15]/88 backdrop-blur-md px-4 py-2.5 max-w-[360px] mx-auto">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A1AABD]">
            Drag badge to release
          </span>
          <button
            type="button"
            className="pointer-events-auto inline-flex items-center px-3 py-1 rounded-lg bg-[#120094] text-white font-mono text-[10px] font-semibold hover:bg-[#1A08B8] transition-colors"
            onClick={() => setNudge((value) => value + 1)}
          >
            Swing Card
          </button>
        </div>
      )}
    </div>
  );
}
