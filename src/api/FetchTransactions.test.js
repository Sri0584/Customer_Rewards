import { afterEach, describe, expect, test, vi } from "vitest";
import { FetchTransactions } from "./FetchTransactions";
import { customerTransactions } from "../utils/TransactionData";

describe("fetch transactions", () => {
	afterEach(() => {
		vi.useRealTimers();
		vi.clearAllTimers();
	});
	test("sends resolved promise", async () => {
		vi.useFakeTimers();

		const promise = FetchTransactions();
		vi.advanceTimersByTime(1000);
		await expect(promise).resolves.toEqual(customerTransactions);
	});
});
