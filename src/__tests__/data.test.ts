import { createDefaultTeam, getSquadRating, getPositionColor, simulateMatch } from "@/lib/data";

describe("createDefaultTeam", () => {
  it("returns a team with 11 players", () => {
    const team = createDefaultTeam();
    expect(team.players).toHaveLength(11);
  });

  it("returns a team with zeroed stats", () => {
    const team = createDefaultTeam();
    expect(team.stats.played).toBe(0);
    expect(team.stats.won).toBe(0);
    expect(team.stats.drawn).toBe(0);
    expect(team.stats.lost).toBe(0);
  });

  it("includes all positions", () => {
    const team = createDefaultTeam();
    const positions = new Set(team.players.map((p) => p.position));
    expect(positions).toContain("GK");
    expect(positions).toContain("DEF");
    expect(positions).toContain("MID");
    expect(positions).toContain("FWD");
  });
});

describe("getSquadRating", () => {
  it("returns 0 for empty array", () => {
    expect(getSquadRating([])).toBe(0);
  });

  it("calculates average rating correctly", () => {
    const players = [
      { id: "1", name: "A", position: "GK" as const, rating: 80, goals: 0, assists: 0, appearances: 0 },
      { id: "2", name: "B", position: "DEF" as const, rating: 90, goals: 0, assists: 0, appearances: 0 },
    ];
    expect(getSquadRating(players)).toBe(85);
  });
});

describe("getPositionColor", () => {
  it("returns correct colors for each position", () => {
    expect(getPositionColor("GK")).toBe("bg-amber-500");
    expect(getPositionColor("DEF")).toBe("bg-blue-500");
    expect(getPositionColor("MID")).toBe("bg-green-500");
    expect(getPositionColor("FWD")).toBe("bg-red-500");
    expect(getPositionColor("UNKNOWN")).toBe("bg-gray-500");
  });
});

describe("simulateMatch", () => {
  it("returns a valid result", () => {
    const team = createDefaultTeam();
    const result = simulateMatch(team);
    expect(["win", "draw", "loss"]).toContain(result.result);
    expect(result.goalsFor).toBeGreaterThanOrEqual(0);
    expect(result.goalsAgainst).toBeGreaterThanOrEqual(0);
  });
});
