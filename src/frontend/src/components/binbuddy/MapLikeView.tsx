import { useMemo } from 'react';
import { normalizeCoordinates } from '../../lib/binbuddy/geo';
import type { Location } from '../../backend';
import type { OriginData, LocationWithDistance } from '../../App';

interface MapLikeViewProps {
  results: LocationWithDistance[];
  origin: OriginData;
  onSelectLocation: (location: Location) => void;
  selectedLocation: Location | null;
}

export default function MapLikeView({
  results,
  origin,
  onSelectLocation,
  selectedLocation,
}: MapLikeViewProps) {
  const originLat = parseFloat(origin.latitude);
  const originLng = parseFloat(origin.longitude);
  const hasValidOrigin = !isNaN(originLat) && !isNaN(originLng);

  const normalizedPoints = useMemo(() => {
    if (!hasValidOrigin || results.length === 0) return null;

    const allPoints = [
      { lat: originLat, lng: originLng, isOrigin: true },
      ...results.map((r) => ({
        lat: r.location.latitude,
        lng: r.location.longitude,
        isOrigin: false,
        location: r.location,
      })),
    ];

    return normalizeCoordinates(allPoints);
  }, [results, originLat, originLng, hasValidOrigin]);

  if (!hasValidOrigin) {
    return (
      <div className="h-[600px] flex items-center justify-center bg-muted/20">
        <div className="text-center space-y-2 p-8">
          <p className="text-muted-foreground">
            Map view requires origin coordinates
          </p>
          <p className="text-sm text-muted-foreground">
            Please enter latitude and longitude in the search form
          </p>
        </div>
      </div>
    );
  }

  if (!normalizedPoints || results.length === 0) {
    return (
      <div className="h-[600px] flex items-center justify-center bg-muted/20">
        <p className="text-muted-foreground">No locations to display</p>
      </div>
    );
  }

  const viewBoxSize = 400;
  const padding = 40;

  return (
    <div className="h-[600px] bg-gradient-to-br from-primary/5 to-accent/5 relative">
      <svg
        viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
        className="w-full h-full"
        style={{ maxHeight: '600px' }}
      >
        {/* Grid lines */}
        <defs>
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-muted/20"
            />
          </pattern>
        </defs>
        <rect width={viewBoxSize} height={viewBoxSize} fill="url(#grid)" />

        {/* Connection lines from origin to destinations */}
        {normalizedPoints.slice(1).map((point, index) => (
          <line
            key={`line-${index}`}
            x1={normalizedPoints[0].x}
            y1={normalizedPoints[0].y}
            x2={point.x}
            y2={point.y}
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 4"
            className="text-muted/30"
          />
        ))}

        {/* Destination markers */}
        {normalizedPoints.slice(1).map((point, index) => {
          const isSelected = selectedLocation?.name === point.location?.name;
          return (
            <g key={`dest-${index}`}>
              <circle
                cx={point.x}
                cy={point.y}
                r={isSelected ? 12 : 8}
                fill="currentColor"
                className={isSelected ? 'text-primary' : 'text-primary/70'}
                style={{ cursor: 'pointer' }}
                onClick={() => point.location && onSelectLocation(point.location)}
              />
              <circle
                cx={point.x}
                cy={point.y}
                r={isSelected ? 16 : 12}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={isSelected ? 'text-primary' : 'text-primary/40'}
                style={{ cursor: 'pointer' }}
                onClick={() => point.location && onSelectLocation(point.location)}
              />
              {point.location && (
                <text
                  x={point.x}
                  y={point.y - 20}
                  textAnchor="middle"
                  className="text-xs fill-foreground font-medium"
                  style={{ pointerEvents: 'none' }}
                >
                  {point.location.name}
                </text>
              )}
            </g>
          );
        })}

        {/* Origin marker */}
        <g>
          <circle
            cx={normalizedPoints[0].x}
            cy={normalizedPoints[0].y}
            r="10"
            fill="currentColor"
            className="text-accent"
          />
          <circle
            cx={normalizedPoints[0].x}
            cy={normalizedPoints[0].y}
            r="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-accent"
          />
          <text
            x={normalizedPoints[0].x}
            y={normalizedPoints[0].y + 25}
            textAnchor="middle"
            className="text-xs fill-foreground font-semibold"
          >
            Your Location
          </text>
        </g>
      </svg>

      <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm rounded-lg p-3 shadow-lg border text-xs space-y-1">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-accent border-2 border-accent" />
          <span>Your Location</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary border-2 border-primary/40" />
          <span>Destinations</span>
        </div>
      </div>
    </div>
  );
}
