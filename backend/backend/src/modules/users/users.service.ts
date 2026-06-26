import { Injectable, NotFoundException } from "@nestjs/common";
import { Score, User, UserCompact, UserScores } from "./users.types";
import { ApiService } from "@/modules/osu/api.service";
import {
	OsuBestScore,
	OsuScore,
	OsuUser,
	OsuUserExtended,
	OsuUsers,
} from "@/modules/osu/api.types";
import { osuUserToUser } from "./mappers/osu-user.mapper";
import { GAMEMODES } from "@/osu.types";
import { osuScoreToScore } from "./mappers/osu-score.mapper";
import { RedisService } from "@/infra/redis/redis.service";
import { calcStdev } from "@/shared/utils/calcStdev";
import { calcTotal } from "@/shared/utils/calcTotal";
import { CacheService } from "@/infra/cache/cache.service";

@Injectable()
export class UsersService {
	constructor(
		private readonly apiService: ApiService,
		private readonly redisService: RedisService,
		private readonly cacheService: CacheService,
	) {}

	private async apiUsers(ids: number[]): Promise<OsuUser[]> {
		const user: OsuUser[] | undefined = (
			await this.apiService.get<OsuUsers>("/users", {
				params: {
					"ids[]": ids.map((id) => id.toString()),
					include_variant_statistics: "true",
				},
			})
		).users;

		if (!user) {
			throw new NotFoundException("User not found");
		}
		return user;
	}

	private async apiUserExtended(
		user: string,
		username: boolean = false,
	): Promise<OsuUserExtended> {
		return this.apiService.get<OsuUserExtended>(
			`/users/${username ? "@" : ""}${user}/`,
		);
	}

	private async apiScores(id: number): Promise<UserScores> {
		const userScores: UserScores = { bests: [], recent: [] };
		for (const mode of GAMEMODES) {
			const bests = await this.apiService.get<OsuBestScore[]>(
				`/users/${id}/scores/best`,
				{ params: { mode: mode, limit: "100" } },
			);
			const recent = await this.apiService.get<OsuScore[]>(
				`/users/${id}/scores/recent`,
				{ params: { mode: mode, limit: "100" } },
			);

			userScores.bests = [...userScores.bests, ...bests.map(osuScoreToScore)];
			userScores.recent = [...userScores.recent, ...recent.map(osuScoreToScore)];
		}

		return userScores;
	}

	private async getRanks(id: number, ppValues: number[]) {
		const [sppRank, tppRank] = await Promise.all([
			this.redisService.upsertAndRetrieveRank(
				"leaderboard:spp",
				`user:${id}`,
				calcStdev(ppValues),
			),
			this.redisService.upsertAndRetrieveRank(
				"leaderboard:tpp",
				`user:${id}`,
				calcTotal(ppValues),
			),
		]);

		if (sppRank === null || tppRank === null) {
			throw new Error(`Rank cannot be null: spp: ${sppRank} | tpp: ${tppRank}`);
		}

		return { sppRank: sppRank + 1, tppRank: tppRank + 1 };
	}

	async getUser(user: string): Promise<User> {
		const cached = this.cacheService.get(Number(user));
		if (cached) return cached;

		const userCompact = await this.getUserCompact(user);
		const userScores = await this.getScores(userCompact.id);
		const userMapped: User = { ...userCompact, scores: userScores };

		this.cacheService.set(userCompact.id, userMapped);
		return userMapped;
	}

	async getUserCompact(user: string): Promise<UserCompact> {
		const cached = this.cacheService.get(Number(user));
		if (cached) {
			const { scores, ...userCompact } = cached;
			return userCompact;
		}

		const isId = /^\d+$/.test(user);

		const osuUserExtended = await this.apiUserExtended(user, !isId);
		const osuUser = (await this.apiUsers([osuUserExtended.id]))[0];

		const ppValues = GAMEMODES.map((mode) => osuUser.statistics_rulesets[mode].pp);
		const { sppRank, tppRank } = await this.getRanks(osuUserExtended.id, ppValues);

		return osuUserToUser(osuUser, osuUserExtended, undefined, sppRank, tppRank);
	}

	async getScores(id: number) {
		return this.apiScores(id);
	}

	async getSelf() {}
}
