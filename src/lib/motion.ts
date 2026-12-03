/** 히어로 전체가 공유하는 감속 곡선(빠르게 시작해 길게 멈춘다) */
export const heroEase = [0.16, 1, 0.3, 1] as const;

/** 아래에서 살짝 올라오며 나타난다. delay로 순서를 정한다. */
export const fadeUp = (delay: number) => ({
	initial: { opacity: 0, y: 16 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.8, delay, ease: heroEase },
});
