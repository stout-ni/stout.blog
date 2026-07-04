import { Card } from "@/components/ui/card";
import { Map, MapMarker, MarkerContent } from "@/components/ui/map";
import { cn } from "@/lib/utils";

export interface BentoMapProps {
  className?: string;
  center?: [number, number];
  markers?: Omit<React.ComponentProps<typeof MapMarker>, "children">[];
  zoom?: number;
}

export const BentoMap = ({ className, center, zoom, markers = [] }: BentoMapProps) => (
  <Card className={cn("p-0", className)}>
    <Map center={center} zoom={zoom}>
      {markers.map(({ longitude, latitude }) => (
        <MapMarker key={`${longitude},${latitude}`} longitude={longitude} latitude={latitude}>
          <MarkerContent>
            <div className="relative -z-10 top-4 bg-primary/50 size-4 rounded-full animate-marker-pulse" />
            <div className="bg-primary size-4 rounded-full border-2 border-white shadow-lg" />
          </MarkerContent>
        </MapMarker>
      ))}
    </Map>
  </Card>
);
