"use client";

import { useState, useCallback } from "react";
import { Team } from "@/lib/types";
import { createDefaultTeam, getSquadRating, simulateMatch } from "@/lib/data";
import PlayerCard from "./PlayerCard";

export default function TeamDashboard() {
  const [team, setTeam] = useState<Team>(createDefaultTeam);
  const [lastResult, setLastResult] = useState<string | null>(null);
  const [managerName, setManagerName] = useState("");
  const [isSetup, setIsSetup] = useState(false);

  const handleSetup = useCallback(() => {
    if (!managerName.trim()) return;
    setTeam((prev) => ({ ...prev, manager: managerName.trim() }));
    setIsSetup(true);
  }, [managerName]);

  const handlePlayMatch = useCallback(() => {
    const matchResult = simulateMatch(team);
    setTeam((prev) => {
      const newStats = { ...prev.stats };
      newStats.played += 1;
      newStats.goalsFor += matchResult.goalsFor;
      newStats.goalsAgainst += matchResult.goalsAgainst;
      if (matchResult.result === "win") newStats.won += 1;
      else if (matchResult.result === "draw") newStats.drawn += 1;
      else newStats.lost += 1;

      const updatedPlayers = prev.players.map((p) => ({
        ...p,
        appearances: p.appearances + 1,
        goals: p.goals + (p.position === "FWD" && matchResult.result === "win" ? Math.floor(Math.random() * 2) : 0),
        assists: p.assists + (p.position === "MID" && matchResult.result !== "loss" ? Math.floor(Math.random() * 2) : 0),
      }));

      return { ...prev, stats: newStats, players: updatedPlayers };
    });
    setLastResult(
      matchResult.result === "win"
        ? `🎉 Victory! ${matchResult.goalsFor}-${matchResult.goalsAgainst}`
        : matchResult.result === "draw"
          ? `🤝 Draw ${matchResult.goalsFor}-${matchResult.goalsAgainst}`
          : `😞 Defeat ${matchResult.goalsFor}-${matchResult.goalsAgainst}`
    );
  }, [team]);

  if (!isSetup) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-[#1f2937] rounded-2xl p-8 w-full max-w-md border border-gray-700">
          <h1 className="text-3xl font-bold text-sky-400 mb-2 text-center">⚽ PL Manager Pro</h1>
          <p className="text-gray-400 text-center mb-6">Build your Premier League dream squad</p>
          <label className="block text-sm text-gray-300 mb-2">Your Manager Name</label>
          <input
            type="text"
            value={managerName}
            onChange={(e) => setManagerName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSetup()}
            placeholder="Enter your name..."
            className="w-full px-4 py-3 bg-[#111827] border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-400 mb-4"
            data-testid="manager-input"
          />
          <button
            onClick={handleSetup}
            disabled={!managerName.trim()}
            className="w-full bg-sky-500 hover:bg-sky-400 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors"
            data-testid="start-button"
          >
            Start Managing
          </button>
        </div>
      </div>
    );
  }

  const points = team.stats.won * 3 + team.stats.drawn;
  const squadRating = getSquadRating(team.players);

  return (
    <div className="min-h-screen p-6 max-w-6xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-sky-400">⚽ PL Manager Pro</h1>
        <p className="text-gray-400">Manager: <span className="text-white" data-testid="manager-display">{team.manager}</span></p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Squad Rating" value={squadRating.toString()} />
        <StatCard label="Points" value={points.toString()} />
        <StatCard label="Record" value={`${team.stats.won}W ${team.stats.drawn}D ${team.stats.lost}L`} />
        <StatCard label="Goals" value={`${team.stats.goalsFor} / ${team.stats.goalsAgainst}`} sublabel="For / Against" />
      </div>

      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={handlePlayMatch}
          className="bg-sky-500 hover:bg-sky-400 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          data-testid="play-match-button"
        >
          ▶ Play Match
        </button>
        {lastResult && (
          <span className="text-lg font-medium" data-testid="match-result">{lastResult}</span>
        )}
      </div>

      <h2 className="text-xl font-bold mb-4 text-gray-200">Squad ({team.players.length} players)</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {team.players.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>
    </div>
  );
}

function StatCard({ label, value, sublabel }: { label: string; value: string; sublabel?: string }) {
  return (
    <div className="bg-[#1f2937] rounded-xl p-4 border border-gray-700">
      <div className="text-sm text-gray-400 mb-1">{label}</div>
      <div className="text-2xl font-bold text-white">{value}</div>
      {sublabel && <div className="text-xs text-gray-500">{sublabel}</div>}
    </div>
  );
}
