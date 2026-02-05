import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Navigation, MapPin, Compass, ExternalLink } from 'lucide-react';
import type { Location } from '../../backend';
import type { OriginData } from '../../App';
import { calculateDistance, calculateBearing, bearingToCompass } from '../../lib/binbuddy/geo';
import { generateExternalMapsUrl } from '../../lib/binbuddy/externalMaps';

interface DirectionsViewProps {
  origin: OriginData;
  destination: Location;
}

export default function DirectionsView({ origin, destination }: DirectionsViewProps) {
  const originLat = parseFloat(origin.latitude);
  const originLng = parseFloat(origin.longitude);

  const distance = calculateDistance(
    originLat,
    originLng,
    destination.latitude,
    destination.longitude
  );

  const bearing = calculateBearing(
    originLat,
    originLng,
    destination.latitude,
    destination.longitude
  );

  const compassDirection = bearingToCompass(bearing);
  const mapsUrl = generateExternalMapsUrl(origin, destination);

  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-2">
          <Navigation className="w-6 h-6 text-primary" />
          Directions
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Route Summary */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-accent/20 rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>From</span>
            </div>
            <p className="font-medium">{origin.locationText}</p>
            <p className="text-sm text-muted-foreground font-mono">
              {originLat.toFixed(6)}, {originLng.toFixed(6)}
            </p>
          </div>

          <div className="bg-primary/10 rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>To</span>
            </div>
            <p className="font-medium">{destination.name}</p>
            <p className="text-sm text-muted-foreground font-mono">
              {destination.latitude.toFixed(6)}, {destination.longitude.toFixed(6)}
            </p>
          </div>
        </div>

        {/* Distance & Bearing */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="border rounded-lg p-6 text-center space-y-2">
            <Navigation className="w-8 h-8 text-primary mx-auto" />
            <p className="text-sm text-muted-foreground">Straight-line Distance</p>
            <p className="text-3xl font-bold text-primary">{distance.toFixed(2)} km</p>
          </div>

          <div className="border rounded-lg p-6 text-center space-y-2">
            <Compass className="w-8 h-8 text-primary mx-auto" />
            <p className="text-sm text-muted-foreground">Approximate Direction</p>
            <p className="text-3xl font-bold text-primary">{compassDirection}</p>
            <p className="text-xs text-muted-foreground">{bearing.toFixed(1)}°</p>
          </div>
        </div>

        {/* Important Note */}
        <div className="bg-muted/50 border border-muted rounded-lg p-4">
          <p className="text-sm text-muted-foreground">
            <strong>Note:</strong> This shows the straight-line distance and direction. 
            For turn-by-turn navigation along roads, use the button below to open in a maps application.
          </p>
        </div>

        {/* External Maps Button */}
        <Button asChild className="w-full" size="lg">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-5 h-5 mr-2" />
            Open Turn-by-Turn Directions in Maps
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}
