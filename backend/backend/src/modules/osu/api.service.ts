import { Injectable } from "@nestjs/common";
import { TokenService } from "./token.service";
import { AccessToken } from "./token.types";
import { Client } from "undici";

@Injectable()
export class ApiService {
	private client: Client;

	constructor(private readonly tokenService: TokenService) {
		this.client = new Client("https://osu.ppy.sh", {
			pipelining: 1,
			keepAliveTimeout: 1000,
		});
	}

	private buildBody(params: Record<string, string | string[]>): string {
		const body = new URLSearchParams();
		Object.entries(params).forEach(([key, val]) => {
			if (Array.isArray(val)) val.forEach((v) => body.append(key, v));
			else body.append(key, val);
		});

		return body.toString();
	}

	async get<T>(
		endpoint: string,
		options?: {
			params?: Record<string, string | string[]>;
			token?: AccessToken;
		},
	): Promise<T> {
		endpoint = endpoint.replace(/^\/+|\/+$/g, "");
		console.log(endpoint);

		const url = new URL(`/api/v2/${endpoint}`, "https://osu.ppy.sh");
		if (options?.params) {
			url.search = this.buildBody(options.params);
		}

		const token = options?.token ?? (await this.tokenService.getToken());

		const { statusCode, body } = await this.client.request({
			path: url.pathname + url.search,
			method: "GET",
			headers: {
				Authorization: `Bearer ${token}`,
				"Content-Type": "application/json",
			},
		});

		if (statusCode < 200 || statusCode >= 300) {
			const message = await body.text();
			throw new Error(`(${statusCode}) Request failed: ${message}`);
		}

		return (await body.json()) as T;
	}
}
