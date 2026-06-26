import { ExtraGamemode } from "../types";
import { Rankings } from "./types";

export async function getRankings(type: ExtraGamemode, page: number = 1) {
	const data = await fetch(`http://localhost:3000/rankings/${type}?page=${page}`).then(
		(data) => data.json(),
	);
	return data.data as Rankings;
}
