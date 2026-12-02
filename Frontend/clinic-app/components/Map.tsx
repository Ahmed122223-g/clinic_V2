"use client";
import { useEffect, useRef, useState } from "react";
import { Loader } from "@googlemaps/js-api-loader";

export default function Map() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [useGoogleMaps, setUseGoogleMaps] = useState(false);
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  // Cairo, Egypt coordinates
  const position = { lat: 30.0444, lng: 31.2357 };

  useEffect(() => {
    if (apiKey && apiKey.trim() !== "" && apiKey !== "YOUR_GOOGLE_API_KEY") {
      const loader = new Loader({
        apiKey: apiKey,
        version: "weekly",
      });

      loader
        .load()
        .then(async () => {
          setUseGoogleMaps(true);
          const { Map } = (await google.maps.importLibrary("maps")) as google.maps.MapsLibrary;
          const { AdvancedMarkerElement } = (await google.maps.importLibrary("marker")) as google.maps.MarkerLibrary;

          const map = new Map(mapRef.current as HTMLElement, {
            zoom: 13,
            center: position,
            mapId: "DEMO_MAP_ID",
          });

          new AdvancedMarkerElement({
            map: map,
            position: position,
          });
        })
        .catch((error) => {
          console.error("Google Maps loading error, falling back to interactive map:", error);
          setUseGoogleMaps(false);
        });
    }
  }, [apiKey]);

  if (useGoogleMaps) {
    return (
      <div
        id="map"
        className="w-full max-w-lg md:max-w-2xl h-80 rounded-lg shadow border-4 border-orange-400 overflow-hidden"
        ref={mapRef}
      ></div>
    );
  }

  // Interactive OpenStreetMap of Cairo, Egypt with marker
  return (
    <div className="w-full max-w-lg md:max-w-2xl h-80 rounded-lg shadow border-4 border-orange-400 overflow-hidden relative">
      <iframe
        title="Cairo Clinic Location"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        scrolling="no"
        src="https://www.openstreetmap.org/export/embed.html?bbox=31.1857%2C30.0044%2C31.2857%2C30.0844&amp;layer=mapnik&amp;marker=30.0444%2C31.2357"
        className="w-full h-full"
      ></iframe>
      <div className="absolute bottom-2 left-2 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-md text-xs font-semibold text-gray-800 shadow-md border border-gray-200">
        📍 Cairo, Egypt
      </div>
    </div>
  );
}
