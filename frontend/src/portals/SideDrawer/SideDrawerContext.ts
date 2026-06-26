import { createContext } from "react";

type SideDrawerContextType = {
	openDrawer: (
		content: React.ReactNode,
		title?: string,
		side?: "top" | "right" | "bottom" | "left",
	) => void;
	closeDrawer: () => void;
};

export const SideDrawerContext = createContext<SideDrawerContextType | null>(
	null,
);
