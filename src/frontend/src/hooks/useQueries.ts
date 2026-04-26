import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { LeaderboardEntry, Wishlist } from "../backend.d";

function useBackendActor() {
  return useActor(createActor);
}

export function useLeaderboard() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<LeaderboardEntry[]>({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLeaderboard();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useWishlist() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Wishlist>({
    queryKey: ["wishlist"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getWishlist();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddToWishlist() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (gameId: string) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.addToWishlist(gameId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["wishlist"] }),
  });
}

export function useRemoveFromWishlist() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (gameId: string) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.removeFromWishlist(gameId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["wishlist"] }),
  });
}

export function useRecordGameAction() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async ({
      gameId,
      action,
    }: {
      gameId: string;
      action: Parameters<NonNullable<typeof actor>["recordGameAction"]>[1];
    }) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.recordGameAction(gameId, action);
    },
  });
}
