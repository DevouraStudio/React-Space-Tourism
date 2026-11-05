import { Link } from "react-router"

export default function Homepage() {
	return (
		<section className="grid-rows-2">
			<section className="flex flex-col justify-center items-center gap-[24px] max-w-[100vw]">
				<p className="text-center font-Barlow-Condensed text-base md:max-lg:text-[28px] font-normal text-custom-light-blue tracking-[15%] uppercase p-0">So, you want to travel to</p>
				<h1 className="text-white font-normal text-[80px] md:max-lg:text-[144px] text-center font-Bellefair uppercase p-0">Space</h1>
				<p className="text-custom-light-blue font-Barlow font-normal text-[15px]/[180%] md:max-lg:text-base/[180%] md:max-lg:max-w-lg text-center tracking-normal">Let’s face it; if you want to go to space, you might as well genuinely go to
					outer space and not hover kind of on the edge of it. Well sit back, and relax
					because we’ll give you a truly out of this world experience!</p>
			</section>
			<div className="flex justify-center items-center max-w-[100vw] h-[50vh]">
				<Link className="w-[144px] h-[144px] md:max-lg:w-[272px] md:max-lg:h-[272px] p-0 rounded-[999px] bg-white text-custom-dark-blue font-Bellefair font-normal text-lg md:max-lg:text-[32px] uppercase flex justify-center items-center gap-[8px]">Explore</Link>
			</div>
		</section>
	)
}