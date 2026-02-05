import { LocationType } from '../../backend';

/**
 * User-facing category labels with neutral, respectful terminology
 */
export const CATEGORY_LABELS: Record<LocationType, string> = {
  [LocationType.compostPit]: 'Compost Pits',
  [LocationType.communityResourceArea]: 'Community Resource Areas',
};

/**
 * Category descriptions for UI
 */
export const CATEGORY_DESCRIPTIONS: Record<LocationType, string> = {
  [LocationType.compostPit]:
    'Local composting facilities and community gardens where you can drop off organic waste',
  [LocationType.communityResourceArea]:
    'Community support hubs and resource centers providing services and assistance',
};

/**
 * Get user-facing label for a location type
 */
export function getCategoryLabel(type: LocationType): string {
  return CATEGORY_LABELS[type] || type;
}

/**
 * Get description for a location type
 */
export function getCategoryDescription(type: LocationType): string {
  return CATEGORY_DESCRIPTIONS[type] || '';
}
