import { afterEach, describe, expect, test, vi } from "vitest";
import { FetchTransactions } from "../api/FetchTransactions";
import { renderHook, waitFor } from "@testing-library/react";
import { useFetch } from "./useFetch";
import { calculateRewards } from "../utils/CalculateRewards";

vi.mock("../utils/CalculateRewards", () => ({
	calculateRewards: vi.fn(),
}));

vi.mock("../api/FetchTransactions", () => ({
	FetchTransactions: vi.fn(),
}));

describe("useFetch", () => {
	afterEach(() => {
		vi.clearAllMocks();
	});
	test("returns loading state initially", () => {
		FetchTransactions.mockReturnValue(new Promise(() => {}));

		const { result } = renderHook(() => useFetch());
		expect(result.current.data).toEqual({});
		expect(result.current.error).toBe(null);
		expect(result.current.isLoading).toBe(true);
	});
	test("sets transformed data after successful fetch", async () => {
		const transactions = [
			{ customer: "Alice", amount: 120, date: "2024-01-15" },
			{ customer: "Alice", amount: 75, date: "2024-01-28" },
			{ customer: "Alice", amount: 200, date: "2024-02-10" },
			{ customer: "Alice", amount: 45, date: "2024-03-05" },
		];
		const transformedTransactions = {
			Alice: { January: 115, February: 250, March: 0 },
		};

		FetchTransactions.mockResolvedValue(transactions);
		calculateRewards.mockReturnValue(transformedTransactions);

		const { result } = renderHook(() => useFetch());
		await waitFor(() => {
			expect(result.current.isLoading).toBe(false);
		});
		expect(FetchTransactions).toHaveBeenCalledTimes(1);
		expect(calculateRewards).toHaveBeenCalledWith(transactions);
		expect(result.current.error).toBe(null);
		expect(result.current.data).toEqual(transformedTransactions);
	});
	test("sets Error when fetch fails", async () => {
		FetchTransactions.mockRejectedValue(new Error("failed to fetch data"));

		const { result } = renderHook(() => useFetch());
		await waitFor(() => {
			expect(result.current.isLoading).toBe(false);
		});
		expect(result.current.data).toEqual({});
		expect(result.current.error).toBe("failed to fetch data");
	});
	test("keeps data empty when response is falsy", async () => {
		FetchTransactions.mockResolvedValue(null);

		const { result } = renderHook(() => useFetch());
		await waitFor(() => {
			expect(result.current.isLoading).toBe(false);
		});
		expect(calculateRewards).not.toHaveBeenCalled();
		expect(result.current.data).toEqual({});
		expect(result.current.error).toBe(null);
	});
});
