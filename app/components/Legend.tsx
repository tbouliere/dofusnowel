"use client";

import { ZONE_COLORS, ZONE_LABELS, BASE_CONDITIONS } from "../data/tiles";

export default function Legend() {
  const zones = Object.entries(ZONE_LABELS);

  return (
    <div className="bg-gray-900/80 rounded-xl p-4 border border-gray-700">
      <h3 className="text-lg font-bold text-white mb-3">Légende</h3>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-400 mb-2">Conditions de base (tous) :</h4>
        <ul className="text-xs text-gray-300 space-y-1">
          {BASE_CONDITIONS.map((cond, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-green-400">✓</span>
              {cond}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-400 mb-2">Zones :</h4>
        <div className="grid grid-cols-2 gap-2">
          {zones.map(([zone, label]) => {
            const colors = ZONE_COLORS[zone];
            return (
              <div
                key={zone}
                className={`flex items-center gap-2 px-2 py-1 rounded ${colors.bg}`}
              >
                <div className={`w-3 h-3 rounded ${colors.border} border-2`} />
                <span className={`text-xs ${colors.text}`}>{label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
