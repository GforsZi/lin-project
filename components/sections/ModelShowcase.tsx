"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useRegisterBreadcrumb } from "@/hooks/use-register-breadcrumb";

const ModelCanvas = dynamic(() => import("@/components/sections/ModelCanvas"), {
  ssr: false,
  loading: () => <ModelPlaceholder />,
});

function ModelPlaceholder() {
  return (
    <div className="relative h-[min(65vh,520px)] w-full touch-none cursor-grab select-none overflow-hidden rounded-xl border border-border bg-card/40">
      <span className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
        Model 3D siap dimuat
      </span>
      <span className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-background/80 px-2 py-1 text-xs text-muted-foreground">
        Geser untuk memutar sedikit
      </span>
    </div>
  );
}

export default function ModelShowcase({ modelUrl = "/yamaha-nvl.glb" }: { modelUrl?: string }) {
  useRegisterBreadcrumb("model", "Model");
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;

    const container = containerRef.current;
    if (!container) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setShouldLoad(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div id="model">
      <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-8">
        <div className="mb-6 text-center">
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Yamaha NVL</h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">Geser model untuk melihatnya dari sudut lain.</p>
        </div>
        <div ref={containerRef}>
          {shouldLoad ? <ModelCanvas modelUrl={modelUrl} /> : <ModelPlaceholder />}
        </div>
      </div>
    </div>
  );
}
