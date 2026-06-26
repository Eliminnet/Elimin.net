import "./Page.css";

type PageProps = {
	glow?: boolean;
	children: React.ReactNode;
};

const Page = ({ children, glow = false }: PageProps) => {
	return (
		<div
			className="page"
			style={
				glow
					? {
							background:
								"radial-gradient(circle at top,rgba(248, 23, 154, 0.2),rgba(248, 23, 154, 0) 25vw)",
						}
					: undefined
			}
		>
			{children}
		</div>
	);
};

export default Page;
