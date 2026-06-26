import { Module } from "@nestjs/common";
import { RedisClientService } from "./redis-client.service";
import { RedisService } from "./redis.service";

@Module({
	imports: [],
	controllers: [],
	providers: [RedisService, RedisClientService],
	exports: [RedisService],
})
export class RedisModule {}
