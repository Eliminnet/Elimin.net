import { createBrowserRouter, redirect } from "react-router-dom";
import AppLayout from "../layout";
import NotFound from "@/pages/NotFound/NotFound";
import { Home } from "@/pages/Home";
import { Profile } from "@/pages/Profile";
import { profileLoader } from "./loaders/profileLoader";

export const router = createBrowserRouter([
	{
		element: <AppLayout />,
		errorElement: <NotFound />,
		children: [
			{
				index: true,
				element: <Home />,
			},
			{
				path: "/users",
				children: [
					{
						index: true,
						loader: () => {
							throw redirect("/");
						},
					},
					{
						path: ":userId",
						element: <Profile />,
						loader: profileLoader,
					},
				],
			},
		],
	},
]);
