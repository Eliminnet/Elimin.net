import { Controller, Get } from "@nestjs/common";
import { TestService } from "./test.service";

@Controller("test")
export class TestController {
	constructor(private readonly testService: TestService) {}

	@Get("123")
	async getRankings() {
		return await this.testService.test();
	}
}
