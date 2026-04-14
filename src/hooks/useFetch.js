import { useEffect, useState } from "react";
import { calculateRewards } from "../utils/CalculateRewards";
import { FetchTransactions } from "../api/FetchTransactions";

export const useFetch = () => {
	const [state, setState] = useState({
		data: {},
		isLoading: true,
		error: null,
	});

	useEffect(() => {
		FetchTransactions()
			.then((res) => {
				if (!res) return;
				const data = calculateRewards(res);
				console.log(data);

				setState((prev) => ({ ...prev, data }));
			})
			.catch((error) => setState((prev) => ({ ...prev, error: error.message })))
			.finally(() => setState((prev) => ({ ...prev, isLoading: false })));
	}, []);

	return { ...state };
};
