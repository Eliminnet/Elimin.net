import { useState, useMemo } from "react";
import { formatDistanceToNow } from "date-fns";

import { MEDALS } from "@/medals";

import "./Medals.css";
import type { User } from "@/utility/queries/types";

type MedalsProps = {
	medals: User["medals"];
};

const Medals = ({ medals }: MedalsProps) => {
	const [selected, setSelected] = useState<number | null>(null);

	const filteredMedal = useMemo(() => {
		return medals && medals.find(({ id }) => id === selected);
	}, [selected]);

	return (
		<section>
			<h2 className="card-header">Medals</h2>
			<div className="medals">
				<div className="card medals-achieved">
					{Object.keys(MEDALS).map((id) => (
						<div
							className="medal"
							key={id}
							onClick={() => setSelected(Number(id))}
						>
							<img
								className="medal-image"
								src={`/medals/${id}.png`}
							/>
						</div>
					))}
				</div>
				<div className="card medals-details">
					{(() => {
						if (selected === null)
							return <h3>Click a medal to get started!</h3>;

						const medalName = MEDALS[selected].name;
						if (!medalName) {
							return <h3>This medal does not exist!</h3>;
						}

						const medalDescription = MEDALS[selected].description;
						return (
							<>
								<div className="medals-details-header">
									<img
										className="medal-active"
										src={`/medals/${selected}.png`}
									/>
									<h3>{medalName}</h3>
									<p className="quote">{medalDescription}</p>
								</div>
								<div className="medals-details-footer">
									{filteredMedal && (
										<p
											title={String(
												new Date(filteredMedal.date),
											)}
											style={{
												textDecoration:
													"dotted underline",
												cursor: "help",
											}}
										>
											Achieved{" "}
											{formatDistanceToNow(
												new Date(filteredMedal.date),
											)}{" "}
											ago
										</p>
									)}
								</div>
							</>
						);
					})()}
				</div>
			</div>
		</section>
	);
};

export default Medals;
