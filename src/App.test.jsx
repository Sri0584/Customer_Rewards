import { useFetch } from "./hooks/useFetch";
import { afterEach, describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

vi.mock("./hooks/useFetch");

describe("App", () => {
	afterEach(() => {
		vi.clearAllMocks();
	});
	test("render loading state", () => {
		useFetch.mockReturnValue({
			data: {},
			isLoading: true,
			error: null,
		});
		render(<App />);
		expect(screen.getByText("Loading Data..")).toBeInTheDocument();
	});
	test("render error state", () => {
		useFetch.mockReturnValue({
			data: {},
			isLoading: false,
			error: "something went wrong",
		});
		render(<App />);
		expect(screen.getByText("something went wrong")).toBeInTheDocument();
	});
	test("empty data", () => {
		useFetch.mockReturnValue({
			data: {},
			isLoading: false,
			error: null,
		});
		render(<App />);
		expect(screen.getByText("No data found!")).toBeInTheDocument();
	});
	test("renders data", () => {
		useFetch.mockReturnValue({
			data: {
				John: {
					January: 90,
					February: 60,
				},
			},
			isLoading: false,
			error: null,
		});
		render(<App />);
		expect(screen.getByText("John")).toBeInTheDocument();
		expect(screen.getByText("150")).toBeInTheDocument();
	});
});
