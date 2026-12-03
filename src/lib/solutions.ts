export type SolutionId = "corecode" | "lx" | "vx";

export const solutions: {
	id: SolutionId;
	name: string;
	href: `/solutions/${SolutionId}`;
}[] = [
	{ id: "corecode", name: "CoreCode", href: "/solutions/corecode" },
	{ id: "lx", name: "Nexumm LX", href: "/solutions/lx" },
	{ id: "vx", name: "Nexumm VX", href: "/solutions/vx" },
];
