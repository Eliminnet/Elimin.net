import { createContext } from "react";

type ModalContextType = {
	openModal: (content: React.ReactNode, title?: string) => void;
	closeModal: () => void;
};

export const ModalContext = createContext<ModalContextType | null>(null);
