import { Outlet } from "react-router"

import Navbar from "../components/Navbar/Navbar"

export default function Root() {
	return (
		<div className="bg-mobile-home md:max-lg:bg-tablet-home min-h-screen bg-no-repeat bg-center bg-cover">
			<Navbar />
			<main className="p-[24px]">
				<Outlet />
			</main>
		</div>
	)
}