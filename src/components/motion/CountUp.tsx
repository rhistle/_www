"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { prefersReducedMotion } from "@/hooks/use-scrolled";

/**
 * 화면에 들어오면 0 → end로 센다. 처음부터 렌더링해 자리를 차지하므로 레이아웃이 밀리지 않는다.
 * 애니메이션 중인 숫자는 스크린리더에서 숨기고, 최종 값은 호출 측에서 sr-only로 제공한다.
 */
const CountUp = ({
	end,
	duration,
	className,
}: {
	end: number;
	duration: number;
	className?: string;
}) => {
	const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
	const [count, setCount] = useState(0);

	useEffect(() => {
		if (!inView) return;
		if (prefersReducedMotion()) {
			setCount(end);
			return;
		}
		let frame = 0;
		const startedAt = performance.now();
		const tick = (now: number) => {
			const progress = Math.min((now - startedAt) / duration, 1);
			setCount(Math.floor(progress * end));
			if (progress < 1) frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [inView, end, duration]);

	return (
		<span aria-hidden="true" className={className} ref={ref}>
			{count}
		</span>
	);
};
export default CountUp;
