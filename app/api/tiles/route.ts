import { NextResponse } from "next/server";
import { getRedis, REDIS_KEYS } from "@/app/lib/redis";
import { TILES } from "@/app/data/tiles";
import { TileState, TilesResponse, Reservation } from "@/app/types/tiles";

export async function GET() {
  try {
    const redis = getRedis();
    const reservations = await redis.hgetall<Record<string, Reservation>>(REDIS_KEYS.TILES);

    const tiles: TileState[] = TILES.map((tile) => {
      const reservation = reservations?.[tile.id] ?? null;

      return {
        ...tile,
        reservation,
      };
    });

    const reservedCount = tiles.filter((t) => t.reservation !== null).length;

    const response: TilesResponse = {
      tiles,
      reservedCount,
      totalCount: TILES.length,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error fetching tiles:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des dalles" },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const redis = getRedis();
    await redis.del(REDIS_KEYS.TILES);

    return NextResponse.json({ success: true, message: "Toutes les réservations ont été supprimées" });
  } catch (error) {
    console.error("Error resetting tiles:", error);
    return NextResponse.json(
      { error: "Erreur lors de la réinitialisation" },
      { status: 500 }
    );
  }
}
