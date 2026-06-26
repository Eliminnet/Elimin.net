import { useState } from "react";
import { ModalContext } from "./ModalContext";
import Modal from "./Modal";

type ModalProviderProps = {
	children: React.ReactNode;
};

type ModalProps = {
	open: boolean;
	content: React.ReactNode;
	title?: string;
};

export const ModalProvider = ({ children }: ModalProviderProps) => {
	const [modal, setModal] = useState<ModalProps>({
		open: false,
		content: null,
	});

	const openModal = (content: React.ReactNode, title?: string) => {
		setModal({ open: true, content, title });
	};

	const closeModal = () => {
		setModal((modal) => ({ ...modal, open: false }));
	};

	return (
		<ModalContext.Provider value={{ openModal, closeModal }}>
			{children}

			<Modal open={modal.open} title={modal.title} onClose={closeModal}>
				{modal.content}
			</Modal>
		</ModalContext.Provider>
	);
};
