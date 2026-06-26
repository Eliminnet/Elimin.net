import { Module } from "@nestjs/common";
import { RankingsController } from "./rankings.controller";
import { RedisModule } from "@/infra/redis/redis.module";
import { RankingsService } from "./rankings.service";
import { UsersModule } from "../users";

@Module({
	imports: [RedisModule, UsersModule],
	controllers: [RankingsController],
	providers: [RankingsService],
	exports: [],
})
export class RankingsModule {}
