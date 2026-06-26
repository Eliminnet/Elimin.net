import { OsuUser, OsuUserExtended } from "@/modules/osu/api.types";
import { Score, User, UserCompact } from "../users.types";
import { Gamemode, GAMEMODES } from "@/osu.types";
import { calcStdev } from "@/shared/utils/calcStdev";
import { calcTotal } from "@/shared/utils/calcTotal";

export function osuUserToUser(
	osuUser: OsuUser,
	osuUserExtended: OsuUserExtended,
	osuScores: undefined,
	sppRank: number,
	tppRank: number,
): UserCompact;
export function osuUserToUser(
	osuUser: OsuUser,
	osuUserExtended: OsuUserExtended,
	osuScores: { bests: Score[]; recent: Score[] },
	sppRank: number,
	tppRank: number,
): User;
export function osuUserToUser(
	osuUser: OsuUser,
	osuUserExtended: OsuUserExtended,
	osuScores: undefined | { bests: Score[]; recent: Score[] },
	sppRank: number,
	tppRank: number,
): User | UserCompact {
	const hasScores = osuScores !== undefined;

	let user: Partial<User> = {
		id: osuUser.id,
		details: {
			username: osuUser.username,
			replays: GAMEMODES.reduce((sum, gamemode) => {
				return (
					sum +
					(osuUser.statistics_rulesets[gamemode]?.replays_watched_by_others ??
						0)
				);
			}, 0),
			followers: osuUserExtended.follower_count,
			cover: osuUserExtended.cover_url,
			country: osuUser.country_code,
		},
		ranks: {
			...(Object.fromEntries(
				GAMEMODES.map((mode) => [
					mode,
					{
						pp: osuUser.statistics_rulesets[mode].pp,
						rank: osuUser.statistics_rulesets[mode].global_rank,
					},
				]),
			) as Record<Gamemode, { pp: number; rank: number | null }>),
			spp: {
				pp: calcStdev(
					GAMEMODES.map((mode) => osuUser.statistics_rulesets[mode].pp),
				),
				rank: sppRank,
			},
			tpp: {
				pp: calcTotal(
					GAMEMODES.map((mode) => osuUser.statistics_rulesets[mode].pp),
				),
				rank: tppRank,
			},
		},
		medals: osuUserExtended.user_achievements.map((medal) => ({
			id: medal.achievement_id,
			date: Date.parse(medal.achieved_at),
		})),
		team: osuUser.team
			? {
					id: osuUser.team.id,
					flag: osuUser.team.flag_url,
					name: osuUser.team.name,
					acronym: osuUser.team.short_name,
				}
			: null,
	};

	if (hasScores) {
		user.scores = osuScores;
		return user as User;
	}
	return user as UserCompact;
}
