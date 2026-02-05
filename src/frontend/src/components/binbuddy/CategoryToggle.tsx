import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LocationType } from '../../backend';
import { Leaf, Users } from 'lucide-react';

interface CategoryToggleProps {
  category: LocationType;
  onChange: (category: LocationType) => void;
}

export default function CategoryToggle({ category, onChange }: CategoryToggleProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Search Category</label>
      <Tabs
        value={category}
        onValueChange={(value) => onChange(value as LocationType)}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value={LocationType.compostPit} className="flex items-center gap-2">
            <Leaf className="w-4 h-4" />
            <span>Compost Pits</span>
          </TabsTrigger>
          <TabsTrigger value={LocationType.communityResourceArea} className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>Community Resource Areas</span>
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <p className="text-xs text-muted-foreground">
        {category === LocationType.compostPit
          ? 'Find local composting facilities and community gardens'
          : 'Discover community support hubs and resource centers'}
      </p>
    </div>
  );
}
