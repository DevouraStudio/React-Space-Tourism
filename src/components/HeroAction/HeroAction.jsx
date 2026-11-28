import { Link } from "react-router"

export default function HeroAction({ children, href }) {
	return (
		<div className="flex justify-center items-center max-w-[100vw] lg:max-w-[50vw] h-[50vh]">
			<Link className="size-[144px] md:size-[272px] p-0 rounded-[999px] bg-white text-custom-dark-blue font-Bellefair font-normal text-lg md:text-[32px] uppercase flex justify-center items-center gap-[8px] hover:ring-88 hover:ring-[rgba(255,255,255,10%)] transition-shadow duration-600 ease-slow-spring" to={href}>{children}</Link>
		</div>
	)
}