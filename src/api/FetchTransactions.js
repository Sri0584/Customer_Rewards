import React from "react";
import { customerTransactions } from "../utils/TransactionData";

export const FetchTransactions = () => {
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve(customerTransactions);
		}, 1000);
	});
};
