import { Link } from "react-router"

import SectionEyebrow from "../components/SectionEyebrow/SectionEyebrow"
import LazyImage from "../components/LazyImage/LazyImage"
import Error from "../components/Error/Error"
import PageTransition from "../components/PageTransition/PageTransition"

import { crews } from "../data.json"

import { activePaginationClassName } from "../utils/activeClassName"
import { dynamicImageSrcGenerator } from "../utils/dynamicImageSrcGenerator"

import { useQueryValidation } from "../hooks/useQueryValidation"

const linkClasses = "size-[10px] lg:size-[15px] bg-white rounded-full"

export default function Crew() {
	const { queryInfo, queryParam } = useQueryValidation("role", "commander", crews)

	let crewContent;

	if (queryInfo) {
		const imageName = dynamicImageSrcGenerator(queryInfo)

		crewContent = (
			<>
				<SectionEyebrow value="02" message="Meet your crew" />
				<section className="w-full lg:w-full h-full lg:h-[min(max(734px,calc(100dvh_-_290px)),880px)] flex flex-col flex-1 justify-center lg:flex-row lg:items-center gap-[32px]">
					<div className="w-full lg:flex-1 lg:min-w-0 h-full md:max-lg:px-[88px] md:max-lg:pb-[32px]">
						<section className="size-full flex flex-col items-center gap-[24px] lg:gap-[clamp(24px,2.778vw,40px)] pt-[40px] lg:pt-0">
							<section className="w-full h-full lg:h-auto lg:flex-1 flex flex-col justify-center items-center gap-[24px]">
								<section className="w-full flex flex-col items-center gap-[8px] md:gap-[16px]" aria-live="polite" aria-atomic="true">
									<p className="w-full text-white/50 text-center lg:text-start font-Bellefair font-normal text-sm md:max-lg:text-2xl lg:text-[length:clamp(22px,2.222vw,32px)] uppercase">{queryInfo.role}</p>
									<h1 className="w-full text-white text-center lg:text-start font-Bellefair font-normal text-2xl md:max-lg:text-[40px] lg:text-[length:clamp(40px,3.889vw,56px)] uppercase">{queryInfo.name}</h1>
								</section>
								<p className="w-full text-custom-light-blue text-center lg:text-start font-Barlow font-normal text-[15px]/[180%] md:max-lg:text-base/[180%] lg:text-[length:clamp(15px,1.25vw,18px)]/[180%]">{queryInfo.bio}</p>
							</section>
							<nav className="w-full lg:pb-[48px]">
								<menu className="w-full flex justify-center lg:justify-start gap-[16px] lg:gap-[clamp(24px,2.778vw,40px)]">
									{crews.map(member => {
										const role = member.role.toLowerCase()

										const isActive = role === queryParam

										return <Link key={member.role} to={`/crew?role=${role}`} className={activePaginationClassName(isActive, linkClasses)} aria-label={member.role} aria-current={isActive ? "page" : undefined} ></Link>
									})}
								</menu>
							</nav>
						</section>
					</div>
					<div className="w-full lg:flex-1 lg:min-w-0 h-full flex flex-col justify-center items-center md:max-lg:-mb-10 py-[33px] md:max-lg:py-0 lg:py-0 px-[27.88px] md:max-lg:px-[120.63px] lg:px-0 relative overflow-hidden">
						<div className="relative w-[304.39px] md:max-lg:w-[501.34px] lg:w-full lg:max-w-[539px] h-[300.37px] md:max-lg:h-[494.72px] lg:h-auto lg:aspect-[539/676] lg:max-h-full">
							<LazyImage
								name={imageName}
								alt={queryInfo.name}
								subFolder="crews"
								className="w-full h-full object-contain lg:object-bottom drop-shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
								loading="eager"
								fetchPriority="high"
							/>
							<div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent from-60% via-[#0b0b18]/40 via-80% to-[#0b0b18]" />
						</div>
					</div>
				</section>
			</>
		)
	}
	else {
		crewContent = <Error factor="Crew" />
	}

	return (
		<PageTransition>
			<title>{`${queryInfo?.name?.toUpperCase() || "Unknown"} | Crew | Space Tourism`}</title>
			<meta name="description" content="Meet the experienced crew behind our space missions. Discover the astronauts, their roles, and the people making space exploration possible." />

			<main className="flex flex-col flex-1 p-[24px] md:max-lg:px-[40px] md:max-lg:py-[40px] lg:px-[165px] lg:py-[48px]">
				<section className="size-full flex flex-col flex-1 justify-center gap-[24px]">
					{crewContent}
				</section>
			</main>
		</PageTransition>
	)
}