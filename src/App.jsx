//A retailer offers a rewards program to its customers, awarding points based on each recorded purchase.
// A customer receives 2 points for every dollar spent over $100 in each transaction, plus 1 point for every dollar spent between $50 and $100 in each transaction.
// (e.g. a $120 purchase = 2x$20 + 1x$50 = 90 points).
// Given a record of every transaction during a three-month period, calculate the reward points earned for each customer per month and total.
// ·       Use React JS (do not use TypeScript)
// ·       Simulate an asynchronous API call to fetch data
// ·       No redux
// ·       Make up a data set to best demonstrate your solution
// ·       Check solution into GitHub
import "./App.css";
import { useFetch } from "./hooks/useFetch";

function App() {
	const { data, isLoading, error } = useFetch();

	if (isLoading) return <p>Loading Data..</p>;
	if (error) return <p>{error}</p>;
	if (Object.keys(data).length === 0) return <p>No data found!</p>;
	return (
		<>
			{Object.entries(data).map(([customerName, customerData]) => {
				return (
					<table key={customerName}>
						<thead>
							<tr>
								<th colSpan='3' key={customerName}>
									{customerName}
								</th>
							</tr>
						</thead>
						<tbody>
							{Object.entries(customerData).map((m, i) => (
								<tr key={i}>
									{m.map((col) => (
										<td key={col}>{col}</td>
									))}
								</tr>
							))}
							<tr>
								<td>Total</td>
								<td>
									{Object.values(customerData).reduce((a, b) => a + b, 0)}
								</td>
							</tr>
						</tbody>
					</table>
				);
			})}
		</>
	);
}

export default App;
