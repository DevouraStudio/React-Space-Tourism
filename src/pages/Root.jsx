import { Outlet, useLocation } from "react-router"

import Navbar from "../components/Navbar/Navbar"

const rootWrapperClasses = "min-h-screen bg-no-repeat bg-center bg-cover "

export default function Root() {
	const { pathname } = useLocation()

	const dynamicStyling = () => {
		if (pathname === "/") {
			return rootWrapperClasses + "bg-mobile-home md:max-lg:bg-tablet-home lg:bg-desktop-home"
		}
		else if (pathname === "/destination") {
			return rootWrapperClasses + "bg-mobile-destination"
		}
		return rootWrapperClasses
	}

	return (
		<div className={dynamicStyling()}>
			<Navbar />
			<main className="p-[24px] md:max-lg:px-[40px] md:py-[128px] lg:px-[165px]">
				<Outlet />
			</main>
		</div>
	)
}