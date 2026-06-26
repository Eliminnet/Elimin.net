import { Navbar, Page, Sidebar } from "@/shared";
import { Footer } from "@/shared/core/Footer";
import { Outlet } from "react-router-dom";

type AppLayoutProps = {
	children?: React.ReactNode;
};

const AppLayout = ({ children }: AppLayoutProps) => {
	return (
		<div className="app-layout">
			<Navbar />
			<Sidebar />
			<div className="content" tabIndex={-1}>
				<main>
					<Page glow>{children ?? <Outlet />}</Page>
				</main>
				<Footer />
			</div>
		</div>
	);
};

export default AppLayout;
