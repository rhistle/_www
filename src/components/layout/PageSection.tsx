import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** 페이지 공통 섹션 컨테이너: 최대 폭 + 좌우 여백 + 섹션 간 세로 리듬. */
const PageSection = ({ className, ...props }: ComponentProps<"section">) => (
	<section
		className={cn(
			"mx-auto w-full max-w-7xl px-8 py-16 md:py-24 xl:py-32",
			className,
		)}
		{...props}
	/>
);
export default PageSection;
