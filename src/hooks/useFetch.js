import { useEffect, useState } from "react";
import { customerTransactions } from "../utils/TransactionData";
import { calculateRewards } from "../utils/CalculateRewards";

export const useFetch = () => {
	const [state, setState] = useState({
		data: {},
		isLoading: true,
		error: null,
	});

	useEffect(() => {
		const fetchData = () => {
			return new Promise((resolve) => {
				setTimeout(() => {
					resolve(customerTransactions);
				}, 1000);
			});
		};

		fetchData()
			.then((res) => {
				const data = calculateRewards(res);
				setState((prev) => ({ ...prev, data }));
			})
			.catch((error) => setState((prev) => ({ ...prev, error: error.message })))
			.finally(() => setState((prev) => ({ ...prev, isLoading: false })));
	}, []);

	return { ...state };
};
