import { Link } from "@tanstack/react-router";
import "./Navbar.css";

const Navbar = () => {
	return (
		<nav className="navbar">
			<Link to="/" className="brand-wrapper" tabIndex={-1}>
				<h2
					style={{
						margin: "0 0.5rem",
					}}
				>
					Elimin.net
				</h2>
				<div className="logo-wrapper">
					<img className="logo" src="/favicon.png" />
				</div>
			</Link>
			<div className="nav-items">
				<div>hi</div>
			</div>
		</nav>
	);
};

export default Navbar;
