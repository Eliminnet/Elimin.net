import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { createClient, RedisClientType } from "redis";
import { RedisKey, RedisMember, RedisNamespace } from "./redis.types";

@Injectable()
export class RedisClientService implements OnModuleInit, OnModuleDestroy {
	private client!: RedisClientType;

	async onModuleInit() {
		this.client = createClient({
			url: process.env.REDIS_URL,
		});

		this.client.on("error", (err) => {
			console.error("Redis error:", err);
		});

		await this.client.connect();
	}

	async onModuleDestroy() {
		await this.client.quit();
	}

	zAdd<K extends RedisNamespace>(
		key: RedisKey<K>,
		member: RedisMember<K>,
		score: number,
	) {
		return this.client.zAdd(key, { value: member, score });
	}

	zRevRank<K extends RedisNamespace>(key: RedisKey<K>, member: RedisMember<K>) {
		return this.client.zRevRank(key, member);
	}

	zRevRange<K extends RedisNamespace>(key: RedisKey<K>, min: number, max: number) {
		return this.client.zRangeWithScores(key, min, max, {
			REV: true,
		});
	}

	zRangeWithScores<K extends RedisNamespace>(
		key: RedisKey<K>,
		start: number = 0,
		end: number = 49,
	) {
		return this.client.zRangeWithScores(key, start, end);
	}

	zCount<K extends RedisNamespace>(key: RedisKey<K>, score: number) {
		return this.client.zCount(key, `(${score}`, "+inf");
	}

	multi() {
		return this.client.multi() as any;
	}
}
