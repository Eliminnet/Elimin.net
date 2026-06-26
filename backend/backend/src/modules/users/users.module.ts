import { Module } from "@nestjs/common";
import { UsersController } from "./users.controller";
import { UsersService } from "./users.service";
import { OsuModule } from "../osu/osu.module";
import { RedisModule } from "@/infra/redis/redis.module";
import { CacheModule } from "@/infra/cache/cache.module";

@Module({
	imports: [OsuModule, RedisModule, CacheModule],
	controllers: [UsersController],
	providers: [UsersService],
	exports: [UsersService],
})
export class UsersModule {}
