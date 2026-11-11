export default function DestinationStatistics({ label, value }) {
	return (
		<div className="w-full flex flex-col gap-[12px]">
			<p className="uppercase w-full text-custom-light-blue text-center lg:text-start font-Barlow-Condensed font-normal text-sm tracking-[2px]">{label}</p>
			<p className="w-full text-center lg:text-start text-white font-Bellefair font-normal text-[28px] uppercase">{value}</p>
		</div>
	)
}