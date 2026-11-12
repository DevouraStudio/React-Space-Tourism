import { useSearchParams, Link } from "react-router"

import { destinations } from "../data.json"

import { activeClassName } from "../utils/activeClassName"

import LazyImage from "../components/LazyImage/LazyImage"
import DestinationStatistics from "../components/DestinationStatistics/DestinationStatistics"

const navLinkClasses = "font-Barlow-Condensed font-normal text-sm md:text-base tracking-[15%] md:tracking-[2px] text-custom-light-blue h-[32px]"

export default function Destination() {
	const [searchParams] = useSearchParams()

	const bodyParam = searchParams.get("body") || "moon"

	const bodyObject = destinations.find(destination => destination.name.toLowerCase() === bodyParam)

	return (
		<section className="flex flex-col justify-center max-w-screen size-full gap-[24px]">
			<p className="flex justify-center md:justify-start">
				<span className="font-Barlow-Condensed font-bold text-base md:max-lg:text-xl lg:text-[28px] tracking-[15%] lg:tracking-[4.72px] text-white/25 me-[24px]">01</span>
				<span className="font-Barlow-Condensed font-normal text-base md:max-lg:text-xl lg:text-[28px] tracking-[15%] text-white uppercase">Pick your destination</span>
			</p>
			{bodyObject && (
				<section className="flex flex-col lg:flex-row gap-[32px]">
					<div className="flex justify-center py-[26.5px] md:max-lg:py-[42px] lg:py-[127px] size-full">
						<LazyImage name={`image-${bodyObject.name.toLowerCase()}`} alt={`The ${bodyObject.name} Image`} subFolder="destinations" className="size-[150px] md:max-lg:size-[300px] lg:size-[480px] object-contain" />
					</div>
					<section className="flex flex-col w-full md:max-lg:size-full md:max-lg:py-[11.5px] md:max-lg:px-[87px] lg:py-[133px] lg:px-[47px] gap-[24px] lg:gap-[40px]">
						<nav className="flex justify-center w-full">
							<menu className="flex justify-center lg:justify-start gap-[32px] w-full">
								{destinations.map(destination => {
									const bodyName = destination.name.toLowerCase()

									const isActive = bodyName === bodyParam

									return <Link key={destination.name} className={activeClassName(isActive, navLinkClasses)} to={`/destinations?body=${bodyName}`} >
										{destination.name.toUpperCase()}
									</Link>
								})}
							</menu>
						</nav>
						<div className="flex flex-col gap-[16px]">
							<h1 className="text-center lg:text-start w-full text-white font-Bellefair font-normal text-[56px] md:max-lg:text-[80px] lg:text-8xl uppercase">{bodyObject.name}</h1>
							<p className="w-full text-center lg:text-start text-custom-light-blue font-Barlow font-normal text-[15px]/[180%] md:max-lg:text-base/[180%]">{bodyObject.description}</p>
						</div>
						<hr className="w-full border-white/[25%]" />
						<div className="flex flex-col md:flex-row gap-[24px]">
							<DestinationStatistics label="AVG. Distance" value={bodyObject.distance} />
							<DestinationStatistics label="EST. Travel time" value={bodyObject.travel} />
						</div>
					</section>
				</section>
			)}
		</section>
	)
}