import HeroContent from "../components/HeroContent/HeroContent"
import HeroAction from "../components/HeroAction/HeroAction"
import PageTransition from "../components/PageTransition/PageTransition"

export default function Homepage() {
	return (
		<PageTransition>
			<title>Space Tourism | Explore The Universe</title>
			<meta name="description" content="Discover the wonders of space with Space Tourism. Explore distant destinations, meet our crew, and learn about the technology behind space exploration." />

			<main className="flex flex-col flex-1 p-[24px] md:max-lg:px-[40px] md:py-[128px] lg:px-[165px]">
				<section className="flex flex-col lg:flex-row lg:justify-between md:max-lg:gap-[66px] lg:gap-[60px] lg:pt-[289px]">
					<HeroContent label="So, you want to travel to" title="Space">
						Let’s face it; if you want to go to space, you might as well genuinely go to
						outer space and not hover kind of on the edge of it. Well sit back, and relax
						because we’ll give you a truly out of this world experience!
					</HeroContent>
					<HeroAction href="/destinations">
						Explore
					</HeroAction>
				</section>
			</main>
		</PageTransition>
	)
}