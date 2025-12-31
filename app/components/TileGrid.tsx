"use client";

import { TileState } from "../types/tiles";
import Tile from "./Tile";

interface TileGridProps {
  tiles: TileState[];
  onTileClick: (tile: TileState) => void;
}

export default function TileGrid({ tiles, onTileClick }: TileGridProps) {
  // Organize tiles by row
  const getTileAt = (row: number, col: number) =>
    tiles.find((t) => t.gridPosition.row === row && t.gridPosition.col === col);

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col-reverse gap-4">
      {/* Row 0: Was Mages */}
      <div className="flex justify-center gap-2">
        {[0, 1, 2].map((col) => {
          const tile = getTileAt(0, col);
          return tile ? (
            <div key={tile.id} className="w-20">
              <Tile tile={tile} onClick={onTileClick} />
            </div>
          ) : null;
        })}
      </div>

      {/* Rows 1-3: Date squares (25 | 12) */}
      <div className="flex justify-center gap-8">
        {/* Left square */}
        <div className="grid grid-cols-3 gap-1">
          {[1, 2, 3].map((row) =>
            [0, 1, 2].map((col) => {
              const tile = getTileAt(row, col);
              return tile ? (
                <div key={tile.id} className="w-14">
                  <Tile tile={tile} onClick={onTileClick} />
                </div>
              ) : (
                <div key={`empty-${row}-${col}`} className="w-14" />
              );
            })
          )}
        </div>

        {/* Right square */}
        <div className="grid grid-cols-3 gap-1">
          {[1, 2, 3].map((row) =>
            [4, 5, 6].map((col) => {
              const tile = getTileAt(row, col);
              return tile ? (
                <div key={tile.id} className="w-14">
                  <Tile tile={tile} onClick={onTileClick} />
                </div>
              ) : (
                <div key={`empty-${row}-${col}`} className="w-14" />
              );
            })
          )}
        </div>
      </div>

      {/* Row 4: Gifts */}
      <div className="flex justify-center gap-2">
        {[1, 2, 3, 4, 5].map((col) => {
          const tile = getTileAt(4, col);
          return tile ? (
            <div key={tile.id} className="w-16">
              <Tile tile={tile} onClick={onTileClick} />
            </div>
          ) : null;
        })}
      </div>

      {/* Row 5: Wisdom */}
      <div className="flex justify-center gap-2">
        {[1, 2, 3, 4, 5].map((col) => {
          const tile = getTileAt(5, col);
          return tile ? (
            <div key={tile.id} className="w-16">
              <Tile tile={tile} onClick={onTileClick} />
            </div>
          ) : null;
        })}
      </div>

      {/* Row 6: NOWEL letters */}
      <div className="flex justify-center gap-2">
        {[1, 2, 3, 4, 5].map((col) => {
          const tile = getTileAt(6, col);
          return tile ? (
            <div key={tile.id} className="w-16">
              <Tile tile={tile} onClick={onTileClick} />
            </div>
          ) : null;
        })}
      </div>

      {/* Row 7: Gate (shield & brak) */}
      <div className="flex justify-center gap-16">
        {[2, 4].map((col) => {
          const tile = getTileAt(7, col);
          return tile ? (
            <div key={tile.id} className="w-20">
              <Tile tile={tile} onClick={onTileClick} />
            </div>
          ) : null;
        })}
      </div>

      {/* Row 8: Neutral */}
      <div className="flex justify-center">
        {(() => {
          const tile = getTileAt(8, 3);
          return tile ? (
            <div className="w-20">
              <Tile tile={tile} onClick={onTileClick} />
            </div>
          ) : null;
        })()}
      </div>

      {/* Row 9: Final */}
      <div className="flex justify-center">
        {(() => {
          const tile = getTileAt(9, 3);
          return tile ? (
            <div className="w-24">
              <Tile tile={tile} onClick={onTileClick} />
            </div>
          ) : null;
        })()}
      </div>
    </div>
  );
}
