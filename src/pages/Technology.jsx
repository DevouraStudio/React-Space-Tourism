import { Link } from "react-router"

import SectionEyebrow from "../components/SectionEyebrow/SectionEyebrow"
import LazyImage from "../components/LazyImage/LazyImage"
import Error from "../components/Error/Error"
import PageTransition from "../components/PageTransition/PageTransition"

import { useQueryValidation } from "../hooks/useQueryValidation"

import { technologies } from "../data.json"
import { dynamicImageSrcGenerator } from "../utils/dynamicImageSrcGenerator"
import { activeNumeralPaginationClassName } from "../utils/activeClassName"

const linkClasses = "flex flex-col justify-center items-center size-[40px] md:max-lg:size-[56px] lg:size-[80px] rounded-full bg-transparent inset-ring inset-ring-white/25 hover:inset-ring-white font-Bellefair font-normal text-lg md:max-lg:text-2xl lg:text-[32px] text-center transition duration-600 ease-slow-spring "

export default function Technology() {
	const { queryInfo, queryParam } = useQueryValidation("name", "launch vehicle", technologies)

	let techContent;

	if (queryInfo) {
		const imageName = dynamicImageSrcGenerator(queryInfo)

		techContent = (
			<>
				<SectionEyebrow value="03" message="Space launch 101" />
				<section className="w-full flex flex-1 flex-col justify-center lg:flex-row-reverse lg:items-center gap-[32px]">
					<div className="max-w-dvw lg:max-w-[50dvw] pt-[64px] lg:pt-0 flex flex-col lg:justify-center max-md:-mx-[24px] md:max-lg:-mx-[40px] lg:h-[600px]">
						<LazyImage name={imageName + "-landscape"}
							alt={`${queryInfo.name} image`}
							subFolder="technologies/landscapes"
							className="w-full h-full lg:w-[50dvw] object-fill"
							sources={[{ media: "(min-width: 64rem)", name: imageName + "-portrait", subFolder: "technologies/portraits" }]}
							loading="eager"
							fetchPriority="high"
						/>
					</div>
					<section className="w-full lg:w-[50dvw] flex flex-col lg:flex-row gap-[40px] lg:gap-[64px]">
						<nav className="w-full lg:w-fit flex justify-center items-center">
							<menu className="w-full flex lg:flex-col justify-center gap-[16px] lg:gap-[32px]">
								{technologies.map((tech, index) => {
									const techName = tech.name.toLowerCase()

									const techNum = index + 1

									const isActive = techName === queryParam

									return <Link key={tech.name} to={`/technology?name=${techName}`} aria-label={`${techNum} - ${tech.name}`} className={activeNumeralPaginationClassName(isActive, linkClasses)} aria-current={isActive ? "page" : undefined} >{techNum}</Link>
								})}
							</menu>
						</nav>
						<section className="w-full flex flex-col lg:justify-center items-center gap-[16px] lg:gap-[24px]">
							<div className="w-full flex flex-col gap-[16px]" aria-live="polite" aria-atomic="true">
								<p className="w-full font-Bellefair font-normal text-lg md:max-lg:text-2xl lg:text-[32px] text-center lg:text-start text-white/50 uppercase">The terminology...</p>
								<h1 className="w-full font-Bellefair font-normal text-2xl md:max-lg:text-[40px] lg:text-[56px] text-center lg:text-start text-white uppercase">{queryInfo.name}</h1>
							</div>
							<p className="w-full md:max-lg:w-[75%] font-Barlow font-normal text-[15px]/[180%] md:max-lg:text-base/[180%] lg:text-lg/[180%] text-center lg:text-start text-custom-light-blue">{queryInfo.description}</p>
						</section>
					</section>
				</section>
			</>
		)
	}
	else {
		techContent = <Error factor="Technology" />
	}

	return (
		<PageTransition>
			<title>{`${queryInfo?.name?.toUpperCase() || "Unknown"} | Technology | Space Tourism`}</title>
			<meta name="description" content="Discover the technology powering modern space exploration, from launch vehicles and spaceports to advanced space capsules." />

			<main className="flex flex-col flex-1 px-[24px] pt-[24px] pb-[48px] md:max-lg:p-[40px] lg:ps-[165px] lg:pe-0 lg:py-[48px]">
				<section className="w-full flex flex-col flex-1 justify-center gap-[24px]">
					{techContent}
				</section>
			</main>
		</PageTransition>
	)
}