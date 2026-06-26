import { useState } from "react";
import { SideDrawerContext } from "./SideDrawerContext";
import SideDrawer from "./SideDrawer";

type SideDrawerProviderProps = {
	children: React.ReactNode;
};

type SideDrawerProps = {
	open: boolean;
	content: React.ReactNode;
	title?: string;
	side?: "top" | "right" | "bottom" | "left";
};

export const SideDrawerProvider = ({ children }: SideDrawerProviderProps) => {
	const [drawer, setDrawer] = useState<SideDrawerProps>({
		open: false,
		side: "right",
		content: null,
	});

	const openDrawer = (
		content: React.ReactNode,
		title?: string,
		side?: "top" | "right" | "bottom" | "left",
	) => {
		setDrawer({
			open: true,
			content,
			title,
			side,
		});
	};

	const closeDrawer = () => {
		setDrawer((drawer) => ({ ...drawer, open: false }));
	};

	return (
		<SideDrawerContext.Provider value={{ openDrawer, closeDrawer }}>
			{children}

			<SideDrawer
				open={drawer.open}
				side={drawer.side}
				title={drawer.title}
				onClose={closeDrawer}
			>
				{drawer.content}
			</SideDrawer>
		</SideDrawerContext.Provider>
	);
};
