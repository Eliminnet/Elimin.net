import { Bests, Hero, Recent, Details, Medals } from "./components";
import { userQuery } from "@/utility/queries/getUserQuery";

import "./Profile.css";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";

const Profile = () => {
	const { userId } = useParams();

	const { data, error, isLoading } = useQuery(userQuery(Number(userId)));

	if (isLoading) return <h1>Loading</h1>;
	if (!data || error) {
		console.log(data);
		console.log(error);

		return <h1>{error?.message || "Failed to fetch"}</h1>;
	}

	console.log(data);

	return (
		<>
			<Hero user={data} />
			<Details />
			<Recent scores={data.scores.recent} />
			<Bests scores={data.scores.bests} />
			<Medals medals={data.medals} />
		</>
	);
};

export default Profile;
