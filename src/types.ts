// src/types.ts
import { IdlAccounts, Idl } from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";

export type GameConfig = IdlAccounts<Idl>["GameConfig"] & {
  authority: PublicKey;
  houseEdge: number;
  minBet: bigint;
  maxBet: bigint;
  totalGames: bigint;
  totalWagered: bigint;
  totalProfit: bigint;
};

export type GameRound = IdlAccounts<Idl>["GameRound"] & {
  roundId: bigint;
  crashPoint: number;
  status: { accepting?: boolean; inProgress?: boolean; ended?: boolean };
  totalBets: number;
  totalWagered: bigint;
  totalPayout: bigint;
  startTime: bigint;
  launchTime: bigint;
  endTime: bigint;
};