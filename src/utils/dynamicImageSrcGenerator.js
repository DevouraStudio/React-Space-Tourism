export const dynamicImageSrcGenerator = (src) => {
	const splittedName = src.name.toLowerCase().split(" ")
	if (splittedName.length === 2) {
		return `image-${splittedName[0]}-${splittedName[1]}`
	}
	return `image-${splittedName[0]}`
}