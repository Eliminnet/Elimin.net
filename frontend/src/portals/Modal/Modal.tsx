import ReactDom from "react-dom";

import "./Modal.css";
import { Backdrop } from "@/shared";

export type ModalProps = {
	open: boolean;
	title?: string;
	children: React.ReactNode;
	onClose: () => void;
};

const Modal = ({ open, title, children, onClose }: ModalProps) => {
	return ReactDom.createPortal(
		<Backdrop open={open} onClose={onClose}>
			<div className="modal-content" onClick={(e) => e.stopPropagation()}>
				{title && <div className="modal-header">{title}</div>}
				<div className="modal-body">{children}</div>
			</div>
		</Backdrop>,
		document.getElementById("modal-root")!,
	);
};

export default Modal;
