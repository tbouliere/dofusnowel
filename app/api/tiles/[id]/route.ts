import { NextRequest, NextResponse } from "next/server";
import { getRedis, REDIS_KEYS } from "@/app/lib/redis";
import { TILES } from "@/app/data/tiles";
import { Reservation } from "@/app/types/tiles";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { pseudo } = body;

    if (!pseudo || typeof pseudo !== "string" || pseudo.trim().length === 0) {
      return NextResponse.json(
        { error: "Le pseudo est requis" },
        { status: 400 }
      );
    }

    const tile = TILES.find((t) => t.id === id);
    if (!tile) {
      return NextResponse.json(
        { error: "Dalle introuvable" },
        { status: 404 }
      );
    }

    const redis = getRedis();
    const existing = await redis.hget<Reservation>(REDIS_KEYS.TILES, id);

    if (existing) {
      return NextResponse.json(
        { error: `Cette dalle est déjà réservée par ${existing.pseudo}` },
        { status: 409 }
      );
    }

    const reservation: Reservation = {
      pseudo: pseudo.trim(),
      reservedAt: new Date().toISOString(),
    };

    await redis.hset(REDIS_KEYS.TILES, { [id]: reservation });

    return NextResponse.json({
      success: true,
      message: `Dalle réservée par ${pseudo}`,
      reservation,
    });
  } catch (error) {
    console.error("Error reserving tile:", error);
    return NextResponse.json(
      { error: "Erreur lors de la réservation" },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const tile = TILES.find((t) => t.id === id);
    if (!tile) {
      return NextResponse.json(
        { error: "Dalle introuvable" },
        { status: 404 }
      );
    }

    const redis = getRedis();
    const deleted = await redis.hdel(REDIS_KEYS.TILES, id);

    if (deleted === 0) {
      return NextResponse.json(
        { error: "Cette dalle n'était pas réservée" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Réservation annulée",
    });
  } catch (error) {
    console.error("Error releasing tile:", error);
    return NextResponse.json(
      { error: "Erreur lors de la libération" },
      { status: 500 }
    );
  }
}
