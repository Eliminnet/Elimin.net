import { Controller, Get, Param } from "@nestjs/common";
import { UsersService } from "./users.service";

@Controller("users")
export class UsersController {
	constructor(private readonly usersService: UsersService) {}

	@Get("/:user")
	async getUser(@Param("user") user: string) {
		const data = await this.usersService.getUser(user);
		return data;
	}

	@Get("/:user/compact")
	async getUserCompact(@Param("user") user: string) {
		const data = await this.usersService.getUserCompact(user);
		return data;
	}

	@Get("/self")
	async getSelf() {}
}
