import { useRef, useEffect } from "react"
import { useLocation, Link } from "react-router"

import Logo from "../../assets/icons/logo.svg"
import HamburgerMenuIcon from "../../assets/icons/icon-hamburger.svg"

import OverlayModal from "../OverlayModal/OverlayModal"
import MainNav from "../MainNav/MainNav"

export default function Navbar() {
	const overlayMenu = useRef()
	const { pathname } = useLocation()

	const handleClick = () => {
		overlayMenu.current.expose()
	}

	useEffect(() => {
		overlayMenu.current.close()
	}, [pathname])

	return (
		<>
			<OverlayModal ref={overlayMenu}>
				<MainNav mobile />
			</OverlayModal>
			<section className="flex flex-row justify-between p-[24px] bg-transparent md:hidden">
				<Link to="/">
					<img src={Logo} alt="Space Tourism home" className="w-[40px] h-[40px]" />
				</Link>
				<button onClick={handleClick} aria-label="Open navigation" aria-haspopup="dialog" aria-expanded="false" type="button"><img src={HamburgerMenuIcon} alt="" className="w-[24px] h-[21px]" /></button>
			</section>
			<section className="hidden md:flex items-center lg:pt-[40px]">
				<div className="flex flex-1 min-w-px items-center gap-[64px] ps-[40px] lg:ps-[64px] lg:-me-[32px] py-[24px] z-[2]">
					<Link to="/">
						<img src={Logo} alt="Space Tourism home" className="size-[48px] shrink-0" />
					</Link>
					<hr className="hidden lg:block flex-1 min-w-px border-white/[25%]" />
				</div>
				<section className="flex flex-1 min-w-[664px] bg-white/5 backdrop-blur-[40px] z-[1]">
					<MainNav />
				</section>
			</section>
		</>
	)
}