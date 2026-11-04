import Logo from "../../assets/logo.svg"
import HamburgerMenuIcon from "../../assets/icon-hamburger.svg"

export default function Navbar() {
	return (
		<section className="flex flex-row justify-between p-[24px] bg-transparent">
			<img src={Logo} alt="Logo" className="w-[40px] h-[40px]" />
			<button><img src={HamburgerMenuIcon} alt="Hamburger Menu Icon" className="w-[24px] h-[21px]" /></button>
		</section>
	)
}