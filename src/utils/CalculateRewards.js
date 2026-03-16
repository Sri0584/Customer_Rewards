export const calculateRewards = (transactions) => {
	const rewards = {};
	transactions.forEach((c) => {
		const month = getMonthName(c.date);
		if (!rewards[c.customer]) {
			rewards[c.customer] = {};
		}
		if (!rewards[c.customer][month]) {
			rewards[c.customer][month] = 0;
		}
		rewards[c.customer][month] += getComputedRewards(c.amount);
	});
	return rewards;
};

const getComputedRewards = (amt) => {
	let rewardAmount = 0;
	if (amt > 100) {
		rewardAmount += 2 * (amt - 100);
		rewardAmount += 1 * 50;
	} else if (amt > 50) {
		rewardAmount += 1 * 50;
	}
	return rewardAmount;
};

const getMonthName = (dt) => {
	const year = new Date(dt).getFullYear();
	const month = new Date(dt).getMonth();
	return new Date(year, month).toLocaleString("default", {
		month: "long",
	});
};
