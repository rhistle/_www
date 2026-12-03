import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const PageSection = ({ className, ...props }: ComponentProps<"section">) => (
	<section
		className={cn(
			"mx-auto w-full max-w-7xl px-4 py-16 sm:px-8 md:py-24 xl:py-32",
			className,
		)}
		{...props}
	/>
);
export default PageSection;
