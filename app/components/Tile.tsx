"use client";

import { TileState } from "../types/tiles";
import { ZONE_COLORS } from "../data/tiles";

interface TileProps {
  tile: TileState;
  onClick: (tile: TileState) => void;
}

export default function Tile({ tile, onClick }: TileProps) {
  const colors = ZONE_COLORS[tile.zone];
  const isReserved = tile.reservation !== null;

  return (
    <button
      onClick={() => onClick(tile)}
      className={`
        relative w-full aspect-square rounded-lg border-2 transition-all duration-200
        flex flex-col items-center justify-center p-1 text-center
        hover:scale-105 hover:shadow-lg cursor-pointer
        ${isReserved
          ? `${colors.bg} ${colors.border} ${colors.text}`
          : `bg-gray-800/50 border-dashed border-gray-600 text-gray-400 hover:border-gray-400`
        }
      `}
      title={tile.condition}
    >
      <span className={`font-bold text-sm ${isReserved ? colors.text : "text-gray-300"}`}>
        {tile.label}
      </span>
      {isReserved && tile.reservation && (
        <span className="text-xs truncate w-full px-1 mt-1 text-white/90">
          {tile.reservation.pseudo}
        </span>
      )}
      {!isReserved && (
        <span className="text-xs text-gray-500">Libre</span>
      )}
    </button>
  );
}
