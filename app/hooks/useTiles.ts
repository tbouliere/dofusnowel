"use client";

import { useState, useEffect, useCallback } from "react";
import { TilesResponse, TileState } from "../types/tiles";

const POLLING_INTERVAL = 3000; // 3 seconds

export function useTiles() {
  const [tiles, setTiles] = useState<TileState[]>([]);
  const [reservedCount, setReservedCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTiles = useCallback(async () => {
    try {
      const response = await fetch("/api/tiles");
      if (!response.ok) {
        throw new Error("Erreur lors de la récupération des dalles");
      }
      const data: TilesResponse = await response.json();
      setTiles(data.tiles);
      setReservedCount(data.reservedCount);
      setTotalCount(data.totalCount);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    } finally {
      setLoading(false);
    }
  }, []);

  const reserveTile = useCallback(async (tileId: string, pseudo: string) => {
    const response = await fetch(`/api/tiles/${tileId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pseudo }),
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Erreur lors de la réservation");
    }

    await fetchTiles();
  }, [fetchTiles]);

  const releaseTile = useCallback(async (tileId: string) => {
    const response = await fetch(`/api/tiles/${tileId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Erreur lors de la libération");
    }

    await fetchTiles();
  }, [fetchTiles]);

  const resetAllTiles = useCallback(async () => {
    const response = await fetch("/api/tiles", {
      method: "DELETE",
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Erreur lors de la réinitialisation");
    }

    await fetchTiles();
  }, [fetchTiles]);

  useEffect(() => {
    fetchTiles();

    const interval = setInterval(fetchTiles, POLLING_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchTiles]);

  return {
    tiles,
    reservedCount,
    totalCount,
    loading,
    error,
    reserveTile,
    releaseTile,
    resetAllTiles,
    refresh: fetchTiles,
  };
}
