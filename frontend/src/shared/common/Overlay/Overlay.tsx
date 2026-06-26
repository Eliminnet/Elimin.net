import type { CSSProperties } from "react";
import "./Overlay.css";

type OverlayProps = {
	dim?: number;
	blur?: number;
};

const Overlay = ({ dim, blur }: OverlayProps) => {
	const style: CSSProperties = {};

	style.backgroundColor = `hsla(0, 0%, 0%, ${dim ?? 0.2})`;
	if (blur) {
		style.backdropFilter = `blur(${blur}px)`;
	}

	return <div className="overlay" style={style} />;
};

export default Overlay;
