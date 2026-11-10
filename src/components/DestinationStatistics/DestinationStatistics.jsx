export default function DestinationStatistics({ label, value }) {
	return (
		<div className="w-full flex flex-col mt-[24px]">
			<p className="uppercase w-full text-custom-light-blue text-center font-Barlow-Condensed font-normal text-sm tracking-[2px]">{label}</p>
			<p className="w-full text-center text-white font-Bellefair font-normal text-[28px] uppercase">{value}</p>
		</div>
	)
}