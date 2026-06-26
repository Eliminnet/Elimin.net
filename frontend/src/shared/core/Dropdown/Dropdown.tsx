import "./Dropdown.css";

type DropdownProps<T> = {
	options: readonly T[];
	open: boolean;
	direction?: "up" | "down";
	className?: string;
	onClick: (value: string) => void;
};

const Dropdown = <T,>({
	options,
	open,
	direction = "down",
	className,
	onClick,
}: DropdownProps<T>) => {
	return (
		<div
			className={`dropdown-wrapper ${open ? "open" : ""}`}
			data-direction={direction}
		>
			{options.map((opt, i) => (
				<button
					className={["dropdown-button", className]
						.filter(Boolean)
						.join(" ")}
					key={String(opt)}
					tabIndex={i === 0 ? 0 : -1}
					onClick={() => onClick(String(opt))}
				>
					{String(opt)}
				</button>
			))}
		</div>
	);
};

export default Dropdown;
