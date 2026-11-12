import { useRef } from "react"
import { NavLink } from "react-router"

import Logo from "../../assets/icons/logo.svg"
import HamburgerMenuIcon from "../../assets/icons/icon-hamburger.svg"

import OverlayModal from "../OverlayModal/OverlayModal"

import { activeClassName } from "../../utils/activeClassName"

const navItems = [
	{ number: "00", label: "Home" },
	{ number: "01", label: "Destination" },
	{ number: "02", label: "Crew" },
	{ number: "03", label: "Technology" },
]

const navLinkClasses = "text-white font-Barlow-Condensed text-base font-normal tracking-[2px] h-[96px] flex justify-center items-center"

export default function Navbar() {
	const overlayMenu = useRef()

	const handleClick = () => {
		overlayMenu.current.expose()
	}

	return (
		<>
			<OverlayModal ref={overlayMenu} />
			<section className="flex flex-row justify-between p-[24px] bg-transparent md:hidden">
				<img src={Logo} alt="Logo" className="w-[40px] h-[40px]" />
				<button onClick={handleClick} type="button"><img src={HamburgerMenuIcon} alt="Hamburger Menu Icon" className="w-[24px] h-[21px]" /></button>
			</section>
			<section className="hidden md:flex items-center lg:pt-[40px]">
				<div className="flex flex-1 min-w-px items-center gap-[64px] ps-[40px] lg:ps-[64px] lg:-me-[32px] py-[24px] z-[2]">
					<img src={Logo} alt="Logo" className="size-[48px] shrink-0" />
					<hr className="hidden lg:block flex-1 min-w-px border-white/[25%]" />
				</div>
				<section className="flex flex-1 min-w-[664px] bg-white/5 backdrop-blur-[40px] z-[1]">
					<nav className="w-full">
						<menu className="flex justify-end items-center gap-[48px] px-[40px] h-full">
							{navItems.map(item => {
								return <li key={item.number}>
									<NavLink className={({ isActive }) => activeClassName(isActive, navLinkClasses)}>
										<span className="text-white font-Barlow-Condensed text-base font-bold tracking-[2.7px] me-2">{item.number}</span>
										<span>{item.label}</span>
									</NavLink>
								</li>
							})}
						</menu>
					</nav>
				</section>
			</section>
		</>
	)
}