export function activeClassName(isActive, className) {
	if (isActive) {
		return className + " shadow-[inset_0_-3px_0_white] transition-shadow duration-600 ease-slow-spring"
	}
	return className + " hover:shadow-[inset_0_-3px_0_rgba(255,255,255,0.5)] transition-shadow duration-600 ease-slow-spring"
}