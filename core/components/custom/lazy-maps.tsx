"use client";

import React from "react";

import dynamic from "next/dynamic";

import type { CoordinatesMapProps } from "./bento-maps.client";

const MapPlaceholder = () => <div className="size-full bg-muted/30" aria-hidden="true" />;

const DynamicCoordinatesMap = dynamic(() => import("./bento-maps.client").then((mod) => mod.CoordinatesMap), {
  ssr: false,
  loading: MapPlaceholder,
});

const DynamicVisitedCountriesGlobe = dynamic(
  () => import("./bento-maps.client").then((mod) => mod.VisitedCountriesGlobe),
  {
    ssr: false,
    loading: MapPlaceholder,
  },
);

const useInViewOnce = (rootMargin = "350px") => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = React.useState(false);

  React.useEffect(() => {
    if (hasEntered) return;

    const element = containerRef.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [hasEntered, rootMargin]);

  return { containerRef, hasEntered };
};

export const LazyCoordinatesMap = (props: CoordinatesMapProps) => {
  const { containerRef, hasEntered } = useInViewOnce();

  return (
    <div ref={containerRef} className="size-full">
      {hasEntered ? <DynamicCoordinatesMap {...props} /> : <MapPlaceholder />}
    </div>
  );
};

export const LazyVisitedCountriesGlobe = () => {
  const { containerRef, hasEntered } = useInViewOnce();

  return (
    <div ref={containerRef} className="pointer-events-auto size-full">
      {hasEntered ? <DynamicVisitedCountriesGlobe /> : <MapPlaceholder />}
    </div>
  );
};
