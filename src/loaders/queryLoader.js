import { redirect } from "react-router"

export function loader(request, label, value) {
	const url = new URL(request.url)

	if (!url.searchParams.has(label)) {
		url.searchParams.set(label, value)
		return redirect(url.pathname + url.search + url.hash)
	}

	return null
}