"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";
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
import { useDarkBehind, useScrolled } from "@/hooks/use-scrolled";
import { Link, usePathname } from "@/i18n/navigation";
import { solutions } from "@/lib/solutions";
import { cn } from "@/lib/utils";
import LocaleSwitcher from "./LocaleSwitcher";
import MobileNav from "./MobileNav";

const SiteHeader = () => {
	const t = useTranslations("header");
	const tFlow = useTranslations("home.flow");
	const headerRef = useRef<HTMLElement>(null);
	const pathname = usePathname();
	const isScrolled = useScrolled(0);
	const darkBehind = useDarkBehind(headerRef, pathname);
	const inCompany = pathname === "/company";

	return (
		<header
			className={cn(
				"text-foreground fixed inset-x-0 top-0 z-30",
				darkBehind && "dark",
				isScrolled && "backdrop-blur-sm",
			)}
			ref={headerRef}
		>
			<div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 md:h-20 md:gap-6">
				<Link
					className="text-primary font-audiowide text-2xl sm:text-3xl"
					href="/"
				>
					RHISTLE
				</Link>

				<NavigationMenu aria-label={t("mainNav")} className="hidden md:flex">
					<NavigationMenuList className="gap-2 lg:gap-4">
						<NavigationMenuItem>
							<NavigationMenuTrigger>{t("solutions")}</NavigationMenuTrigger>
							<NavigationMenuContent>
								<ul className="flex flex-col gap-2">
									{solutions.map((s) => {
										const isCurrent = pathname === s.href;
										return (
											<li key={s.id}>
												<NavigationMenuLink
													aria-current={isCurrent ? "page" : undefined}
													closeOnClick
													data-active={isCurrent ? "true" : undefined}
													render={
														<Link href={s.href}>
															<div className="flex flex-col">
																<p className="font-semibold">{s.name}</p>
																<p className="text-muted-foreground">
																	{tFlow(`${s.id}.desc`)}
																</p>
															</div>
														</Link>
													}
												/>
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
								render={<Link href="/company">{t("company")}</Link>}
							/>
						</NavigationMenuItem>
						<NavigationMenuItem>
							<NavigationMenuLink
								className={navigationMenuTriggerStyle()}
								render={
									<a
										className="flex items-center"
										href="https://tech.rhistle.com"
										rel="noopener noreferrer"
										target="_blank"
									>
										{t("blog")}
										<span className="sr-only">{t("newTab")}</span>
									</a>
								}
							/>
						</NavigationMenuItem>
					</NavigationMenuList>
				</NavigationMenu>

				<div className="flex items-center gap-1 sm:gap-2">
					<Link className={buttonVariants()} href="/contact">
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
