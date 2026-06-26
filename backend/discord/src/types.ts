export const GAMEMODES = ["osu", "taiko", "fruits", "mania"] as const;
export type Gamemode = (typeof GAMEMODES)[number];

export const EXTRA_GAMEMODES = ["spp", "tpp"] as const;
export type ExtraGamemode = (typeof EXTRA_GAMEMODES)[number];

export const COMBINED_GAMEMODES = [...GAMEMODES, ...EXTRA_GAMEMODES] as const;
export type CombinedGamemode = (typeof COMBINED_GAMEMODES)[number];

export const GAMEMODE_EMOTES = {
	osu: "1507987966759276584",
	taiko: "1507987964641415178",
	fruits: "1507987968596639815",
	mania: "1507987965308047401",
} as const;

export const EXTRA_GAMEMODE_EMOTES = {
	spp: "1508447425596227595",
	tpp: "1508447427445784606",
};

export const MAP_STATUSES = [
	"ranked",
	"qualified",
	"loved",
	"pending",
	"graveyard",
	"approved",
	"wip",
] as const;
export type MapStatus = (typeof MAP_STATUSES)[number];

export type Mod = "HD" | "HR" | "DT";
export type Judgement = "320" | "300" | "200" | "100" | "50" | "Miss";

export type Beatmap = {
	beatmapset_id: number;
	difficulty_rating: number;
	id: number;
	mode: Gamemode;
	status: MapStatus;
	total_length: number;
	user_id: number;
	version: string;
	accuracy: number;
	ar: number;
	bpm: number;
	convert: boolean;
	count_circles: number;
	count_sliders: number;
	count_spinners: number;
	cs: number;
	deleted_at: string | null;
	drain: number;
	hit_length: number;
	is_scoreable: boolean;
	last_updated: string;
	mode_int: number;
	passcount: number;
	playcount: number;
	ranked: number;
	url: string;
	checksum: string;
};

export type Beatmapset = {
	anime_cover: boolean;
	artist: string;
	artist_unicode: string;
	covers: {
		cover: string;
		"cover@2x": string;
		card: string;
		"card@2x": string;
		list: string;
		"list@2x": string;
		slimcover: string;
		"slimcover@2x": string;
	};
	creator: string;
	favourite_count: number;
	genre_id: number;
	hype: null;
	id: number;
	language_id: number;
	nsfw: boolean;
	offset: number;
	play_count: number;
	preview_url: string;
	source: string;
	spotlight: boolean;
	status: MapStatus;
	title: string;
	title_unicode: string;
	track_id: number | null;
	user_id: number;
	video: boolean;
};

export type ScoreUser = {
	avatar_url: string;
	country_code: string;
	default_group: string;
	id: number;
	is_active: boolean;
	is_bot: boolean;
	is_deleted: boolean;
	is_online: boolean;
	is_supporter: boolean;
	last_visit: string;
	pm_friends_only: boolean;
	profile_colour: string | null;
	username: string;
};

export type ScoreStatistics = {
	count_100: number;
	count_300: number;
	count_50: number;
	count_geki: number | null;
	count_katu: number;
	count_miss: number;
};
