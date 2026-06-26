import { Module } from "@nestjs/common";
import { TokenService } from "./token.service";
import { ApiService } from "./api.service";

@Module({
	imports: [],
	controllers: [],
	providers: [TokenService, ApiService],
	exports: [ApiService],
})
export class OsuModule {}
