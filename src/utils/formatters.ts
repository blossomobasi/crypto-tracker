interface PercentageFormat {
	text: string;
	colorClass: string;
}

export const formatCurrency = (value: number | null | undefined): string => {
	if (value === null || value === undefined) return "N/A";

	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		minimumFractionDigits: 2,
		maximumFractionDigits: 6,
	}).format(value);
};

export const formatPercentage = (value: number | null | undefined): PercentageFormat => {
	if (value === null || value === undefined) {
		return { text: "N/A", colorClass: "text-gray-500" };
	}

	const colorClass = value >= 0 ? "text-green-600" : "text-red-600";
	const prefix = value >= 0 ? "+" : "";

	return {
		text: `${prefix}${value.toFixed(2)}%`,
		colorClass,
	};
};

export const formatLargeNumber = (value: number | null | undefined): string => {
	if (value === null || value === undefined) return "N/A";

	if (value >= 1e12) {
		return `$${(value / 1e12).toFixed(2)}T`;
	} else if (value >= 1e9) {
		return `$${(value / 1e9).toFixed(2)}B`;
	} else if (value >= 1e6) {
		return `$${(value / 1e6).toFixed(2)}M`;
	}
	return formatCurrency(value);
};
