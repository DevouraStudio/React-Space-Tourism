import { useSearchParams, Link } from "react-router"

import { destinations } from "../data.json"

import { activeClassName } from "../utils/activeClassName"

import LazyImage from "../components/LazyImage/LazyImage"
import DestinationStatistics from "../components/DestinationStatistics/DestinationStatistics"

const navLinkClasses = "font-Barlow-Condensed font-normal text-sm tracking-[15%] text-custom-light-blue h-[32px]"

export default function Destination() {
	const [searchParams] = useSearchParams()

	const bodyParam = searchParams.get("body") || "moon"

	const bodyObject = destinations.find(destination => destination.name.toLowerCase() === bodyParam)

	return (
		<section className="flex flex-col justify-center p-[24px] max-w-[100vw] size-full">
			<p className="flex justify-center">
				<span className="font-Barlow-Condensed font-bold text-base tracking-[15%] text-white/25 me-[24px]">01</span>
				<span className="font-Barlow-Condensed font-normal text-base tracking-[15%] text-white uppercase">Pick your destination</span>
			</p>
			{bodyObject && (
				<>
					<div className="flex justify-center mt-[50.5px]">
						<LazyImage name={`image-${bodyObject.name.toLowerCase()}`} alt={`The ${bodyObject.name} Image`} subFolder="destinations" className="size-[150px]" />
					</div>
					<nav className="flex justify-center w-full mt-[58.5px]">
						<menu className="flex justify-center gap-[32px] w-full">
							{destinations.map(destination => {
								const isActive = destination.name === bodyParam

								return <Link key={destination.name} className={activeClassName(isActive, navLinkClasses)} >
									{destination.name.toUpperCase()}
								</Link>
							})}
						</menu>
					</nav>
					<h1 className="text-center w-full text-white font-Bellefair font-normal text-[56px] uppercase mt-[24px]">{bodyObject.name}</h1>
					<p className="w-full text-center text-custom-light-blue mt-[16px] font-Barlow font-normal text-[15px]/[180%]">{bodyObject.description}</p>
					<hr className="w-full border-white/[25%] mt-[24px]" />
					<DestinationStatistics label="AVG. Distance" value={bodyObject.distance} />
					<DestinationStatistics label="EST. Travel time" value={bodyObject.travel} />
				</>
			)}
		</section>
	)
}