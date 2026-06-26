import { Gamemode, Mod } from "@/osu.types";

export type OsuUser = {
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
	profile_colour: null;
	username: string;
	country: {
		code: string;
		name: string;
	};
	cover: {
		custom_url: string;
		url: string;
		id: null;
	};
	groups: [];
	statistics_rulesets: {
		osu: {
			count_100: number;
			count_300: number;
			count_50: number;
			count_miss: number;
			level: {
				current: number;
				progress: number;
			};
			global_rank: number;
			global_rank_percent: number;
			global_rank_exp: null;
			pp: number;
			pp_exp: number;
			ranked_score: number;
			hit_accuracy: number;
			accuracy: number;
			play_count: number;
			play_time: number;
			total_score: number;
			total_hits: number;
			maximum_combo: number;
			replays_watched_by_others: number;
			is_ranked: boolean;
			grade_counts: {
				ss: number;
				ssh: number;
				s: number;
				sh: number;
				a: number;
			};
		};
		taiko: {
			count_100: number;
			count_300: number;
			count_50: number;
			count_miss: number;
			level: {
				current: number;
				progress: number;
			};
			global_rank: number;
			global_rank_percent: number;
			global_rank_exp: null;
			pp: number;
			pp_exp: number;
			ranked_score: number;
			hit_accuracy: number;
			accuracy: number;
			play_count: number;
			play_time: number;
			total_score: number;
			total_hits: number;
			maximum_combo: number;
			replays_watched_by_others: number;
			is_ranked: boolean;
			grade_counts: {
				ss: number;
				ssh: number;
				s: number;
				sh: number;
				a: number;
			};
		};
		fruits: {
			count_100: number;
			count_300: number;
			count_50: number;
			count_miss: number;
			level: {
				current: number;
				progress: number;
			};
			global_rank: number;
			global_rank_percent: number;
			global_rank_exp: null;
			pp: number;
			pp_exp: number;
			ranked_score: number;
			hit_accuracy: number;
			accuracy: number;
			play_count: number;
			play_time: number;
			total_score: number;
			total_hits: number;
			maximum_combo: number;
			replays_watched_by_others: number;
			is_ranked: boolean;
			grade_counts: {
				ss: number;
				ssh: number;
				s: number;
				sh: number;
				a: number;
			};
		};
		mania: {
			count_100: number;
			count_300: number;
			count_50: number;
			count_miss: number;
			level: {
				current: number;
				progress: number;
			};
			global_rank: number;
			global_rank_percent: number;
			global_rank_exp: null;
			pp: number;
			pp_exp: number;
			ranked_score: number;
			hit_accuracy: number;
			accuracy: number;
			play_count: number;
			play_time: number;
			total_score: number;
			total_hits: number;
			maximum_combo: number;
			replays_watched_by_others: number;
			is_ranked: boolean;
			grade_counts: {
				ss: number;
				ssh: number;
				s: number;
				sh: number;
				a: number;
			};
		};
	};
	team?: {
		flag_url: string;
		id: number;
		name: string;
		short_name: string;
	};
};

export type OsuUserExtended = {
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
	profile_colour: string;
	username: string;
	cover_url: string;
	discord: string;
	has_supported: boolean;
	interests: null;
	join_date: string;
	kudosu: {
		total: number;
		available: number;
	};
	location: null;
	max_blocks: number;
	max_friends: number;
	occupation: null;
	playmode: string;
	playstyle: string[];
	post_count: number;
	profile_hue: number;
	profile_order: string[];
	title: null;
	twitter: string;
	website: string;
	country: {
		code: string;
		name: string;
	};
	cover: {
		custom_url: string;
		url: string;
		id: null;
	};
	is_restricted: boolean;
	account_history: [];
	active_tournament_banner: null;
	badges: [
		{
			awarded_at: string;
			description: string;
			"image@2x_url": string;
			image_url: string;
			url: string;
		}[]?,
	];
	favourite_beatmapset_count: number;
	follower_count: number;
	graveyard_beatmapset_count: number;
	groups: [
		{
			id: number;
			identifier: string;
			name: string;
			short_name: string;
			description: string;
			colour: string;
		}[]?,
	];
	loved_beatmapset_count: number;
	monthly_playcounts: [
		{
			start_date: string;
			count: number;
		}[],
	];
	page: {
		html: string;
		raw: string;
	};
	pending_beatmapset_count: number;
	previous_usernames: string[];
	ranked_beatmapset_count: number;
	replays_watched_counts: [
		{
			start_date: string;
			count: number;
		}[],
	];
	scores_first_count: number;
	statistics: {
		level: {
			current: number;
			progress: number;
		};
		pp: number;
		global_rank: number;
		ranked_score: number;
		hit_accuracy: number;
		accuracy: number;
		play_count: number;
		play_time: number;
		total_score: number;
		total_hits: number;
		maximum_combo: number;
		replays_watched_by_others: number;
		is_ranked: boolean;
		grade_counts: {
			ss: number;
			ssh: number;
			s: number;
			sh: number;
			a: number;
		};
		rank: {
			global: number;
			country: number;
		};
	};
	support_level: number;
	user_achievements: {
		achieved_at: string;
		achievement_id: number;
	}[];
	rank_history: {
		mode: Gamemode;
		data: number[];
	};
};

export type OsuUsers = {
	users: OsuUser[];
};

export type OsuScore = {
	accuracy: number;
	best_id: number;
	created_at: string;
	id: number;
	max_combo: number;
	mode: Gamemode;
	mode_int: number;
	mods: Mod[];
	passed: boolean;
	perfect: boolean;
	pp: number;
	rank: string;
	replay: boolean;
	score: number;
	statistics: {
		count_100: number;
		count_300: number;
		count_50: number;
		count_geki: number | null;
		count_katu: number | null;
		count_miss: number;
	};
	type: string;
	user_id: number;
	current_user_attributes: {
		pin: null;
	};
	beatmap: {
		beatmapset_id: number;
		difficulty_rating: number;
		id: number;
		mode: Gamemode;
		status: string;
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
		deleted_at: null | string;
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
	beatmapset: {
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
		status: string;
		title: string;
		title_unicode: string;
		track_id: null;
		user_id: number;
		video: boolean;
	};
	user: {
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
		profile_colour: null | string;
		username: string;
	};
};

export type OsuBestScore = OsuScore & {
	weight: {
		percentage: number;
		pp: number;
	};
};
