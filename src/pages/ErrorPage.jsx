import Navbar from "../components/Navbar/Navbar"
import HeroContent from "../components/HeroContent/HeroContent"
import HeroAction from "../components/HeroAction/HeroAction"
import PageTransition from "../components/PageTransition/PageTransition"

export default function ErrorPage() {
	return (
		<PageTransition>
			<title>404 | Page Not Found!</title>
			<meta name="description" content="The page you're looking for could not be found. Return to Space Tourism and continue exploring the universe." />

			<div className="flex flex-col min-h-screen bg-mobile-error md:max-lg:bg-tablet-error lg:bg-desktop-error bg-no-repeat bg-center bg-cover ">
				<Navbar />
				<main className="flex flex-col flex-1 p-[24px] md:max-lg:px-[40px] md:py-[128px] lg:px-[165px]">
					<section className="flex flex-col lg:flex-row lg:justify-between md:max-lg:gap-[66px] lg:gap-[60px] lg:pt-[289px]">
						<HeroContent label="Have you lost in" title="Space?">
							The coordinates you entered do not lead to any known destination. Let’s get you back on course.
						</HeroContent>
						<HeroAction href="/">
							Go home!
						</HeroAction>
					</section>
				</main>
			</div>
		</PageTransition>
	)
}