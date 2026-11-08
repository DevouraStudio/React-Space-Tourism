import { Outlet } from "react-router"

import Navbar from "../components/Navbar/Navbar"

export default function Root() {
	return (
		<div className="bg-mobile-home md:max-lg:bg-tablet-home lg:bg-desktop-home min-h-screen bg-no-repeat bg-center bg-cover">
			<Navbar />
			<main className="p-[24px] md:max-lg:px-[40px] md:py-[128px] lg:px-[165px]">
				<Outlet />
			</main>
		</div>
	)
}