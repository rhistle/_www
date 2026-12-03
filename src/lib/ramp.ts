const borders = [
	"border-chart-1",
	"border-chart-2",
	"border-chart-3",
	"border-chart-4",
	"border-chart-5",
] as const;

const backgrounds = [
	"bg-chart-1",
	"bg-chart-2",
	"bg-chart-3",
	"bg-chart-4",
	"bg-chart-5",
] as const;

const step = (i: number, n: number) => {
	if (n <= 1) return 4;
	return n >= 5
		? Math.round((i * 4) / (n - 1))
		: 1 + Math.round((i * 3) / (n - 1));
};

export const rampBorder = (i: number, n: number) => borders[step(i, n)];
export const rampBg = (i: number, n: number) => backgrounds[step(i, n)];
