"use client";

import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
	navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { useScrolled } from "@/hooks/use-scrolled";
import { Link, usePathname } from "@/i18n/navigation";
import { solutions } from "@/lib/solutions";
import { cn } from "@/lib/utils";
import LocaleSwitcher from "./LocaleSwitcher";
import MobileNav from "./MobileNav";

/** 현재 있는 메뉴 앞에 붙는 점 */
const CurrentDot = () => (
	<span aria-hidden="true" className="bg-primary size-1.5 rounded-full" />
);

const SiteHeader = () => {
	const t = useTranslations("header");
	const tFlow = useTranslations("home.flow");
	const isScrolled = useScrolled(0);
	const pathname = usePathname();
	const inSolutions = pathname.startsWith("/solutions");
	const inCompany = pathname === "/company";

	return (
		// 히어로(어두운 배경) 위에서는 .dark 스코프로 shadcn 토큰을 반전시켜 대비를 확보한다.
		<header
			className={cn(
				"text-foreground fixed inset-x-0 top-0 z-30 transition-colors",
				isScrolled ? "bg-background border-b" : "dark bg-transparent",
			)}
		>
			<div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 md:h-20 md:gap-6">
				<Link
					className={cn(
						"font-(family-name:--font-audiowide) text-2xl sm:text-3xl",
						isScrolled && "text-primary",
					)}
					href="/"
				>
					RHISTLE
				</Link>

				<NavigationMenu aria-label={t("mainNav")} className="hidden md:flex">
					<NavigationMenuList className="gap-2 lg:gap-4">
						<NavigationMenuItem>
							<NavigationMenuTrigger>
								<span className="flex items-center gap-2">
									{inSolutions && <CurrentDot />}
									{t("solutions")}
								</span>
							</NavigationMenuTrigger>
							<NavigationMenuContent>
								<ul className="flex w-72 flex-col gap-1">
									{solutions.map((s) => {
										const isCurrent = pathname === s.href;
										return (
											<li key={s.id}>
												<NavigationMenuLink
													aria-current={isCurrent ? "page" : undefined}
													// 클라이언트 이동은 페이지를 새로 그리지 않으므로 직접 닫는다
													closeOnClick
													// 이 스타일은 data-active="true"를 본다(Base UI의 active는 빈 값을 넣는다).
													data-active={isCurrent ? "true" : undefined}
													render={<Link href={s.href} />}
												>
													<div className="flex flex-col gap-0.5">
														<span className="font-semibold">{s.name}</span>
														<span className="text-muted-foreground">
															{tFlow(`${s.id}.desc`)}
														</span>
													</div>
												</NavigationMenuLink>
											</li>
										);
									})}
								</ul>
							</NavigationMenuContent>
						</NavigationMenuItem>
						<NavigationMenuItem>
							<NavigationMenuLink
								aria-current={inCompany ? "page" : undefined}
								className={navigationMenuTriggerStyle()}
								render={<Link href="/company" />}
							>
								{inCompany && <CurrentDot />}
								{t("company")}
							</NavigationMenuLink>
						</NavigationMenuItem>
						<NavigationMenuItem>
							<NavigationMenuLink
								className={navigationMenuTriggerStyle()}
								render={
									<a
										href="https://tech.rhistle.com"
										rel="noopener noreferrer"
										target="_blank"
									/>
								}
							>
								{t("blog")}
								{/* 솔루션 메뉴의 화살표(ChevronDown)와 같은 크기·위치 보정 */}
								<ArrowUpRight
									aria-hidden="true"
									className="relative top-px size-3"
								/>
								<span className="sr-only">{t("newTab")}</span>
							</NavigationMenuLink>
						</NavigationMenuItem>
					</NavigationMenuList>
				</NavigationMenu>

				<div className="flex items-center gap-1 sm:gap-2">
					<Link className={buttonVariants({ size: "lg" })} href="/contact">
						{t("contact")}
					</Link>
					<LocaleSwitcher />
					<MobileNav />
				</div>
			</div>
		</header>
	);
};
export default SiteHeader;
