export default function Error({ factor }) {
	return (
		<>
			<h1 className="font-Barlow-Condensed font-bold text-5xl text-center md:max-lg:text-6xl lg:text-7xl tracking-[15%] text-custom-light-blue uppercase">Error!</h1>
			<h2 className="font-Barlow-Condensed font-normal text-base text-center md:max-lg:text-xl lg:text-[28px] tracking-[15%] text-white capitalize">{`Something went wrong, please provide a correct value for your desired ${factor} and try again!`} </h2>
		</>
	)
}