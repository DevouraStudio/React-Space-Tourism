import { NavLink } from "react-router"

import { activeNavItemClassName } from "../../utils/activeClassName"

const navItems = [
	{ number: "00", label: "Home", path:"/" },
	{ number: "01", label: "Destination", path:"/destinations" },
	{ number: "02", label: "Crew", path:"/crews" },
	{ number: "03", label: "Technology", path:"/technologies" },
]

export default function Nav({ mobile }) {
	const dynamicMenuStyling = () => {
		if (mobile) {
			return "size-full flex flex-col gap-[32px]"
		}
		else {
			return "size-full flex justify-end items-center gap-[48px] px-[40px]"
		}
	}

	const dynamicNavLinkStyling = () => {
		if (mobile) {
			return "flex justify-start"
		}
		else {
			return "flex h-[96px] items-center"
		}
	}

	return (
		<nav className="w-full">
			<menu className={dynamicMenuStyling()}>
				{navItems.map(item => {
					return <li key={item.number}>
						<NavLink className={({ isActive }) => activeNavItemClassName(isActive, dynamicNavLinkStyling(), mobile)} to={item.path}>
							<span className="text-white font-Barlow-Condensed text-base font-bold tracking-[2.7px] me-2">{item.number}</span>
							<span className="text-white font-Barlow-Condensed text-base font-normal tracking-[2px]">{item.label}</span>
						</NavLink>
					</li>
				})}
			</menu>
		</nav>
	)
}