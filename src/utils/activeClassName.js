const transitionClasses = " transition-shadow duration-600 ease-slow-spring "

export function activeNavItemClassName(isActive, className, mobile) {
	if (isActive && mobile) {
		return className + transitionClasses + "shadow-[inset_-3px_0_0_white]"
	}
	else if (isActive && !mobile) {
		return className + transitionClasses + "shadow-[inset_0_-3px_0_white]"
	}
	else {
		if (mobile) {
			return className + transitionClasses + "hover:shadow-[inset_-3px_0_0_rgba(255,255,255,0.5)]"
		}
		return className + transitionClasses + "hover:shadow-[inset_0_-3px_0_rgba(255,255,255,0.5)]"
	}
}