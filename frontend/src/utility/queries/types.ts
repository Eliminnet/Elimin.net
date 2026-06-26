import type { CombinedGamemode, Gamemode, Judgement, MapStatus, Mod } from "@/types";

export type APIResponse<T> = {
	data: T;
	status: number;
	time: Date;
};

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
			[judgement in `c${Judgement}`]: number;
		};
		mods: Mod[];
	};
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
	scores: {
		bests: Score[];
		recent: Score[];
	};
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
