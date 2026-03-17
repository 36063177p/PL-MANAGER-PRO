import { Player, Team, TeamStats } from "./types";

const defaultStats: TeamStats = {
  played: 0,
  won: 0,
  drawn: 0,
  lost: 0,
  goalsFor: 0,
  goalsAgainst: 0,
};

const starterPlayers: Player[] = [
  { id: "1", name: "David de Gea", position: "GK", rating: 82, goals: 0, assists: 0, appearances: 0 },
  { id: "2", name: "Virgil van Dijk", position: "DEF", rating: 89, goals: 0, assists: 0, appearances: 0 },
  { id: "3", name: "Ruben Dias", position: "DEF", rating: 87, goals: 0, assists: 0, appearances: 0 },
  { id: "4", name: "Trent Alexander-Arnold", position: "DEF", rating: 87, goals: 0, assists: 0, appearances: 0 },
  { id: "5", name: "Andrew Robertson", position: "DEF", rating: 84, goals: 0, assists: 0, appearances: 0 },
  { id: "6", name: "Kevin De Bruyne", position: "MID", rating: 91, goals: 0, assists: 0, appearances: 0 },
  { id: "7", name: "Bruno Fernandes", position: "MID", rating: 88, goals: 0, assists: 0, appearances: 0 },
  { id: "8", name: "Declan Rice", position: "MID", rating: 86, goals: 0, assists: 0, appearances: 0 },
  { id: "9", name: "Mohamed Salah", position: "FWD", rating: 90, goals: 0, assists: 0, appearances: 0 },
  { id: "10", name: "Erling Haaland", position: "FWD", rating: 92, goals: 0, assists: 0, appearances: 0 },
  { id: "11", name: "Bukayo Saka", position: "FWD", rating: 88, goals: 0, assists: 0, appearances: 0 },
];

export function createDefaultTeam(): Team {
  return {
    name: "My PL Dream Team",
    manager: "Manager",
    players: starterPlayers,
    stats: { ...defaultStats },
  };
}

export function getSquadRating(players: Player[]): number {
  if (players.length === 0) return 0;
  return Math.round(players.reduce((sum, p) => sum + p.rating, 0) / players.length);
}

export function getPositionColor(position: string): string {
  switch (position) {
    case "GK": return "bg-amber-500";
    case "DEF": return "bg-blue-500";
    case "MID": return "bg-green-500";
    case "FWD": return "bg-red-500";
    default: return "bg-gray-500";
  }
}

export function simulateMatch(team: Team): { result: string; goalsFor: number; goalsAgainst: number } {
  const squadRating = getSquadRating(team.players);
  const winChance = squadRating / 100;
  const rand = Math.random();

  let goalsFor: number;
  let goalsAgainst: number;

  if (rand < winChance * 0.5) {
    goalsFor = Math.floor(Math.random() * 3) + 1;
    goalsAgainst = Math.max(0, goalsFor - Math.floor(Math.random() * 3) - 1);
    return { result: "win", goalsFor, goalsAgainst };
  } else if (rand < winChance * 0.8) {
    goalsFor = Math.floor(Math.random() * 2) + 1;
    goalsAgainst = goalsFor;
    return { result: "draw", goalsFor, goalsAgainst };
  } else {
    goalsAgainst = Math.floor(Math.random() * 3) + 1;
    goalsFor = Math.max(0, goalsAgainst - Math.floor(Math.random() * 3) - 1);
    return { result: "loss", goalsFor, goalsAgainst };
  }
}
