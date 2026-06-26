type RedisSchema = {
	leaderboard: {
		sets: "spp" | "tpp";
		members: "user";
	};
};

export type RedisNamespace = keyof RedisSchema;

export type RedisKey<N extends RedisNamespace = RedisNamespace> =
	`${N}:${RedisSchema[N]["sets"]}`;

export type RedisMember<N extends RedisNamespace> =
	`${RedisSchema[N]["members"]}:${string}`;
