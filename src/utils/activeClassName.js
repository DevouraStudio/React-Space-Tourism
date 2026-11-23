export function activeNavItemClassName(isActive, className, mobile) {
	const updatedClassName = className + " transition-shadow duration-600 ease-slow-spring "

	if (isActive && mobile) {
		return updatedClassName + "shadow-[inset_-3px_0_0_white]"
	}
	else if (isActive && !mobile) {
		return updatedClassName + "shadow-[inset_0_-3px_0_white]"
	}
	else {
		if (mobile) {
			return updatedClassName + "hover:shadow-[inset_-3px_0_0_rgba(255,255,255,0.5)]"
		}
		return updatedClassName + "hover:shadow-[inset_0_-3px_0_rgba(255,255,255,0.5)]"
	}
}

export function activePaginationClassName(isActive, className) {
	const updatedClassName = className + " transition-opacity duration-600 ease-slow-spring "
	if (isActive) {
		return updatedClassName + "opacity-100"
	}
	return updatedClassName + "opacity-[17.44%] hover:opacity-50"
}

export function activeNumeralPaginationClassName(isActive, className) {
	if (isActive) {
		return className + "bg-white text-custom-dark-blue"
	}
	return className + "text-white"
}