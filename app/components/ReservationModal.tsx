"use client";

import { useState } from "react";
import { TileState } from "../types/tiles";
import { ZONE_COLORS, ZONE_LABELS, BASE_CONDITIONS } from "../data/tiles";

interface ReservationModalProps {
  tile: TileState | null;
  onClose: () => void;
  onReserve: (tileId: string, pseudo: string) => Promise<void>;
  onRelease: (tileId: string) => Promise<void>;
}

export default function ReservationModal({
  tile,
  onClose,
  onReserve,
  onRelease,
}: ReservationModalProps) {
  const [pseudo, setPseudo] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!tile) return null;

  const colors = ZONE_COLORS[tile.zone];
  const isReserved = tile.reservation !== null;

  const handleReserve = async () => {
    if (!pseudo.trim()) {
      setError("Veuillez entrer un pseudo");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await onReserve(tile.id, pseudo.trim());
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la réservation");
    } finally {
      setLoading(false);
    }
  };

  const handleRelease = async () => {
    setLoading(true);
    setError("");
    try {
      await onRelease(tile.id);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la libération");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-xl max-w-md w-full p-6 border border-gray-700">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className={`text-xs px-2 py-1 rounded ${colors.bg} ${colors.text}`}>
              {ZONE_LABELS[tile.zone]}
            </span>
            <h2 className="text-xl font-bold text-white mt-2">{tile.label}</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl leading-none"
          >
            &times;
          </button>
        </div>

        <div className="mb-4">
          <h3 className="text-sm font-semibold text-gray-400 mb-2">Conditions requises :</h3>
          <ul className="text-sm text-gray-300 space-y-1">
            {BASE_CONDITIONS.map((cond, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-green-400">✓</span>
                {cond}
              </li>
            ))}
            {tile.condition !== "Base" && (
              <li className="flex items-start gap-2">
                <span className={colors.text}>★</span>
                <span className={colors.text}>{tile.condition}</span>
              </li>
            )}
          </ul>
        </div>

        {isReserved ? (
          <div className="space-y-4">
            <div className={`p-3 rounded-lg ${colors.bg} ${colors.border} border`}>
              <p className="text-sm text-gray-300">Réservé par :</p>
              <p className="text-lg font-bold text-white">{tile.reservation?.pseudo}</p>
            </div>
            <button
              onClick={handleRelease}
              disabled={loading}
              className="w-full py-2 px-4 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors disabled:opacity-50"
            >
              {loading ? "..." : "Libérer cette dalle"}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">
                Pseudo du personnage
              </label>
              <input
                type="text"
                value={pseudo}
                onChange={(e) => setPseudo(e.target.value)}
                placeholder="Entrez votre pseudo..."
                className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                onKeyDown={(e) => e.key === "Enter" && handleReserve()}
              />
            </div>
            <button
              onClick={handleReserve}
              disabled={loading}
              className={`w-full py-2 px-4 ${colors.border} border-2 ${colors.text} hover:${colors.bg} rounded-lg transition-colors disabled:opacity-50`}
            >
              {loading ? "..." : "Réserver cette dalle"}
            </button>
          </div>
        )}

        {error && (
          <p className="mt-3 text-sm text-red-400">{error}</p>
        )}
      </div>
    </div>
  );
}
