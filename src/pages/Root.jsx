import { Outlet, useLocation } from "react-router"

import Navbar from "../components/Navbar/Navbar"

const rootWrapperClasses = "flex flex-col min-h-screen bg-no-repeat bg-center bg-cover"

const backgroundClasses = {
    home: "bg-mobile-home md:max-lg:bg-tablet-home lg:bg-desktop-home",
    destination: "bg-mobile-destination md:max-lg:bg-tablet-destination lg:bg-desktop-destination",
    crew: "bg-mobile-crew md:max-lg:bg-tablet-crew lg:bg-desktop-crew",
    technology: "bg-mobile-technology md:max-lg:bg-tablet-technology lg:bg-desktop-technology"
}

export default function Root() {
	const { pathname } = useLocation()

	const path = pathname.slice(1) || "home"

	return (
		<div className={`${rootWrapperClasses} ${backgroundClasses[path] ?? ""}`}>
			<Navbar />
			<Outlet />
		</div>
	)
}