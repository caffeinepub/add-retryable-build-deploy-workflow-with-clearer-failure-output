import { useState } from 'react';
import ResultsList from './ResultsList';
import MapLikeView from './MapLikeView';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import type { Location } from '../../backend';
import type { OriginData, LocationWithDistance } from '../../App';

interface ResultsPaneProps {
  results: LocationWithDistance[];
  origin: OriginData;
  onSelectLocation: (location: Location) => void;
  selectedLocation: Location | null;
}

export default function ResultsPane({
  results,
  origin,
  onSelectLocation,
  selectedLocation,
}: ResultsPaneProps) {
  const [activeView, setActiveView] = useState<'list' | 'map'>('list');

  return (
    <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
      <Tabs value={activeView} onValueChange={(v) => setActiveView(v as 'list' | 'map')}>
        <div className="border-b px-4 py-3">
          <TabsList>
            <TabsTrigger value="list">List View</TabsTrigger>
            <TabsTrigger value="map">Map View</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="list" className="m-0">
          <ResultsList
            results={results}
            onSelectLocation={onSelectLocation}
            selectedLocation={selectedLocation}
          />
        </TabsContent>

        <TabsContent value="map" className="m-0">
          <MapLikeView
            results={results}
            origin={origin}
            onSelectLocation={onSelectLocation}
            selectedLocation={selectedLocation}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
