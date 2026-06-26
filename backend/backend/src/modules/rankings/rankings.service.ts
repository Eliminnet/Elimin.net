import { RedisService } from "@/infra/redis/redis.service";
import { ExtraGamemode } from "@/osu.types";
import { Injectable } from "@nestjs/common";
import { UsersService } from "../users/users.service";

@Injectable()
export class RankingsService {
	constructor(
		private readonly redisService: RedisService,
		private readonly usersService: UsersService,
	) {}

	async getRankings(type: ExtraGamemode, page?: number) {
		const rankings = await this.redisService.getRankings(`leaderboard:${type}`, page);
		return rankings;
	}

	async getRank(type: ExtraGamemode, pp: number) {
		const rank = await this.redisService.getRankFromPP(`leaderboard:${type}`, pp);
		const user = await this.redisService.getUserFromRank(
			`leaderboard:${type}`,
			rank - 1,
		);
		const apiUser = await this.usersService.getUserCompact(
			user[0].value.split(":")[1],
		);
		return apiUser;
	}
}
