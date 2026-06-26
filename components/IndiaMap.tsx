"use client";

import Image from "next/image";
import { useState } from "react";
import { locations } from "../data/locations";
import styles from "./IndiaMap.module.css";

export default function IndiaMap() {
  const [hovered, setHovered] = useState<number | null>(null);

  const convertToPosition = (latitude: number, longitude: number) => {
    const minLat = 6;
    const maxLat = 37;
    const minLng = 68;
    const maxLng = 97;

    return {
      left: `${((longitude - minLng) / (maxLng - minLng)) * 100}%`,
      top: `${((maxLat - latitude) / (maxLat - minLat)) * 100}%`,
    };
  };

  return (
    <div className={`${styles.mapContainer} w-full max-w-sm md:max-w-2xl`}>
      <Image
        src="/india-map.png"
        alt="India Map"
        width={900}
        height={1000}
        priority
        className="w-full h-auto"
      />

      {locations.map((location) => {
        const position = convertToPosition(location.latitude, location.longitude);

        return (
          <div
            key={location.id}
            className={styles.marker}
            style={{ left: position.left, top: position.top }}
            onMouseEnter={() => setHovered(location.id)}
            onMouseLeave={() => setHovered(null)}
          >
            {hovered === location.id && (
              <div className={styles.tooltip}>
                <div className={styles.tooltipCapacity}>{location.totalCapacity}</div>
                <div className={styles.tooltipPlants}>
                  {location.plants.join(", ")}
                </div>
                <div className={styles.tooltipState}>{location.state}</div>
              </div>
            )}

            {hovered === location.id && <div className={styles.glow} />}

            <div className={styles.circle}>
              <div className={styles.dot} />
            </div>
          </div>
        );
      })}
    </div>
  );
}