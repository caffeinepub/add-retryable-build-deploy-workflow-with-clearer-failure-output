import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { AlertCircle } from 'lucide-react';
import type { OriginData } from '../../App';

interface OriginFormProps {
  origin: OriginData;
  onChange: (origin: OriginData) => void;
}

export default function OriginForm({ origin, onChange }: OriginFormProps) {
  return (
    <div className="space-y-4">
      <div className="bg-muted/50 border border-muted rounded-lg p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
        <div className="text-sm text-muted-foreground">
          <p className="font-medium mb-1">Note: Live GPS location is not supported</p>
          <p>Please enter your current location manually. For accurate distance calculations, include latitude and longitude coordinates.</p>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="location-text">Location Description *</Label>
        <Input
          id="location-text"
          type="text"
          placeholder="e.g., Downtown San Francisco, 123 Main St"
          value={origin.locationText}
          onChange={(e) => onChange({ ...origin, locationText: e.target.value })}
          required
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="latitude">Latitude (optional)</Label>
          <Input
            id="latitude"
            type="number"
            step="any"
            placeholder="e.g., 37.7749"
            value={origin.latitude}
            onChange={(e) => onChange({ ...origin, latitude: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="longitude">Longitude (optional)</Label>
          <Input
            id="longitude"
            type="number"
            step="any"
            placeholder="e.g., -122.4194"
            value={origin.longitude}
            onChange={(e) => onChange({ ...origin, longitude: e.target.value })}
          />
        </div>
      </div>

      {origin.latitude && origin.longitude && (
        <p className="text-xs text-muted-foreground">
          ✓ Coordinates provided - distance calculations enabled
        </p>
      )}
    </div>
  );
}
