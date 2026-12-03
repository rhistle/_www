"use client";

import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button, buttonVariants } from "@/components/ui/button";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
	Item,
	ItemContent,
	ItemDescription,
	ItemTitle,
} from "@/components/ui/item";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { Link, usePathname } from "@/i18n/navigation";
import { solutions } from "@/lib/solutions";
import { cn } from "@/lib/utils";

/** 시트 안의 링크. 버튼 모양이되 왼쪽 정렬로 폭을 채운다. */
const linkClass = (current = false) =>
	cn(
		buttonVariants({ variant: current ? "secondary" : "ghost", size: "lg" }),
		"w-full justify-start",
	);

/** 문의하기는 헤더에 늘 보이는 버튼이 있어 메뉴에는 넣지 않는다. */
const MobileNav = () => {
	const t = useTranslations("header");
	const tFlow = useTranslations("home.flow");
	const pathname = usePathname();
	const inSolutions = pathname.startsWith("/solutions");
	const inCompany = pathname === "/company";

	return (
		<Sheet>
			<SheetTrigger
				render={
					<Button
						aria-label={t("menu")}
						className="md:hidden"
						size="icon-lg"
						variant="ghost"
					/>
				}
			>
				<Menu />
			</SheetTrigger>
			<SheetContent side="right">
				<SheetHeader>
					<SheetTitle className="sr-only">{t("menu")}</SheetTitle>
					<SheetDescription className="sr-only">
						{t("menuDescription")}
					</SheetDescription>
				</SheetHeader>
				<nav aria-label={t("mainNav")} className="px-4">
					<ul className="flex flex-col gap-1">
						<li>
							<Collapsible defaultOpen={inSolutions}>
								<CollapsibleTrigger
									render={
										<Button
											className="w-full justify-start"
											size="lg"
											variant={inSolutions ? "secondary" : "ghost"}
										/>
									}
								>
									{t("solutions")}
									<ChevronDown
										className="ms-auto transition-transform group-data-panel-open/button:rotate-180"
										data-icon="inline-end"
									/>
								</CollapsibleTrigger>
								<CollapsibleContent>
									<ul className="flex flex-col gap-1 pt-1">
										{solutions.map((s) => {
											const isCurrent = pathname === s.href;
											return (
												<li key={s.id}>
													<SheetClose
														nativeButton={false}
														render={
															<Item
																aria-current={isCurrent ? "page" : undefined}
																render={<Link href={s.href} />}
																size="sm"
																variant={isCurrent ? "muted" : "default"}
															/>
														}
													>
														<ItemContent>
															<ItemTitle>{s.name}</ItemTitle>
															<ItemDescription>
																{tFlow(`${s.id}.desc`)}
															</ItemDescription>
														</ItemContent>
													</SheetClose>
												</li>
											);
										})}
									</ul>
								</CollapsibleContent>
							</Collapsible>
						</li>
						<li>
							<SheetClose
								nativeButton={false}
								render={
									<Link
										aria-current={inCompany ? "page" : undefined}
										className={linkClass(inCompany)}
										href="/company"
									/>
								}
							>
								{t("company")}
							</SheetClose>
						</li>
						<li>
							<SheetClose
								nativeButton={false}
								render={
									<a
										className={linkClass()}
										href="https://tech.rhistle.com"
										rel="noopener noreferrer"
										target="_blank"
									/>
								}
							>
								{t("blog")}
								<ArrowUpRight aria-hidden="true" data-icon="inline-end" />
								<span className="sr-only">{t("newTab")}</span>
							</SheetClose>
						</li>
					</ul>
				</nav>
			</SheetContent>
		</Sheet>
	);
};
export default MobileNav;
