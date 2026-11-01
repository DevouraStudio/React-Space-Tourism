import Logo from "../../assets/logo.svg"
import HamburgerMenuIcon from "../../assets/icon-hamburger.svg"

export default function Navbar() {
	return (
		<section className="flex flex-row justify-between p-5 bg-stone-900">
			<img src={Logo} alt="Logo" className="rounded-3xl" />
			<button><img src={HamburgerMenuIcon} alt="Hamburger Menu Icon" /></button>
		</section>
	)
}