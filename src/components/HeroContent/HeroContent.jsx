export default function HeroContent({ label, title, children }) {
	return (
		<section className="flex flex-col justify-center items-center lg:items-start gap-[24px] max-w-[100vw] lg:max-w-[50vw]">
			<p className="text-center font-Barlow-Condensed text-base md:text-[28px] font-normal text-custom-light-blue tracking-[15%] md:tracking-[4px] uppercase p-0">{label}</p>
			<h1 className="text-white font-normal text-[80px] md:text-[144px] text-center font-Bellefair uppercase p-0">{title}</h1>
			<p className="text-custom-light-blue font-Barlow font-normal text-[15px]/[180%] md:max-lg:text-base/[180%] lg:text-lg/[180%] md:max-lg:max-w-lg lg:max-w-xl text-center lg:text-justify tracking-normal">{children}</p>
		</section>
	)
}