"use client";

import { useState } from "react";
import { useTiles } from "./hooks/useTiles";
import TileGrid from "./components/TileGrid";
import ReservationModal from "./components/ReservationModal";
import Legend from "./components/Legend";
import { TileState } from "./types/tiles";

export default function Home() {
  const {
    tiles,
    reservedCount,
    totalCount,
    loading,
    error,
    reserveTile,
    releaseTile,
    resetAllTiles,
  } = useTiles();

  const [selectedTile, setSelectedTile] = useState<TileState | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleTileClick = (tile: TileState) => {
    setSelectedTile(tile);
  };

  const handleReset = async () => {
    await resetAllTiles();
    setShowResetConfirm(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-white text-xl">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Esprit de Nowel
          </h1>
          <p className="text-gray-400">
            Réservation des dalles - Quête communautaire Dofus
          </p>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400">Progression</span>
            <span className="text-white font-bold">
              {reservedCount} / {totalCount} dalles
            </span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-4">
            <div
              className={`h-4 rounded-full transition-all duration-300 ${
                reservedCount === totalCount
                  ? "bg-green-500"
                  : "bg-blue-500"
              }`}
              style={{ width: `${(reservedCount / totalCount) * 100}%` }}
            />
          </div>
          {reservedCount === totalCount && (
            <p className="text-green-400 text-center mt-2 font-semibold">
              Toutes les dalles sont réservées !
            </p>
          )}
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-300">
            {error}
          </div>
        )}

        {/* Main content */}
        <div className="grid lg:grid-cols-[1fr_280px] gap-6">
          {/* Tile Grid */}
          <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800">
            <TileGrid tiles={tiles} onTileClick={handleTileClick} />
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <Legend />

            {/* Reset button */}
            <button
              onClick={() => setShowResetConfirm(true)}
              className="w-full py-2 px-4 bg-red-900/50 border border-red-700 text-red-400 rounded-lg hover:bg-red-900 transition-colors"
            >
              Réinitialiser toutes les dalles
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Cliquez sur une dalle pour la réserver ou la libérer</p>
          <p className="mt-1">Les données sont synchronisées automatiquement</p>
        </div>
      </div>

      {/* Reservation Modal */}
      <ReservationModal
        tile={selectedTile}
        onClose={() => setSelectedTile(null)}
        onReserve={reserveTile}
        onRelease={releaseTile}
      />

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-xl max-w-sm w-full p-6 border border-gray-700">
            <h2 className="text-xl font-bold text-white mb-4">Confirmer la réinitialisation</h2>
            <p className="text-gray-300 mb-6">
              Êtes-vous sûr de vouloir supprimer toutes les réservations ?
              Cette action est irréversible.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 py-2 px-4 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleReset}
                className="flex-1 py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
