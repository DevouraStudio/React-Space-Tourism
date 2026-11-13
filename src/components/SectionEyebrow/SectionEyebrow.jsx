export default function SectionEyebrow({ value, message }) {
	return (
		<p className="flex justify-center md:justify-start">
			<span className="font-Barlow-Condensed font-bold text-base md:max-lg:text-xl lg:text-[28px] tracking-[15%] lg:tracking-[4.72px] text-white/25 me-[24px]">{value}</span>
			<span className="font-Barlow-Condensed font-normal text-base md:max-lg:text-xl lg:text-[28px] tracking-[15%] text-white uppercase">{message}</span>
		</p>
	)
}