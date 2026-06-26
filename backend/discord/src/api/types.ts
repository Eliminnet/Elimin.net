import type { CombinedGamemode, Mod, Judgement, MapStatus, Gamemode } from "../types";

export type Score = {
	id: number;
	mode: Gamemode[number];
	meta: {
		id: number;
		title: string;
		version: string;
		status: MapStatus[number];
		covers: {
			card: string;
		};
	};
	details: {
		date: number;
		pp?: number;
		statistics: {
			[judgement in `c${Judgement}`]: number | null;
		};
		mods: Mod[];
	};
};

export type UserScores = {
	bests: Score[];
	recent: Score[];
};

export type User = {
	id: number;
	details: {
		username: string;
		followers: number;
		replays: number;
		cover: string;
		country: string;
	};
	ranks: {
		[gamemode in CombinedGamemode]: {
			pp: number;
			rank: number | null;
		};
	};
	scores: UserScores;
	medals:
		| {
				id: number;
				date: number;
		  }[]
		| null;
	team: {
		id: number;
		flag: string;
		name: string;
		acronym: string;
	} | null;
};

export type UserCompact = Omit<User, "scores">;

export type Rankings = {
	value: string;
	score: number;
}[];
