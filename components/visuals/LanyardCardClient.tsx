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
      className="relative h-[400px] w-full select-none sm:h-[480px]"
    >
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
        <div className="pointer-events-none absolute inset-x-0 bottom-1 flex items-center justify-center gap-3 text-xs text-[#A1AABD]">
          <span>Drag the ID card</span>
          <button
            type="button"
            className="pointer-events-auto rounded-md border border-white/25 px-3 py-2 hover:text-white focus-visible:outline"
            onClick={() => setNudge((value) => value + 1)}
          >
            Swing card
          </button>
        </div>
      )}
    </div>
  );
}
