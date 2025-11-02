"use client"

import { useEffect, useRef } from "react"
import { COMPANY_INFO } from "@/lib/constants"

interface MapProps {
  className?: string
}

export function Map({ className }: MapProps) {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Yandex Maps будет инициализирован здесь
    // Для примера показываем placeholder
    if (mapRef.current) {
      // В продакшене здесь будет инициализация Yandex Maps
      // const ymaps = window.ymaps;
      // ymaps.ready(() => {
      //   const map = new ymaps.Map(mapRef.current, {
      //     center: [56.326887, 44.007530],
      //     zoom: 15
      //   });
      //   const placemark = new ymaps.Placemark([56.326887, 44.007530], {
      //     balloonContent: COMPANY_INFO.address
      //   });
      //   map.geoObjects.add(placemark);
      // });
    }
  }, [])

  return (
    <div
      ref={mapRef}
      className={`w-full h-96 bg-muted rounded-lg overflow-hidden ${className}`}
    >
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
        <p className="text-muted-foreground mb-2">
          {COMPANY_INFO.address}
        </p>
        <a
          href={`https://yandex.ru/maps/?text=${encodeURIComponent(COMPANY_INFO.address)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline text-sm"
        >
          Открыть в Яндекс.Картах
        </a>
      </div>
    </div>
  )
}


