import { ExtraGamemode } from "../types";
import { UserCompact } from "./types";

export async function getRank(type: ExtraGamemode, pp: number) {
	const data = await fetch(
		`http://localhost:3000/rankings/rank?type=${type}&pp=${pp}`,
	).then((data) => data.json());
	return data.data as UserCompact;
}
