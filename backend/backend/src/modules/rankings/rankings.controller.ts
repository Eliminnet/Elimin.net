import type { ExtraGamemode } from "@/osu.types";
import { ToFloatPipe } from "@/shared/pipes/toFloat.pipe";
import { Controller, Get, Param, Query } from "@nestjs/common";
import { RankingsService } from "./rankings.service";

@Controller("rankings")
export class RankingsController {
	constructor(private readonly rankingsService: RankingsService) {}

	@Get("/:type")
	async getRankings(@Param("type") type: ExtraGamemode, @Query("page") page?: number) {
		const rankings = await this.rankingsService.getRankings(type, page);
		return rankings;
	}

	@Get("/rank")
	async getRank(
		@Query("type") type: ExtraGamemode,
		@Query("pp", ToFloatPipe) pp: number,
	) {
		const user = await this.rankingsService.getRank(type, pp);
		return user;
	}
}
