import Profile from "../Profile/Profile";
import { useModal, useSideDrawer } from "@/portals";

const Home = () => {
	const { openModal } = useModal();
	const { openDrawer } = useSideDrawer();

	return (
		<>
			<div>Hello</div>
			<button onClick={() => openModal(<Profile />)} />
			<button
				onClick={() => openDrawer(<Profile />, undefined, "right")}
			/>
		</>
	);
};

export default Home;
