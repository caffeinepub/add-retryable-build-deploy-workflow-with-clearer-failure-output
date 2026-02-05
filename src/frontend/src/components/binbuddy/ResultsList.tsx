import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Navigation } from 'lucide-react';
import type { Location } from '../../backend';
import type { LocationWithDistance } from '../../App';

interface ResultsListProps {
  results: LocationWithDistance[];
  onSelectLocation: (location: Location) => void;
  selectedLocation: Location | null;
}

export default function ResultsList({
  results,
  onSelectLocation,
  selectedLocation,
}: ResultsListProps) {
  return (
    <div className="divide-y max-h-[600px] overflow-y-auto">
      {results.map((item, index) => {
        const isSelected = selectedLocation?.name === item.location.name;
        return (
          <button
            key={index}
            onClick={() => onSelectLocation(item.location)}
            className={`w-full text-left p-4 hover:bg-accent/50 transition-colors ${
              isSelected ? 'bg-accent' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-2">
                <div className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground">{item.location.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.location.address}</p>
                  </div>
                </div>
                
                {item.location.description && (
                  <p className="text-sm text-muted-foreground pl-7">
                    {item.location.description}
                  </p>
                )}

                {item.location.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 pl-7">
                    {item.location.tags.map((tag, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              {item.distance !== null && (
                <div className="flex items-center gap-1 text-sm font-medium text-primary flex-shrink-0">
                  <Navigation className="w-4 h-4" />
                  <span>{item.distance.toFixed(2)} km</span>
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
