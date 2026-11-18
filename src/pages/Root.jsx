import { Outlet, useLocation } from "react-router"

import Navbar from "../components/Navbar/Navbar"

const rootWrapperClasses = "min-h-screen bg-no-repeat bg-center bg-cover "

const mainPaddings = "p-[24px] md:max-lg:px-[40px] "

export default function Root() {
	const { pathname } = useLocation()

	const dynamicBackgroundImage = () => {
		if (pathname === "/") {
			return rootWrapperClasses + "bg-mobile-home md:max-lg:bg-tablet-home lg:bg-desktop-home"
		}
		else if (pathname === "/destinations") {
			return rootWrapperClasses + "bg-mobile-destination md:max-lg:bg-tablet-destination lg:bg-desktop-destination"
		}
		else if (pathname === "/crews") {
			return rootWrapperClasses + "bg-mobile-crew md:max-lg:bg-tablet-crew lg:bg-desktop-crew"
		}
		else if (pathname === "/technologies") {
			return rootWrapperClasses + "bg-mobile-technology"
		}
		return rootWrapperClasses
	}

	const dynamicMainPaddings = () => {
		if (pathname === "/") {
			return mainPaddings + "md:py-[128px] lg:px-[165px]"
		}
		else if (pathname === "/destinations") {
			return mainPaddings + "md:max-lg:py-[40px] lg:px-[165px] lg:py-[48px]"
		}
		else if (pathname === "/crews") {
			return mainPaddings + "md:max-lg:py-[40px] lg:px-[165px] lg:py-[48px]"
		}
		return mainPaddings
	}

	return (
		<div className={dynamicBackgroundImage()}>
			<Navbar />
			<main className={dynamicMainPaddings()}>
				<Outlet />
			</main>
		</div>
	)
}