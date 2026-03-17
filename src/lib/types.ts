export interface Player {
  id: string;
  name: string;
  position: Position;
  rating: number;
  goals: number;
  assists: number;
  appearances: number;
}

export type Position = "GK" | "DEF" | "MID" | "FWD";

export interface TeamStats {
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
}

export interface Team {
  name: string;
  manager: string;
  players: Player[];
  stats: TeamStats;
}
