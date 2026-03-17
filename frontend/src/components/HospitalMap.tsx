"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { Hospital } from "@/types";
import { availabilityColor } from "@/lib/format";

export function HospitalMap({
  userLocation,
  hospitals
}: {
  userLocation?: { lat: number; lng: number };
  hospitals: Hospital[];
}) {
  const center = userLocation || (hospitals[0] ? { lat: hospitals[0].latitude, lng: hospitals[0].longitude } : { lat: 12.9716, lng: 77.5946 });

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <MapContainer center={[center.lat, center.lng]} zoom={12} scrollWheelZoom className="h-[360px] w-full">
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {userLocation ? (
          <Marker position={[userLocation.lat, userLocation.lng]}>
            <Popup>Your Location</Popup>
          </Marker>
        ) : null}
        {hospitals.map((hospital) => (
          <Marker key={hospital.id} position={[hospital.latitude, hospital.longitude]}>
            <Popup>
              <div className="space-y-1">
                <p className="font-semibold">{hospital.name}</p>
                <p className="text-xs text-slate-600">{hospital.address}</p>
                <span className={`inline-block rounded-full px-2 py-1 text-xs ${availabilityColor(hospital.availableBeds, hospital.icuAvailable)}`}>
                  Beds: {hospital.availableBeds} | ICU: {hospital.icuAvailable}
                </span>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
