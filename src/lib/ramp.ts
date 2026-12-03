/**
 * chart-1(옅은 파랑) → chart-5(짙은 파랑) 단계 색.
 * 순서가 있는 것(단계·시간·연혁)에만 써서, 뒤로 갈수록 짙어지게 한다.
 * Tailwind가 클래스를 찾을 수 있게 전체 이름을 그대로 적는다.
 */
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

/** n개 중 i번째의 단계. 5개 미만이면 흰 바탕에서 너무 옅은 chart-1은 건너뛴다. */
const step = (i: number, n: number) => {
	if (n <= 1) return 4;
	return n >= 5
		? Math.round((i * 4) / (n - 1))
		: 1 + Math.round((i * 3) / (n - 1));
};

export const rampBorder = (i: number, n: number) => borders[step(i, n)];
export const rampBg = (i: number, n: number) => backgrounds[step(i, n)];
