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
  { ssr: false }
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
    const element = host.current;
    if (!element) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () =>
      setAllowed(!motion.matches && Boolean(window.WebGL2RenderingContext));
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting)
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
      aria-label="Interactive 3D NUST CS identity pass"
      className="lanyard-panel relative h-[420px] w-full min-w-0 select-none overflow-hidden sm:h-[500px] xl:h-[545px]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between lanyard-panel-bar min-h-12 gap-2 border-b px-3 py-2 font-mono-tech text-[11px] sm:px-4 sm:text-xs">
        <span className="text-[var(--ink-secondary)]">[ NUST Islamabad · BS CS ]</span>
        <span className="inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
          <span className="size-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span>3D Physics Pass</span>
        </span>
      </div>

      {!initialized && (
        <div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-6"
          aria-hidden="true"
        >
          <div className="h-24 w-2.5 border-x border-[var(--border-strong)] bg-[var(--bg-elevated)]" />
          <div className="size-4 rounded-full border-2 border-[var(--accent)]" />
          <div className="w-[144px] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2.5 shadow-sm">
            <Image
              src="/portrait.webp"
              width={136}
              height={136}
              alt=""
              className="aspect-square w-full rounded-lg object-cover"
            />
            <p className="mb-0 mt-2 text-xs font-medium text-[var(--ink-primary)]">
              Furqan Ahmad Basra
            </p>
            <p className="m-0 font-mono-tech text-[10px] text-[var(--ink-muted)]">
              Systems &amp; Edge AI
            </p>
          </div>
        </div>
      )}

      {interactive && (
        <div className={initialized ? "absolute inset-0" : "invisible absolute inset-0"}>
          <GraphicsBoundary onFailure={() => setFailed(true)}>
            <LanyardCard active={visible} nudge={nudge} onReady={onReady} />
          </GraphicsBoundary>
        </div>
      )}

      {initialized && (
        <div className="pointer-events-none absolute lanyard-panel-bar inset-x-3 bottom-3 z-10 flex items-center justify-between gap-2 rounded-lg border px-3 py-2 font-mono-tech text-[11px] sm:text-xs">
          <span className="text-[var(--ink-muted)]">Drag the pass to swing it</span>
          <button
            type="button"
            onClick={() => setNudge((value) => value + 1)}
            className="pointer-events-auto shrink-0 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-[11px] font-medium text-[var(--ink-primary)] hover:border-[var(--accent)] transition-colors duration-150"
          >
            [ Swing ]
          </button>
        </div>
      )}
    </div>
  );
}
