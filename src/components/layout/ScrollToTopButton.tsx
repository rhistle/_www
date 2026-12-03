"use client";

import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { prefersReducedMotion, useScrolled } from "@/hooks/use-scrolled";

const ScrollToTopButton = () => {
	const t = useTranslations("header");
	const isVisible = useScrolled(600);

	// 숨겨진 상태에서는 렌더링하지 않아 Tab 순서에서도 빠진다.
	if (!isVisible) return null;

	return (
		<Button
			aria-label={t("scrollTop")}
			className="fixed end-6 bottom-6 z-30"
			onClick={() =>
				window.scrollTo({
					top: 0,
					behavior: prefersReducedMotion() ? "auto" : "smooth",
				})
			}
			size="icon-lg"
		>
			<ArrowUp />
		</Button>
	);
};
export default ScrollToTopButton;
