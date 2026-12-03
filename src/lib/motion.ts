const enter =
	"animate-in fill-mode-both ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:animate-none";

export const fadeUp = `${enter} fade-in slide-in-from-bottom-4 duration-800`;

export const riseUp = `${enter} slide-in-from-bottom-[135%] duration-900`;

export const drawLine = `${enter} zoom-in duration-1000`;

export const delay = (seconds: number) => ({
	animationDelay: `${seconds}s`,
});
