import { Injectable } from "@nestjs/common";
import { RedisKey, RedisMember } from "./redis.types";
import { RedisClientService } from "./redis-client.service";

@Injectable()
export class RedisService {
	constructor(private readonly redisService: RedisClientService) {}

	async upsertAndRetrieveRank(
		key: RedisKey<"leaderboard">,
		member: RedisMember<"leaderboard">,
		score: number,
	) {
		const [, rank] = await this.redisService
			.multi()
			.zAdd(key, { value: member, score })
			.zRevRank(key, member)
			.exec();

		return rank as number | null;
	}

	async getRankFromPP(key: RedisKey<"leaderboard">, score: number) {
		const rank = await this.redisService.zCount(key, score);
		return rank + 1;
	}

	async getUserFromRank(key: RedisKey<"leaderboard">, rank: number) {
		const user = await this.redisService.zRevRange(key, rank, rank);
		return user;
	}

	async getRankings(key: RedisKey<"leaderboard">, page?: number) {
		const max = 50 * (page ?? 1);
		const rankings = await this.redisService.zRevRange(key, max - 50, max - 1);
		return rankings;
	}
}
