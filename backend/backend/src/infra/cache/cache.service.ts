import { User } from "@/modules/users/users.types";
import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";

type CacheEntry = {
	value: User;
	expiresAt: number;
};

@Injectable()
export class CacheService implements OnModuleInit, OnModuleDestroy {
	private cache = new Map<number, CacheEntry>();
	private cleanupInterval: NodeJS.Timeout | null = null;

	onModuleInit() {
		this.cleanupInterval = setInterval(() => {
			const now = Date.now();

			for (const [key, val] of this.cache.entries()) {
				if (val.expiresAt < now) {
					this.cache.delete(key);
				}
			}
		}, 60000);
	}

	onModuleDestroy() {
		if (this.cleanupInterval) {
			clearInterval(this.cleanupInterval);
		}
	}

	set(key: number, value: User, ttlMs = 5 * 60 * 1000) {
		this.cache.set(key, { value, expiresAt: Date.now() + ttlMs });
	}

	get(key: number) {
		const entry = this.cache.get(key);
		if (!entry) return null;

		console.log((Date.now() - entry.expiresAt) / 1000);

		if (Date.now() > entry.expiresAt) {
			this.cache.delete(key);
		}
		return entry.value;
	}
}
