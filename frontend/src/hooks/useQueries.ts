import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, Order, Reservation } from '../backend';
import type { Principal } from '@dfinity/principal';

// ── User Profile ──────────────────────────────────────────────────────────

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// ── Orders ────────────────────────────────────────────────────────────────

export function usePlaceOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ order, phoneNumber }: { order: Order; phoneNumber: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.placeOrder(order, phoneNumber);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['loyaltyPoints'] });
    },
  });
}

export function useOrdersByUser(userId: Principal | undefined) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Order[]>({
    queryKey: ['orders', userId?.toString()],
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.getOrdersByUser(userId);
    },
    enabled: !!actor && !actorFetching && !!userId,
  });
}

// ── Loyalty Points ────────────────────────────────────────────────────────

export function useGetLoyaltyPoints(phoneNumber: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['loyaltyPoints', phoneNumber],
    queryFn: async () => {
      if (!actor || !phoneNumber) return BigInt(0);
      return actor.getLoyaltyPoints(phoneNumber);
    },
    enabled: !!actor && !actorFetching && phoneNumber.length >= 10,
  });
}

export function useRedeemPoints() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ phoneNumber, points }: { phoneNumber: string; points: bigint }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.redeemPoints(phoneNumber, points);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['loyaltyPoints'] });
    },
  });
}

// ── Reservations ──────────────────────────────────────────────────────────

export function useMakeReservation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reservation: Reservation) => {
      if (!actor) throw new Error('Actor not available');
      return actor.makeReservation(reservation);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
    },
  });
}

export function useReservationsByUser(userId: Principal | undefined) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Reservation[]>({
    queryKey: ['reservations', userId?.toString()],
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.getReservationsByUser(userId);
    },
    enabled: !!actor && !actorFetching && !!userId,
  });
}

export function useCancelReservation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reservationId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.cancelReservation(reservationId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
    },
  });
}
