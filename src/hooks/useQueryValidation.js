import { useSearchParams } from "react-router"

export function useQueryValidation(queryLabel, preferedQueryValue, data) {
	const [searchParams] = useSearchParams()

	const queryParam = searchParams.get(queryLabel) || preferedQueryValue

	const queryInfo = data.find(item => item[queryLabel].toLowerCase() === queryParam)

	return { queryInfo, queryParam }
}