import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ModalProvider } from "./portals/Modal/ModalProvider";
import { SideDrawerProvider } from "./portals/SideDrawer/SideDrawerProvider";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "react-router-dom";
import { router } from "@/app/routes/router";

import "./index.css";
import "./variables.css";

export const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<QueryClientProvider client={queryClient}>
			<ModalProvider>
				<SideDrawerProvider>
					<RouterProvider router={router} />
					<ReactQueryDevtools initialIsOpen={false} />
				</SideDrawerProvider>
			</ModalProvider>
		</QueryClientProvider>
	</StrictMode>,
);
