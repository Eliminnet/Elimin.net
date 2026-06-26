import { Link } from "@tanstack/react-router";

import "./Hero.css";
import { useState } from "react";
import { COMBINED_GAMEMODES, GAMEMODES, type CombinedGamemode } from "@/types";
import { Dropdown } from "@/shared";
import type { User } from "@/utility/queries/types";
import { Overlay } from "@/shared/common/Overlay";
import { BarChart, DoughnutChart } from "@/shared/graphs";

type HeroProps = {
	user: User;
};

const Hero = ({ user }: HeroProps) => {
	const [mode, setMode] = useState<CombinedGamemode>("spp");
	const [open, setOpen] = useState<boolean>(false);

	return (
		<section className="hero card">
			<div className="banner-wrapper">
				<img className="banner" src={user.details.cover} />
			</div>
			<div className="icons-wrapper">
				<Link
					to={`https://osekai.net/profiles/?user=${user.id}`}
					target="_blank"
					rel="noopener noreferrer"
					className="icon-wrapper"
				>
					<img className="icon" src="/osekai-icon.svg" />
				</Link>
				<Link
					to={`https://osu.ppy.sh/users/${user.id}`}
					target="_blank"
					rel="noopener noreferrer"
					className="icon-wrapper"
				>
					<img className="icon" src="/osu-icon.png" />
				</Link>
			</div>
			<div className="graph-wrapper">
				<div className="pp-graph-wrapper">
					{/* <BarChart
						data={{
							labels: ["osu", "taiko", "fruits", "mania"],
							datasets: [
								{
									data: [
										user.ranks.osu.pp,
										user.ranks.taiko.pp,
										user.ranks.fruits.pp,
										user.ranks.mania.pp,
									],
									backgroundColor: [
										"hsl(333, 100%, 70%)",
										"hsl(120, 50%, 60%)",
										"hsl(200, 100%, 70%)",
										"hsl(267, 100%, 70%)",
									],
									maxBarThickness: 40,
									minBarLength: 10,
									borderRadius: 10,
								},
							],
						}}
					/> */}
					<DoughnutChart
						data={{
							labels: ["osu", "taiko", "fruits", "mania"],
							datasets: [
								{
									data: [
										user.ranks.osu.pp,
										user.ranks.taiko.pp,
										user.ranks.fruits.pp,
										user.ranks.mania.pp,
									],
									backgroundColor: [
										"hsl(333, 100%, 70%)",
										"hsl(120, 50%, 60%)",
										"hsl(200, 100%, 60%)",
										"hsl(267, 100%, 70%)",
									],
									borderRadius: 0,
								},
							],
						}}
					/>
				</div>
			</div>
			<div className="avatar-wrapper">
				<img className="avatar" src={`https://a.ppy.sh/${user.id}`} />
			</div>
			<div className="user-wrapper">
				<div className="rank-wrapper" onClick={() => setOpen(true)}>
					<img src={`/mode-icons/${mode}.webp`} className="mode-icon" />
					<span>#{(user.ranks[mode].rank as number).toLocaleString()}</span>
					<Dropdown
						open={open}
						options={COMBINED_GAMEMODES}
						direction="up"
						onClick={(value) => {
							setMode(value as CombinedGamemode);
							setOpen(false);
						}}
					/>
				</div>
				<div className="username">{user.details.username}</div>
				<Link to={`/`} className="flag-wrapper">
					<img
						src={`/flags/${user.details.country.toLowerCase()}.svg`}
						className="flag"
					/>
				</Link>
			</div>
			<div className="team-wrapper">
				{user.team && (
					<Link
						to={`https://osu.ppy.sh/teams/${user.team.id}`}
						target="_blank"
						rel="noopener noreferrer"
						className="team-wrapper-link"
					>
						<img src={user.team?.flag} className="team-flag" />
						<h2 className="team-name">[{user.team.acronym}]</h2>
					</Link>
				)}
			</div>
			{/* <div className="stats-wrapper">
				<div></div>
			</div> */}
		</section>
	);
};

export default Hero;
