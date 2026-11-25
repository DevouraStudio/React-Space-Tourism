import { Link } from "react-router"

export default function Homepage() {
	return (
		<main className="flex flex-col flex-1 p-[24px] md:max-lg:px-[40px] md:py-[128px] lg:px-[165px]">
			<section className="flex flex-col lg:flex-row lg:justify-between md:max-lg:gap-[66px] lg:gap-[60px] lg:pt-[289px]">
				<section className="flex flex-col justify-center items-center lg:items-start gap-[24px] max-w-[100vw] lg:max-w-[50vw]">
					<p className="text-center font-Barlow-Condensed text-base md:text-[28px] font-normal text-custom-light-blue tracking-[15%] md:tracking-[4px] uppercase p-0">So, you want to travel to</p>
					<h1 className="text-white font-normal text-[80px] md:text-[144px] text-center font-Bellefair uppercase p-0">Space</h1>
					<p className="text-custom-light-blue font-Barlow font-normal text-[15px]/[180%] md:max-lg:text-base/[180%] lg:text-lg/[180%] md:max-lg:max-w-lg lg:max-w-xl text-center tracking-normal">Let’s face it; if you want to go to space, you might as well genuinely go to
						outer space and not hover kind of on the edge of it. Well sit back, and relax
						because we’ll give you a truly out of this world experience!</p>
				</section>
				<div className="flex justify-center items-center max-w-[100vw] lg:max-w-[50vw] h-[50vh]">
					<Link className="size-[144px] md:size-[272px] p-0 rounded-[999px] bg-white text-custom-dark-blue font-Bellefair font-normal text-lg md:text-[32px] uppercase flex justify-center items-center gap-[8px] hover:ring-88 hover:ring-[rgba(255,255,255,10%)] transition-shadow duration-600 ease-slow-spring" to="/destinations">Explore</Link>
				</div>
			</section>
		</main>
	)
}