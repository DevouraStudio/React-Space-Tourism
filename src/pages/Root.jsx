import { Outlet } from "react-router"

import Navbar from "../components/Navbar/Navbar"

import MobileHomeBackgroundImage from "../assets/background-home-mobile.jpg"

export default function Root() {
	return (
		<div style={{backgroundImage: `url(${MobileHomeBackgroundImage})`}} className="min-h-screen bg-no-repeat bg-center bg-cover">
			<Navbar />
			<main className="p-[24px]">
				<Outlet />
			</main>
		</div>
	)
}