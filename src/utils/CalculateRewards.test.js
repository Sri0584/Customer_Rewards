//To hit all branches in this file, write tests for:

import { describe, expect, test } from "vitest";
import { calculateRewards } from "./CalculateRewards";

// empty transactions array
// transaction amount under 50
// transaction amount between 51 and 100
// transaction amount above 100
// multiple transactions for same customer and same month
// multiple transactions for same customer across months
// multiple customers

describe("customer rewards", () => {
	test("returns empty object for empty transactions list", () => {
		expect(calculateRewards([])).toEqual({});
	});
	test("returns transformed object for transactionslist under 50", () => {
		const tList = [{ customer: "Alice", amount: 45, date: "2024-03-05" }];
		expect(calculateRewards(tList)).toEqual({ Alice: { March: 0 } });
	});
	test("returns transformed object for transactionslist between 51 and 100", () => {
		const tList = [{ customer: "Alice", amount: 52, date: "2024-03-05" }];
		expect(calculateRewards(tList)).toEqual({ Alice: { March: 2 } });
	});
	test("returns transformed object for transactionslist above 100", () => {
		const tList = [{ customer: "Alice", amount: 122, date: "2024-03-05" }];
		expect(calculateRewards(tList)).toEqual({ Alice: { March: 94 } });
	});
	test("multiple transactions for same customer and same month", () => {
		const tList = [
			{ customer: "Alice", amount: 120, date: "2024-03-15" },
			{ customer: "Alice", amount: 75, date: "2024-03-28" },
		];
		expect(calculateRewards(tList)).toEqual({ Alice: { March: 115 } });
	});
	test("multiple transactions for same customer across months", () => {
		const tList = [
			{ customer: "Alice", amount: 120, date: "2024-03-15" },
			{ customer: "Alice", amount: 75, date: "2024-03-28" },
			{ customer: "Alice", amount: 200, date: "2024-02-10" },
		];
		expect(calculateRewards(tList)).toEqual({
			Alice: { February: 250, March: 115 },
		});
	});

	test("multiple customers", () => {
		const tList = [
			{ customer: "Alice", amount: 120, date: "2024-03-15" },
			{ customer: "Alice", amount: 75, date: "2024-03-28" },
			{ customer: "Alice", amount: 200, date: "2024-02-10" },
			{ customer: "Bob", amount: 110, date: "2024-02-20" },
		];
		expect(calculateRewards(tList)).toEqual({
			Alice: { February: 250, March: 115 },
			Bob: { February: 70 },
		});
	});
});
