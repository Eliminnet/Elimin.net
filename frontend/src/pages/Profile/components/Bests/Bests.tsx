import "./Bests.css";
import type { User } from "@/utility/queries/types";

type BestsProps = {
	scores: User["scores"]["bests"];
};

const Best = ({ scores }: BestsProps) => {
	return (
		<section>
			<h2 className="card-header">Best Plays</h2>
			<div className="card bests"></div>
		</section>
	);
};

export default Best;
