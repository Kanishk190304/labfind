"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useMemo } from "react";

// Fix default icon issue with Leaflet + Webpack/Next
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export interface LabOnMap {
  id: number | string;
  name: string;
  latitude: number | null;
  longitude: number | null;
  address: string;
  cityState: string;
}

interface LabMapProps {
  labs: LabOnMap[];
}

export function LabMap({ labs }: LabMapProps) {
  const labsWithCoords = labs.filter(
    (lab) => lab.latitude !== null && lab.longitude !== null,
  ) as (LabOnMap & { latitude: number; longitude: number })[];

  const center = useMemo(() => {
    if (labsWithCoords.length === 0) {
      // Default center: India
      return { lat: 22.9734, lng: 78.6569 };
    }
    const avgLat =
      labsWithCoords.reduce((sum, lab) => sum + lab.latitude, 0) /
      labsWithCoords.length;
    const avgLng =
      labsWithCoords.reduce((sum, lab) => sum + lab.longitude, 0) /
      labsWithCoords.length;
    return { lat: avgLat, lng: avgLng };
  }, [labsWithCoords]);

  return (
    <div className="w-full h-[400px] rounded-xl overflow-hidden border mt-6">
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={5}
        className="w-full h-full"
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {labsWithCoords.map((lab) => (
          <Marker
            key={lab.id}
            position={[lab.latitude, lab.longitude]}
          >
            <Popup>
              <div className="space-y-1">
                <div className="font-semibold">{lab.name}</div>
                <div className="text-xs text-muted-foreground">
                  {lab.address}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}


