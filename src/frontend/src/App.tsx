import { useState, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Header from './components/binbuddy/Header';
import OriginForm from './components/binbuddy/OriginForm';
import CategoryToggle from './components/binbuddy/CategoryToggle';
import ResultsPane from './components/binbuddy/ResultsPane';
import LocationDetails from './components/binbuddy/LocationDetails';
import DirectionsView from './components/binbuddy/DirectionsView';
import { LocationType, type Location } from './backend';
import { useGetLocationsByType, useInitializeSeedData } from './hooks/useQueries';
import { calculateDistance } from './lib/binbuddy/geo';

export type OriginData = {
  locationText: string;
  latitude: string;
  longitude: string;
};

export type LocationWithDistance = {
  location: Location;
  distance: number | null;
};

type ViewState = 'home' | 'results' | 'details' | 'directions';

function AppContent() {
  const [viewState, setViewState] = useState<ViewState>('home');
  const [origin, setOrigin] = useState<OriginData>({
    locationText: '',
    latitude: '',
    longitude: '',
  });
  const [category, setCategory] = useState<LocationType>(LocationType.compostPit);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [resultsWithDistance, setResultsWithDistance] = useState<LocationWithDistance[]>([]);

  const { mutate: initSeedData } = useInitializeSeedData();
  const { data: locations = [], isLoading } = useGetLocationsByType(category);

  // Initialize seed data on mount
  useEffect(() => {
    initSeedData();
  }, [initSeedData]);

  // Calculate distances when locations or origin changes
  useEffect(() => {
    if (locations.length > 0) {
      const originLat = parseFloat(origin.latitude);
      const originLng = parseFloat(origin.longitude);
      const hasValidOrigin = !isNaN(originLat) && !isNaN(originLng);

      const withDistances = locations.map((loc) => ({
        location: loc,
        distance: hasValidOrigin
          ? calculateDistance(originLat, originLng, loc.latitude, loc.longitude)
          : null,
      }));

      // Sort by distance if available
      if (hasValidOrigin) {
        withDistances.sort((a, b) => (a.distance || 0) - (b.distance || 0));
      }

      setResultsWithDistance(withDistances);
    }
  }, [locations, origin.latitude, origin.longitude]);

  const handleSearch = () => {
    if (origin.locationText.trim()) {
      setViewState('results');
    }
  };

  const handleLocationSelect = (location: Location) => {
    setSelectedLocation(location);
    setViewState('details');
  };

  const handleGetDirections = () => {
    setViewState('directions');
  };

  const handleBackToResults = () => {
    setViewState('results');
  };

  const handleBackToHome = () => {
    setViewState('home');
    setSelectedLocation(null);
  };

  const originHasCoordinates = origin.latitude.trim() !== '' && origin.longitude.trim() !== '';

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-6 max-w-7xl">
        {viewState === 'home' && (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                    Find Community Resources Near You
                  </h1>
                  <p className="text-lg text-muted-foreground">
                    Locate compost pits and community resource areas in your neighborhood. 
                    Together, we build sustainable communities.
                  </p>
                </div>
                <div className="flex justify-center">
                  <img
                    src="/assets/generated/binbuddy-hero.dim_1600x900.png"
                    alt="BinBuddy community illustration"
                    className="rounded-xl shadow-lg max-w-full h-auto"
                  />
                </div>
              </div>
            </div>

            {/* Search Form */}
            <div className="bg-card rounded-xl shadow-sm border p-6 space-y-6">
              <div>
                <h2 className="text-2xl font-semibold mb-2">Start Your Search</h2>
                <p className="text-muted-foreground">
                  Enter your location to find nearby resources
                </p>
              </div>
              
              <OriginForm origin={origin} onChange={setOrigin} />
              
              <CategoryToggle category={category} onChange={setCategory} />
              
              <button
                onClick={handleSearch}
                disabled={!origin.locationText.trim()}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed py-3 px-6 rounded-lg font-medium transition-colors"
              >
                Search Locations
              </button>
            </div>
          </div>
        )}

        {viewState === 'results' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">
                  {category === LocationType.compostPit ? 'Compost Pits' : 'Community Resource Areas'}
                </h2>
                <p className="text-muted-foreground">
                  {resultsWithDistance.length} location{resultsWithDistance.length !== 1 ? 's' : ''} found
                  {originHasCoordinates && ' (sorted by distance)'}
                </p>
              </div>
              <button
                onClick={handleBackToHome}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                ← Back to Search
              </button>
            </div>

            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading locations...</p>
              </div>
            ) : resultsWithDistance.length === 0 ? (
              <div className="text-center py-12 bg-card rounded-xl border">
                <p className="text-muted-foreground">No locations found in this category.</p>
              </div>
            ) : (
              <ResultsPane
                results={resultsWithDistance}
                origin={origin}
                onSelectLocation={handleLocationSelect}
                selectedLocation={selectedLocation}
              />
            )}
          </div>
        )}

        {viewState === 'details' && selectedLocation && (
          <div className="space-y-4">
            <button
              onClick={handleBackToResults}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Back to Results
            </button>
            <LocationDetails
              location={selectedLocation}
              origin={origin}
              onGetDirections={handleGetDirections}
              originHasCoordinates={originHasCoordinates}
            />
          </div>
        )}

        {viewState === 'directions' && selectedLocation && (
          <div className="space-y-4">
            <button
              onClick={() => setViewState('details')}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Back to Details
            </button>
            <DirectionsView
              origin={origin}
              destination={selectedLocation}
            />
          </div>
        )}
      </main>

      <footer className="border-t mt-12 py-6 bg-card">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            © 2026. Built with ❤️ using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
