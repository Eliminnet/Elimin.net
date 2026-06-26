import "./Recent.css";
import UserScore from "@/shared/common/Score/Score";
import type { User } from "@/utility/queries/types";

type RecentProps = {
	scores: User["scores"]["recent"];
};

const Recent = ({ scores }: RecentProps) => {
	if (scores.length === 0) {
		return (
			<section>
				<h2 className="card-header">Recent Plays</h2>
				<div
					className="recents card"
					style={{
						textAlign: "center",
						justifyContent: "center",
						alignItems: "center",
					}}
					tabIndex={-1}
				>
					No scores set recently! 😔
				</div>
			</section>
		);
	}

	return (
		<section>
			<h2 className="card-header">
				Recent Plays{scores.length > 0 && ` (${scores.length})`}
			</h2>
			<div className="recents" tabIndex={-1}>
				{scores
					.sort((a, b) => b.details.date - a.details.date)
					.map((score) => (
						<UserScore key={score.id} score={score} card />
					))}
			</div>
		</section>
	);
};

export default Recent;
