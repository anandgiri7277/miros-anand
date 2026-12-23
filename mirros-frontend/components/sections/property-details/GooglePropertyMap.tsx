"use client";

interface GooglePropertyMapProps {
  latitude: number;
  longitude: number;
  markerLabel: string;
}

export function GooglePropertyMap({
  latitude,
  longitude,
  markerLabel,
}: GooglePropertyMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim();

  const src = apiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(apiKey)}&q=${latitude},${longitude}&zoom=15`
    : `https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`;

  return (
    <iframe
      title={`${markerLabel || "Property"} location map`}
      src={src}
      className="h-full w-full border-0 [filter:sepia(28%)_saturate(72%)_contrast(95%)_brightness(102%)]"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}
