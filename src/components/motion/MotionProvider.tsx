"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

const MotionProvider = ({ children }: { children: ReactNode }) => (
	<LazyMotion features={domAnimation} strict>
		<MotionConfig reducedMotion="user">{children}</MotionConfig>
	</LazyMotion>
);

export default MotionProvider;
