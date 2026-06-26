import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { AccessToken, OsuToken, Token } from "./token.types";
import { Client } from "undici";

@Injectable()
export class TokenService {
	private client: Client;
	private accessToken: Token | undefined;

	constructor() {
		this.client = new Client("https://osu.ppy.sh", {
			pipelining: 1,
			keepAliveTimeout: 1000,
		});
	}

	private async updateToken(): Promise<void> {
		const { statusCode, body } = await this.client.request({
			path: "/oauth/token",
			method: "POST",
			body: JSON.stringify({
				client_id: process.env.OSU_ID,
				client_secret: process.env.OSU_SECRET,
				grant_type: "client_credentials",
				scope: "public",
			}),
			headers: { Accept: "application/json", "Content-Type": "application/json" },
		});

		if (statusCode !== 200) {
			throw new InternalServerErrorException("Failed to update API token");
		}

		const token = (await body.json()) as OsuToken;
		if (!token) {
			throw new InternalServerErrorException("Failed to update API token");
		}

		this.accessToken = {
			accessToken: token.access_token as AccessToken,
			expires: Date.now() + token.expires_in * 1000 - 5 * 60 * 1000, // 5 minute buffer
		};
	}

	async getToken(): Promise<string> {
		if (!this.accessToken || Date.now() >= this.accessToken.expires) {
			await this.updateToken();
		}

		return this.accessToken!.accessToken;
	}
}
