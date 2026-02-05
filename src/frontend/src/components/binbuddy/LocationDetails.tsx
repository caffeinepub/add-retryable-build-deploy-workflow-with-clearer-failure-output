import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, ExternalLink, AlertCircle } from 'lucide-react';
import type { Location } from '../../backend';
import type { OriginData } from '../../App';
import { calculateDistance } from '../../lib/binbuddy/geo';

interface LocationDetailsProps {
  location: Location;
  origin: OriginData;
  onGetDirections: () => void;
  originHasCoordinates: boolean;
}

export default function LocationDetails({
  location,
  origin,
  onGetDirections,
  originHasCoordinates,
}: LocationDetailsProps) {
  const distance = originHasCoordinates
    ? calculateDistance(
        parseFloat(origin.latitude),
        parseFloat(origin.longitude),
        location.latitude,
        location.longitude
      )
    : null;

  const externalMapsUrl = originHasCoordinates
    ? `https://www.google.com/maps/dir/?api=1&origin=${origin.latitude},${origin.longitude}&destination=${location.latitude},${location.longitude}`
    : `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`;

  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <CardTitle className="text-3xl">{location.name}</CardTitle>
            <CardDescription className="text-base">{location.description}</CardDescription>
          </div>
          {distance !== null && (
            <div className="flex items-center gap-2 text-primary font-semibold bg-primary/10 px-4 py-2 rounded-lg">
              <Navigation className="w-5 h-5" />
              <span>{distance.toFixed(2)} km</span>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Address */}
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Address</p>
            <p className="text-muted-foreground">{location.address}</p>
          </div>
        </div>

        {/* Coordinates */}
        <div className="bg-muted/50 rounded-lg p-4">
          <p className="text-sm font-medium mb-2">Coordinates</p>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Latitude:</span>{' '}
              <span className="font-mono">{location.latitude.toFixed(6)}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Longitude:</span>{' '}
              <span className="font-mono">{location.longitude.toFixed(6)}</span>
            </div>
          </div>
        </div>

        {/* Tags */}
        {location.tags.length > 0 && (
          <div>
            <p className="font-medium mb-2">Tags</p>
            <div className="flex flex-wrap gap-2">
              {location.tags.map((tag, index) => (
                <Badge key={index} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-3 pt-4 border-t">
          {!originHasCoordinates && (
            <div className="bg-muted/50 border border-muted rounded-lg p-3 flex gap-2">
              <AlertCircle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                Enter origin coordinates in the search form to enable distance calculations and directions.
              </p>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-3">
            <Button
              onClick={onGetDirections}
              disabled={!originHasCoordinates}
              className="w-full"
            >
              <Navigation className="w-4 h-4 mr-2" />
              Get Directions
            </Button>

            <Button
              asChild
              variant="outline"
              className="w-full"
            >
              <a
                href={externalMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Open in Maps
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
