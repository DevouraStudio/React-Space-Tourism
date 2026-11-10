import { redirect } from "react-router"

export function loader({ request }) {
	const url = new URL(request.url)

	if (!url.searchParams.has("body")) {
		url.searchParams.set("body", "moon")
		return redirect(url.pathname + url.search + url.hash)
	}

	return null
}