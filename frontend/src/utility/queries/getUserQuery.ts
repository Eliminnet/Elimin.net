import { API_URL } from "../url";
import type { User } from "./types";

export const userQuery = (id: number) => ({
	queryKey: ["user", id],
	queryFn: async (): Promise<User> => {
		const res = await fetch(`${API_URL}/users/${id}`, {
			credentials: "include",
		});

		const data = await res.json();
		return data.data;
	},
	staleTime: 1000 * 60 * 5,
});
