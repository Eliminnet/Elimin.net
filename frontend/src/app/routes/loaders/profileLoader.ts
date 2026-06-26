import { queryClient } from "@/main";
import { userQuery } from "@/utility/queries/getUserQuery";
import type { LoaderFunctionArgs } from "react-router-dom";

export function profileLoader({ params }: LoaderFunctionArgs) {
	const userId = Number(params.userId);
	if (!userId) throw new Error("Missing userId in profileLoader");

	const isValid = Number.isSafeInteger(userId) && userId >= 0;
	if (!isValid) throw new Error("Not a valid user");

	return queryClient.ensureQueryData(userQuery(userId));

	// run api calls
	// give data to <Profile> unless user doesnt exist
}
