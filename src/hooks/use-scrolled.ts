"use client";

import { type RefObject, useEffect, useState } from "react";

export function useScrolled(threshold = 0) {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > threshold);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, [threshold]);

	return scrolled;
}

export function useDarkBehind(
	target: RefObject<HTMLElement | null>,
	key: string,
) {
	const [dark, setDark] = useState(true);

	// biome-ignore lint/correctness/useExhaustiveDependencies: key가 바뀌면(페이지 이동) 새 내용 기준으로 다시 확인한다
	useEffect(() => {
		const el = target.current;
		if (!el) return;
		let frame = 0;
		const check = () => {
			frame = 0;
			const y = el.getBoundingClientRect().height / 2;
			const behind = document
				.elementsFromPoint(window.innerWidth / 2, y)
				.find((node) => node.closest("main, footer"));
			setDark(Boolean(behind?.closest(".dark")));
		};
		const schedule = () => {
			if (!frame) frame = requestAnimationFrame(check);
		};
		check();
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", schedule);
			window.removeEventListener("resize", schedule);
		};
	}, [target, key]);

	return dark;
}

export const prefersReducedMotion = () =>
	typeof window !== "undefined" &&
	window.matchMedia("(prefers-reduced-motion: reduce)").matches;
