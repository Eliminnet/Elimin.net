import { useContext } from "react";
import { SideDrawerContext } from "./SideDrawerContext";

export const useSideDrawer = () => {
	const ctx = useContext(SideDrawerContext);
	if (!ctx)
		throw new Error("useSideDrawer must be used in SideDrawerProvider");
	return ctx;
};
