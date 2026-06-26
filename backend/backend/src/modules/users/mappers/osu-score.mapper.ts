import { OsuBestScore, OsuScore } from "@/modules/osu/api.types";
import { Score } from "../users.types";

export function osuScoreToScore(osuScore: OsuScore | OsuBestScore): Score {
	return {
		id: osuScore.id,
		mode: osuScore.mode,
		meta: {
			id: osuScore.beatmap.id,
			title: osuScore.beatmapset.title,
			version: osuScore.beatmap.version,
			status: osuScore.beatmapset.status,
			covers: { card: osuScore.beatmapset.covers["list@2x"] },
		},
		details: {
			date: Date.parse(osuScore.created_at),
			statistics: {
				c320: osuScore.statistics.count_geki,
				c300: osuScore.statistics.count_300,
				c200: osuScore.statistics.count_katu,
				c100: osuScore.statistics.count_100,
				c50: osuScore.statistics.count_50,
				cMiss: osuScore.statistics.count_miss,
			},
			mods: osuScore.mods,
			pp: osuScore.pp ?? undefined,
		},
	};
}
