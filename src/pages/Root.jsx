import { Outlet, useLocation } from "react-router"

import Navbar from "../components/Navbar/Navbar"

const rootWrapperClasses = "flex flex-col min-h-screen bg-no-repeat bg-center bg-cover "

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
			return rootWrapperClasses + "bg-mobile-technology md:max-lg:bg-tablet-technology lg:bg-desktop-technology"
		}
		return rootWrapperClasses
	}

	return (
		<div className={dynamicBackgroundImage()}>
			<Navbar />
			<Outlet />
		</div>
	)
}