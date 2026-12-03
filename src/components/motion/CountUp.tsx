"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { prefersReducedMotion } from "@/hooks/use-scrolled";
import { cn } from "@/lib/utils";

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
		<span
			aria-hidden="true"
			className={cn("inline-block text-end", className)}
			ref={ref}
			style={{ minWidth: `${String(end).length}ch` }}
		>
			{count}
		</span>
	);
};
export default CountUp;
