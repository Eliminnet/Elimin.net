import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { UsersModule } from "@/modules/users";
import { RedisModule } from "./infra/redis/redis.module";
import { CacheModule } from "./infra/cache/cache.module";
import { RankingsModule } from "./modules/rankings/rankings.module";
import { TestModule } from "./modules/test/test.module";

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
		}),
		UsersModule,
		RedisModule,
		CacheModule,
		RankingsModule,
		TestModule,
	],
	controllers: [],
	providers: [],
})
export class AppModule {}
