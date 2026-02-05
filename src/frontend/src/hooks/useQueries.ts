import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { LocationType, type Location } from '../backend';

export function useGetLocationsByType(locationType: LocationType) {
  const { actor, isFetching } = useActor();

  return useQuery<Location[]>({
    queryKey: ['locations', locationType],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLocationsByType(locationType);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllLocations() {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['locations', 'all'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllLocations();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useInitializeSeedData() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.initializeSeedData();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['locations'] });
    },
  });
}

export function useAddLocation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      location,
      locationType,
    }: {
      location: Location;
      locationType: LocationType;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addLocation(location, locationType);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['locations'] });
    },
  });
}
