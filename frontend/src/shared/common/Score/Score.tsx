import "./Score.css";
import { Link } from "@tanstack/react-router";
import { formatDistanceToNow } from "date-fns";
import { Overlay } from "../Overlay";
import { DoughnutChart } from "@/shared/graphs";
import type { Score } from "@/utility/queries/types";

const statusImages = {
	graveyard: "pending",
	approved: "qualified",
	pending: "pending",
	ranked: "ranked",
	loved: "loved",
	wip: "pending",
	qualified: "qualified",
};

type ScoreProps = {
	score: Score;
	card?: boolean;
};

const UserScore = ({ score, card }: ScoreProps) => {
	if (card) return <UserScoreCard score={score} />;

	return <UserScoreListItem score={score} />;
};

const UserScoreCard = ({ score }: ScoreProps) => {
	return (
		<Link
			to={`/scores/${score.id}`}
			key={score.id}
			className="score card"
			draggable={false}
		>
			<img className="score-cover" src={score.meta.covers.card} />
			<Overlay />
			<div className="score-details" inert>
				<Overlay dim={0.6} />
				<div className="score-header">
					<img className="score-mode" src={`/mode-icons/${score.mode}.webp`} />
					<img
						className="score-status"
						src={`/status-icons/${statusImages[score.meta.status as keyof typeof statusImages]}.png`}
					/>
					<div className="score-pp">
						{score.details.pp ? score.details.pp.toFixed(1) + "pp" : "-"}
					</div>
				</div>
				<div className="score-meta">
					<h3 className="score-title">{score.meta.title}</h3>
					<h4 className="score-version">[{score.meta.version}]</h4>
					<p style={{ fontSize: "7pt" }}>
						{formatDistanceToNow(new Date(score.details.date), {
							includeSeconds: true,
						})}{" "}
						ago
					</p>
				</div>
				<div className="score-graphs">
					<div className="score-graph">
						<DoughnutChart
							data={{
								datasets: [
									{
										data: [
											score.details.statistics.c320,
											score.details.statistics.c300,
											score.details.statistics.c200,
											score.details.statistics.c100,
											score.details.statistics.c50,
											score.details.statistics.cMiss,
										],
										backgroundColor: [
											"hsl(300, 100%, 50%)",
											"hsl(194, 76%, 54%)",
											"hsl(156, 100%, 50%)",
											"hsl(48, 89%, 60%)",
											"hsl(39, 100%, 50%)",
											"hsl(0, 100%, 71%)",
										],
										borderRadius: 0,
									},
								],
							}}
						/>
					</div>
				</div>
			</div>
		</Link>
	);
};

const UserScoreListItem = ({ score }: ScoreProps) => {
	return <Link to={`/scores/${score.id}`} key={score.id} className="score"></Link>;
};

export default UserScore;
