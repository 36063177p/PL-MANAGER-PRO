"use client";

import { Player } from "@/lib/types";
import { getPositionColor } from "@/lib/data";

interface PlayerCardProps {
  player: Player;
}

export default function PlayerCard({ player }: PlayerCardProps) {
  return (
    <div className="rounded-xl bg-[#1f2937] p-4 border border-gray-700 hover:border-sky-400 transition-colors">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-white truncate mr-2">{player.name}</h3>
        <span className={`${getPositionColor(player.position)} text-white text-xs font-bold px-2 py-1 rounded`}>
          {player.position}
        </span>
      </div>
      <div className="flex items-center gap-4 text-sm text-gray-400">
        <div className="flex items-center gap-1">
          <span className="text-sky-400 font-bold text-lg">{player.rating}</span>
          <span>OVR</span>
        </div>
        <div>⚽ {player.goals}</div>
        <div>🅰️ {player.assists}</div>
        <div>📋 {player.appearances}</div>
      </div>
    </div>
  );
}
