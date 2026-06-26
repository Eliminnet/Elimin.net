import { Backdrop } from "@/shared";
import ReactDom from "react-dom";

import "./SideDrawer.css";

type SideDrawerProps = {
	open: boolean;
	title?: string;
	side?: "top" | "right" | "bottom" | "left";
	children: React.ReactNode;
	onClose: () => void;
};

const SideDrawer = ({
	open,
	title,
	side = "right",
	children,
	onClose,
}: SideDrawerProps) => {
	return ReactDom.createPortal(
		<Backdrop open={open} onClose={onClose}>
			<div
				className={`drawer-content ${open ? "open" : ""}`}
				onClick={(e) => e.stopPropagation()}
				data-side={side}
			>
				{title && <div className="drawer-header">{title}</div>}
				<div className="drawer-body">
					<button className="close-button" onClick={onClose}>
						✕
					</button>
					{children}
				</div>
			</div>
		</Backdrop>,
		document.getElementById("drawer-root")!,
	);
};

export default SideDrawer;
