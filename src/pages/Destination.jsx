import { Link } from "react-router"

import { destinations } from "../data.json"

import { activeNavItemClassName } from "../utils/activeClassName"

import { useQueryValidation } from "../hooks/useQueryValidation"

import LazyImage from "../components/LazyImage/LazyImage"
import DestinationStatistics from "../components/DestinationStatistics/DestinationStatistics"
import SectionEyebrow from "../components/SectionEyebrow/SectionEyebrow"
import Error from "../components/Error/Error"
import PageTransition from "../components/PageTransition/PageTransition"

const navLinkClasses = "font-Barlow-Condensed font-normal text-sm md:text-base tracking-[15%] md:tracking-[2px] text-custom-light-blue h-[32px]"

export default function Destination() {
	const { queryInfo, queryParam } = useQueryValidation("name", "moon", destinations)

	let destinationContent;

	if (queryInfo) {
		destinationContent = (
			<>
				<SectionEyebrow value="01" message="Pick your destination" />
				<section className="flex flex-col flex-1 lg:flex-row lg:items-center gap-[32px]">
					<div className="flex justify-center py-[26.5px] md:max-lg:py-[42px] lg:py-[127px] size-full">
						<LazyImage name={`image-${queryInfo.name.toLowerCase()}`}
							alt={`The ${queryInfo.name} Image`}
							subFolder="destinations"
							className="size-[150px] md:max-lg:size-[300px] lg:size-[480px] object-contain"
							loading="eager"
							fetchPriority="high"
						/>
					</div>
					<section className="flex flex-col w-full md:max-lg:size-full md:max-lg:py-[11.5px] md:max-lg:px-[87px] lg:py-[133px] lg:px-[47px] gap-[24px] lg:gap-[40px]">
						<nav className="flex justify-center w-full">
							<menu className="flex justify-center lg:justify-start gap-[32px] w-full">
								{destinations.map(destination => {
									const isActive = destination.name.toLowerCase() === queryParam

									return <Link key={destination.name} className={activeNavItemClassName(isActive, navLinkClasses)} to={`/destination?name=${destination.name.toLowerCase()}`} aria-current={isActive ? "page" : undefined} >
										{destination.name.toUpperCase()}
									</Link>
								})}
							</menu>
						</nav>
						<div className="flex flex-col gap-[16px]" aria-live="polite" aria-atomic="true">
							<h1 className="text-center lg:text-start w-full text-white font-Bellefair font-normal text-[56px] md:max-lg:text-[80px] lg:text-8xl uppercase">{queryInfo.name}</h1>
							<p className="w-full text-center lg:text-start text-custom-light-blue font-Barlow font-normal text-[15px]/[180%] md:max-lg:text-base/[180%]">{queryInfo.description}</p>
						</div>
						<hr className="w-full border-white/[25%]" />
						<div className="flex flex-col md:flex-row gap-[24px]">
							<DestinationStatistics label="AVG. Distance" value={queryInfo.distance} />
							<DestinationStatistics label="EST. Travel time" value={queryInfo.travel} />
						</div>
					</section>
				</section>
			</>
		)
	}
	else {
		destinationContent = (
			<Error factor="Destination" />
		)
	}

	return (
		<PageTransition>
			<title>{`${queryInfo?.name?.toUpperCase() || "Unknown"} | Destination | Space Tourism`}</title>
			<meta name="description" content="Explore fascinating destinations beyond Earth. Discover the Moon, Mars, Europa, and Titan, and learn more about their unique characteristics." />

			<main className="flex flex-col flex-1 p-[24px] md:max-lg:px-[40px] md:max-lg:py-[40px] lg:px-[165px] lg:py-[48px]">
				<section className="flex flex-col flex-1 justify-center max-w-screen size-full gap-[24px]">
					{destinationContent}
				</section>
			</main>
		</PageTransition>
	)
}