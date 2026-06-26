import { User } from "./types";

export async function getUser(user: string | number) {
	const data = await fetch(`http://localhost:3000/users/${user}/compact`).then((data) =>
		data.json(),
	);
	return data.data as User;
}
