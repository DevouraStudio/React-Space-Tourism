import { useSearchParams, Link } from "react-router"

import SectionEyebrow from "../components/SectionEyebrow/SectionEyebrow"
import LazyImage from "../components/LazyImage/LazyImage"

import { crew } from "../data.json"
import { activePaginationClassName } from "../utils/activeClassName"

const linkClasses = "size-[10px] bg-white rounded-full"

export default function Crew() {
	const [searchParams] = useSearchParams()

	const roleParam = searchParams.get("role") || "commander"

	const roleObject = crew.find(member => member.role.toLowerCase() === roleParam)

	const imageSrcGenerator = () => {
		const splittedName = roleObject.name.toLowerCase().split(" ")
		return `image-${splittedName[0]}-${splittedName[1]}`
	}

	return (
		<section className="size-full flex flex-col gap-[24px]">
			<SectionEyebrow value="02" message="Meet your crew" />
			{
				roleObject && <section className="size-full flex flex-col gap-[32px]">
					<section className="size-full flex flex-col items-center gap-[24px] md:max-lg:px-[88px] md:max-lg:pb-[32px] pt-[40px]">
						<section className="w-full flex flex-col items-center gap-[24px]">
							<section className="w-full flex flex-col items-center gap-[8px] md:max-lg:gap-[16px]">
								<p className="w-full text-white/50 text-center font-Bellefair font-normal text-sm md:max-lg:text-2xl uppercase">{roleObject.role}</p>
								<h1 className="w-full text-white text-center font-Bellefair font-normal text-2xl md:max-lg:text-[40px] uppercase">{roleObject.name}</h1>
							</section>
							<p className="w-full text-custom-light-blue text-center font-Barlow font-normal text-[15px]/[180%] md:max-lg:text-base/[180%]">{roleObject.bio}</p>
						</section>
						<nav className="w-full">
							<menu className="w-full flex justify-center gap-[16px]">
								{crew.map(member => {
									const role = member.role.toLowerCase()

									const isActive = role === roleParam

									return <Link key={member.role} to={`/crews?role=${role}`} className={activePaginationClassName(isActive, linkClasses)} aria-label={member.role} ></Link>
								})}
							</menu>
						</nav>
					</section>
					<div className="size-full flex justify-center md:max-lg:-mb-10 py-[33px] md:max-lg:py-0 md:max-lg:px-[120.63px] px-[27.88px]">
						<LazyImage name={imageSrcGenerator()} alt={roleObject.name} subFolder="crews" className="w-[304.39px] md:max-lg:w-[501.34px] h-[300.37px] md:max-lg:h-[494.72px] object-contain" />
					</div>
				</section>
			}
		</section>
	)
}