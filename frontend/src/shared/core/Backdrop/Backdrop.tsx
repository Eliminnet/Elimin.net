import "./Backdrop.css";

type BackdropProps = {
	open: boolean;
	children: React.ReactNode;
	onClose: () => void;
};

const Backdrop = ({ open, children, onClose }: BackdropProps) => {
	return (
		<div className={`backdrop ${open ? "open" : ""}`} onClick={onClose}>
			{children}
		</div>
	);
};

export default Backdrop;
